/**
 * DashboardModernizado.js
 * Nova tela principal com design premium e foco em usabilidade.
 * Vigilaro Care V5
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  StatusBar
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';
import StatsCard from '../components/StatsCard';
import AssistantFAB from '../components/AssistantFAB';
import SystemStatusCard from '../components/SystemStatusCard';
import SecurityScoreCard from '../components/SecurityScoreCard';
import FamilyEmergencyCard from '../components/FamilyEmergencyCard';
import SafetyInsightsCard from '../components/SafetyInsightsCard';

export default function DashboardModernizado({ navigation }) {

  const handleSOS = () => {
    navigation.navigate('SOSEmergencyMode');
  };

  // Check for First Run (Briefing)
  React.useEffect(() => {
    checkFirstRun();
  }, []);

  const checkFirstRun = async () => {
    try {
      const profile = await AsyncStorage.getItem('@user_security_profile');
      if (!profile) {
        // If no profile exists, redirect to Briefing Wizard
        navigation.replace('BriefingWizard');
      }
    } catch (error) {
      console.error('Error checking first run:', error);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Image
            source={require('../assets/splash_logo.png')}
            style={{ height: 60, width: 280, resizeMode: 'contain', marginBottom: 4 }}
          />
          <Text style={styles.headerSubtitle}>Sistema de Proteção Inteligente</Text>
        </View>

        <View style={styles.headerActions}>
          <TouchableOpacity onPress={() => navigation.navigate('BriefingWizard')} style={{ marginRight: 8 }}>
            <Ionicons name="shield-checkmark-outline" size={24} color={Colors.primary} />
          </TouchableOpacity>
          <View style={styles.statusBadge}>
            <Ionicons name="settings-outline" size={14} color={Colors.textSecondary} />
            <Text style={styles.statusText}>OFF</Text>
          </View>
          <TouchableOpacity style={styles.profileButton} onPress={() => navigation.navigate('Perfil')}>
            <Ionicons name="person" size={20} color={Colors.textPrimary} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

        {/* 1. Security Score */}
        <SecurityScoreCard score={85} />

        {/* 2. System Status */}
        <SystemStatusCard />

        {/* 3. Family Profiles & Emergency */}
        <FamilyEmergencyCard />

        {/* 4. Daily Utility (Contacts & Meds) */}
        <Text style={styles.sectionTitle}>Dia a Dia</Text>
        <View style={styles.gridRow}>
          {/* Agenda Vital */}
          <TouchableOpacity
            style={[styles.gridCard, { backgroundColor: '#E3F2FD', borderColor: '#BBDEFB' }]}
            onPress={() => navigation.navigate('Contacts')}
          >
            <View style={[styles.gridIcon, { backgroundColor: '#1976D2' }]}>
              <Ionicons name="people" size={32} color="#FFF" />
            </View>
            <Text style={[styles.gridTitle, { color: '#1565C0' }]}>Agenda Vital</Text>
            <Text style={styles.gridDesc}>Contatos Chave</Text>
          </TouchableOpacity>

          {/* Saúde & Rotina */}
          <TouchableOpacity
            style={[styles.gridCard, { backgroundColor: '#F3E5F5', borderColor: '#E1BEE7' }]}
            onPress={() => navigation.navigate('Medications')}
          >
            <View style={[styles.gridIcon, { backgroundColor: '#7B1FA2' }]}>
              <Ionicons name="medical" size={32} color="#FFF" />
            </View>
            <Text style={[styles.gridTitle, { color: '#6A1B9A' }]}>Saúde & Rotina</Text>
            <Text style={styles.gridDesc}>Remédios</Text>
          </TouchableOpacity>
        </View>

        {/* Widget de Medicamento */}
        <View style={styles.medWidget}>
          <View style={styles.medWidgetHeader}>
            <Ionicons name="time" size={20} color={Colors.primary} />
            <Text style={styles.medWidgetTitle}>Próximo Medicamento</Text>
          </View>
          <Text style={styles.medWidgetText}>Nenhum medicamento agendado para breve.</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Medications')}>
            <Text style={styles.medWidgetLink}>Ver Agenda</Text>
          </TouchableOpacity>
        </View>

        {/* 5. Prevention Section */}
        <Text style={styles.sectionTitle}>Prevenção e Preparação</Text>
        <View style={styles.gridRow}>
          <TouchableOpacity
            style={[styles.gridCard, { backgroundColor: '#EFF6FF', borderColor: '#BFDBFE' }]}
            onPress={() => navigation.navigate('SegurancaIdadeMenu')}
          >
            <View style={[styles.gridIcon, { backgroundColor: '#3B82F6' }]}>
              <Ionicons name="people" size={32} color="#FFF" />
            </View>
            <Text style={[styles.gridTitle, { color: '#1D4ED8' }]}>Por Idade</Text>
            <Text style={styles.gridDesc}>Bebês a Idosos</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.gridCard, { backgroundColor: '#ECFDF5', borderColor: '#A7F3D0' }]}
            onPress={() => navigation.navigate('AssistentePrevencaoIAScreen')}
          >
            <View style={[styles.gridIcon, { backgroundColor: '#10B981' }]}>
              <Ionicons name="camera" size={32} color="#FFF" />
              <View style={{ position: 'absolute', bottom: -6, backgroundColor: '#065F46', paddingHorizontal: 4, borderRadius: 4 }}>
                <Text style={{ color: '#FFF', fontSize: 10, fontWeight: 'bold' }}>IA</Text>
              </View>
            </View>
            <Text style={[styles.gridTitle, { color: '#047857' }]}>Assistente IA</Text>
            <Text style={styles.gridDesc}>Scanner Inteligente</Text>
          </TouchableOpacity>
        </View>

        {/* 6. Risks Section */}
        <View style={styles.gridRow}>
          <TouchableOpacity
            style={[styles.gridCard, { backgroundColor: '#FFF7ED', borderColor: '#FED7AA' }]}
            onPress={() => navigation.navigate('RiscosMenu')}
          >
            <View style={[styles.gridIcon, { backgroundColor: '#F97316' }]}>
              <Ionicons name="warning" size={32} color="#FFF" />
            </View>
            <Text style={[styles.gridTitle, { color: '#C2410C' }]}>Riscos & Perigos</Text>
            <Text style={styles.gridDesc}>Cobras, Plantas...</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.gridCard, { backgroundColor: '#F5F3FF', borderColor: '#DDD6FE' }]}
            onPress={() => navigation.navigate('GuiaSeguranca')}
          >
            <View style={[styles.gridIcon, { backgroundColor: '#8B5CF6' }]}>
              <Ionicons name="book" size={32} color="#FFF" />
            </View>
            <Text style={[styles.gridTitle, { color: '#6D28D9' }]}>Aprender</Text>
            <Text style={styles.gridDesc}>Guias & Kits</Text>
          </TouchableOpacity>
        </View>

        {/* 7. Stats Grid */}
        <Text style={styles.sectionTitle}>Estatísticas de Segurança</Text>
        <SafetyInsightsCard />

        {/* 8. Orientação do Dia */}
        <View style={styles.tipCard}>
          <View style={styles.tipHeader}>
            <Ionicons name="bulb" size={24} color={Colors.primary} />
            <Text style={styles.tipTitle}>Orientação do Dia</Text>
          </View>
          <Text style={styles.tipText}>
            Mantenha números de emergência em local visível - segundos salvam vidas.
          </Text>
          <TouchableOpacity style={styles.tipAction}>
            <Text style={styles.tipActionText}>Próxima Orientação</Text>
          </TouchableOpacity>
        </View>

        {/* 9. Disclaimer */}
        <View style={styles.disclaimerCard}>
          <View style={styles.disclaimerIconContainer}>
            <Ionicons name="alert-circle" size={28} color="#FFF" />
          </View>
          <View style={styles.disclaimerContent}>
            <Text style={styles.disclaimerTitle}>IMPORTANTE!</Text>
            <Text style={styles.disclaimerText}>
              Este App oferece orientações e indicações e não substitui a figura de um profissional de saúde. Em caso de dúvidas e situações graves, consulte ou procure atendimento especializado imediatamente.
            </Text>
          </View>
        </View>

        <View style={{ height: 80 }} />
      </ScrollView>

      {/* SOS FAB */}
      <TouchableOpacity style={styles.fab} onPress={handleSOS}>
        <Ionicons name="medical" size={32} color="#FFF" />
        <Text style={styles.fabText}>SOS</Text>
      </TouchableOpacity>

    </SafeAreaView >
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
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.surfaceVariant,
  },
  headerSubtitle: {
    fontSize: Typography.sizes.xs,
    color: Colors.primary,
    marginTop: 2,
    fontFamily: Typography.fontFamily.medium,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: BorderRadius.full,
    gap: 4,
    borderWidth: 1,
    borderColor: Colors.surfaceVariant,
  },
  statusText: {
    fontSize: 12,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.textSecondary,
  },
  profileButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.surfaceVariant,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    padding: Spacing.md,
  },
  sectionTitle: {
    fontSize: Typography.sizes.md,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.primary,
    marginBottom: Spacing.sm,
    marginTop: Spacing.sm,
  },
  gridRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  gridCard: {
    width: '48%',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xl,
    padding: 16,
    borderWidth: 1,
    alignItems: 'center',
    ...Shadows.sm,
  },
  gridIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  gridTitle: {
    fontSize: Typography.sizes.md,
    fontFamily: Typography.fontFamily.bold,
    marginBottom: 4,
    textAlign: 'center',
  },
  gridDesc: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
    textAlign: 'center',
    fontFamily: Typography.fontFamily.medium,
  },
  disclaimerCard: {
    flexDirection: 'row',
    backgroundColor: '#FEF2F2', // Light red background
    borderRadius: BorderRadius.xl,
    padding: 16,
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: '#FECACA',
    alignItems: 'center',
  },
  disclaimerIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#EF4444', // Red
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  disclaimerContent: {
    flex: 1,
  },
  disclaimerTitle: {
    fontSize: Typography.sizes.md,
    fontFamily: Typography.fontFamily.bold,
    color: '#B91C1C', // Dark red
    marginBottom: 4,
  },
  disclaimerText: {
    fontSize: Typography.sizes.sm,
    color: '#7F1D1D',
    lineHeight: 18,
  },
  tipCard: {
    backgroundColor: '#E0F2FE', // Light blue
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: '#BAE6FD',
  },
  tipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  tipTitle: {
    fontSize: Typography.sizes.md,
    fontWeight: 'bold',
    color: '#0369A1',
  },
  tipText: {
    fontSize: Typography.sizes.md,
    color: '#0C4A6E',
    lineHeight: 22,
    marginBottom: 12,
  },
  tipAction: {
    alignSelf: 'flex-end',
  },
  tipActionText: {
    color: '#0284C7',
    fontWeight: 'bold',
    fontSize: Typography.sizes.sm,
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    backgroundColor: Colors.error,
    borderRadius: 30,
    paddingHorizontal: 20,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    ...Shadows.lg,
    elevation: 5,
  },
  fabText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  medWidget: {
    backgroundColor: Colors.surface,
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.md,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    ...Shadows.sm,
    borderLeftWidth: 4,
    borderLeftColor: Colors.primary,
  },
  medWidgetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  medWidgetTitle: {
    fontSize: Typography.sizes.md,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.textPrimary,
  },
  medWidgetText: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  medWidgetLink: {
    fontSize: Typography.sizes.sm,
    color: Colors.primary,
    fontFamily: Typography.fontFamily.bold,
  },
});
