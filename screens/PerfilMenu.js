import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';
import GamificationService from '../services/GamificationService';

export default function PerfilMenu({ navigation }) {
  const [userLevel, setUserLevel] = useState(1);
  const [currentXp, setCurrentXp] = useState(0);
  const [nextLevelXp, setNextLevelXp] = useState(100);
  const [badges, setBadges] = useState([]);

  useFocusEffect(
    useCallback(() => {
      loadGamificationData();
    }, [])
  );

  const loadGamificationData = async () => {
    const progress = await GamificationService.getProgress();
    setUserLevel(progress.level);
    setCurrentXp(progress.currentXp);
    setNextLevelXp(progress.nextLevelXp);

    // Mock badges for now if service doesn't return them fully
    // In a real app, we'd fetch unlocked badges
    setBadges([
      { id: 1, name: 'Iniciante', icon: 'ribbon', unlocked: true },
      { id: 2, name: 'Guardião', icon: 'shield-checkmark', unlocked: progress.level >= 2 },
      { id: 3, name: 'Expert', icon: 'trophy', unlocked: progress.level >= 5 },
      { id: 4, name: 'Mestre', icon: 'star', unlocked: progress.level >= 10 },
    ]);
  };

  const getLevelTitle = (level) => {
    if (level < 3) return "Iniciante em Segurança";
    if (level < 6) return "Guardião da Família";
    if (level < 10) return "Especialista em Prevenção";
    return "Mestre da Segurança";
  };

  const progressPercent = Math.min((currentXp / nextLevelXp) * 100, 100);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Meu Perfil</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>

        {/* Level & XP Card */}
        <View style={styles.levelCard}>
          <View style={styles.levelHeader}>
            <View style={styles.levelIconContainer}>
              <Ionicons name="medal" size={32} color="#FFF" />
            </View>
            <View>
              <Text style={styles.levelLabel}>Nível {userLevel}</Text>
              <Text style={styles.levelTitle}>{getLevelTitle(userLevel)}</Text>
            </View>
          </View>

          <View style={styles.xpContainer}>
            <View style={styles.xpBarBg}>
              <View style={[styles.xpBarFill, { width: `${progressPercent}%` }]} />
            </View>
            <Text style={styles.xpText}>{currentXp} / {nextLevelXp} XP</Text>
          </View>
        </View>

        {/* Badges Section */}
        <Text style={styles.sectionTitle}>Conquistas</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.badgesScroll}>
          {badges.map((badge) => (
            <View key={badge.id} style={[styles.badgeCard, !badge.unlocked && styles.badgeLocked]}>
              <View style={[styles.badgeIcon, !badge.unlocked && styles.badgeIconLocked]}>
                <Ionicons name={badge.icon} size={24} color={badge.unlocked ? '#FFF' : Colors.textTertiary} />
              </View>
              <Text style={[styles.badgeName, !badge.unlocked && styles.textLocked]}>{badge.name}</Text>
            </View>
          ))}
        </ScrollView>

        {/* Menu Options */}
        <Text style={styles.sectionTitle}>Configurações</Text>

        <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('TermsModal')}>
          <View style={styles.menuIcon}>
            <Ionicons name="document-text-outline" size={24} color={Colors.primary} />
          </View>
          <Text style={styles.menuText}>Termos de Uso</Text>
          <Ionicons name="chevron-forward" size={24} color={Colors.textTertiary} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <View style={styles.menuIcon}>
            <Ionicons name="notifications-outline" size={24} color={Colors.primary} />
          </View>
          <Text style={styles.menuText}>Notificações</Text>
          <Ionicons name="chevron-forward" size={24} color={Colors.textTertiary} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <View style={styles.menuIcon}>
            <Ionicons name="help-circle-outline" size={24} color={Colors.primary} />
          </View>
          <Text style={styles.menuText}>Ajuda e Suporte</Text>
          <Ionicons name="chevron-forward" size={24} color={Colors.textTertiary} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <View style={styles.menuIcon}>
            <Ionicons name="log-out-outline" size={24} color="#EF4444" />
          </View>
          <Text style={[styles.menuText, { color: '#EF4444' }]}>Sair</Text>
        </TouchableOpacity>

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
    padding: Spacing.lg,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.surfaceVariant,
  },
  headerTitle: {
    fontSize: Typography.sizes.xl,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.textPrimary,
  },
  content: {
    padding: Spacing.lg,
  },
  levelCard: {
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    marginBottom: Spacing.xl,
    ...Shadows.md,
  },
  levelHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.lg,
    gap: Spacing.md,
  },
  levelIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  levelLabel: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: Typography.sizes.sm,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  levelTitle: {
    color: '#FFF',
    fontSize: Typography.sizes.lg,
    fontFamily: Typography.fontFamily.bold,
  },
  xpContainer: {
    gap: 8,
  },
  xpBarBg: {
    height: 8,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  xpBarFill: {
    height: '100%',
    backgroundColor: '#FFF',
    borderRadius: 4,
  },
  xpText: {
    color: '#FFF',
    fontSize: Typography.sizes.xs,
    fontWeight: 'bold',
    textAlign: 'right',
  },
  sectionTitle: {
    fontSize: Typography.sizes.md,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
    marginTop: Spacing.sm,
  },
  badgesScroll: {
    marginBottom: Spacing.xl,
    flexDirection: 'row',
  },
  badgeCard: {
    alignItems: 'center',
    marginRight: Spacing.lg,
    opacity: 1,
  },
  badgeLocked: {
    opacity: 0.5,
  },
  badgeIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    ...Shadows.sm,
  },
  badgeIconLocked: {
    backgroundColor: Colors.surfaceVariant,
  },
  badgeName: {
    fontSize: Typography.sizes.xs,
    fontFamily: Typography.fontFamily.medium,
    color: Colors.textPrimary,
  },
  textLocked: {
    color: Colors.textTertiary,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.surfaceVariant,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  menuText: {
    flex: 1,
    fontSize: Typography.sizes.md,
    color: Colors.textPrimary,
    fontFamily: Typography.fontFamily.medium,
  },
});
