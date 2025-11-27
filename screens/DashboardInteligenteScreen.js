import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, StatusBar } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function DashboardInteligenteScreen({ navigation }) {
  const insets = useSafeAreaInsets();

  const menuCategories = [
    {
      id: 'emergencias',
      title: 'Emergências',
      icon: 'medical',
      color: '#EF4444', // Red
      route: 'EmergenciasMenu',
      desc: 'SOS, Primeiros Socorros'
    },
    {
      id: 'riscos',
      title: 'Riscos e Perigos',
      icon: 'warning',
      color: '#F59E0B', // Amber
      route: 'RiscosMenu',
      desc: 'Animais, Plantas, Produtos'
    },
    {
      id: 'idade',
      title: 'Segurança por Idade',
      icon: 'people',
      color: '#3B82F6', // Blue
      route: 'SegurancaIdadeMenu',
      desc: 'Bebês, Idosos, Pets'
    },
    {
      id: 'ferramentas',
      title: 'Ferramentas',
      icon: 'construct',
      color: '#10B981', // Emerald
      route: 'FerramentasMenu',
      desc: 'Scanner, Histórico'
    }
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />

      {/* Header */}
      <LinearGradient
        colors={[Colors.primary, '#00A8CC']}
        style={[styles.header, { paddingTop: insets.top + 20 }]}
      >
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.greeting}>Olá, Família!</Text>
            <Text style={styles.subtitle}>Sua casa mais segura hoje.</Text>
          </View>
          <TouchableOpacity
            style={styles.profileBtn}
            onPress={() => navigation.navigate('Perfil')}
          >
            <Ionicons name="person-circle-outline" size={40} color="#FFF" />
          </TouchableOpacity>
        </View>

        {/* Quick Stats or Highlight */}
        <View style={styles.highlightCard}>
          <View style={styles.highlightIcon}>
            <Ionicons name="shield-checkmark" size={24} color={Colors.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.highlightTitle}>Nível de Segurança</Text>
            <Text style={styles.highlightValue}>Bom (78%)</Text>
          </View>
          <TouchableOpacity
            style={styles.highlightAction}
            onPress={() => navigation.navigate('Checklists')}
          >
            <Text style={styles.highlightActionText}>Melhorar</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>

      <ScrollView contentContainerStyle={styles.content}>

        {/* Main Grid */}
        <Text style={styles.sectionTitle}>O que você precisa?</Text>
        <View style={styles.grid}>
          {menuCategories.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.card}
              onPress={() => navigation.navigate(item.route)}
              activeOpacity={0.9}
            >
              <View style={[styles.iconContainer, { backgroundColor: item.color }]}>
                <Ionicons name={item.icon} size={28} color="#FFF" />
              </View>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardDesc}>{item.desc}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Quick Actions Row */}
        <Text style={styles.sectionTitle}>Acesso Rápido</Text>
        <View style={styles.quickActions}>
          <TouchableOpacity
            style={styles.actionBtn}
            onPress={() => navigation.navigate('Scanner')}
          >
            <LinearGradient colors={['#6366F1', '#4F46E5']} style={styles.actionGradient}>
              <Ionicons name="scan" size={24} color="#FFF" />
            </LinearGradient>
            <Text style={styles.actionLabel}>Scanner IA</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionBtn}
            onPress={() => navigation.navigate('Checklists')}
          >
            <LinearGradient colors={['#10B981', '#059669']} style={styles.actionGradient}>
              <Ionicons name="checkbox" size={24} color="#FFF" />
            </LinearGradient>
            <Text style={styles.actionLabel}>Checklists</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionBtn}
            onPress={() => navigation.navigate('Aprender')}
          >
            <LinearGradient colors={['#F59E0B', '#D97706']} style={styles.actionGradient}>
              <Ionicons name="book" size={24} color="#FFF" />
            </LinearGradient>
            <Text style={styles.actionLabel}>Aprender</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: 40,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
  },
  subtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
  },
  highlightCard: {
    backgroundColor: '#FFF',
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    ...Shadows.md,
  },
  highlightIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E0F2FE',
    justifyContent: 'center',
    alignItems: 'center',
  },
  highlightTitle: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  highlightValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.textPrimary,
  },
  highlightAction: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  highlightActionText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  content: {
    padding: Spacing.lg,
    paddingTop: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
    marginTop: Spacing.sm,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  card: {
    width: '47%',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    ...Shadows.sm,
    alignItems: 'flex-start',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  cardDesc: {
    fontSize: 12,
    color: Colors.textSecondary,
    lineHeight: 16,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: Colors.surface,
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    ...Shadows.sm,
  },
  actionBtn: {
    alignItems: 'center',
    gap: 8,
  },
  actionGradient: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.md,
  },
  actionLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
});
