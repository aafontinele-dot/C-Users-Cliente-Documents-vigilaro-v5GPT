/**
 * AcessoriosSegurancaScreen.js
 * Tela de Acessórios de Segurança (Baby-proof, Idosos, Pets)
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
    FlatList
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';
import { ACESSORIOS_SEGURANCA } from '../data/acessorios_seguranca';
import VoiceAlert from '../services/VoiceAlertService';

const PROFILE_TABS = [
    { id: 'bebe', label: 'Bebês', icon: 'happy', color: '#EC4899' },
    { id: 'crianca', label: 'Crianças', icon: 'bicycle', color: '#8B5CF6' },
    { id: 'idoso', label: 'Idosos', icon: 'accessibility', color: '#3B82F6' },
    { id: 'pet', label: 'Pets', icon: 'paw', color: '#F59E0B' },
];

export default function AcessoriosSegurancaScreen({ navigation }) {
    const [selectedProfile, setSelectedProfile] = useState('bebe');
    const [expandedCategory, setExpandedCategory] = useState(null);

    const categories = ACESSORIOS_SEGURANCA[selectedProfile]?.categorias || [];
    const kits = ACESSORIOS_SEGURANCA.kits_recomendados || [];

    const handleProfileChange = (profileId) => {
        setSelectedProfile(profileId);
        setExpandedCategory(null);
        const profile = PROFILE_TABS.find(p => p.id === profileId);
        VoiceAlert.speak(`Acessórios de segurança para ${profile.label}`);
    };

    const handleCategoryToggle = (categoryId) => {
        setExpandedCategory(expandedCategory === categoryId ? null : categoryId);
    };

    const renderProfileTab = (tab) => {
        const isSelected = selectedProfile === tab.id;
        return (
            <TouchableOpacity
                key={tab.id}
                style={[
                    styles.profileTab,
                    isSelected && { backgroundColor: tab.color + '20', borderColor: tab.color }
                ]}
                onPress={() => handleProfileChange(tab.id)}
            >
                <Ionicons name={tab.icon} size={24} color={isSelected ? tab.color : Colors.textSecondary} />
                <Text style={[styles.profileTabText, isSelected && { color: tab.color }]}>
                    {tab.label}
                </Text>
            </TouchableOpacity>
        );
    };

    const renderCategoryCard = (category) => {
        const isExpanded = expandedCategory === category.id;
        const profileColor = PROFILE_TABS.find(p => p.id === selectedProfile)?.color || Colors.primary;

        return (
            <View key={category.id} style={styles.categoryCard}>
                <TouchableOpacity
                    style={styles.categoryHeader}
                    onPress={() => handleCategoryToggle(category.id)}
                    activeOpacity={0.8}
                >
                    <View style={[styles.categoryIcon, { backgroundColor: profileColor + '20' }]}>
                        <Ionicons name={category.icone || 'shield'} size={24} color={profileColor} />
                    </View>
                    <View style={styles.categoryInfo}>
                        <Text style={styles.categoryName}>{category.nome}</Text>
                        <Text style={styles.categoryCount}>
                            {category.itens?.length || 0} acessórios
                        </Text>
                    </View>
                    <Ionicons
                        name={isExpanded ? 'chevron-up' : 'chevron-down'}
                        size={24}
                        color={Colors.textSecondary}
                    />
                </TouchableOpacity>

                {isExpanded && (
                    <View style={styles.itemsList}>
                        {category.itens?.map((item, index) => (
                            <View key={index} style={styles.itemCard}>
                                <View style={styles.itemHeader}>
                                    <MaterialCommunityIcons
                                        name="check-circle"
                                        size={20}
                                        color={profileColor}
                                    />
                                    <Text style={styles.itemName}>{item.nome}</Text>
                                </View>
                                {item.descricao && (
                                    <Text style={styles.itemDescription}>{item.descricao}</Text>
                                )}
                                {item.locais && (
                                    <View style={styles.locationTags}>
                                        {item.locais.map((local, i) => (
                                            <View key={i} style={styles.locationTag}>
                                                <Text style={styles.locationText}>{local}</Text>
                                            </View>
                                        ))}
                                    </View>
                                )}
                                {item.preco_estimado && (
                                    <Text style={styles.priceText}>💰 {item.preco_estimado}</Text>
                                )}
                            </View>
                        ))}
                    </View>
                )}
            </View>
        );
    };

    const renderKitCard = (kit) => {
        if (kit.perfil !== selectedProfile) return null;

        const profileColor = PROFILE_TABS.find(p => p.id === selectedProfile)?.color || Colors.primary;

        return (
            <LinearGradient
                key={kit.id}
                colors={[profileColor, profileColor + 'CC']}
                style={styles.kitCard}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
            >
                <View style={styles.kitHeader}>
                    <MaterialCommunityIcons name="gift" size={28} color="#FFF" />
                    <Text style={styles.kitTitle}>{kit.nome}</Text>
                </View>
                <Text style={styles.kitDescription}>{kit.descricao}</Text>

                <View style={styles.kitItems}>
                    <Text style={styles.kitItemsTitle}>Itens incluídos:</Text>
                    {kit.itens?.map((item, i) => (
                        <Text key={i} style={styles.kitItemText}>• {item}</Text>
                    ))}
                </View>

                {kit.preco_estimado && (
                    <View style={styles.kitPrice}>
                        <Text style={styles.kitPriceLabel}>Investimento estimado:</Text>
                        <Text style={styles.kitPriceValue}>{kit.preco_estimado}</Text>
                    </View>
                )}

                <TouchableOpacity
                    style={styles.speakButton}
                    onPress={() => {
                        VoiceAlert.speak(
                            `Kit ${kit.nome}. ${kit.descricao}. ` +
                            `Contém: ${kit.itens?.join(', ')}. ` +
                            `Investimento estimado: ${kit.preco_estimado || 'variável'}.`,
                            { rate: 0.85 }
                        );
                    }}
                >
                    <Ionicons name="volume-high" size={18} color="#FFF" />
                    <Text style={styles.speakButtonText}>Ouvir Detalhes</Text>
                </TouchableOpacity>
            </LinearGradient>
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />

            {/* Header */}
            <LinearGradient
                colors={[Colors.primary, Colors.primaryDark]}
                style={styles.header}
            >
                <View style={styles.headerTop}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Ionicons name="arrow-back" size={24} color="#FFF" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Acessórios de Segurança</Text>
                    <TouchableOpacity
                        onPress={() => VoiceAlert.speak(
                            'Acessórios de segurança para proteção da sua família. ' +
                            'Selecione um perfil para ver os itens recomendados.'
                        )}
                    >
                        <Ionicons name="volume-high" size={24} color="#FFF" />
                    </TouchableOpacity>
                </View>
                <Text style={styles.headerSubtitle}>
                    Proteção personalizada para cada perfil
                </Text>
            </LinearGradient>

            {/* Profile Tabs */}
            <View style={styles.tabsContainer}>
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.tabsContent}
                >
                    {PROFILE_TABS.map(renderProfileTab)}
                </ScrollView>
            </View>

            <ScrollView
                style={styles.content}
                showsVerticalScrollIndicator={false}
            >
                {/* Kits Recomendados */}
                {kits.filter(k => k.perfil === selectedProfile).length > 0 && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>🎁 Kits Recomendados</Text>
                        {kits.map(renderKitCard)}
                    </View>
                )}

                {/* Categorias de Acessórios */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Categorias</Text>
                    {categories.length > 0 ? (
                        categories.map(renderCategoryCard)
                    ) : (
                        <View style={styles.emptyState}>
                            <Ionicons name="construct" size={48} color={Colors.textTertiary} />
                            <Text style={styles.emptyText}>
                                Estamos preparando os acessórios para este perfil.
                            </Text>
                        </View>
                    )}
                </View>

                {/* Dica */}
                <View style={styles.tipCard}>
                    <Ionicons name="bulb" size={24} color="#F59E0B" />
                    <Text style={styles.tipText}>
                        Ao instalar acessórios de segurança, siga sempre as instruções do fabricante
                        e verifique periodicamente se estão bem fixados.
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
        color: '#E8E8E8',
        textAlign: 'center',
    },
    tabsContainer: {
        backgroundColor: Colors.surface,
        borderBottomWidth: 1,
        borderBottomColor: Colors.surfaceVariant,
    },
    tabsContent: {
        padding: Spacing.sm,
        gap: 10,
    },
    profileTab: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: Spacing.sm,
        paddingHorizontal: Spacing.md,
        borderRadius: BorderRadius.full,
        borderWidth: 1,
        borderColor: Colors.surfaceVariant,
        gap: 8,
    },
    profileTabText: {
        fontSize: Typography.sizes.sm,
        fontFamily: Typography.fontFamily.medium,
        color: Colors.textSecondary,
    },
    content: {
        flex: 1,
        padding: Spacing.md,
    },
    section: {
        marginBottom: Spacing.lg,
    },
    sectionTitle: {
        fontSize: Typography.sizes.lg,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
        marginBottom: Spacing.md,
    },
    categoryCard: {
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.lg,
        marginBottom: Spacing.sm,
        ...Shadows.sm,
        overflow: 'hidden',
    },
    categoryHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: Spacing.md,
    },
    categoryIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.md,
    },
    categoryInfo: {
        flex: 1,
    },
    categoryName: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
    },
    categoryCount: {
        fontSize: Typography.sizes.sm,
        color: Colors.textSecondary,
    },
    itemsList: {
        paddingHorizontal: Spacing.md,
        paddingBottom: Spacing.md,
    },
    itemCard: {
        backgroundColor: Colors.background,
        borderRadius: BorderRadius.md,
        padding: Spacing.md,
        marginTop: Spacing.sm,
    },
    itemHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: Spacing.xs,
    },
    itemName: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
        flex: 1,
    },
    itemDescription: {
        fontSize: Typography.sizes.sm,
        color: Colors.textSecondary,
        marginBottom: Spacing.xs,
    },
    locationTags: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 6,
        marginTop: Spacing.xs,
    },
    locationTag: {
        backgroundColor: '#E0F2F1',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: BorderRadius.full,
    },
    locationText: {
        fontSize: Typography.sizes.xs,
        color: '#00897B',
    },
    priceText: {
        fontSize: Typography.sizes.sm,
        color: Colors.textSecondary,
        marginTop: Spacing.xs,
    },
    kitCard: {
        borderRadius: BorderRadius.lg,
        padding: Spacing.md,
        marginBottom: Spacing.md,
    },
    kitHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        marginBottom: Spacing.sm,
    },
    kitTitle: {
        fontSize: Typography.sizes.lg,
        fontFamily: Typography.fontFamily.bold,
        color: '#FFF',
    },
    kitDescription: {
        fontSize: Typography.sizes.sm,
        color: 'rgba(255,255,255,0.9)',
        marginBottom: Spacing.md,
    },
    kitItems: {
        backgroundColor: 'rgba(255,255,255,0.15)',
        borderRadius: BorderRadius.md,
        padding: Spacing.sm,
        marginBottom: Spacing.md,
    },
    kitItemsTitle: {
        fontSize: Typography.sizes.sm,
        fontFamily: Typography.fontFamily.bold,
        color: '#FFF',
        marginBottom: Spacing.xs,
    },
    kitItemText: {
        fontSize: Typography.sizes.sm,
        color: '#FFF',
    },
    kitPrice: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.sm,
    },
    kitPriceLabel: {
        fontSize: Typography.sizes.sm,
        color: 'rgba(255,255,255,0.8)',
    },
    kitPriceValue: {
        fontSize: Typography.sizes.lg,
        fontFamily: Typography.fontFamily.bold,
        color: '#FFF',
    },
    speakButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(255,255,255,0.2)',
        padding: Spacing.sm,
        borderRadius: BorderRadius.md,
        gap: 8,
    },
    speakButtonText: {
        color: '#FFF',
        fontFamily: Typography.fontFamily.medium,
    },
    emptyState: {
        alignItems: 'center',
        padding: Spacing.xl,
    },
    emptyText: {
        fontSize: Typography.sizes.md,
        color: Colors.textTertiary,
        textAlign: 'center',
        marginTop: Spacing.md,
    },
    tipCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FEF3C7',
        padding: Spacing.md,
        borderRadius: BorderRadius.md,
        gap: 12,
    },
    tipText: {
        flex: 1,
        fontSize: Typography.sizes.sm,
        color: '#92400E',
    },
});
