/**
 * MoradiaConfigScreen.js
 * Tela de Configuração da Moradia
 * 
 * Coleta: Tipo de imóvel, características, segurança, utilidades
 * Faz parte do onboarding obrigatório
 */

import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    StatusBar,
    Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';
import ProfileService from '../services/ProfileService';

const TIPOS_MORADIA = [
    { id: 'casa', label: 'Casa', icon: 'home', desc: 'Residência térrea (1 andar)' },
    { id: 'apartamento', label: 'Apartamento', icon: 'business', desc: 'Unidade em prédio' },
    { id: 'sobrado', label: 'Sobrado', icon: 'business-outline', desc: 'Casa com 2+ andares' },
    { id: 'condominio', label: 'Condomínio', icon: 'grid', desc: 'Casa em condomínio fechado' },
];

const CARACTERISTICAS = [
    { id: 'escadas', label: 'Escadas', icon: 'trending-up' },
    { id: 'piscina', label: 'Piscina', icon: 'water' },
    { id: 'varanda', label: 'Varanda/Sacada', icon: 'sunny' },
    { id: 'jardim', label: 'Jardim/Quintal', icon: 'leaf' },
    { id: 'lareira', label: 'Lareira', icon: 'flame' },
    { id: 'churrasqueira', label: 'Churrasqueira', icon: 'bonfire' },
    { id: 'garagem', label: 'Garagem', icon: 'car' },
    { id: 'area_servico', label: 'Área de Serviço', icon: 'water-outline' },
];

const SEGURANCA = [
    { id: 'cerca_eletrica', label: 'Cerca Elétrica', icon: 'flash' },
    { id: 'alarme', label: 'Alarme/Monitoramento', icon: 'shield' },
    { id: 'detector_fumaca', label: 'Detector de Fumaça', icon: 'alert-circle' },
    { id: 'extintor', label: 'Extintor de Incêndio', icon: 'flame-outline' },
    { id: 'portao_eletrico', label: 'Portão Eletrônico', icon: 'enter' },
    { id: 'camera', label: 'Câmeras', icon: 'videocam' },
];

const UTILIDADES = [
    { id: 'gas_encanado', label: 'Gás Encanado', icon: 'flame', color: '#FF9800' },
    { id: 'botijao', label: 'Botijão de Gás', icon: 'flask', color: '#2196F3' },
    { id: 'eletrico', label: 'Apenas Elétrico', icon: 'flash', color: '#4CAF50' },
];

const REGIOES = [
    { id: 'urbana', label: 'Urbana', icon: 'business', desc: 'Cidade' },
    { id: 'rural', label: 'Rural', icon: 'leaf', desc: 'Campo/Fazenda' },
    { id: 'litoral', label: 'Litoral', icon: 'water', desc: 'Praia/Costa' },
];

