// screens/ModoSituacaoAtivaScreen.js
import React from 'react';
import { SafeAreaView, View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

export default function ModoSituacaoAtivaScreen({ route, navigation }) {
  const { type = 'reforma', durationDays = 7, tempIndex = 75 } = route.params || {};

  function encerrar() {
    navigation.navigate('EncerrarSituacao', { type, durationDays, tempIndex });
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.inner}>
        <Text style={styles.banner}>⚠️ {type === 'reforma' ? 'Modo Reforma Ativo' : 'Situação Temporária Ativa'}</Text>
        <View style={styles.summary}>
          <Text style={styles.summaryLabel}>Índice atual</Text>
          <Text style={styles.summaryValue}>{tempIndex}%</Text>
          <Text style={styles.summaryNote}>Risco temporário detectado — siga as recomendações</Text>
        </View>

        <View style={{ marginTop: 12 }}>
          <Text style={styles.sectionTitle}>Recomendações principais</Text>
          <View style={styles.recoCard}>
            {type === 'reforma' && (
              <>
                <Text>• Recolha ferramentas ao final do dia.</Text>
                <Text>• Evite improvisar conexões elétricas.</Text>
                <Text>• Mantenha áreas de circulação livres.</Text>
              </>
            )}
            {type === 'visita' && (
              <>
                <Text>• Mantenha a supervisão constante.</Text>
                <Text>• Verifique trancas e portões regularmente.</Text>
                <Text>• Atenção redobrada com piscina e cozinha.</Text>
              </>
            )}
            {type !== 'reforma' && type !== 'visita' && (
              <Text>• Siga o checklist de segurança.</Text>
            )}
          </View>
        </View>

        <View style={{ marginTop: 18 }}>
          <TouchableOpacity style={styles.ghost} onPress={() => navigation.navigate('ChecklistReforma')}>
            <Text style={{ color: '#0F172A', fontWeight: '700' }}>Revisar checklist</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.primary} onPress={encerrar}>
            <Text style={{ color: '#fff', fontWeight: '700' }}>Encerrar situação</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF7ED' }, // leve tom laranja
  inner: { padding: 20 },
  banner: { fontSize: 16, fontWeight: '700', color: '#92400E' },
  summary: { backgroundColor: '#fff', padding: 14, borderRadius: 12, marginTop: 12 },
  summaryLabel: { color: '#6B7280' },
  summaryValue: { fontSize: 28, fontWeight: '800', color: '#F97316' },
  summaryNote: { color: '#475569', marginTop: 8 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#0F172A' },
  recoCard: { backgroundColor: '#fff', padding: 12, borderRadius: 12, marginTop: 8 },
  ghost: { marginTop: 12, alignItems: 'center' },
  primary: {
    marginTop: 12,
    backgroundColor: '#D14315',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
});
