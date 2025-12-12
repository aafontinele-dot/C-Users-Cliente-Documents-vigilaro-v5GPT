import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, StatusBar } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';

const OPTIONS = [
  { key: 'reforma', title: 'Reforma / Manutenção', subtitle: 'Trabalhos temporários em casa', icon: 'construct-outline', color: '#FF9800' },
  { key: 'festa', title: 'Festa / Visita', subtitle: 'Reuniões e eventos sociais', icon: 'people-outline', color: '#E91E63' },
  { key: 'mudanca', title: 'Mudança de Moradia', subtitle: 'Novo lar, novos riscos', icon: 'home-outline', color: '#2196F3' },
  { key: 'outro', title: 'Outro Evento', subtitle: 'Cuidador, técnico, etc.', icon: 'ellipsis-horizontal-circle-outline', color: '#9C27B0' },
];

export default function SituacoesTemporariasScreen({ navigation }) {
  const insets = useSafeAreaInsets();

  function abrir(tipo) {
    if (tipo === 'reforma') {
      navigation.navigate('RenovationType');
      return;
    }
    if (tipo === 'festa') {
      navigation.navigate('VisitType');
      return;
    }
    navigation.navigate('ModoSituacaoAtiva', { type: tipo, title: OPTIONS.find(o => o.key === tipo)?.title || 'Situação' });
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primaryDark} />

      <LinearGradient
        colors={[Colors.primaryGradientStart, Colors.primaryGradientEnd]}
        style={[styles.header, { paddingTop: insets.top + 10 }]}
      >
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Gestão de Eventos</Text>
        <Text style={styles.headerSubtitle}>Monitore riscos temporários</Text>
      </LinearGradient>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>Selecione o Evento</Text>
        <Text style={styles.sectionSubtitle}>
          Ajustaremos as recomendações de segurança com base no cenário escolhido.
        </Text>

        <View style={styles.grid}>
          {OPTIONS.map(opt => (
            <TouchableOpacity
              key={opt.key}
              style={styles.card}
              onPress={() => abrir(opt.key)}
              activeOpacity={0.9}
            >
              <View style={[styles.iconWrap, { backgroundColor: opt.color + '20' }]}>
                <Ionicons name={opt.icon} size={28} color={opt.color} />
              </View>
              <View style={styles.cardBody}>
                <Text style={styles.cardTitle}>{opt.title}</Text>
                <Text style={styles.cardSub}>{opt.subtitle}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={Colors.textTertiary} />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background
  },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    ...Shadows.md,
  },
  backBtn: {
    marginBottom: Spacing.md,
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
  },
  content: {
    padding: Spacing.lg,
    paddingTop: Spacing.xl,
  },
  sectionTitle: {
    fontSize: Typography.sizes.lg,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
    marginBottom: Spacing.lg,
    lineHeight: 20,
  },
  grid: {
    gap: Spacing.md,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    ...Shadows.sm,
    borderWidth: 1,
    borderColor: Colors.surfaceVariant,
  },
  iconWrap: {
    width: 56,
    height: 56,
    borderRadius: BorderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  cardBody: { flex: 1 },
  cardTitle: {
    fontSize: Typography.sizes.md,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  cardSub: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
  },
});


