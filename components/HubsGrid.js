/**
 * HubsGrid.js
 * Grid com os 4 Hubs principais + Cards SOS
 * Componente para usar na HomeScreen
 * Vigilaro Care V5 - Nova Arquitetura
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';

const HUBS = [
    {
        id: 'quem',
        titulo: 'QUEM',
        subtitulo: 'Proteger',
        icon: 'people',
        colors: ['#667eea', '#764ba2'],
        route: 'QuemProteger',
    },
    {
        id: 'onde',
        titulo: 'ONDE',
        subtitulo: 'Proteger',
        icon: 'home',
        colors: ['#11998e', '#38ef7d'],
        route: 'OndeProteger',
    },
    {
        id: 'oque',
        titulo: 'O QUÊ',
        subtitulo: 'Prevenir',
        icon: 'warning',
        colors: ['#F2994A', '#F2C94C'],
        route: 'RiscosMenu',
    },
    {
        id: 'como',
        titulo: 'COMO',
        subtitulo: 'Preparar',
        icon: 'construct',
        colors: ['#56ab2f', '#a8e063'],
        route: 'KitsHub',
    },
];

export default function HubsGrid() {
    const navigation = useNavigation();

    return (
        <View style={styles.container}>

            {/* Central de Segurança - 4 Hubs */}
            <Text style={styles.sectionTitle}>🛡️ Central de Segurança</Text>
            <View style={styles.hubsGrid}>
                {HUBS.map((hub) => (
                    <TouchableOpacity
                        key={hub.id}
                        style={styles.hubCard}
                        onPress={() => navigation.navigate(hub.route)}
                        activeOpacity={0.8}
                    >
                        <LinearGradient
                            colors={hub.colors}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={styles.hubGradient}
                        >
                            <View style={styles.hubIcon}>
                                <Ionicons name={hub.icon} size={28} color="#FFF" />
                            </View>
                            <Text style={styles.hubTitulo}>{hub.titulo}</Text>
                            <Text style={styles.hubSubtitulo}>{hub.subtitulo}</Text>
                        </LinearGradient>
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: Spacing.lg,
        paddingTop: Spacing.md,
    },
    sectionTitle: {
        fontSize: Typography.sizes.lg,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
        marginBottom: Spacing.sm,
    },
    sosRow: {
        flexDirection: 'row',
        gap: Spacing.md,
        marginBottom: Spacing.md,
    },
    sosCard: {
        flex: 1,
        borderRadius: BorderRadius.lg,
        overflow: 'hidden',
        ...Shadows.md,
    },
    sosGradient: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        padding: Spacing.md,
        minHeight: 70,
    },
    sosIconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    sosContent: {
        marginLeft: Spacing.sm,
        flex: 1,
    },
    sosTitle: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
        color: '#FFF',
    },
    sosSubtitle: {
        fontSize: Typography.sizes.xs,
        color: 'rgba(255,255,255,0.9)',
    },
    hubsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: Spacing.md,
    },
    hubCard: {
        width: '47.5%',
        aspectRatio: 1.2,
        borderRadius: BorderRadius.xl,
        overflow: 'hidden',
        ...Shadows.md,
    },
    hubGradient: {
        flex: 1,
        padding: Spacing.lg,
        justifyContent: 'center',
        alignItems: 'center',
    },
    hubIcon: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: Spacing.sm,
    },
    hubTitulo: {
        fontSize: Typography.sizes.lg,
        fontFamily: Typography.fontFamily.bold,
        color: '#FFF',
        textAlign: 'center',
    },
    hubSubtitulo: {
        fontSize: Typography.sizes.sm,
        color: 'rgba(255,255,255,0.9)',
        textAlign: 'center',
    },
    emergencyRow: {
        flexDirection: 'row',
        gap: Spacing.sm,
        marginBottom: Spacing.md,
    },
    emergencyButton: {
        flex: 1,
        paddingVertical: Spacing.md,
        borderRadius: BorderRadius.md,
        alignItems: 'center',
        ...Shadows.sm,
    },
    emergencyNumber: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#FFF',
        marginTop: 4,
    },
    emergencyLabel: {
        fontSize: 11,
        color: 'rgba(255,255,255,0.9)',
    },
    // Primeiros Socorros Card
    firstAidCard: {
        marginTop: Spacing.md,
        borderRadius: BorderRadius.lg,
        overflow: 'hidden',
        ...Shadows.md,
    },
    firstAidGradient: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: Spacing.md,
    },
    firstAidIcon: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    firstAidContent: {
        flex: 1,
        marginLeft: Spacing.md,
    },
    firstAidTitle: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
        color: '#FFF',
    },
    firstAidSubtitle: {
        fontSize: Typography.sizes.xs,
        color: 'rgba(255,255,255,0.9)',
    },
    firstAidBadge: {
        backgroundColor: 'rgba(255,255,255,0.2)',
        paddingHorizontal: Spacing.sm,
        paddingVertical: 4,
        borderRadius: BorderRadius.round,
    },
    firstAidBadgeText: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#FFF',
    },
});