export default function MoradiaConfigScreen({ navigation, route }) {
    const isOnboarding = route.params?.onboarding ?? false;

    const [tipo, setTipo] = useState(null);
    const [andares, setAndares] = useState(1);
    const [caracteristicas, setCaracteristicas] = useState([]);
    const [seguranca, setSeguranca] = useState([]);
    const [utilidades, setUtilidades] = useState(null);
    const [regiao, setRegiao] = useState(null);
    const [step, setStep] = useState(1);
    const totalSteps = 4;

    useEffect(() => {
        loadExisting();
    }, []);

    const loadExisting = async () => {
        const moradia = await ProfileService.getMoradia();
        if (moradia.tipo) {
            setTipo(moradia.tipo);
            setAndares(moradia.andares || 1);
            setCaracteristicas(moradia.caracteristicas || []);
            setSeguranca(moradia.seguranca || []);
            setUtilidades(moradia.utilidades);
            setRegiao(moradia.regiao);
        }
    };

    const toggleItem = (list, setList, item) => {
        if (list.includes(item)) {
            setList(list.filter(i => i !== item));
        } else {
            setList([...list, item]);
        }
    };

    const nextStep = () => {
        if (step === 1 && !tipo) {
            Alert.alert('Atenção', 'Selecione o tipo de moradia.');
            return;
        }
        if (step < totalSteps) {
            setStep(step + 1);
        } else {
            salvar();
        }
    };

    const prevStep = () => {
        if (step > 1) {
            setStep(step - 1);
        } else if (!isOnboarding && navigation.canGoBack()) {
            navigation.goBack();
        }
        // Se não pode voltar, simplesmente não faz nada
    };

    const salvar = async () => {
        try {
            await ProfileService.saveMoradia({
                tipo,
                andares,
                caracteristicas,
                seguranca,
                utilidades,
                regiao,
            });

            if (isOnboarding) {
                // Continuar para próxima etapa do onboarding (perfis)
                navigation.navigate('BriefingWizard', { onboarding: true, afterMoradia: true });
            } else {
                Alert.alert('Sucesso', 'Configuração da moradia salva!', [
                    {
                        text: 'OK', onPress: () => {
                            if (navigation.canGoBack()) {
                                navigation.goBack();
                            } else {
                                navigation.navigate('MainTabs');
                            }
                        }
                    }
                ]);
            }
        } catch (error) {
            Alert.alert('Erro', 'Não foi possível salvar.');
        }
    };

    const renderStep1 = () => (
        <View style={styles.stepContent}>
            <Text style={styles.stepTitle}>Qual é o tipo da sua moradia?</Text>
            <Text style={styles.stepDesc}>
                Isso nos ajuda a personalizar os checklists de segurança.
            </Text>

            <View style={styles.optionsGrid}>
                {TIPOS_MORADIA.map(item => (
                    <TouchableOpacity
                        key={item.id}
                        style={[styles.optionCard, tipo === item.id && styles.optionCardActive]}
                        onPress={() => setTipo(item.id)}
                    >
                        <Ionicons
                            name={item.icon}
                            size={32}
                            color={tipo === item.id ? Colors.primary : Colors.textSecondary}
                        />
                        <Text style={[styles.optionLabel, tipo === item.id && styles.optionLabelActive]}>
                            {item.label}
                        </Text>
                        <Text style={styles.optionDesc}>{item.desc}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            {(tipo === 'sobrado' || tipo === 'casa') && (
                <View style={styles.andaresContainer}>
                    <Text style={styles.label}>Quantos andares?</Text>
                    <View style={styles.andaresRow}>
                        <TouchableOpacity
                            style={styles.andarBtn}
                            onPress={() => setAndares(Math.max(1, andares - 1))}
                        >
                            <Ionicons name="remove" size={24} color={Colors.primary} />
                        </TouchableOpacity>
                        <Text style={styles.andaresValue}>{andares}</Text>
                        <TouchableOpacity
                            style={styles.andarBtn}
                            onPress={() => setAndares(Math.min(5, andares + 1))}
                        >
                            <Ionicons name="add" size={24} color={Colors.primary} />
                        </TouchableOpacity>
                    </View>
                </View>
            )}
        </View>
    );

    const renderStep2 = () => (
        <View style={styles.stepContent}>
            <Text style={styles.stepTitle}>Características da sua moradia</Text>
            <Text style={styles.stepDesc}>
                Selecione tudo que se aplica. Isso identifica áreas de atenção.
            </Text>

            <View style={styles.chipsGrid}>
                {CARACTERISTICAS.map(item => (
                    <TouchableOpacity
                        key={item.id}
                        style={[styles.chip, caracteristicas.includes(item.id) && styles.chipActive]}
                        onPress={() => toggleItem(caracteristicas, setCaracteristicas, item.id)}
                    >
                        <Ionicons
                            name={item.icon}
                            size={20}
                            color={caracteristicas.includes(item.id) ? '#FFF' : Colors.textSecondary}
                        />
                        <Text style={[styles.chipText, caracteristicas.includes(item.id) && styles.chipTextActive]}>
                            {item.label}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );

    const renderStep3 = () => (
        <View style={styles.stepContent}>
            <Text style={styles.stepTitle}>Equipamentos de Segurança</Text>
            <Text style={styles.stepDesc}>
                O que você já tem instalado? Podemos sugerir melhorias.
            </Text>

            <View style={styles.chipsGrid}>
                {SEGURANCA.map(item => (
                    <TouchableOpacity
                        key={item.id}
                        style={[styles.chip, seguranca.includes(item.id) && styles.chipActive]}
                        onPress={() => toggleItem(seguranca, setSeguranca, item.id)}
                    >
                        <Ionicons
                            name={item.icon}
                            size={20}
                            color={seguranca.includes(item.id) ? '#FFF' : Colors.textSecondary}
                        />
                        <Text style={[styles.chipText, seguranca.includes(item.id) && styles.chipTextActive]}>
                            {item.label}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            <View style={styles.divider} />

            <Text style={styles.sectionTitle}>Tipo de Gás</Text>
            <View style={styles.utilidadesRow}>
                {UTILIDADES.map(item => (
                    <TouchableOpacity
                        key={item.id}
                        style={[
                            styles.utilidadeCard,
                            utilidades === item.id && { borderColor: item.color, backgroundColor: item.color + '15' }
                        ]}
                        onPress={() => setUtilidades(item.id)}
                    >
                        <Ionicons
                            name={item.icon}
                            size={24}
                            color={utilidades === item.id ? item.color : Colors.textSecondary}
                        />
                        <Text style={[styles.utilidadeLabel, utilidades === item.id && { color: item.color }]}>
                            {item.label}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );

    const renderStep4 = () => (
        <View style={styles.stepContent}>
            <Text style={styles.stepTitle}>Região da sua moradia</Text>
            <Text style={styles.stepDesc}>
                Isso ajuda com alertas específicos (animais peçonhentos, enchentes, etc).
            </Text>

            <View style={styles.regiaoGrid}>
                {REGIOES.map(item => (
                    <TouchableOpacity
                        key={item.id}
                        style={[styles.regiaoCard, regiao === item.id && styles.regiaoCardActive]}
                        onPress={() => setRegiao(item.id)}
                    >
                        <Ionicons
                            name={item.icon}
                            size={40}
                            color={regiao === item.id ? Colors.primary : Colors.textSecondary}
                        />
                        <Text style={[styles.regiaoLabel, regiao === item.id && styles.regiaoLabelActive]}>
                            {item.label}
                        </Text>
                        <Text style={styles.regiaoDesc}>{item.desc}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            {/* Resumo */}
            <View style={styles.resumoCard}>
                <Text style={styles.resumoTitle}>📋 Resumo da Moradia</Text>
                <Text style={styles.resumoItem}>• Tipo: {TIPOS_MORADIA.find(t => t.id === tipo)?.label || '-'}</Text>
                <Text style={styles.resumoItem}>• Andares: {andares}</Text>
                <Text style={styles.resumoItem}>• Características: {caracteristicas.length} selecionadas</Text>
                <Text style={styles.resumoItem}>• Segurança: {seguranca.length} itens</Text>
                <Text style={styles.resumoItem}>• Gás: {UTILIDADES.find(u => u.id === utilidades)?.label || '-'}</Text>
            </View>
        </View>
    );

    const renderCurrentStep = () => {
        switch (step) {
            case 1: return renderStep1();
            case 2: return renderStep2();
            case 3: return renderStep3();
            case 4: return renderStep4();
            default: return null;
        }
    };

    return (
        <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
            <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />

            {/* Header */}
            <LinearGradient
                colors={[Colors.primary, '#64B5F6']}
                style={styles.header}
            >
                {/* Botão voltar - oculto no step 1 durante onboarding */}
                {(step > 1 || !isOnboarding) ? (
                    <TouchableOpacity onPress={prevStep} style={styles.backButton}>
                        <Ionicons name="arrow-back" size={24} color="#FFF" />
                    </TouchableOpacity>
                ) : (
                    <View style={{ width: 40 }} />
                )}
                <View style={styles.headerCenter}>
                    <Text style={styles.headerTitle}>🏠 Sua Moradia</Text>
                    <Text style={styles.headerSubtitle}>Passo {step} de {totalSteps}</Text>
                </View>
                <View style={{ width: 40 }} />
            </LinearGradient>

            {/* Progress Bar */}
            <View style={styles.progressContainer}>
                <View style={styles.progressBg}>
                    <View style={[styles.progressFill, { width: `${(step / totalSteps) * 100}%` }]} />
                </View>
            </View>

            {/* Content */}
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {renderCurrentStep()}
            </ScrollView>

            {/* Footer */}
            <View style={styles.footer}>
                <TouchableOpacity onPress={nextStep} activeOpacity={0.8}>
                    <LinearGradient
                        colors={[Colors.primary, Colors.primary]}
                        style={styles.nextButton}
                    >
                        <Text style={styles.nextButtonText}>
                            {step === totalSteps ? 'Concluir Moradia' : 'Continuar'}
                        </Text>
                        <Ionicons name="arrow-forward" size={24} color="#FFF" />
                    </LinearGradient>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.md,
    },
    backButton: {
        padding: Spacing.xs,
    },
    headerCenter: {
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: Typography.sizes.lg,
        fontWeight: 'bold',
        color: '#FFF',
    },
    headerSubtitle: {
        fontSize: Typography.sizes.sm,
        color: 'rgba(255,255,255,0.8)',
        marginTop: 2,
    },
    progressContainer: {
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.sm,
        backgroundColor: Colors.surface,
    },
    progressBg: {
        height: 6,
        backgroundColor: Colors.surfaceVariant,
        borderRadius: 3,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        backgroundColor: Colors.primary,
        borderRadius: 3,
    },
    scrollContent: {
        padding: Spacing.lg,
        paddingBottom: 100,
    },
    stepContent: {
        flex: 1,
    },
    stepTitle: {
        fontSize: Typography.sizes.xl,
        fontWeight: 'bold',
        color: Colors.textPrimary,
        marginBottom: Spacing.xs,
    },
    stepDesc: {
        fontSize: Typography.sizes.md,
        color: Colors.textSecondary,
        marginBottom: Spacing.lg,
        lineHeight: 22,
    },
    optionsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
    },
    optionCard: {
        width: '47%',
        backgroundColor: Colors.surface,
        padding: Spacing.md,
        borderRadius: BorderRadius.lg,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: 'transparent',
        ...Shadows.sm,
    },
    optionCardActive: {
        borderColor: Colors.primary,
        backgroundColor: Colors.primary + '10',
    },
    optionLabel: {
        fontSize: Typography.sizes.md,
        fontWeight: '600',
        color: Colors.textPrimary,
        marginTop: Spacing.sm,
    },
    optionLabelActive: {
        color: Colors.primary,
    },
    optionDesc: {
        fontSize: Typography.sizes.xs,
        color: Colors.textSecondary,
        marginTop: 2,
        textAlign: 'center',
    },
    andaresContainer: {
        marginTop: Spacing.xl,
        alignItems: 'center',
    },
    label: {
        fontSize: Typography.sizes.md,
        fontWeight: '600',
        color: Colors.textPrimary,
        marginBottom: Spacing.sm,
    },
    andaresRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.md,
    },
    andarBtn: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: Colors.surface,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: Colors.primary,
    },
    andaresValue: {
        fontSize: 32,
        fontWeight: 'bold',
        color: Colors.primary,
        minWidth: 60,
        textAlign: 'center',
    },
    chipsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
    },
    chip: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
        paddingHorizontal: 14,
        backgroundColor: Colors.surface,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: Colors.surfaceVariant,
        gap: 6,
    },
    chipActive: {
        backgroundColor: Colors.primary,
        borderColor: Colors.primary,
    },
    chipText: {
        fontSize: Typography.sizes.sm,
        color: Colors.textSecondary,
    },
    chipTextActive: {
        color: '#FFF',
        fontWeight: '600',
    },
    divider: {
        height: 1,
        backgroundColor: Colors.surfaceVariant,
        marginVertical: Spacing.lg,
    },
    sectionTitle: {
        fontSize: Typography.sizes.md,
        fontWeight: '600',
        color: Colors.textPrimary,
        marginBottom: Spacing.md,
    },
    utilidadesRow: {
        flexDirection: 'row',
        gap: 10,
    },
    utilidadeCard: {
        flex: 1,
        alignItems: 'center',
        padding: Spacing.md,
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.md,
        borderWidth: 2,
        borderColor: Colors.surfaceVariant,
    },
    utilidadeLabel: {
        fontSize: Typography.sizes.sm,
        color: Colors.textSecondary,
        marginTop: Spacing.xs,
        textAlign: 'center',
    },
    regiaoGrid: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: Spacing.xl,
    },
    regiaoCard: {
        flex: 1,
        alignItems: 'center',
        padding: Spacing.md,
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.lg,
        borderWidth: 2,
        borderColor: 'transparent',
        ...Shadows.sm,
    },
    regiaoCardActive: {
        borderColor: Colors.primary,
        backgroundColor: Colors.primary + '10',
    },
    regiaoLabel: {
        fontSize: Typography.sizes.md,
        fontWeight: '600',
        color: Colors.textPrimary,
        marginTop: Spacing.sm,
    },
    regiaoLabelActive: {
        color: Colors.primary,
    },
    regiaoDesc: {
        fontSize: Typography.sizes.xs,
        color: Colors.textSecondary,
        marginTop: 2,
    },
    resumoCard: {
        backgroundColor: Colors.surface,
        padding: Spacing.lg,
        borderRadius: BorderRadius.lg,
        ...Shadows.sm,
    },
    resumoTitle: {
        fontSize: Typography.sizes.md,
        fontWeight: 'bold',
        color: Colors.textPrimary,
        marginBottom: Spacing.md,
    },
    resumoItem: {
        fontSize: Typography.sizes.sm,
        color: Colors.textSecondary,
        marginBottom: 6,
    },
    footer: {
        padding: Spacing.lg,
        backgroundColor: Colors.background,
    },
    nextButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 16,
        borderRadius: BorderRadius.md,
        gap: 8,
        ...Shadows.md,
    },
    nextButtonText: {
        color: '#FFF',
        fontSize: Typography.sizes.lg,
        fontWeight: 'bold',
    },
});
