/**
 * SubscriptionService.js
 * Gerenciamento de Assinaturas com RevenueCat
 * Vigilaro Care V5
 * 
 * TIERS:
 * - free: Recursos básicos
 * - premium: Voz tempo real, scanner ilimitado
 * - familia: Tudo premium + compartilhamento
 */

import Purchases from 'react-native-purchases';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

// Chaves RevenueCat - SUBSTITUA pelas suas chaves reais
const REVENUECAT_API_KEY_IOS = 'appl_YOUR_IOS_KEY_HERE';
const REVENUECAT_API_KEY_ANDROID = 'goog_YOUR_ANDROID_KEY_HERE';

// IDs dos produtos no RevenueCat (configurar no dashboard)
const ENTITLEMENTS = {
    PREMIUM: 'premium',
    FAMILIA: 'familia',
};

const PACKAGES = {
    PREMIUM_MONTHLY: '$rc_monthly',
    PREMIUM_ANNUAL: '$rc_annual',
    FAMILIA_MONTHLY: 'familia_monthly',
    FAMILIA_ANNUAL: 'familia_annual',
};

// Cache local
const CACHE_KEY = '@subscription_cache';
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutos

class SubscriptionService {
    constructor() {
        this.isConfigured = false;
        this.customerInfo = null;
        this.offerings = null;
        this.listeners = [];
    }

    /**
     * Inicializar RevenueCat - chamar no App.js
     */
    async initialize(userId = null) {
        try {
            const apiKey = Platform.OS === 'ios'
                ? REVENUECAT_API_KEY_IOS
                : REVENUECAT_API_KEY_ANDROID;

            // Verificar se as chaves estão configuradas
            if (apiKey.includes('YOUR_') || apiKey.includes('_KEY_HERE')) {
                console.log('⚠️ RevenueCat: Chaves de API não configuradas. Usando modo de teste.');
                this.isConfigured = false;
                return;
            }

            await Purchases.configure({ apiKey });

            // Identificar usuário (opcional, mas recomendado)
            if (userId) {
                await Purchases.logIn(userId);
            }

            // Listener para mudanças
            Purchases.addCustomerInfoUpdateListener((info) => {
                this.customerInfo = info;
                this.notifyListeners();
                this.updateCache(info);
            });

            this.isConfigured = true;
            console.log('✅ RevenueCat configurado com sucesso');

            // Carregar informações iniciais
            await this.refreshCustomerInfo();
            await this.loadOfferings();

        } catch (error) {
            console.error('❌ Erro ao configurar RevenueCat:', error);
            this.isConfigured = false;
        }
    }

    /**
     * Adicionar listener para mudanças de assinatura
     */
    addListener(callback) {
        this.listeners.push(callback);
        return () => {
            this.listeners = this.listeners.filter(l => l !== callback);
        };
    }

    notifyListeners() {
        const status = this.getSubscriptionStatus();
        this.listeners.forEach(callback => callback(status));
    }

    /**
     * Atualizar cache local
     */
    async updateCache(info) {
        try {
            await AsyncStorage.setItem(CACHE_KEY, JSON.stringify({
                timestamp: Date.now(),
                info: {
                    isPremium: this.checkEntitlement(info, ENTITLEMENTS.PREMIUM),
                    isFamilia: this.checkEntitlement(info, ENTITLEMENTS.FAMILIA),
                    expirationDate: info.entitlements.active[ENTITLEMENTS.PREMIUM]?.expirationDate,
                }
            }));
        } catch (e) {
            console.error('Erro ao salvar cache:', e);
        }
    }

    /**
     * Verificar cache local (para início rápido)
     */
    async getFromCache() {
        try {
            const cached = await AsyncStorage.getItem(CACHE_KEY);
            if (cached) {
                const data = JSON.parse(cached);
                if (Date.now() - data.timestamp < CACHE_DURATION) {
                    return data.info;
                }
            }
        } catch (e) {
            // Ignore cache read errors
        }
        return null;
    }

    /**
     * Atualizar informações do cliente
     */
    async refreshCustomerInfo() {
        if (!this.isConfigured) {
            // Modo de teste: verificar AsyncStorage
            const testPremium = await AsyncStorage.getItem('@user_premium');
            return {
                isPremium: testPremium === 'true',
                isFamilia: false,
            };
        }

        try {
            this.customerInfo = await Purchases.getCustomerInfo();
            return this.getSubscriptionStatus();
        } catch (error) {
            console.error('Erro ao obter info do cliente:', error);
            return await this.getFromCache();
        }
    }

    /**
     * Carregar ofertas disponíveis
     */
    async loadOfferings() {
        if (!this.isConfigured) return null;

        try {
            this.offerings = await Purchases.getOfferings();
            return this.offerings;
        } catch (error) {
            console.error('Erro ao carregar ofertas:', error);
            return null;
        }
    }

    /**
     * Verificar se tem um entitlement ativo
     */
    checkEntitlement(info, entitlement) {
        if (!info || !info.entitlements) return false;
        return info.entitlements.active[entitlement] !== undefined;
    }

