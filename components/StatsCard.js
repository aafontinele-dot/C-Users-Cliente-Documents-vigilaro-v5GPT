import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';

export default function StatsCard({
    icon,
    title,
    value,
    subtitle,
    iconColor = Colors.primary,
    valueColor = Colors.textPrimary
}) {
    return (
        <View style={styles.card}>
            <View style={styles.header}>
                <Ionicons name={icon} size={24} color={iconColor} />
                <Text style={[styles.value, { color: valueColor }]}>{value}</Text>
            </View>

            <View style={styles.content}>
                <Text style={styles.title}>{title}</Text>
                <Text style={styles.subtitle}>{subtitle}</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.lg,
        padding: Spacing.md,
        flex: 1,
        minHeight: 110,
        margin: Spacing.xs,
        ...Shadows.sm,
        borderWidth: 1,
        borderColor: Colors.surfaceVariant,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: Spacing.sm,
    },
    value: {
        fontSize: Typography.sizes.xl,
        fontFamily: Typography.fontFamily.bold,
    },
    content: {
        justifyContent: 'flex-end',
        flex: 1,
    },
    title: {
        fontSize: Typography.sizes.sm,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
        marginBottom: 2,
    },
    subtitle: {
        fontSize: 10,
        fontFamily: Typography.fontFamily.regular,
        color: Colors.textTertiary,
    },
});
