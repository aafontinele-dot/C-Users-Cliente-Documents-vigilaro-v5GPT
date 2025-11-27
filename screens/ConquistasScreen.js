/**
 * ConquistasScreen.js
 * Galeria de conquistas e progresso do usuário
 * Vigilaro Care V5
 */

import React, { useState, useCallback } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    StatusBar,
    Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';
import { GamificationService } from '../services/GamificationService';

export default function ConquistasScreen({ navigation }) {
    const [status, setStatus] = useState(null);
    const [allBadges, setAllBadges] = useState([]);

    useFocusEffect(
        useCallback(() => {
            loadData();
        }, [])
    );

    const loadData = async () => {
        const s = await GamificationService.getStatus();
        setStatus(s);
        setAllBadges(GamificationService.getAllBadges());
    };

    if (!status) return null;

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Minhas Conquistas</Text>
                <View style={{ width: 24 }} />
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                {/* Level Card Principal */}
                <View style={styles.levelCard}>
                    <View style={[styles.iconContainer, { backgroundColor: status.level.cor }]}>
                        <Ionicons name={status.level.icon} size={40} color="#FFF" />
                    </View>
                    <Text style={styles.levelName}>Nível {status.level.nome}</Text>
                    <Text style={styles.xpText}>{status.xp} XP Total</Text>

                    {status.nextLevel && (
                        <View style={styles.progressContainer}>
                            <View style={styles.progressBarBackground}>
                                <View style={[styles.progressBarFill, { width: `${status.progress * 100}%`, backgroundColor: status.level.cor }]} />
                            </View>
                            <Text style={styles.nextLevelText}>
                                Faltam {status.nextLevel.minXp - status.xp} XP para {status.nextLevel.nome}
                            </Text>
                        </View>
                    )}
                </View>

                {/* Galeria de Badges */}
                <Text style={styles.sectionTitle}>Medalhas</Text>
                <View style={styles.badgesGrid}>
                    {allBadges.map((badge) => {
                        const unlocked = status.badges.includes(badge.id);
                        return (
                            <View key={badge.id} style={[styles.badgeCard, !unlocked && styles.badgeLocked]}>
                                <View style={[styles.badgeIcon, { backgroundColor: unlocked ? Colors.primary + '20' : '#E5E7EB' }]}>
                                    <Ionicons
                                        name={badge.icon}
                                        size={32}
                                        color={unlocked ? Colors.primary : '#9CA3AF'}
                                    />
                                    {unlocked && (
                                        <View style={styles.checkBadge}>
                                            <Ionicons name="checkmark" size={10} color="#FFF" />
                                        </View>
                                    )}
                                </View>
                                <Text style={[styles.badgeName, !unlocked && { color: '#9CA3AF' }]}>{badge.nome}</Text>
                                <Text style={styles.badgeDesc}>{badge.desc}</Text>
                                <Text style={styles.badgeXp}>+{badge.xp} XP</Text>
                            </View>
                        );
                    })}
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
        justifyContent: 'space-between',
        padding: Spacing.md,
        backgroundColor: Colors.surface,
        borderBottomWidth: 1,
        borderBottomColor: Colors.surfaceVariant,
    },
    headerTitle: {
        fontSize: Typography.sizes.lg,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
    },
    content: {
        padding: Spacing.md,
    },
    levelCard: {
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.lg,
        padding: Spacing.xl,
        alignItems: 'center',
        marginBottom: Spacing.xl,
        ...Shadows.md,
    },
    iconContainer: {
        width: 80,
        height: 80,
        borderRadius: 40,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: Spacing.md,
        ...Shadows.sm,
    },
    levelName: {
        fontSize: 24,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
        marginBottom: 4,
    },
    xpText: {
        fontSize: Typography.sizes.md,
        color: Colors.textSecondary,
        marginBottom: Spacing.lg,
    },
    progressContainer: {
        width: '100%',
    },
    progressBarBackground: {
        height: 8,
        backgroundColor: Colors.surfaceVariant,
        borderRadius: 4,
        marginBottom: 8,
        overflow: 'hidden',
    },
    progressBarFill: {
        height: '100%',
        borderRadius: 4,
    },
    nextLevelText: {
        fontSize: Typography.sizes.xs,
        color: Colors.textTertiary,
        textAlign: 'center',
    },
    sectionTitle: {
        fontSize: Typography.sizes.lg,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
        marginBottom: Spacing.md,
    },
    badgesGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
    },
    badgeCard: {
        width: '48%',
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.md,
        padding: Spacing.md,
        alignItems: 'center',
        ...Shadows.sm,
    },
    badgeLocked: {
        opacity: 0.7,
        backgroundColor: '#F9FAFB',
        elevation: 0,
    },
    badgeIcon: {
        width: 56,
        height: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
    },
    checkBadge: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        backgroundColor: Colors.success,
        width: 16,
        height: 16,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#FFF',
    },
    badgeName: {
        fontSize: Typography.sizes.sm,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
        marginBottom: 2,
        textAlign: 'center',
    },
    badgeDesc: {
        fontSize: Typography.sizes.xs,
        color: Colors.textSecondary,
        textAlign: 'center',
        marginBottom: 4,
    },
    badgeXp: {
        fontSize: 10,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.primary,
    },
});