    /**
     * Obter status de assinatura atual
     */
    getSubscriptionStatus() {
        if (!this.isConfigured || !this.customerInfo) {
            return {
                tier: 'free',
                isPremium: false,
                isFamilia: false,
                expirationDate: null,
                willRenew: false,
            };
        }

        const isPremium = this.checkEntitlement(this.customerInfo, ENTITLEMENTS.PREMIUM);
        const isFamilia = this.checkEntitlement(this.customerInfo, ENTITLEMENTS.FAMILIA);

        let tier = 'free';
        if (isFamilia) tier = 'familia';
        else if (isPremium) tier = 'premium';

        const activeEntitlement = this.customerInfo.entitlements.active[ENTITLEMENTS.FAMILIA]
            || this.customerInfo.entitlements.active[ENTITLEMENTS.PREMIUM];

        return {
            tier,
            isPremium: isPremium || isFamilia,
            isFamilia,
            expirationDate: activeEntitlement?.expirationDate || null,
            willRenew: activeEntitlement?.willRenew || false,
            productIdentifier: activeEntitlement?.productIdentifier || null,
        };
    }

    /**
     * Verificar se é Premium (inclui Família)
     */
    async isPremium() {
        // Primeiro, verificar cache rápido
        const cached = await this.getFromCache();
        if (cached) return cached.isPremium || cached.isFamilia;

        // Se não configurado, verificar modo de teste
        if (!this.isConfigured) {
            const testPremium = await AsyncStorage.getItem('@user_premium');
            return testPremium === 'true';
        }

        await this.refreshCustomerInfo();
        const status = this.getSubscriptionStatus();
        return status.isPremium;
    }

    /**
     * Comprar um pacote
     */
    async purchasePackage(packageToPurchase) {
        if (!this.isConfigured) {
            console.log('Modo de teste: simulando compra');
            await AsyncStorage.setItem('@user_premium', 'true');
            this.notifyListeners();
            return { success: true, testMode: true };
        }

        try {
            const { customerInfo } = await Purchases.purchasePackage(packageToPurchase);
            this.customerInfo = customerInfo;
            this.notifyListeners();

            return {
                success: true,
                status: this.getSubscriptionStatus(),
            };
        } catch (error) {
            if (error.userCancelled) {
                return { success: false, cancelled: true };
            }
            console.error('Erro na compra:', error);
            return { success: false, error: error.message };
        }
    }

    /**
     * Restaurar compras
     */
    async restorePurchases() {
        if (!this.isConfigured) {
            return { success: false, message: 'RevenueCat não configurado' };
        }

        try {
            const customerInfo = await Purchases.restorePurchases();
            this.customerInfo = customerInfo;
            this.notifyListeners();

            const status = this.getSubscriptionStatus();
            return {
                success: true,
                restored: status.isPremium,
                status,
            };
        } catch (error) {
            console.error('Erro ao restaurar:', error);
            return { success: false, error: error.message };
        }
    }

    /**
     * Obter pacotes disponíveis para UI
     */
    getAvailablePackages() {
        if (!this.offerings || !this.offerings.current) {
            // Retornar pacotes mockados para desenvolvimento
            return {
                premium: [
                    {
                        identifier: 'premium_monthly',
                        packageType: 'MONTHLY',
                        product: {
                            title: 'Premium Mensal',
                            description: 'Voz em tempo real, Scanner ilimitado',
                            priceString: 'R$ 19,90',
                            price: 19.90,
                        }
                    },
                    {
                        identifier: 'premium_annual',
                        packageType: 'ANNUAL',
                        product: {
                            title: 'Premium Anual',
                            description: 'Economize 25%',
                            priceString: 'R$ 179,90',
                            price: 179.90,
                        }
                    }
                ],
                familia: [
                    {
                        identifier: 'familia_monthly',
                        packageType: 'MONTHLY',
                        product: {
                            title: 'Família Mensal',
                            description: 'Tudo Premium + 5 membros',
                            priceString: 'R$ 39,90',
                            price: 39.90,
                        }
                    },
                    {
                        identifier: 'familia_annual',
                        packageType: 'ANNUAL',
                        product: {
                            title: 'Família Anual',
                            description: 'Economize 30%',
                            priceString: 'R$ 299,90',
                            price: 299.90,
                        }
                    }
                ]
            };
        }

        const packages = this.offerings.current.availablePackages;

        return {
            premium: packages.filter(p =>
                p.identifier.includes('premium') ||
                p.packageType === 'MONTHLY' ||
                p.packageType === 'ANNUAL'
            ),
            familia: packages.filter(p => p.identifier.includes('familia')),
        };
    }

    /**
     * Logout (limpar identificação)
     */
    async logout() {
        if (!this.isConfigured) return;

        try {
            await Purchases.logOut();
            this.customerInfo = null;
            await AsyncStorage.removeItem(CACHE_KEY);
            await AsyncStorage.removeItem('@user_premium');
        } catch (error) {
            console.error('Erro no logout:', error);
        }
    }

    /**
     * Debug: Ativar Premium para testes
     */
    async debugSetPremium(value = true) {
        await AsyncStorage.setItem('@user_premium', value ? 'true' : 'false');
        this.notifyListeners();
        console.log(`🔧 Debug: Premium ${value ? 'ativado' : 'desativado'}`);
    }
}

export default new SubscriptionService();
