import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';

export default function KitsHubScreen({ navigation }) {
    // Categorias de Kits
    const categorias = [
        {
            id: 'saude',
            titulo: '🩹 Saúde',
            descricao: 'Primeiros socorros e cuidados médicos',
            kits: [
                {
                    id: 'first_aid',
                    title: 'Primeiros Socorros',
                    subtitle: 'Curativos e medicamentos básicos',
                    icon: 'medkit',
                    color: '#F44336',
                    bg: '#FFEBEE',
                    route: 'KitPrimeirosSocorros'
                },
                {
                    id: 'remedios',
                    title: 'Farmacinha',
                    subtitle: 'Medicamentos essenciais',
                    icon: 'fitness',
                    color: '#E91E63',
                    bg: '#FCE4EC',
                    route: 'KitRemedios'
                }
            ]
        },
        {
            id: 'manutencao',
            titulo: '🔧 Manutenção',
            descricao: 'Ferramentas e proteção para trabalhos',
            kits: [
                {
                    id: 'tools',
                    title: 'Ferramentas Básicas',
                    subtitle: 'Ferramentas para casa',
                    icon: 'construct',
                    color: '#2196F3',
                    bg: '#E3F2FD',
                    route: 'KitFerramentas'
                },
                {
                    id: 'epis',
                    title: 'EPIs Domésticos',
                    subtitle: 'Proteção para atividades',
                    icon: 'shield-checkmark',
                    color: '#FF9800',
                    bg: '#FFF3E0',
                    route: 'KitEPIs'
                }
            ]
        },
        {
            id: 'emergencia',
            titulo: '🆘 Emergência',
            descricao: 'Preparação para situações críticas',
            kits: [
                {
                    id: 'emergency_72h',
                    title: 'Kit 72 Horas',
                    subtitle: 'Sobrevivência e essenciais',
                    icon: 'briefcase',
                    color: '#9C27B0',
                    bg: '#F3E5F5',
                    route: 'KitEmergencia'
                }
            ]
        }
    ];

    const renderKit = (kit) => (
        <TouchableOpacity
            key={kit.id}
            style={[styles.card, { backgroundColor: kit.bg }]}
            onPress={() => navigation.navigate(kit.route)}
            activeOpacity={0.7}
        >
            <View style={[styles.iconContainer, { backgroundColor: '#FFF' }]}>
                <Ionicons name={kit.icon} size={28} color={kit.color} />
            </View>
            <View style={styles.cardContent}>
                <Text style={styles.cardTitle}>{kit.title}</Text>
                <Text style={styles.cardSubtitle}>{kit.subtitle}</Text>
            </View>
            <Ionicons name="chevron-forward" size={24} color={kit.color} style={{ opacity: 0.5 }} />
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
                <View>
                    <Text style={styles.headerTitle}>Central de Kits</Text>
                    <Text style={styles.headerSubtitle}>Seus recursos organizados</Text>
                </View>
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.introBox}>
                    <Ionicons name="cube-outline" size={24} color={Colors.primary} style={{ marginRight: 12 }} />
                    <Text style={styles.introText}>
                        Mantenha seus kits organizados e revisados trimestralmente para garantir a segurança da família.
                    </Text>
                </View>

                {categorias.map((categoria) => (
                    <View key={categoria.id} style={styles.categorySection}>
                        <Text style={styles.categoryTitle}>{categoria.titulo}</Text>
                        <Text style={styles.categoryDesc}>{categoria.descricao}</Text>
                        <View style={styles.kitsGrid}>
                            {categoria.kits.map(renderKit)}
                        </View>
                    </View>
                ))}

                {/* Dica de revisão */}
                <View style={styles.tipBox}>
                    <Ionicons name="time-outline" size={20} color="#FF9800" />
                    <Text style={styles.tipText}>
                        Revise seus kits a cada 3 meses para garantir que tudo está em ordem.
                    </Text>
                </View>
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
        paddingBottom: 40,
    },
    introBox: {
        flexDirection: 'row',
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.md,
        padding: Spacing.md,
        marginBottom: Spacing.lg,
        alignItems: 'center',
        ...Shadows.sm,
    },
    introText: {
        flex: 1,
        fontSize: Typography.sizes.sm,
        color: Colors.textSecondary,
        lineHeight: 20,
    },
    categorySection: {
        marginBottom: Spacing.xl,
    },
    categoryTitle: {
        fontSize: Typography.sizes.lg,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
        marginBottom: 4,
    },
    categoryDesc: {
        fontSize: Typography.sizes.sm,
        color: Colors.textSecondary,
        marginBottom: Spacing.md,
    },
    kitsGrid: {
        gap: Spacing.md,
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: Spacing.lg,
        borderRadius: BorderRadius.lg,
        ...Shadows.sm,
    },
    iconContainer: {
        width: 52,
        height: 52,
        borderRadius: 26,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.md,
    },
    cardContent: {
        flex: 1,
    },
    cardTitle: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
        marginBottom: 4,
    },
    cardSubtitle: {
        fontSize: Typography.sizes.sm,
        color: Colors.textSecondary,
    },
    tipBox: {
        flexDirection: 'row',
        backgroundColor: '#FFF8E1',
        borderRadius: BorderRadius.md,
        padding: Spacing.md,
        alignItems: 'center',
        borderLeftWidth: 4,
        borderLeftColor: '#FF9800',
        gap: Spacing.sm,
    },
    tipText: {
        flex: 1,
        fontSize: Typography.sizes.sm,
        color: '#E65100',
        lineHeight: 20,
    },
});
