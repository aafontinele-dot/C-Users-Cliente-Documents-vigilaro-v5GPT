import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';
import { EPI_DOMESTICO } from '../data/epi_domestico';

const STORAGE_KEY = '@kit_epis_state';

export default function KitEPIsScreen({ navigation }) {
    const [checkedItems, setCheckedItems] = useState({});
    const [expandedCategory, setExpandedCategory] = useState(null);

    useEffect(() => {
        loadState();
    }, []);

    const loadState = async () => {
        try {
            const saved = await AsyncStorage.getItem(STORAGE_KEY);
            if (saved) {
                setCheckedItems(JSON.parse(saved));
            }
        } catch (error) {
            console.error('Error loading EPI state:', error);
        }
    };

    const toggleItem = async (id) => {
        const newState = { ...checkedItems, [id]: !checkedItems[id] };
        setCheckedItems(newState);
        try {
            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newState));
        } catch (error) {
            console.error('Error saving EPI state:', error);
        }
    };

    const toggleCategory = (catId) => {
        setExpandedCategory(expandedCategory === catId ? null : catId);
    };

    const checklist = EPI_DOMESTICO.checklist || [];
    const checkedCount = Object.values(checkedItems).filter(Boolean).length;
    const progress = checklist.length > 0 ? checkedCount / checklist.length : 0;

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
                <View style={{ flex: 1 }}>
                    <Text style={styles.headerTitle}>EPIs Domésticos</Text>
                    <Text style={styles.headerSubtitle}>Proteção para atividades em casa</Text>
                </View>
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                {/* Hero Card */}
                <View style={styles.heroCard}>
                    <Text style={styles.heroEmoji}>🦺</Text>
                    <Text style={styles.heroTitle}>{EPI_DOMESTICO.titulo}</Text>
                    <Text style={styles.heroDesc}>{EPI_DOMESTICO.descricao}</Text>

                    {/* Progress */}
                    <View style={styles.progressContainer}>
                        <View style={styles.progressBar}>
                            <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
                        </View>
                        <Text style={styles.progressText}>
                            {checkedCount}/{checklist.length} itens verificados
                        </Text>
                    </View>
                </View>

                {/* Alerta */}
                <View style={styles.alertBox}>
                    <Ionicons name="warning" size={20} color="#D32F2F" />
                    <Text style={styles.alertText}>{EPI_DOMESTICO.advertencia}</Text>
                </View>

                {/* Categorias de EPIs */}
                <Text style={styles.sectionTitle}>Tipos de Proteção</Text>

                {EPI_DOMESTICO.categorias.map((categoria) => (
                    <View key={categoria.id} style={styles.categoryCard}>
                        <TouchableOpacity
                            style={styles.categoryHeader}
                            onPress={() => toggleCategory(categoria.id)}
                            activeOpacity={0.7}
                        >
                            <Text style={styles.categoryEmoji}>{categoria.emoji}</Text>
                            <View style={styles.categoryInfo}>
                                <Text style={styles.categoryTitle}>{categoria.titulo}</Text>
                                <Text style={styles.categoryEquip} numberOfLines={1}>
                                    {categoria.equipamento || categoria.tipos?.[0]?.tipo || ''}
                                </Text>
                            </View>
                            <Ionicons
                                name={expandedCategory === categoria.id ? "chevron-up" : "chevron-down"}
                                size={24}
                                color={Colors.textSecondary}
                            />
                        </TouchableOpacity>

                        {expandedCategory === categoria.id && (
                            <View style={styles.categoryContent}>
                                {categoria.quando && (
                                    <View style={styles.whenBox}>
                                        <Text style={styles.whenTitle}>📋 Usar quando:</Text>
                                        {categoria.quando.map((item, idx) => (
                                            <Text key={idx} style={styles.whenItem}>• {item}</Text>
                                        ))}
                                    </View>
                                )}

                                {categoria.tipos && (
                                    <View style={styles.typesBox}>
                                        <Text style={styles.typesTitle}>📦 Tipos disponíveis:</Text>
                                        {categoria.tipos.map((tipo, idx) => (
                                            <View key={idx} style={styles.typeItem}>
                                                <Text style={styles.typeName}>{tipo.tipo || tipo.nome}</Text>
                                                <Text style={styles.typeUse}>{tipo.uso || tipo.funcao || ''}</Text>
                                            </View>
                                        ))}
                                    </View>
                                )}

                                {categoria.dica && (
                                    <View style={styles.tipBox}>
                                        <Ionicons name="bulb" size={16} color="#FF9800" />
                                        <Text style={styles.tipText}>{categoria.dica}</Text>
                                    </View>
                                )}
                            </View>
                        )}
                    </View>
                ))}

                {/* Checklist */}
                <Text style={styles.sectionTitle}>Você tem em casa?</Text>
                <View style={styles.checklistCard}>
                    {checklist.map((item) => (
                        <TouchableOpacity
                            key={item.id}
                            style={styles.checkItem}
                            onPress={() => toggleItem(item.id)}
                            activeOpacity={0.7}
                        >
                            <View style={[
                                styles.checkbox,
                                checkedItems[item.id] && styles.checkboxChecked
                            ]}>
                                {checkedItems[item.id] && (
                                    <Ionicons name="checkmark" size={16} color="#FFF" />
                                )}
                            </View>
                            <Text style={[
                                styles.checkText,
                                checkedItems[item.id] && styles.checkTextDone
                            ]}>
                                {item.texto}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Investimento */}
                <Text style={styles.sectionTitle}>Investimento Estimado</Text>
                <View style={styles.investCard}>
                    <View style={styles.investOption}>
                        <Text style={styles.investLabel}>Kit Básico</Text>
                        <Text style={styles.investItems}>
                            {EPI_DOMESTICO.investimento?.basico?.itens?.join(', ')}
                        </Text>
                        <Text style={styles.investPrice}>
                            {EPI_DOMESTICO.investimento?.basico?.custoAproximado}
                        </Text>
                    </View>
                    <View style={styles.investDivider} />
                    <View style={styles.investOption}>
                        <Text style={styles.investLabel}>Kit Completo</Text>
                        <Text style={styles.investItems}>
                            {EPI_DOMESTICO.investimento?.completo?.itens?.join(', ')}
                        </Text>
                        <Text style={styles.investPrice}>
                            {EPI_DOMESTICO.investimento?.completo?.custoAproximado}
                        </Text>
                    </View>
                </View>

                {/* Onde comprar */}
                <View style={styles.whereBox}>
                    <Ionicons name="cart" size={20} color={Colors.primary} />
                    <Text style={styles.whereText}>{EPI_DOMESTICO.ondeComprar}</Text>
                </View>

                <View style={{ height: 40 }} />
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
        padding: Spacing.lg,
        backgroundColor: Colors.surface,
        borderBottomWidth: 1,
        borderBottomColor: Colors.surfaceVariant,
        gap: Spacing.md,
    },
    backButton: {
        padding: 4,
    },
    headerTitle: {
        fontSize: Typography.sizes.xl,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
    },
    headerSubtitle: {
        fontSize: Typography.sizes.sm,
        color: Colors.textSecondary,
    },
    content: {
        padding: Spacing.lg,
    },
    heroCard: {
        backgroundColor: '#FF9800',
        borderRadius: BorderRadius.xl,
        padding: Spacing.xl,
        alignItems: 'center',
        marginBottom: Spacing.lg,
        ...Shadows.md,
    },
    heroEmoji: {
        fontSize: 48,
        marginBottom: Spacing.sm,
    },
    heroTitle: {
        fontSize: Typography.sizes.lg,
        fontFamily: Typography.fontFamily.bold,
        color: '#FFF',
        textAlign: 'center',
        marginBottom: Spacing.xs,
    },
    heroDesc: {
        fontSize: Typography.sizes.sm,
        color: 'rgba(255,255,255,0.9)',
        textAlign: 'center',
        marginBottom: Spacing.md,
    },
    progressContainer: {
        width: '100%',
    },
    progressBar: {
        height: 8,
        backgroundColor: 'rgba(0,0,0,0.2)',
        borderRadius: 4,
        marginBottom: Spacing.xs,
    },
    progressFill: {
        height: '100%',
        backgroundColor: '#FFF',
        borderRadius: 4,
    },
    progressText: {
        fontSize: Typography.sizes.xs,
        color: '#FFF',
        textAlign: 'center',
    },
    alertBox: {
        flexDirection: 'row',
        backgroundColor: '#FFEBEE',
        borderRadius: BorderRadius.md,
        padding: Spacing.md,
        marginBottom: Spacing.lg,
        alignItems: 'flex-start',
        gap: Spacing.sm,
        borderLeftWidth: 4,
        borderLeftColor: '#D32F2F',
    },
    alertText: {
        flex: 1,
        fontSize: Typography.sizes.sm,
        color: '#C62828',
        lineHeight: 20,
    },
    sectionTitle: {
        fontSize: Typography.sizes.lg,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
        marginBottom: Spacing.md,
        marginTop: Spacing.md,
    },
    categoryCard: {
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.lg,
        marginBottom: Spacing.md,
        overflow: 'hidden',
        ...Shadows.sm,
    },
    categoryHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: Spacing.md,
    },
    categoryEmoji: {
        fontSize: 32,
        marginRight: Spacing.md,
    },
    categoryInfo: {
        flex: 1,
    },
    categoryTitle: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
    },
    categoryEquip: {
        fontSize: Typography.sizes.sm,
        color: Colors.textSecondary,
    },
    categoryContent: {
        padding: Spacing.md,
        paddingTop: 0,
        borderTopWidth: 1,
        borderTopColor: Colors.surfaceVariant,
    },
    whenBox: {
        marginBottom: Spacing.md,
    },
    whenTitle: {
        fontSize: Typography.sizes.sm,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
        marginBottom: Spacing.xs,
    },
    whenItem: {
        fontSize: Typography.sizes.sm,
        color: Colors.textSecondary,
        marginLeft: Spacing.sm,
        lineHeight: 22,
    },
    typesBox: {
        marginBottom: Spacing.md,
    },
    typesTitle: {
        fontSize: Typography.sizes.sm,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
        marginBottom: Spacing.xs,
    },
    typeItem: {
        backgroundColor: Colors.surfaceVariant,
        borderRadius: BorderRadius.sm,
        padding: Spacing.sm,
        marginBottom: Spacing.xs,
    },
    typeName: {
        fontSize: Typography.sizes.sm,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
    },
    typeUse: {
        fontSize: Typography.sizes.xs,
        color: Colors.textSecondary,
    },
    tipBox: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        backgroundColor: '#FFF8E1',
        borderRadius: BorderRadius.sm,
        padding: Spacing.sm,
        gap: Spacing.xs,
    },
    tipText: {
        flex: 1,
        fontSize: Typography.sizes.xs,
        color: '#E65100',
        lineHeight: 18,
    },
    checklistCard: {
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.lg,
        padding: Spacing.md,
        ...Shadows.sm,
    },
    checkItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: Spacing.sm,
        borderBottomWidth: 1,
        borderBottomColor: Colors.surfaceVariant,
    },
    checkbox: {
        width: 24,
        height: 24,
        borderRadius: 6,
        borderWidth: 2,
        borderColor: Colors.primary,
        marginRight: Spacing.md,
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkboxChecked: {
        backgroundColor: Colors.primary,
        borderColor: Colors.primary,
    },
    checkText: {
        flex: 1,
        fontSize: Typography.sizes.md,
        color: Colors.textPrimary,
    },
    checkTextDone: {
        textDecorationLine: 'line-through',
        color: Colors.textTertiary,
    },
    investCard: {
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.lg,
        padding: Spacing.md,
        ...Shadows.sm,
    },
    investOption: {
        paddingVertical: Spacing.sm,
    },
    investLabel: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
        marginBottom: 4,
    },
    investItems: {
        fontSize: Typography.sizes.sm,
        color: Colors.textSecondary,
        marginBottom: 4,
    },
    investPrice: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.primary,
    },
    investDivider: {
        height: 1,
        backgroundColor: Colors.surfaceVariant,
        marginVertical: Spacing.sm,
    },
    whereBox: {
        flexDirection: 'row',
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.lg,
        padding: Spacing.md,
        marginTop: Spacing.md,
        alignItems: 'flex-start',
        gap: Spacing.sm,
        ...Shadows.sm,
    },
    whereText: {
        flex: 1,
        fontSize: Typography.sizes.sm,
        color: Colors.textSecondary,
        lineHeight: 20,
    },
});
