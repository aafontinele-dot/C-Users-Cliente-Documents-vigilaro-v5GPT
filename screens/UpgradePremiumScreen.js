/**
 * UpgradePremiumScreen.js
 * Tela de Upgrade para Premium/Família
 * Vigilaro Care V5
 */

import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    ActivityIndicator,
    Alert,
    Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Spacing, BorderRadius, Shadows } from '../utils/Theme';
import SubscriptionService from '../services/SubscriptionService';

const { width } = Dimensions.get('window');

const FEATURES = {
    free: [
        { icon: 'checkmark-circle', text: 'Checklists de segurança', included: true },
        { icon: 'checkmark-circle', text: 'Botão de emergência', included: true },
        { icon: 'checkmark-circle', text: 'Scanner IA (5/mês)', included: true },
        { icon: 'checkmark-circle', text: 'Assistente Voz (10/mês)', included: true },
        { icon: 'close-circle', text: 'Voz Tempo Real', included: false },
        { icon: 'close-circle', text: 'Relatórios de segurança', included: false },
    ],
    premium: [
        { icon: 'checkmark-circle', text: 'Tudo do plano gratuito', included: true },
        { icon: 'checkmark-circle', text: 'Scanner IA ilimitado', included: true },
        { icon: 'checkmark-circle', text: 'Assistente Voz ilimitado', included: true },
        { icon: 'sparkles', text: 'Voz Tempo Real (15 min/mês)', included: true, highlight: true },
        { icon: 'checkmark-circle', text: 'Relatórios mensais', included: true },
        { icon: 'checkmark-circle', text: 'Sem anúncios', included: true },
    ],
    familia: [
        { icon: 'checkmark-circle', text: 'Tudo do Premium', included: true },
        { icon: 'sparkles', text: 'Voz Tempo Real (60 min/mês)', included: true, highlight: true },
        { icon: 'people', text: 'Compartilhar com 5 membros', included: true, highlight: true },
        { icon: 'location', text: 'Geofencing avançado', included: true },
        { icon: 'heart', text: 'Monitoramento de idosos', included: true },
        { icon: 'headset', text: 'Suporte prioritário', included: true },
    ],
};

