import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    StatusBar,
    Animated,
    LayoutAnimation,
    Platform,
    UIManager
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';
import { eletrodomesticosSeguranca } from '../data/eletrodomesticos_seguranca';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function EletrodomesticosScreen({ navigation }) {
    const [expandedId, setExpandedId] = useState(null);

    const toggleExpand = (id) => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setExpandedId(expandedId === id ? null : id);
    };

    const renderDeviceCard = (device) => {
        const isExpanded = expandedId === device.id;

        return (
            <TouchableOpacity
                key={device.id}
                style={[styles.card, isExpanded && styles.cardExpanded]}
                onPress={() => toggleExpand(device.id)}
                activeOpacity={0.9}
            >
                <View style={styles.cardHeader}>
                    <View style={styles.iconContainer}>
                        <Ionicons
                            name={getIconForDevice(device.id)}
                            size={24}
                            color={Colors.primary}
                        />
                    </View>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.cardTitle}>{device.nome}</Text>
                        <View style={styles.badgesRow}>
                            {device.travas && (
                                <View style={styles.badgeLock}>
                                    <Ionicons name="lock-closed" size={12} color="#FFF" style={{ marginRight: 4 }} />
                                    <Text style={styles.badgeLockText}>Requer Trava</Text>
                                </View>
                            )}
                            {device.riscos.slice(0, 2).map((risco, index) => (
                                <View key={index} style={styles.badgeRisk}>
                                    <Text style={styles.badgeRiskText}>{risco}</Text>
                                </View>
                            ))}
                        </View>
                    </View>
                    <Ionicons
                        name={isExpanded ? "chevron-up" : "chevron-down"}
                        size={24}
                        color={Colors.textTertiary}
                    />
                </View>

                {isExpanded && (
                    <View style={styles.cardContent}>
                        <Text style={styles.description}>{device.descricao}</Text>

                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>⚠️ Riscos Principais</Text>
                            <View style={styles.tagsContainer}>
                                {device.riscos.map((risco, idx) => (
                                    <View key={idx} style={styles.riskTag}>
                                        <Ionicons name="warning-outline" size={14} color={Colors.error} style={{ marginRight: 4 }} />
                                        <Text style={styles.riskTagText}>{risco}</Text>
                                    </View>
                                ))}
                            </View>
                        </View>

                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>🛡️ Prevenção</Text>
                            {device.prevencao.map((item, idx) => (
                                <View key={idx} style={styles.checkItem}>
                                    <Ionicons name="checkmark-circle" size={18} color={Colors.success} style={{ marginRight: 8, marginTop: 2 }} />
                                    <Text style={styles.checkText}>{item}</Text>
                                </View>
                            ))}
                        </View>
                    </View>
                )}
            </TouchableOpacity>
        );
    };

    const getIconForDevice = (id) => {
        const map = {
            'microondas': 'restaurant',
            'processadores': 'nutrition',
            'fogao': 'flame',
            'aquecedor': 'thermometer',
            'ventilador': 'snow',
            'ferro': 'shirt',
            'secador': 'water',
            'geladeira': 'cube'
        };
        return map[id] || 'hardware-chip';
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />

            {/* Header */}
            <LinearGradient
                colors={[Colors.primary, Colors.primaryGradientEnd]}
                style={styles.header}
            >
                <View style={styles.headerTop}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                        <Ionicons name="arrow-back" size={24} color="#FFF" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Eletrodomésticos</Text>
                    <View style={{ width: 24 }} />
                </View>
                <Text style={styles.headerSubtitle}>
                    Guia de segurança para equipamentos domésticos.
                </Text>
            </LinearGradient>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                {eletrodomesticosSeguranca.map((categoria) => (
                    <View key={categoria.id} style={styles.categorySection}>
                        <View style={styles.categoryHeader}>
                            <Text style={styles.categoryEmoji}>{categoria.emoji}</Text>
                            <Text style={styles.categoryTitle}>{categoria.categoria}</Text>
                        </View>
                        {categoria.dispositivos.map(renderDeviceCard)}
                    </View>
                ))}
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
        paddingTop: Spacing.sm,
        paddingBottom: Spacing.xl,
        borderBottomLeftRadius: BorderRadius.xl,
        borderBottomRightRadius: BorderRadius.xl,
    },
    headerTop: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: Spacing.sm,
    },
    headerTitle: {
        fontSize: Typography.sizes.xl,
        fontFamily: Typography.fontFamily.bold,
        color: '#FFF',
    },
    headerSubtitle: {
        fontSize: Typography.sizes.md,
        color: 'rgba(255,255,255,0.9)',
        textAlign: 'center',
    },
    scrollContent: {
        padding: Spacing.md,
    },
    categorySection: {
        marginBottom: Spacing.lg,
    },
    categoryHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: Spacing.md,
        paddingHorizontal: Spacing.xs,
    },
    categoryEmoji: {
        fontSize: 24,
        marginRight: Spacing.sm,
    },
    categoryTitle: {
        fontSize: Typography.sizes.lg,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
    },
    card: {
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.md,
        marginBottom: Spacing.md,
        ...Shadows.sm,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'transparent',
    },
    cardExpanded: {
        borderColor: Colors.primary,
        ...Shadows.md,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: Spacing.md,
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: Colors.primaryLight,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.md,
    },
    cardTitle: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.semibold,
        color: Colors.textPrimary,
        marginBottom: 4,
    },
    badgesRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 6,
    },
    badgeLock: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.error,
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: BorderRadius.sm,
    },
    badgeLockText: {
        color: '#FFF',
        fontSize: 12,
        fontFamily: Typography.fontFamily.bold,
    },
    badgeRisk: {
        backgroundColor: Colors.surfaceVariant,
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: BorderRadius.sm,
    },
    badgeRiskText: {
        color: Colors.textSecondary,
        fontSize: 12,
        fontFamily: Typography.fontFamily.medium,
    },
    cardContent: {
        padding: Spacing.md,
        paddingTop: 0,
        backgroundColor: Colors.surface,
    },
    description: {
        fontSize: Typography.sizes.sm,
        color: Colors.textSecondary,
        marginBottom: Spacing.md,
        lineHeight: 20,
    },
    section: {
        marginTop: Spacing.sm,
    },
    sectionTitle: {
        fontSize: Typography.sizes.sm,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
        marginBottom: Spacing.sm,
    },
    tagsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        marginBottom: Spacing.md,
    },
    riskTag: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFF0F0',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: BorderRadius.sm,
        borderWidth: 1,
        borderColor: '#FFD0D0',
    },
    riskTagText: {
        color: Colors.error,
        fontSize: 14,
        fontFamily: Typography.fontFamily.medium,
    },
    checkItem: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 8,
    },
    checkText: {
        flex: 1,
        fontSize: Typography.sizes.sm,
        color: Colors.textPrimary,
        lineHeight: 20,
    },
});




