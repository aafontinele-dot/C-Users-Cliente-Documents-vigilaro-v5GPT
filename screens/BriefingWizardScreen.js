import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    StatusBar,
    Alert,
    Image
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';

const STEPS = [
    { id: 'residence', title: 'Sua Residência', icon: 'home' },
    { id: 'residents', title: 'Quem Mora?', icon: 'people' },
    { id: 'risks', title: 'Riscos Locais', icon: 'warning' },
];

const RESIDENCE_TYPES = [
    { id: 'casa', label: 'Casa', icon: 'home-outline' },
    { id: 'apartamento', label: 'Apartamento', icon: 'business-outline' },
    { id: 'sitio', label: 'Sítio / Chácara', icon: 'leaf-outline' },
];

const RESIDENTS_TYPES = [
    { id: 'criancas', label: 'Crianças', icon: 'happy-outline' },
    { id: 'idosos', label: 'Idosos', icon: 'glasses-outline' },
    { id: 'pets', label: 'Pets', icon: 'paw-outline' },
    { id: 'pcd', label: 'PCD', icon: 'body-outline' },
];

const RISKS_TYPES = [
    { id: 'piscina', label: 'Piscina', icon: 'water-outline' },
    { id: 'escadas', label: 'Escadas', icon: 'stats-chart-outline' }, // closest to stairs
    { id: 'quimicos', label: 'Prod. Químicos', icon: 'flask-outline' },
    { id: 'obras', label: 'Obras/Reformas', icon: 'hammer-outline' },
];