export default function UpgradePremiumScreen({ navigation, route }) {
    const [selectedTier, setSelectedTier] = useState('premium');
    const [selectedPeriod, setSelectedPeriod] = useState('annual');
    const [packages, setPackages] = useState(null);
    const [loading, setLoading] = useState(true);
    const [purchasing, setPurchasing] = useState(false);
    const [currentStatus, setCurrentStatus] = useState(null);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            await SubscriptionService.refreshCustomerInfo();
            const status = SubscriptionService.getSubscriptionStatus();
            setCurrentStatus(status);

            const availablePackages = SubscriptionService.getAvailablePackages();
            setPackages(availablePackages);
        } catch (error) {
            console.error('Erro ao carregar dados:', error);
        } finally {
            setLoading(false);
        }
    };

    const handlePurchase = async () => {
        if (!packages) return;

        setPurchasing(true);

        try {
            const tierPackages = selectedTier === 'premium'
                ? packages.premium
                : packages.familia;

            const selectedPackage = tierPackages.find(p =>
                selectedPeriod === 'annual'
                    ? p.packageType === 'ANNUAL' || p.identifier.includes('annual')
                    : p.packageType === 'MONTHLY' || p.identifier.includes('monthly')
            );

            if (!selectedPackage) {
                Alert.alert('Erro', 'Pacote não encontrado');
                return;
            }

            const result = await SubscriptionService.purchasePackage(selectedPackage);

            if (result.success) {
                Alert.alert(
                    '🎉 Parabéns!',
                    `Você agora é ${selectedTier === 'premium' ? 'Premium' : 'Família'}!`,
                    [{ text: 'Começar', onPress: () => navigation.goBack() }]
                );
            } else if (result.cancelled) {
                // Usuário cancelou, não fazer nada
            } else {
                Alert.alert('Erro', result.error || 'Falha na compra');
            }
        } catch (error) {
            Alert.alert('Erro', 'Não foi possível processar a compra');
        } finally {
            setPurchasing(false);
        }
    };

    const handleRestore = async () => {
        setLoading(true);
        const result = await SubscriptionService.restorePurchases();
        setLoading(false);

        if (result.restored) {
            Alert.alert('Sucesso', 'Sua assinatura foi restaurada!');
            loadData();
        } else if (result.success) {
            Alert.alert('Aviso', 'Nenhuma assinatura encontrada para restaurar.');
        } else {
            Alert.alert('Erro', result.error || 'Falha ao restaurar');
        }
    };

    const getPrice = (tier, period) => {
        if (!packages) {
            // Preços mockados
            if (tier === 'premium') {
                return period === 'annual' ? 'R$ 179,90' : 'R$ 19,90';
            } else {
                return period === 'annual' ? 'R$ 299,90' : 'R$ 39,90';
            }
        }

        const tierPackages = tier === 'premium' ? packages.premium : packages.familia;
        const pkg = tierPackages.find(p =>
            period === 'annual'
                ? p.packageType === 'ANNUAL' || p.identifier.includes('annual')
                : p.packageType === 'MONTHLY' || p.identifier.includes('monthly')
        );

        return pkg?.product?.priceString || 'N/A';
    };

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={Colors.primary} />
            </View>
        );
    }

    // Se já é Premium/Família
    if (currentStatus?.tier !== 'free') {
        return (
            <SafeAreaView style={styles.container}>
                <View style={styles.subscribedContainer}>
                    <LinearGradient
                        colors={['#6366F1', '#8B5CF6']}
                        style={styles.subscribedBadge}
                    >
                        <Ionicons name="diamond" size={48} color="#FFF" />
                    </LinearGradient>
                    <Text style={styles.subscribedTitle}>
                        Você é {currentStatus.tier === 'familia' ? 'Família' : 'Premium'}! 🎉
                    </Text>
                    <Text style={styles.subscribedText}>
                        Aproveite todos os recursos exclusivos.
                    </Text>
                    {currentStatus.expirationDate && (
                        <Text style={styles.expirationText}>
                            Válido até: {new Date(currentStatus.expirationDate).toLocaleDateString('pt-BR')}
                        </Text>
                    )}
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={() => navigation.goBack()}
                    >
                        <Text style={styles.backButtonText}>Voltar</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity
                        style={styles.closeButton}
                        onPress={() => navigation.goBack()}
                    >
                        <Ionicons name="close" size={28} color={Colors.textPrimary} />
                    </TouchableOpacity>
                </View>

                {/* Hero */}
                <View style={styles.hero}>
                    <LinearGradient
                        colors={['#6366F1', '#8B5CF6']}
                        style={styles.heroIcon}
                    >
                        <Ionicons name="diamond" size={40} color="#FFF" />
                    </LinearGradient>
                    <Text style={styles.heroTitle}>Desbloqueie o Potencial Completo</Text>
                    <Text style={styles.heroSubtitle}>
                        Proteja sua família com recursos avançados de IA
                    </Text>
                </View>

                {/* Tier Selector */}
                <View style={styles.tierSelector}>
                    <TouchableOpacity
                        style={[
                            styles.tierTab,
                            selectedTier === 'premium' && styles.tierTabActive
                        ]}
                        onPress={() => setSelectedTier('premium')}
                    >
                        <Text style={[
                            styles.tierTabText,
                            selectedTier === 'premium' && styles.tierTabTextActive
                        ]}>Premium</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[
                            styles.tierTab,
                            selectedTier === 'familia' && styles.tierTabActive
                        ]}
                        onPress={() => setSelectedTier('familia')}
                    >
                        <Text style={[
                            styles.tierTabText,
                            selectedTier === 'familia' && styles.tierTabTextActive
                        ]}>Família</Text>
                        <View style={styles.bestValueBadge}>
                            <Text style={styles.bestValueText}>Melhor</Text>
                        </View>
                    </TouchableOpacity>
                </View>

                {/* Features */}
                <View style={styles.featuresContainer}>
                    {FEATURES[selectedTier].map((feature, index) => (
                        <View key={index} style={styles.featureRow}>
                            <Ionicons
                                name={feature.icon}
                                size={22}
                                color={feature.highlight ? '#6366F1' : feature.included ? '#10B981' : '#9CA3AF'}
                            />
                            <Text style={[
                                styles.featureText,
                                feature.highlight && styles.featureHighlight,
                                !feature.included && styles.featureDisabled
                            ]}>
                                {feature.text}
                            </Text>
                        </View>
                    ))}
                </View>

                {/* Period Selector */}
                <View style={styles.periodContainer}>
                    <TouchableOpacity
                        style={[
                            styles.periodOption,
                            selectedPeriod === 'monthly' && styles.periodOptionActive
                        ]}
                        onPress={() => setSelectedPeriod('monthly')}
                    >
                        <Text style={styles.periodLabel}>Mensal</Text>
                        <Text style={styles.periodPrice}>{getPrice(selectedTier, 'monthly')}</Text>
                        <Text style={styles.periodSub}>/mês</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[
                            styles.periodOption,
                            selectedPeriod === 'annual' && styles.periodOptionActive
                        ]}
                        onPress={() => setSelectedPeriod('annual')}
                    >
                        <View style={styles.saveBadge}>
                            <Text style={styles.saveText}>Economize 25%</Text>
                        </View>
                        <Text style={styles.periodLabel}>Anual</Text>
                        <Text style={styles.periodPrice}>{getPrice(selectedTier, 'annual')}</Text>
                        <Text style={styles.periodSub}>/ano</Text>
                    </TouchableOpacity>
                </View>

                {/* Purchase Button */}
                <TouchableOpacity
                    style={styles.purchaseButton}
                    onPress={handlePurchase}
                    disabled={purchasing}
                >
                    <LinearGradient
                        colors={['#6366F1', '#8B5CF6']}
                        style={styles.purchaseGradient}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                    >
                        {purchasing ? (
                            <ActivityIndicator color="#FFF" />
                        ) : (
                            <>
                                <Text style={styles.purchaseText}>
                                    Assinar {selectedTier === 'premium' ? 'Premium' : 'Família'}
                                </Text>
                                <Ionicons name="arrow-forward" size={20} color="#FFF" />
                            </>
                        )}
                    </LinearGradient>
                </TouchableOpacity>

                {/* Restore & Terms */}
                <View style={styles.footer}>
                    <TouchableOpacity onPress={handleRestore}>
                        <Text style={styles.restoreText}>Restaurar Compras</Text>
                    </TouchableOpacity>
                    <Text style={styles.termsText}>
                        A assinatura renova automaticamente. Cancele a qualquer momento.
                    </Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFF',
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        padding: 16,
    },
    closeButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#F3F4F6',
        justifyContent: 'center',
        alignItems: 'center',
    },
    hero: {
        alignItems: 'center',
        paddingHorizontal: 24,
        marginBottom: 24,
    },
    heroIcon: {
        width: 80,
        height: 80,
        borderRadius: 40,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    heroTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: Colors.textPrimary,
        textAlign: 'center',
        marginBottom: 8,
    },
    heroSubtitle: {
        fontSize: 16,
        color: Colors.textSecondary,
        textAlign: 'center',
    },
    tierSelector: {
        flexDirection: 'row',
        marginHorizontal: 24,
        backgroundColor: '#F3F4F6',
        borderRadius: 12,
        padding: 4,
        marginBottom: 24,
    },
    tierTab: {
        flex: 1,
        paddingVertical: 12,
        alignItems: 'center',
        borderRadius: 10,
        flexDirection: 'row',
        justifyContent: 'center',
    },
    tierTabActive: {
        backgroundColor: '#FFF',
        ...Shadows.sm,
    },
    tierTabText: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.textSecondary,
    },
    tierTabTextActive: {
        color: Colors.textPrimary,
    },
    bestValueBadge: {
        backgroundColor: '#10B981',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 4,
        marginLeft: 6,
    },
    bestValueText: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#FFF',
    },
    featuresContainer: {
        paddingHorizontal: 24,
        marginBottom: 24,
    },
    featureRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#F3F4F6',
    },
    featureText: {
        fontSize: 15,
        color: Colors.textPrimary,
        marginLeft: 12,
    },
    featureHighlight: {
        fontWeight: '600',
        color: '#6366F1',
    },
    featureDisabled: {
        color: '#9CA3AF',
    },
    periodContainer: {
        flexDirection: 'row',
        paddingHorizontal: 24,
        gap: 12,
        marginBottom: 24,
    },
    periodOption: {
        flex: 1,
        backgroundColor: '#F9FAFB',
        borderRadius: 16,
        padding: 16,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: 'transparent',
    },
    periodOptionActive: {
        borderColor: '#6366F1',
        backgroundColor: '#EEF2FF',
    },
    periodLabel: {
        fontSize: 14,
        color: Colors.textSecondary,
        marginBottom: 4,
    },
    periodPrice: {
        fontSize: 24,
        fontWeight: 'bold',
        color: Colors.textPrimary,
    },
    periodSub: {
        fontSize: 12,
        color: Colors.textSecondary,
    },
    saveBadge: {
        position: 'absolute',
        top: -10,
        backgroundColor: '#10B981',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },
    saveText: {
        fontSize: 11,
        fontWeight: 'bold',
        color: '#FFF',
    },
    purchaseButton: {
        marginHorizontal: 24,
        marginBottom: 16,
    },
    purchaseGradient: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 16,
        borderRadius: 16,
        gap: 8,
    },
    purchaseText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#FFF',
    },
    footer: {
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingBottom: 32,
    },
    restoreText: {
        fontSize: 14,
        color: '#6366F1',
        fontWeight: '600',
        marginBottom: 12,
    },
    termsText: {
        fontSize: 12,
        color: Colors.textSecondary,
        textAlign: 'center',
    },
    subscribedContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 32,
    },
    subscribedBadge: {
        width: 100,
        height: 100,
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 24,
    },
    subscribedTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: Colors.textPrimary,
        marginBottom: 8,
    },
    subscribedText: {
        fontSize: 16,
        color: Colors.textSecondary,
        textAlign: 'center',
        marginBottom: 16,
    },
    expirationText: {
        fontSize: 14,
        color: Colors.textSecondary,
    },
    backButton: {
        marginTop: 24,
        paddingHorizontal: 32,
        paddingVertical: 12,
        backgroundColor: '#F3F4F6',
        borderRadius: 12,
    },
    backButtonText: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.textPrimary,
    },
});

