// screens/SituacoesTemporariasScreen.js
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const OPTIONS = [
  { key: 'reforma', title: 'Reforma / Manutenção', subtitle: 'Trabalhos temporários em casa', icon: 'construct' },
  { key: 'festa', title: 'Festa / Visita', subtitle: 'Reuniões e eventos', icon: 'happy' },
  { key: 'mudanca', title: 'Mudança de Moradia', subtitle: 'Novo lar, novos riscos', icon: 'ios-archive' },
  { key: 'outro', title: 'Outro Evento', subtitle: 'Cuidador, técnico, etc.', icon: 'ellipsis-horizontal' },
];

export default function SituacoesTemporariasScreen({ navigation }) {
  function abrir(tipo) {
    if (tipo === 'reforma') {
      navigation.navigate('RenovationType');
      return;
    }
    if (tipo === 'festa') {
      navigation.navigate('VisitType');
      return;
    }
    // outros tipos podem apontar para o mesmo checklist genérico por enquanto
    navigation.navigate('ModoSituacaoAtiva', { type: tipo, title: OPTIONS.find(o => o.key === tipo)?.title || 'Situação' });
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.inner}>
        <Text style={styles.title}>Qual situação está acontecendo?</Text>
        <Text style={styles.subtitle}>Selecione o evento para que eu ajuste as recomendações e checklists.</Text>

        <View style={styles.grid}>
          {OPTIONS.map(opt => (
            <TouchableOpacity key={opt.key} style={styles.card} onPress={() => abrir(opt.key)} activeOpacity={0.85}>
              <View style={styles.iconWrap}>
                <Ionicons name={opt.icon} size={28} color="#fff" />
              </View>
              <View style={styles.cardBody}>
                <Text style={styles.cardTitle}>{opt.title}</Text>
                <Text style={styles.cardSub}>{opt.subtitle}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F6F8FA' },
  inner: { padding: 20 },
  title: { fontSize: 20, fontWeight: '700', color: '#0F172A', marginBottom: 6 },
  subtitle: { color: '#475569', marginBottom: 16 },
  grid: {},
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 6,
  },
  iconWrap: {
    width: 54,
    height: 54,
    borderRadius: 12,
    backgroundColor: '#3A7BD5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  cardBody: { flex: 1 },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#0F172A' },
  cardSub: { color: '#6B7280', marginTop: 4 },
});
