import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';

const EMERGENCY_ACTIONS = [
  {
    id: 'vet',
    title: 'Veterinário 24h',
    subtitle: 'Encontrar clínica próxima',
    icon: 'location',
    color: '#10B981',
    action: () => Linking.openURL('geo:0,0?q=veterinario 24h')
  },
  {
    id: 'ciatox',
    title: 'Emergência Toxicológica',
    subtitle: 'CIATOX - 0800 722 6001',
    icon: 'warning',
    color: '#DC2626',
    action: () => Linking.openURL('tel:08007226001')
  },
  {
    id: 'card',
    title: 'Carteirinha do Pet',
    subtitle: 'Vacinas e dados',
    icon: 'card',
    color: '#3B82F6',
    route: 'MainTabs',
    params: { screen: 'Perfil' }
  },
];

export default function EmergenciaPetScreen({ navigation }) {

  const handlePress = (item) => {
    if (item.action) {
      item.action();
    } else if (item.route) {
      navigation.navigate(item.route, item.params);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Emergência Pet</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.heroCard}>
          <Ionicons name="paw" size={64} color="#FFF" />
          <Text style={styles.heroDesc}>
            Ações rápidas para proteger seu amigo.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>O que você precisa?</Text>

        <View style={styles.gridContainer}>
          {EMERGENCY_ACTIONS.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.actionCard}
              onPress={() => handlePress(item)}
              activeOpacity={0.8}
            >
              <View style={[styles.iconContainer, { backgroundColor: item.color }]}>
                <Ionicons name={item.icon} size={32} color="#FFF" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
              </View>
            </TouchableOpacity>
          ))}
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
    fontSize: Typography.sizes.lg,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.textPrimary,
  },
  content: {
    padding: Spacing.md,
  },
  heroCard: {
    backgroundColor: '#10B981', // Green for Pets
    borderRadius: BorderRadius.xl,
    padding: Spacing.xl,
    alignItems: 'center',
    marginBottom: Spacing.xl,
    ...Shadows.md,
  },
  heroTitle: {
    fontSize: Typography.sizes.xl,
    fontFamily: Typography.fontFamily.bold,
    color: '#FFF',
    marginTop: Spacing.md,
    marginBottom: Spacing.xs,
  },
  heroDesc: {
    fontSize: Typography.sizes.md,
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: Typography.sizes.lg,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
    marginLeft: Spacing.xs,
  },
  gridContainer: {
    gap: Spacing.md,
  },
  actionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    ...Shadows.sm,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  cardTitle: {
    fontSize: Typography.sizes.md,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  cardSubtitle: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
  },
});

