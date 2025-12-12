/**
 * HubsGridDark.js
 * Grid Premium Dark Mode - Estilo do Mockup
 * Vigilaro Care V5 - Premium UI
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { DarkColors, Spacing, Typography, BorderRadius } from '../utils/Theme';

const D = DarkColors;

export default function HubsGridDark() {
    const navigation = useNavigation();

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor={D.background} />

            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.logo}>VIGILARO</Text>
                <TouchableOpacity
                    style={styles.profileButton}
                    onPress={() => navigation.navigate('Profile')}
                >
                    <Ionicons name="person-circle" size={32} color={D.textSecondary} />
                </TouchableOpacity>
            </View>

            {/* Emergência Quick Access */}
            <Text style={styles.sectionTitle}>Emergência Quick Access</Text>
            <View style={styles.sosRow}>
                {/* SOS Família */}
                <TouchableOpacity
                    style={styles.sosCard}
                    onPress={() => navigation.navigate('SOSFamilia')}
                    activeOpacity={0.8}
                >
                    <LinearGradient
                        colors={['#DC2626', '#991B1B']}
                        style={styles.sosGradient}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                    >
                        <View style={styles.sosIconBadge}>
                            <Text style={styles.sosIconText}>SOS</Text>
                        </View>
                        <View style={styles.sosContent}>
                            <View style={styles.sosIconRow}>
                                <Ionicons name="people" size={20} color="#FFF" />
                            </View>
                            <Text style={styles.sosTitle}>SOS Família</Text>
                            <Text style={styles.sosSubtitle}>Emergência para pessoas</Text>
                        </View>
                    </LinearGradient>
                </TouchableOpacity>

                {/* SOS Pets */}
                <TouchableOpacity
                    style={styles.sosCard}
                    onPress={() => navigation.navigate('SOSPets')}
                    activeOpacity={0.8}
                >
                    <LinearGradient
                        colors={['#EA580C', '#9A3412']}
                        style={styles.sosGradient}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                    >
                        <View style={[styles.sosIconBadge, { backgroundColor: '#FED7AA' }]}>
                            <Ionicons name="paw" size={16} color="#EA580C" />
                        </View>
                        <View style={styles.sosContent}>
                            <View style={styles.sosIconRow}>
                                <Ionicons name="paw" size={20} color="#FFF" />
                            </View>
                            <Text style={styles.sosTitle}>SOS Pets</Text>
                            <Text style={styles.sosSubtitle}>Emergência para animais</Text>
                        </View>
                    </LinearGradient>
                </TouchableOpacity>
            </View>

            {/* Alertas Prioritários */}
            <Text style={styles.sectionTitle}>Alertas Prioritários</Text>
            <TouchableOpacity
                style={styles.alertCard}
                onPress={() => navigation.navigate('AlertasSazonais')}
            >
                <View style={styles.alertIcon}>
                    <Ionicons name="warning" size={20} color="#000" />
                </View>
                <View style={styles.alertContent}>
                    <Text style={styles.alertTitle}>Bebê + Escadas: Verifique portões</Text>
                    <Text style={styles.alertSubtitle}>Alerta ativo desde 10:45</Text>
                </View>
            </TouchableOpacity>

            {/* Central de Segurança - 4 Hubs */}
            <Text style={styles.sectionTitle}>Central de Segurança</Text>
            <View style={styles.hubsGrid}>
                {/* QUEM */}
                <TouchableOpacity
                    style={styles.hubCard}
                    onPress={() => navigation.navigate('QuemProteger')}
                    activeOpacity={0.8}
                >
                    <LinearGradient
                        colors={['#7C3AED', '#5B21B6']}
                        style={styles.hubGradient}
                    >
                        <View style={styles.hubHeader}>
                            <Ionicons name="people" size={20} color="#FFF" />
                        </View>
                        <Text style={styles.hubTitle}>QUEM</Text>
                        <Text style={styles.hubSubtitle}>Proteger</Text>
                    </LinearGradient>
                </TouchableOpacity>

                {/* ONDE */}
                <TouchableOpacity
                    style={styles.hubCard}
                    onPress={() => navigation.navigate('OndeProteger')}
                    activeOpacity={0.8}
                >
                    <LinearGradient
                        colors={['#059669', '#047857']}
                        style={styles.hubGradient}
                    >
                        <View style={styles.hubHeader}>
                            <Ionicons name="home" size={20} color="#FFF" />
                        </View>
                        <Text style={styles.hubTitle}>ONDE</Text>
                        <Text style={styles.hubSubtitle}>Proteger</Text>
                    </LinearGradient>
                </TouchableOpacity>

                {/* O QUÊ */}
                <TouchableOpacity
                    style={styles.hubCard}
                    onPress={() => navigation.navigate('RiscosMenu')}
                    activeOpacity={0.8}
                >
                    <LinearGradient
                        colors={['#D97706', '#B45309']}
                        style={styles.hubGradient}
                    >
                        <View style={styles.hubHeader}>
                            <Ionicons name="warning" size={20} color="#FFF" />
                        </View>
                        <Text style={styles.hubTitle}>O QUÊ</Text>
                        <Text style={styles.hubSubtitle}>Prevenir</Text>
                    </LinearGradient>
                </TouchableOpacity>

                {/* COMO */}
                <TouchableOpacity
                    style={styles.hubCard}
                    onPress={() => navigation.navigate('KitsHub')}
                    activeOpacity={0.8}
                >
                    <LinearGradient
                        colors={['#10B981', '#059669']}
                        style={styles.hubGradient}
                    >
                        <View style={styles.hubHeader}>
                            <Ionicons name="construct" size={20} color="#FFF" />
                        </View>
                        <Text style={styles.hubTitle}>COMO</Text>
                        <Text style={styles.hubSubtitle}>Preparar</Text>
                    </LinearGradient>
                </TouchableOpacity>
            </View>

            {/* Acesso Rápido */}
            <Text style={styles.sectionTitle}>Acesso Rápido</Text>
            <View style={styles.quickAccessRow}>
                <TouchableOpacity
                    style={styles.quickButton}
                    onPress={() => navigation.navigate('Scanner')}
                >
                    <Ionicons name="scan" size={20} color={D.textPrimary} />
                    <Text style={styles.quickLabel}>Scanner</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.quickButton}
                    onPress={() => navigation.navigate('ChatScreen')}
                >
                    <Ionicons name="chatbubbles" size={20} color={D.textPrimary} />
                    <Text style={styles.quickLabel}>Chat</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.quickButton}
                    onPress={() => navigation.navigate('KitsHub')}
                >
                    <Ionicons name="medkit" size={20} color={D.textPrimary} />
                    <Text style={styles.quickLabel}>Kits</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: D.background,
        padding: Spacing.lg,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.lg,
    },
    logo: {
        fontSize: 22,
        fontWeight: 'bold',
        color: D.textPrimary,
        letterSpacing: 2,
    },
    profileButton: {
        padding: 4,
    },
    sectionTitle: {
        fontSize: Typography.sizes.sm,
        fontWeight: '600',
        color: D.textSecondary,
        marginBottom: Spacing.sm,
        marginTop: Spacing.md,
    },
    // SOS Cards
    sosRow: {
        flexDirection: 'row',
        gap: Spacing.md,
    },
    sosCard: {
        flex: 1,
        borderRadius: BorderRadius.lg,
        overflow: 'hidden',
    },
    sosGradient: {
        padding: Spacing.md,
        minHeight: 100,
        position: 'relative',
    },
    sosIconBadge: {
        position: 'absolute',
        top: Spacing.sm,
        left: Spacing.sm,
        backgroundColor: '#FCA5A5',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: BorderRadius.sm,
    },
    sosIconText: {
        fontSize: 10,
        fontWeight: 'bold',
        color: '#7F1D1D',
    },
    sosContent: {
        marginTop: 28,
    },
    sosIconRow: {
        marginBottom: 4,
    },
    sosTitle: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
        color: '#FFF',
    },
    sosSubtitle: {
        fontSize: Typography.sizes.xs,
        color: 'rgba(255,255,255,0.8)',
    },
    // Alert Card
    alertCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FBBF24',
        padding: Spacing.md,
        borderRadius: BorderRadius.lg,
    },
    alertIcon: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: 'rgba(0,0,0,0.1)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    alertContent: {
        marginLeft: Spacing.md,
        flex: 1,
    },
    alertTitle: {
        fontSize: Typography.sizes.sm,
        fontWeight: 'bold',
        color: '#000',
    },
    alertSubtitle: {
        fontSize: Typography.sizes.xs,
        color: 'rgba(0,0,0,0.6)',
    },
    // Hub Grid
    hubsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: Spacing.md,
    },
    hubCard: {
        width: '47%',
        borderRadius: BorderRadius.xl,
        overflow: 'hidden',
    },
    hubGradient: {
        padding: Spacing.lg,
        alignItems: 'center',
        minHeight: 100,
    },
    hubHeader: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: Spacing.sm,
    },
    hubTitle: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
        color: '#FFF',
    },
    hubSubtitle: {
        fontSize: Typography.sizes.xs,
        color: 'rgba(255,255,255,0.8)',
    },
    // Quick Access
    quickAccessRow: {
        flexDirection: 'row',
        gap: Spacing.md,
    },
    quickButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: D.surface,
        padding: Spacing.md,
        borderRadius: BorderRadius.lg,
        gap: 8,
    },
    quickLabel: {
        fontSize: Typography.sizes.sm,
        color: D.textPrimary,
        fontWeight: '500',
    },
});
