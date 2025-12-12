import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';

export default function AgeGroupDetailScreen({ route, navigation }) {
    const { group } = route.params;

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>{group.title}</Text>
            </View>

            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

                {/* Hero Section */}
                <View style={[styles.heroCard, { backgroundColor: group.color + '15', borderColor: group.color + '40' }]}>
                    <View style={[styles.heroIcon, { backgroundColor: group.color }]}>
                        <Ionicons name={group.icon} size={40} color="#FFF" />
                    </View>
                    <Text style={[styles.heroTitle, { color: group.color }]}>{group.title}</Text>
                    <Text style={styles.heroSubtitle}>{group.subtitle}</Text>
                    <Text style={styles.heroDesc}>{group.description}</Text>
                </View>

                {/* Risks Section */}
                {group.risks && group.risks.length > 0 && (
                    <>
                        <Text style={styles.sectionTitle}>Principais Riscos</Text>
                        <View style={styles.listContainer}>
                            {group.risks.map((risk, index) => (
                                <View key={risk.id || index} style={styles.riskCard}>
                                    <View style={[styles.riskHeader, { borderLeftColor: risk.cor || Colors.error }]}>
                                        <Ionicons name={risk.icone || "alert-circle"} size={24} color={risk.cor || Colors.error} />
                                        <Text style={styles.riskTitle}>{risk.titulo || risk.text}</Text>
                                    </View>
                                    {risk.descricao && <Text style={styles.riskDesc}>{risk.descricao}</Text>}
                                    {risk.prevencao && (
                                        <View style={styles.preventionBox}>
                                            <Text style={styles.preventionLabel}>Como Prevenir:</Text>
                                            <Text style={styles.preventionText}>{risk.prevencao}</Text>
                                        </View>
                                    )}
                                </View>
                            ))}
                        </View>
                    </>
                )}

                {/* Checklist Section */}
                {group.checklist && group.checklist.length > 0 && (
                    <>
                        <Text style={styles.sectionTitle}>Checklist de Segurança</Text>
                        <View style={styles.listContainer}>
                            {group.checklist.map((item, index) => (
                                <View key={item.id || index} style={styles.listItem}>
                                    <Ionicons name="checkbox-outline" size={20} color={Colors.success} style={{ marginRight: 12 }} />
                                    <Text style={styles.listText}>{typeof item === 'string' ? item : item.text}</Text>
                                </View>
                            ))}
                        </View>
                    </>
                )}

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
        fontSize: Typography.sizes.lg,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
    },
    content: {
        padding: Spacing.md,
        paddingBottom: Spacing.xl,
    },
    heroCard: {
        alignItems: 'center',
        padding: Spacing.xl,
        borderRadius: BorderRadius.xl,
        borderWidth: 1,
        marginBottom: Spacing.xl,
    },
    heroIcon: {
        width: 80,
        height: 80,
        borderRadius: 40,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: Spacing.md,
        ...Shadows.md,
    },
    heroTitle: {
        fontSize: Typography.sizes.xl,
        fontFamily: Typography.fontFamily.bold,
        marginBottom: 4,
    },
    heroSubtitle: {
        fontSize: Typography.sizes.md,
        color: Colors.textSecondary,
        marginBottom: 12,
        fontWeight: '600',
    },
    heroDesc: {
        fontSize: Typography.sizes.md,
        color: Colors.textPrimary,
        textAlign: 'center',
        lineHeight: 22,
    },
    sectionTitle: {
        fontSize: Typography.sizes.lg,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
        marginBottom: Spacing.md,
        marginTop: Spacing.sm,
    },
    listContainer: {
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.lg,
        padding: Spacing.md,
        ...Shadows.sm,
        marginBottom: Spacing.lg,
    },
    listItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: Colors.surfaceVariant,
    },
    bullet: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginRight: 16,
        marginLeft: 4,
    },
    listText: {
        fontSize: Typography.sizes.md,
        color: Colors.textPrimary,
        flex: 1,
    },
    riskCard: {
        marginBottom: Spacing.lg,
        borderBottomWidth: 1,
        borderBottomColor: Colors.surfaceVariant,
        paddingBottom: Spacing.md,
    },
    riskHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.sm,
        marginBottom: 4,
        paddingLeft: Spacing.sm,
        borderLeftWidth: 4,
    },
    riskTitle: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
    },
    riskDesc: {
        fontSize: Typography.sizes.sm,
        color: Colors.textSecondary,
        marginBottom: 8,
        marginTop: 4,
    },
    preventionBox: {
        backgroundColor: Colors.background,
        padding: Spacing.sm,
        borderRadius: BorderRadius.sm,
        marginTop: 4,
    },
    preventionLabel: {
        fontSize: Typography.sizes.xs,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.success,
        marginBottom: 2,
    },
    preventionText: {
        fontSize: Typography.sizes.sm,
        color: Colors.textPrimary,
    },
});


