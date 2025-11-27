import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    StatusBar,
    Alert
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';
import GamificationService from '../services/GamificationService';

const FIRST_AID_ITEMS = [
    {
        category: 'Básico',
        items: [
            { id: 'fa_1', label: 'Termômetro digital' },
            { id: 'fa_2', label: 'Tesoura sem ponta' },
            { id: 'fa_3', label: 'Pinça (para farpas/espinhos)' },
            { id: 'fa_4', label: 'Luvas descartáveis' },
            { id: 'fa_5', label: 'Lanterna pequena' }
        ]
    },
    {
        category: 'Curativos',
        items: [
            { id: 'fa_6', label: 'Band-aids (vários tamanhos)' },
            { id: 'fa_7', label: 'Gaze estéril' },
            { id: 'fa_8', label: 'Esparadrapo ou Micropore' },
            { id: 'fa_9', label: 'Atadura de crepe' },
            { id: 'fa_10', label: 'Algodão' }
        ]
    },
    {
        category: 'Antissépticos e Limpeza',
        items: [
            { id: 'fa_11', label: 'Soro fisiológico (0,9%)' },
            { id: 'fa_12', label: 'Álcool 70% (para limpeza de materiais)' },
            { id: 'fa_13', label: 'Sabão neutro líquido' },
            { id: 'fa_14', label: 'Antisséptico spray (ex: Clorexidina)' }
        ]
    },
    {
        category: 'Medicamentos (Consulte Médico)',
        items: [
            { id: 'fa_15', label: 'Analgésico/Antitérmico' },
            { id: 'fa_16', label: 'Antialérgico' },
            { id: 'fa_17', label: 'Pomada para queimaduras' },
            { id: 'fa_18', label: 'Pomada para picadas de inseto' }
        ]
    }
];