export default function BriefingWizardScreen({ navigation }) {
    const [currentStep, setCurrentStep] = useState(0);
    const [answers, setAnswers] = useState({
        residence: null,
        residents: [],
        risks: []
    });

    const handleSelectResidence = (type) => {
        setAnswers(prev => ({ ...prev, residence: type }));
    };

    const toggleMultiSelect = (category, value) => {
        setAnswers(prev => {
            const current = prev[category];
            if (current.includes(value)) {
                return { ...prev, [category]: current.filter(item => item !== value) };
            } else {
                return { ...prev, [category]: [...current, value] };
            }
        });
    };

    const handleNext = async () => {
        if (currentStep < STEPS.length - 1) {
            setCurrentStep(currentStep + 1);
        } else {
            // Finish
            await saveProfile();
        }
    };

    const handleBack = () => {
        if (currentStep > 0) {
            setCurrentStep(currentStep - 1);
        } else {
            navigation.goBack();
        }
    };

    const saveProfile = async () => {
        try {
            await AsyncStorage.setItem('@user_security_profile', JSON.stringify(answers));
            Alert.alert(
                "Perfil Criado!",
                "O Vigilaro agora conhece melhor sua casa e vai personalizar suas dicas.",
                [{ text: "OK", onPress: () => navigation.navigate('Home') }]
            );
        } catch (error) {
            console.error(error);
            Alert.alert("Erro", "Não foi possível salvar o perfil.");
        }
    };

    const renderStepContent = () => {
        switch (currentStep) {
            case 0: // Residence
                return (
                    <View style={styles.optionsGrid}>
                        {RESIDENCE_TYPES.map(item => (
                            <TouchableOpacity
                                key={item.id}
                                style={[
                                    styles.optionCard,
                                    answers.residence === item.id && styles.optionCardSelected
                                ]}
                                onPress={() => handleSelectResidence(item.id)}
                            >
                                <Ionicons
                                    name={item.icon}
                                    size={32}
                                    color={answers.residence === item.id ? Colors.primary : Colors.textSecondary}
                                />
                                <Text style={[
                                    styles.optionLabel,
                                    answers.residence === item.id && styles.optionLabelSelected
                                ]}>
                                    {item.label}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                );
            case 1: // Residents
                return (
                    <View style={styles.optionsGrid}>
                        {RESIDENTS_TYPES.map(item => (
                            <TouchableOpacity
                                key={item.id}
                                style={[
                                    styles.optionCard,
                                    answers.residents.includes(item.id) && styles.optionCardSelected
                                ]}
                                onPress={() => toggleMultiSelect('residents', item.id)}
                            >
                                <Ionicons
                                    name={item.icon}
                                    size={32}
                                    color={answers.residents.includes(item.id) ? Colors.primary : Colors.textSecondary}
                                />
                                <Text style={[
                                    styles.optionLabel,
                                    answers.residents.includes(item.id) && styles.optionLabelSelected
                                ]}>
                                    {item.label}
                                </Text>
                                {answers.residents.includes(item.id) && (
                                    <View style={styles.checkBadge}>
                                        <Ionicons name="checkmark" size={12} color="#FFF" />
                                    </View>
                                )}
                            </TouchableOpacity>
                        ))}
                    </View>
                );
            case 2: // Risks
                return (
                    <View style={styles.optionsGrid}>
                        {RISKS_TYPES.map(item => (
                            <TouchableOpacity
                                key={item.id}
                                style={[
                                    styles.optionCard,
                                    answers.risks.includes(item.id) && styles.optionCardSelected
                                ]}
                                onPress={() => toggleMultiSelect('risks', item.id)}
                            >
                                <Ionicons
                                    name={item.icon}
                                    size={32}
                                    color={answers.risks.includes(item.id) ? Colors.error : Colors.textSecondary}
                                />
                                <Text style={[
                                    styles.optionLabel,
                                    answers.risks.includes(item.id) && styles.optionLabelSelected
                                ]}>
                                    {item.label}
                                </Text>
                                {answers.risks.includes(item.id) && (
                                    <View style={[styles.checkBadge, { backgroundColor: Colors.error }]}>
                                        <Ionicons name="checkmark" size={12} color="#FFF" />
                                    </View>
                                )}
                            </TouchableOpacity>
                        ))}
                    </View>
                );
            default:
                return null;
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={handleBack} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Perfil de Segurança</Text>
                <View style={{ width: 24 }} />
            </View>

            {/* Progress */}
            <View style={styles.progressContainer}>
                {STEPS.map((step, index) => (
                    <View key={step.id} style={styles.progressStep}>
                        <View style={[
                            styles.stepCircle,
                            index <= currentStep && styles.stepCircleActive
                        ]}>
                            <Ionicons
                                name={step.icon}
                                size={16}
                                color={index <= currentStep ? '#FFF' : Colors.textTertiary}
                            />
                        </View>
                        {index < STEPS.length - 1 && (
                            <View style={[
                                styles.stepLine,
                                index < currentStep && styles.stepLineActive
                            ]} />
                        )}
                    </View>
                ))}
            </View>

            {/* Content */}
            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.stepTitle}>{STEPS[currentStep].title}</Text>
                <Text style={styles.stepDesc}>
                    {currentStep === 0 && "Onde você mora? Isso define os riscos externos."}
                    {currentStep === 1 && "Quem precisa de proteção extra na casa?"}
                    {currentStep === 2 && "Quais desses itens existem no local?"}
                </Text>

                {renderStepContent()}
            </ScrollView>

            {/* Footer */}
            <View style={styles.footer}>
                <TouchableOpacity
                    style={[
                        styles.nextButton,
                        currentStep === 0 && !answers.residence && styles.disabledButton
                    ]}
                    onPress={handleNext}
                    disabled={currentStep === 0 && !answers.residence}
                >
                    <Text style={styles.nextButtonText}>
                        {currentStep === STEPS.length - 1 ? "Concluir" : "Próximo"}
                    </Text>
                    <Ionicons name="arrow-forward" size={20} color="#FFF" />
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
        padding: Spacing.md,
    },
    headerTitle: {
        fontSize: Typography.sizes.lg,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
    },
    progressContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: Spacing.lg,
    },
    progressStep: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    stepCircle: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: Colors.surfaceVariant,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1,
    },
    stepCircleActive: {
        backgroundColor: Colors.primary,
    },
    stepLine: {
        width: 40,
        height: 2,
        backgroundColor: Colors.surfaceVariant,
    },
    stepLineActive: {
        backgroundColor: Colors.primary,
    },
    content: {
        padding: Spacing.lg,
        flexGrow: 1,
    },
    stepTitle: {
        fontSize: 24,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
        marginBottom: 8,
        textAlign: 'center',
    },
    stepDesc: {
        fontSize: Typography.sizes.md,
        color: Colors.textSecondary,
        textAlign: 'center',
        marginBottom: 32,
    },
    optionsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 16,
        justifyContent: 'center',
    },
    optionCard: {
        width: '45%',
        aspectRatio: 1,
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.lg,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: 'transparent',
        ...Shadows.sm,
        position: 'relative',
    },
    optionCardSelected: {
        borderColor: Colors.primary,
        backgroundColor: '#F0F9FF',
    },
    optionLabel: {
        marginTop: 12,
        fontSize: Typography.sizes.md,
        fontWeight: '600',
        color: Colors.textSecondary,
    },
    optionLabelSelected: {
        color: Colors.primary,
        fontWeight: 'bold',
    },
    checkBadge: {
        position: 'absolute',
        top: 8,
        right: 8,
        width: 20,
        height: 20,
        borderRadius: 10,
        backgroundColor: Colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    footer: {
        padding: Spacing.lg,
        borderTopWidth: 1,
        borderTopColor: Colors.surfaceVariant,
        backgroundColor: Colors.surface,
    },
    nextButton: {
        backgroundColor: Colors.primary,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 16,
        borderRadius: BorderRadius.full,
        gap: 8,
        ...Shadows.md,
    },
    disabledButton: {
        backgroundColor: Colors.surfaceVariant,
        opacity: 0.7,
    },
    nextButtonText: {
        color: '#FFF',
        fontSize: Typography.sizes.md,
        fontWeight: 'bold',
    },
});
