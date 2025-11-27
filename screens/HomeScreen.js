import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Linking,
  Alert
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';

const { width } = Dimensions.get('window');

export default function HomeScreen({ navigation }) {
  const [pontuacao] = useState(85);
  const [dicaDoDia] = useState(0);

  const dicas = [
    {
      titulo: "Mantenha produtos químicos longe de crianças",
      texto: "Use travas de segurança em armários.",
      icone: "shield-checkmark"
    },
  ];

  const callEmergency = () => {
    Alert.alert(
      '🚨 Emergência',
      'Escolha o serviço:',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'SAMU 192', onPress: () => Linking.openURL('tel:192') },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Ionicons name="shield-checkmark" size={24} color={Colors.primary} style={{ marginRight: 8 }} />
            <Text style={styles.logo}>Vigilaro</Text>
          </View>
          <Text style={styles.logoSubtitle}>Sistema de Proteção Inteligente</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Dashboard Simplificado */}
        <View style={styles.dashboardCard}>
          <Text style={styles.dashboardLabel}>Pontuação de Segurança</Text>

          <View style={styles.scoreContainer}>
            <View style={styles.scoreBox}>
              <Text style={styles.scoreNumber}>{pontuacao}</Text>
              <Text style={styles.scoreLabel}>Excelente</Text>
            </View>
            <Text style={styles.scoreDescription}>
              Todos os sistemas funcionando normalmente
            </Text>
          </View>

          {/* Status */}
          <View style={styles.statusContainer}>
            <View style={styles.statusItem}>
              <Ionicons name="shield-outline" size={24} color={Colors.success} style={{ marginBottom: 4 }} />
              <Text style={styles.statusText}>Normal</Text>
            </View>
            <View style={styles.statusItem}>
              <Ionicons name="wifi-outline" size={24} color={Colors.primary} style={{ marginBottom: 4 }} />
              <Text style={styles.statusText}>100%</Text>
            </View>
            <View style={styles.statusItem}>
              <Ionicons name="checkmark-circle-outline" size={24} color={Colors.success} style={{ marginBottom: 4 }} />
              <Text style={styles.statusText}>OK</Text>
            </View>
          </View>
        </View>

        {/* Acesso Rápido */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Acesso Rápido</Text>

          <View style={styles.quickAccessGrid}>
            <TouchableOpacity
              style={[styles.quickCard, { backgroundColor: '#FFEBEE' }]}
              onPress={() => navigation.navigate('Emergencia')}
            >
              <View style={[styles.iconCircle, { backgroundColor: '#FFCDD2' }]}>
                <Ionicons name="medical" size={28} color="#D32F2F" />
              </View>
              <Text style={styles.quickTitle}>SOS Família</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.quickCard, { backgroundColor: '#E0F7FA' }]}
              onPress={() => navigation.navigate('AnimaisPeconhentos')}
            >
              <View style={[styles.iconCircle, { backgroundColor: '#B2EBF2' }]}>
                <Ionicons name="paw" size={28} color="#0097A7" />
              </View>
              <Text style={styles.quickTitle}>SOS Pet</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.quickCard, { backgroundColor: '#E3F2FD' }]}
              onPress={() => navigation.navigate('Scanner')}
            >
              <View style={[styles.iconCircle, { backgroundColor: '#BBDEFB' }]}>
                <Ionicons name="scan" size={28} color="#1976D2" />
              </View>
              <Text style={styles.quickTitle}>Scanner IA</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.quickCard, { backgroundColor: '#E8F5E9' }]}
              onPress={() => navigation.navigate('SegurancaPorIdade')}
            >
              <View style={[styles.iconCircle, { backgroundColor: '#C8E6C9' }]}>
                <Ionicons name="book" size={28} color="#388E3C" />
              </View>
              <Text style={styles.quickTitle}>Por Idade</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Dica do Dia */}
        <View style={styles.dicaCard}>
          <Ionicons name={dicas[dicaDoDia].icone} size={32} color={Colors.primary} style={{ marginBottom: 8 }} />
          <Text style={styles.dicaTitle}>Dica do Dia</Text>
          <Text style={styles.dicaConteudo}>{dicas[dicaDoDia].texto}</Text>
        </View>

        {/* Menu Completo */}
        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => navigation.navigate('HomeCompleta')}
        >
          <Ionicons name="grid-outline" size={24} color={Colors.primary} style={{ marginRight: 12 }} />
          <Text style={styles.menuText}>Ver Menu Completo</Text>
          <Ionicons name="chevron-forward" size={24} color={Colors.primary} />
        </TouchableOpacity>
      </ScrollView>

      {/* Botão Emergência */}
      <TouchableOpacity
        style={styles.emergencyButton}
        onPress={callEmergency}
      >
        <Ionicons name="call" size={32} color={Colors.white} />
      </TouchableOpacity>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.surfaceVariant,
  },
  logo: {
    fontSize: 22,
    fontWeight: Typography.weights.bold,
    color: Colors.primary,
  },
  logoSubtitle: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
  },
  dashboardCard: {
    backgroundColor: Colors.white,
    margin: Spacing.md,
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    ...Shadows.sm,
  },
  dashboardLabel: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
    marginBottom: Spacing.md,
    textAlign: 'center',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  scoreContainer: {
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  scoreBox: {
    backgroundColor: Colors.success,
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.sm,
    ...Shadows.md,
  },
  scoreNumber: {
    fontSize: 48,
    fontWeight: Typography.weights.bold,
    color: Colors.white,
  },
  scoreLabel: {
    fontSize: Typography.sizes.sm,
    color: Colors.white,
    fontWeight: Typography.weights.medium,
  },
  scoreDescription: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  statusContainer: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    justifyContent: 'space-around',
  },
  statusItem: {
    alignItems: 'center',
  },
  statusText: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
    fontWeight: Typography.weights.medium,
  },
  section: {
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.sm,
  },
  sectionTitle: {
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  quickAccessGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  quickCard: {
    width: (width - 48) / 2,
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.sm,
  },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  quickTitle: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.semibold,
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  dicaCard: {
    backgroundColor: '#E3F2FD',
    margin: Spacing.md,
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    borderLeftWidth: 4,
    borderLeftColor: Colors.primary,
  },
  dicaTitle: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.bold,
    color: Colors.primaryDark,
    marginBottom: Spacing.xs,
  },
  dicaConteudo: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  menuButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    marginHorizontal: Spacing.md,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    ...Shadows.sm,
  },
  menuText: {
    flex: 1,
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.semibold,
    color: Colors.textPrimary,
  },
  emergencyButton: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.error,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.lg,
  },
});