export default function KitPrimeirosSocorrosScreen({ navigation }) {
    const [checkedItems, setCheckedItems] = useState({});
    const [expandedSections, setExpandedSections] = useState(['Básico']);

    useEffect(() => {
        loadProgress();
    }, []);

    const loadProgress = async () => {
        try {
            const saved = await AsyncStorage.getItem('@first_aid_kit_progress');
            if (saved) {
                setCheckedItems(JSON.parse(saved));
            }
        } catch (error) {
            console.error('Error loading kit progress:', error);
        }
    };

    const saveProgress = async (newChecked) => {
        try {
            await AsyncStorage.setItem('@first_aid_kit_progress', JSON.stringify(newChecked));

            // Check if complete
            const totalItems = FIRST_AID_ITEMS.reduce((acc, cat) => acc + cat.items.length, 0);
            const checkedCount = Object.values(newChecked).filter(Boolean).length;

            if (checkedCount === totalItems) {
                await GamificationService.addPoints('COMPLETE_CHECKLIST');
                Alert.alert("Parabéns! 🏥", "Seu Kit de Primeiros Socorros está completo! Você ganhou 50 XP.");
            }
        } catch (error) {
            console.error('Error saving kit progress:', error);
        }
    };

    const toggleItem = (id) => {
        const newChecked = { ...checkedItems, [id]: !checkedItems[id] };
        setCheckedItems(newChecked);
        saveProgress(newChecked);
    };

    const toggleSection = (category) => {
        setExpandedSections(prev =>
            prev.includes(category)
                ? prev.filter(c => c !== category)
                : [...prev, category]
        );
    };

    const calculateProgress = () => {
        const totalItems = FIRST_AID_ITEMS.reduce((acc, cat) => acc + cat.items.length, 0);
        const checkedCount = Object.values(checkedItems).filter(Boolean).length;
        return totalItems > 0 ? checkedCount / totalItems : 0;
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Kit Primeiros Socorros</Text>
                <View style={{ width: 24 }} />
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                {/* Progress Card */}
                <View style={styles.progressCard}>
                    <View style={styles.progressHeader}>
                        <View style={styles.iconContainer}>
                            <Ionicons name="medkit" size={24} color="#FFF" />
                        </View>
                        <View>
                            <Text style={styles.progressTitle}>Status do Kit</Text>
                            <Text style={styles.progressSubtitle}>
                                {Math.round(calculateProgress() * 100)}% Completo
                            </Text>
                        </View>
                    </View>
                    <View style={styles.progressBarBg}>
                        <View style={[styles.progressBarFill, { width: `${calculateProgress() * 100}%` }]} />
                    </View>
                </View>

                <Text style={styles.description}>
                    Mantenha este kit em local acessível, mas longe do alcance de crianças. Verifique a validade dos itens a cada 6 meses.
                </Text>

                {/* Checklist Sections */}
                {FIRST_AID_ITEMS.map((section, index) => (
                    <View key={index} style={styles.sectionContainer}>
                        <TouchableOpacity
                            style={styles.sectionHeader}
                            onPress={() => toggleSection(section.category)}
                            activeOpacity={0.7}
                        >
                            <Text style={styles.sectionTitle}>{section.category}</Text>
                            <Ionicons
                                name={expandedSections.includes(section.category) ? "chevron-up" : "chevron-down"}
                                size={20}
                                color={Colors.textSecondary}
                            />
                        </TouchableOpacity>

                        {expandedSections.includes(section.category) && (
                            <View style={styles.itemsContainer}>
                                {section.items.map((item) => (
                                    <TouchableOpacity
                                        key={item.id}
                                        style={styles.itemRow}
                                        onPress={() => toggleItem(item.id)}
                                        activeOpacity={0.7}
                                    >
                                        <View style={[
                                            styles.checkbox,
                                            checkedItems[item.id] && styles.checkboxChecked
                                        ]}>
                                            {checkedItems[item.id] && <Ionicons name="checkmark" size={14} color="#FFF" />}
                                        </View>
                                        <Text style={[
                                            styles.itemText,
                                            checkedItems[item.id] && styles.itemTextChecked
                                        ]}>
                                            {item.label}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        )}
                    </View>
                ))}
            </ScrollView>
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
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.sm,
        backgroundColor: Colors.surface,
        borderBottomWidth: 1,
        borderBottomColor: Colors.surfaceVariant,
    },
    backButton: {
        padding: 4,
    },
    headerTitle: {
        fontSize: Typography.sizes.lg,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
    },
    content: {
        padding: Spacing.md,
        paddingBottom: Spacing.xl,
    },
    progressCard: {
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.lg,
        padding: Spacing.md,
        marginBottom: Spacing.lg,
        ...Shadows.sm,
    },
    progressHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: Spacing.md,
    },
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: Colors.error, // Red for First Aid
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.md,
    },
    progressTitle: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
    },
    progressSubtitle: {
        fontSize: Typography.sizes.sm,
        color: Colors.textSecondary,
    },
    progressBarBg: {
        height: 8,
        backgroundColor: Colors.surfaceVariant,
        borderRadius: 4,
        overflow: 'hidden',
    },
    progressBarFill: {
        height: '100%',
        backgroundColor: Colors.error,
    },
    description: {
        fontSize: Typography.sizes.sm,
        color: Colors.textSecondary,
        marginBottom: Spacing.lg,
        lineHeight: 20,
    },
    sectionContainer: {
        marginBottom: Spacing.md,
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.md,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: Colors.surfaceVariant,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: Spacing.md,
        backgroundColor: Colors.surface,
    },
    sectionTitle: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.semiBold,
        color: Colors.textPrimary,
    },
    itemsContainer: {
        padding: Spacing.md,
        paddingTop: 0,
        backgroundColor: Colors.surface,
    },
    itemRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 8,
    },
    checkbox: {
        width: 22,
        height: 22,
        borderRadius: 6,
        borderWidth: 2,
        borderColor: Colors.textTertiary,
        marginRight: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkboxChecked: {
        backgroundColor: Colors.success,
        borderColor: Colors.success,
    },
    itemText: {
        fontSize: Typography.sizes.md,
        color: Colors.textPrimary,
        flex: 1,
    },
    itemTextChecked: {
        color: Colors.textTertiary,
        textDecorationLine: 'line-through',
    },
});
