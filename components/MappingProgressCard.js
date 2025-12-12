/**
 * MappingProgressCard.js
 * Card que mostra progresso do mapeamento e guia o usuário
 * Aparece na Home quando mapeamento não está completo
 */

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';
import MappingProgressService, { MAPPING_STEPS } from '../services/MappingProgressService';

export default function MappingProgressCard() {
    const navigation = useNavigation();
    const [status, setStatus] = useState(null);
    const [loading, setLoading] = useState(true);

    useFocusEffect(
        React.useCallback(() => {
            loadStatus();
        }, [])
    );

    const loadStatus = async () => {
        const fullStatus = await MappingProgressService.getFullStatus();
        setStatus(fullStatus);
        setLoading(false);
    };

    const handleContinue = () => {
        if (status?.nextStep) {
            navigation.navigate(status.nextStep.route);
        }
    };

    const handleStartMapping = async () => {
        await MappingProgressService.startMapping();
        if (status?.nextStep) {
            navigation.navigate(status.nextStep.route);
        }
    };

    if (loading) return null;

    // Não mostrar se já completou
    if (status?.isComplete) {
        return null;
    }

    // Não iniciou ainda - mostrar CTA para iniciar
    if (!status?.hasStarted) {
        return (
            <TouchableOpacity
                style={styles.startCard}
                onPress={handleStartMapping}
                activeOpacity={0.9}
            >
                <LinearGradient
                    colors={['#667eea', '#764ba2']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.startGradient}
                >
                    <View style={styles.startIcon}>
                        <Ionicons name="home" size={32} color="#FFF" />
                    </View>
                    <View style={styles.startContent}>
                        <Text style={styles.startTitle}>🏠 Configure sua Casa</Text>
                        <Text style={styles.startSubtitle}>
                            Personalize o Vigilaro para proteger sua família
                        </Text>
                    </View>
                    <View style={styles.startButton}>
                        <Text style={styles.startButtonText}>Iniciar</Text>
                        <Ionicons name="arrow-forward" size={16} color="#FFF" />
                    </View>
                </LinearGradient>
            </TouchableOpacity>
        );
    }

    // Em progresso - mostrar card de continuação
    return (
        <View style={styles.progressCard}>
            <View style={styles.progressHeader}>
                <Ionicons name="construct" size={20} color={Colors.secondary} />
                <Text style={styles.progressTitle}>Configuração Pendente</Text>
                <Text style={styles.progressPercent}>{status.percentage}%</Text>
            </View>

            {/* Barra de Progresso */}
            <View style={styles.progressBarContainer}>
                <View style={[styles.progressBar, { width: `${status.percentage}%` }]} />
            </View>

            {/* Etapas */}
            <View style={styles.stepsRow}>
                {status.steps.map((step, index) => (
                    <View
                        key={step.id}
                        style={[
                            styles.stepDot,
                            step.completed && styles.stepDotCompleted,
                            status.nextStep?.id === step.id && styles.stepDotCurrent,
                        ]}
                    >
                        {step.completed ? (
                            <Ionicons name="checkmark" size={12} color="#FFF" />
                        ) : (
                            <Text style={styles.stepNumber}>{index + 1}</Text>
                        )}
                    </View>
                ))}
            </View>

            {/* Próxima Etapa */}
            {status.nextStep && (
                <TouchableOpacity
                    style={styles.nextStepCard}
                    onPress={handleContinue}
                >
                    <View style={[styles.nextStepIcon, { backgroundColor: '#E3F2FD' }]}>
                        <Ionicons name={status.nextStep.icon} size={20} color={Colors.primary} />
                    </View>
                    <View style={styles.nextStepInfo}>
                        <Text style={styles.nextStepLabel}>Próximo passo</Text>
                        <Text style={styles.nextStepTitle}>{status.nextStep.titulo}</Text>
                    </View>
                    <View style={styles.continueButton}>
                        <Text style={styles.continueButtonText}>Continuar</Text>
                        <Ionicons name="chevron-forward" size={16} color="#FFF" />
                    </View>
                </TouchableOpacity>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    // Card de Início
    startCard: {
        marginHorizontal: Spacing.lg,
        marginTop: Spacing.md,
        borderRadius: BorderRadius.xl,
        overflow: 'hidden',
        ...Shadows.md,
    },
    startGradient: {
        padding: Spacing.lg,
    },
    startIcon: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: Spacing.md,
    },
    startContent: {
        marginBottom: Spacing.md,
    },
    startTitle: {
        fontSize: Typography.sizes.xl,
        fontFamily: Typography.fontFamily.bold,
        color: '#FFF',
    },
    startSubtitle: {
        fontSize: Typography.sizes.sm,
        color: 'rgba(255,255,255,0.9)',
        marginTop: 4,
    },
    startButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.2)',
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.sm,
        borderRadius: BorderRadius.round,
        alignSelf: 'flex-start',
        gap: Spacing.xs,
    },
    startButtonText: {
        color: '#FFF',
        fontWeight: 'bold',
    },

    // Card de Progresso
    progressCard: {
        marginHorizontal: Spacing.lg,
        marginTop: Spacing.md,
        padding: Spacing.lg,
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.xl,
        borderWidth: 2,
        borderColor: Colors.secondary,
        ...Shadows.sm,
    },
    progressHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: Spacing.sm,
    },
    progressTitle: {
        flex: 1,
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
        marginLeft: Spacing.sm,
    },
    progressPercent: {
        fontSize: Typography.sizes.lg,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.secondary,
    },
    progressBarContainer: {
        height: 8,
        backgroundColor: '#E0E0E0',
        borderRadius: 4,
        marginBottom: Spacing.md,
        overflow: 'hidden',
    },
    progressBar: {
        height: '100%',
        backgroundColor: Colors.secondary,
        borderRadius: 4,
    },
    stepsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: Spacing.md,
    },
    stepDot: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: '#E0E0E0',
        justifyContent: 'center',
        alignItems: 'center',
    },
    stepDotCompleted: {
        backgroundColor: Colors.success,
    },
    stepDotCurrent: {
        backgroundColor: Colors.secondary,
    },
    stepNumber: {
        fontSize: 12,
        fontWeight: 'bold',
        color: Colors.textSecondary,
    },
    nextStepCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.background,
        padding: Spacing.md,
        borderRadius: BorderRadius.md,
    },
    nextStepIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    nextStepInfo: {
        flex: 1,
        marginLeft: Spacing.md,
    },
    nextStepLabel: {
        fontSize: Typography.sizes.xs,
        color: Colors.textSecondary,
    },
    nextStepTitle: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
    },
    continueButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.primary,
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.sm,
        borderRadius: BorderRadius.round,
        gap: 4,
    },
    continueButtonText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: Typography.sizes.sm,
    },
});
