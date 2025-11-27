import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';

export default function SafetyInsightsCard() {
    // Mock data for the last 7 days (Mon-Sun)
    const weeklyData = [
        { day: 'S', value: 30 },
        { day: 'T', value: 50 },
        { day: 'Q', value: 20 },
        { day: 'Q', value: 80 },
        { day: 'S', value: 60 },
        { day: 'S', value: 40 },
        { day: 'D', value: 90 },
    ];

    const maxVal = 100;

    return (
        <View style={styles.container}>
            <View style={styles.headerRow}>
                <View>
                    <Text style={styles.title}>Sua Atividade</Text>
                    <Text style={styles.subtitle}>Últimos 7 dias</Text>
                </View>
                <View style={styles.streakBadge}>
                    <Ionicons name="flame" size={16} color="#F59E0B" />
                    <Text style={styles.streakText}>5 Dias Seguros</Text>
                </View>
            </View>

            <View style={styles.chartContainer}>
                {weeklyData.map((item, index) => (
                    <View key={index} style={styles.barColumn}>
                        <View style={styles.barTrack}>
                            <View
                                style={[
                                    styles.barFill,
                                    { height: `${item.value}%`, backgroundColor: item.value > 70 ? Colors.primary : Colors.primary + '80' }
                                ]}
                            />
                        </View>
                        <Text style={styles.dayLabel}>{item.day}</Text>
                    </View>
                ))}
            </View>

            <View style={styles.footer}>
                <View style={styles.statItem}>
                    <Text style={styles.statValue}>12</Text>
                    <Text style={styles.statLabel}>Verificações</Text>
                </View>
                <View style={styles.divider} />
                <View style={styles.statItem}>
                    <Text style={styles.statValue}>3</Text>
                    <Text style={styles.statLabel}>Guias Lidos</Text>
                </View>
                <View style={styles.divider} />
                <View style={styles.statItem}>
                    <Text style={styles.statValue}>0</Text>
                    <Text style={styles.statLabel}>Incidentes</Text>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#FFFFFF',
        borderRadius: BorderRadius.xl,
        padding: Spacing.lg,
        marginBottom: Spacing.lg,
        ...Shadows.sm,
        borderWidth: 1,
        borderColor: '#F3F4F6',
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: Spacing.lg,
    },
    title: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
    },
    subtitle: {
        fontSize: Typography.sizes.xs,
        color: Colors.textSecondary,
    },
    streakBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFBEB',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: BorderRadius.full,
        gap: 4,
        borderWidth: 1,
        borderColor: '#FEF3C7',
    },
    streakText: {
        fontSize: 10,
        fontWeight: 'bold',
        color: '#B45309',
    },
    chartContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        height: 100,
        marginBottom: Spacing.lg,
    },
    barColumn: {
        alignItems: 'center',
        gap: 8,
        flex: 1,
    },
    barTrack: {
        width: 8,
        height: '100%',
        backgroundColor: '#F3F4F6',
        borderRadius: 4,
        justifyContent: 'flex-end',
        overflow: 'hidden',
    },
    barFill: {
        width: '100%',
        borderRadius: 4,
    },
    dayLabel: {
        fontSize: 10,
        color: Colors.textSecondary,
        fontFamily: Typography.fontFamily.medium,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: Spacing.md,
        borderTopWidth: 1,
        borderTopColor: '#F3F4F6',
    },
    statItem: {
        alignItems: 'center',
        flex: 1,
    },
    statValue: {
        fontSize: Typography.sizes.lg,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
    },
    statLabel: {
        fontSize: 10,
        color: Colors.textSecondary,
        textTransform: 'uppercase',
    },
    divider: {
        width: 1,
        height: 24,
        backgroundColor: '#E5E7EB',
    },
});
