/**
 * EPIDomesticoScreen.js
 * Tela de Equipamentos de Proteção Individual para Uso Doméstico
 * Vigilaro Care V5
 */

import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    StatusBar,
    Image
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';
import { EPI_DOMESTICO } from '../data/epi_domestico';
import VoiceAlert from '../services/VoiceAlertService';

export default function EPIDomesticoScreen({ navigation }) {
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [selectedItem, setSelectedItem] = useState(null);

    const categories = EPI_DOMESTICO.categorias || [];
    const cenarios = EPI_DOMESTICO.cenarios_uso || [];

    const getCategoryIcon = (id) => {
        const icons = {
            'protecao_maos': 'hand-left',
            'protecao_olhos': 'eye',
            'protecao_respiratoria': 'fitness',
            'protecao_auditiva': 'ear',
            'protecao_pele': 'body',
            'protecao_pes': 'footsteps'
        };
        return icons[id] || 'shield-checkmark';
    };

    const getCategoryColor = (id) => {
        const colors = {
            'protecao_maos': '#3B82F6',
            'protecao_olhos': '#8B5CF6',
            'protecao_respiratoria': '#10B981',
            'protecao_auditiva': '#F59E0B',
            'protecao_pele': '#EC4899',
            'protecao_pes': '#6366F1'
        };
        return colors[id] || Colors.primary;
    };

    const handleCategoryPress = (category) => {
        setSelectedCategory(category);
        setSelectedItem(null);
        // Anunciar categoria
        VoiceAlert.speak(`${category.nome}. ${category.descricao || ''}`);
    };

    const handleItemPress = (item) => {
        setSelectedItem(selectedItem?.id === item.id ? null : item);
        if (selectedItem?.id !== item.id) {
            VoiceAlert.speak(`${item.nome}. ${item.uso_recomendado || item.descricao || ''}`);
        }
    };

    const renderCategoryCard = (category) => {
        const isSelected = selectedCategory?.id === category.id;
        const color = getCategoryColor(category.id);

        return (
            <TouchableOpacity
                key={category.id}
                style={[styles.categoryCard, isSelected && { borderColor: color, borderWidth: 2 }]}
                onPress={() => handleCategoryPress(category)}
                activeOpacity={0.8}
            >
                <View style={[styles.categoryIcon, { backgroundColor: color + '20' }]}>
                    <Ionicons name={getCategoryIcon(category.id)} size={28} color={color} />
                </View>
                <Text style={styles.categoryName}>{category.nome}</Text>
                <Text style={styles.categoryCount}>{category.itens?.length || 0} itens</Text>
            </TouchableOpacity>
        );
    };

    const renderItemCard = (item) => {
        const isExpanded = selectedItem?.id === item.id;
        const color = getCategoryColor(selectedCategory?.id);

        return (
            <TouchableOpacity
                key={item.id}
                style={[styles.itemCard, isExpanded && styles.itemCardExpanded]}
                onPress={() => handleItemPress(item)}
                activeOpacity={0.85}
            >
                <View style={styles.itemHeader}>
                    <View style={[styles.itemIconSmall, { backgroundColor: color + '20' }]}>
                        <Ionicons name="shield-checkmark" size={20} color={color} />
                    </View>
                    <View style={styles.itemInfo}>
                        <Text style={styles.itemName}>{item.nome}</Text>
                        {item.uso_recomendado && (
                            <Text style={styles.itemUsage} numberOfLines={isExpanded ? undefined : 1}>
                                {item.uso_recomendado}
                            </Text>
                        )}
                    </View>
                    <Ionicons
                        name={isExpanded ? 'chevron-up' : 'chevron-down'}
                        size={20}
                        color={Colors.textSecondary}
                    />
                </View>

                {isExpanded && (
                    <View style={styles.itemDetails}>
                        {item.caracteristicas && (
                            <View style={styles.detailSection}>
                                <Text style={styles.detailTitle}>Características:</Text>
                                {item.caracteristicas.map((c, i) => (
                                    <Text key={i} style={styles.detailText}>• {c}</Text>
                                ))}
                            </View>
                        )}

                        {item.dicas && (
                            <View style={styles.detailSection}>
                                <Text style={styles.detailTitle}>💡 Dicas:</Text>
                                {item.dicas.map((d, i) => (
                                    <Text key={i} style={styles.detailText}>• {d}</Text>
                                ))}
                            </View>
                        )}

                        {item.onde_comprar && (
                            <View style={styles.detailSection}>
                                <Text style={styles.detailTitle}>🛒 Onde encontrar:</Text>
                                <Text style={styles.detailText}>{item.onde_comprar}</Text>
                            </View>
                        )}
                    </View>
                )}
            </TouchableOpacity>
        );
    };

    const renderScenarioCard = (cenario) => (
        <View key={cenario.id} style={styles.scenarioCard}>
            <View style={styles.scenarioHeader}>
                <MaterialCommunityIcons
                    name={cenario.icone || 'tools'}
                    size={24}
                    color={Colors.primary}
                />
                <Text style={styles.scenarioTitle}>{cenario.nome}</Text>
            </View>
            <View style={styles.scenarioEquipments}>
                {cenario.equipamentos?.map((eq, i) => (
                    <View key={i} style={styles.equipBadge}>
                        <Text style={styles.equipText}>{eq}</Text>
                    </View>
                ))}
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#10B981" />

            {/* Header */}
            <LinearGradient
                colors={['#10B981', '#059669']}
                style={styles.header}
            >
                <View style={styles.headerTop}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Ionicons name="arrow-back" size={24} color="#FFF" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>EPIs Domésticos</Text>
                    <TouchableOpacity
                        onPress={() => VoiceAlert.speak(
                            'Equipamentos de Proteção Individual para uso doméstico. ' +
                            'Selecione uma categoria para ver os equipamentos recomendados.'
                        )}
                    >
                        <Ionicons name="volume-high" size={24} color="#FFF" />
                    </TouchableOpacity>
                </View>
                <Text style={styles.headerSubtitle}>
                    Proteção para atividades do dia a dia
                </Text>
            </LinearGradient>

            <ScrollView
                style={styles.content}
                showsVerticalScrollIndicator={false}
            >
                {/* Categorias */}
                <Text style={styles.sectionLabel}>Categorias de Proteção</Text>
                <View style={styles.categoriesGrid}>
                    {categories.map(renderCategoryCard)}
                </View>

                {/* Itens da Categoria Selecionada */}
                {selectedCategory && (
                    <View style={styles.selectedSection}>
                        <View style={styles.sectionHeader}>
                            <Text style={styles.sectionTitle}>{selectedCategory.nome}</Text>
                            <TouchableOpacity onPress={() => setSelectedCategory(null)}>
                                <Ionicons name="close-circle" size={24} color={Colors.textSecondary} />
                            </TouchableOpacity>
                        </View>

                        {selectedCategory.itens?.map(renderItemCard)}
                    </View>
                )}

                {/* Cenários de Uso */}
                <Text style={styles.sectionLabel}>Quando Usar?</Text>
                <Text style={styles.sectionSubLabel}>
                    Veja quais EPIs são recomendados para cada atividade
                </Text>

                {cenarios.map(renderScenarioCard)}

                {/* Dica Final */}
                <View style={styles.tipCard}>
                    <Ionicons name="information-circle" size={24} color="#3B82F6" />
                    <Text style={styles.tipText}>
                        Mantenha seus EPIs organizados e em bom estado. Substitua itens danificados imediatamente.
                    </Text>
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
        padding: Spacing.md,
        paddingTop: Spacing.lg,
        borderBottomLeftRadius: BorderRadius.xl,
        borderBottomRightRadius: BorderRadius.xl,
    },
    headerTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.sm,
    },
    headerTitle: {
        fontSize: Typography.sizes.xl,
        fontFamily: Typography.fontFamily.bold,
        color: '#FFF',
    },
    headerSubtitle: {
        fontSize: Typography.sizes.sm,
        color: '#D1FAE5',
        textAlign: 'center',
    },
    content: {
        flex: 1,
        padding: Spacing.md,
    },
    sectionLabel: {
        fontSize: Typography.sizes.lg,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
        marginTop: Spacing.md,
        marginBottom: Spacing.sm,
    },
    sectionSubLabel: {
        fontSize: Typography.sizes.sm,
        color: Colors.textSecondary,
        marginBottom: Spacing.md,
    },
    categoriesGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
        marginBottom: Spacing.lg,
    },
    categoryCard: {
        width: '47%',
        backgroundColor: Colors.surface,
        padding: Spacing.md,
        borderRadius: BorderRadius.lg,
        alignItems: 'center',
        ...Shadows.sm,
    },
    categoryIcon: {
        width: 56,
        height: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: Spacing.sm,
    },
    categoryName: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
        textAlign: 'center',
    },
    categoryCount: {
        fontSize: Typography.sizes.sm,
        color: Colors.textSecondary,
    },
    selectedSection: {
        marginBottom: Spacing.lg,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.sm,
    },
    sectionTitle: {
        fontSize: Typography.sizes.lg,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
    },
    itemCard: {
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.md,
        padding: Spacing.md,
        marginBottom: Spacing.sm,
        ...Shadows.sm,
    },
    itemCardExpanded: {
        borderColor: Colors.primary,
        borderWidth: 1,
    },
    itemHeader: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    itemIconSmall: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.sm,
    },
    itemInfo: {
        flex: 1,
    },
    itemName: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
    },
    itemUsage: {
        fontSize: Typography.sizes.sm,
        color: Colors.textSecondary,
    },
    itemDetails: {
        marginTop: Spacing.md,
        paddingTop: Spacing.md,
        borderTopWidth: 1,
        borderTopColor: Colors.surfaceVariant,
    },
    detailSection: {
        marginBottom: Spacing.sm,
    },
    detailTitle: {
        fontSize: Typography.sizes.sm,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
        marginBottom: 4,
    },
    detailText: {
        fontSize: Typography.sizes.sm,
        color: Colors.textSecondary,
        marginLeft: Spacing.sm,
    },
    scenarioCard: {
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.md,
        padding: Spacing.md,
        marginBottom: Spacing.sm,
        ...Shadows.sm,
    },
    scenarioHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: Spacing.sm,
        gap: 10,
    },
    scenarioTitle: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
    },
    scenarioEquipments: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    equipBadge: {
        backgroundColor: '#E0F2F1',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: BorderRadius.full,
    },
    equipText: {
        fontSize: Typography.sizes.xs,
        color: '#00897B',
        fontFamily: Typography.fontFamily.medium,
    },
    tipCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#EFF6FF',
        padding: Spacing.md,
        borderRadius: BorderRadius.md,
        marginTop: Spacing.md,
        gap: 12,
    },
    tipText: {
        flex: 1,
        fontSize: Typography.sizes.sm,
        color: '#1E40AF',
    },
});
