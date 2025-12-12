import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../utils/ThemeContext';
import CustomIcon from '../components/CustomIcon';
import { Ionicons } from '@expo/vector-icons';

const { FIRE_PREVENTION_CONTENT } = require('../data/fire_prevention_content');

export default function PlanoIncendioScreen({ navigation }) {
  const { theme } = useTheme();
  const [secaoSelecionada, setSecaoSelecionada] = useState(null);

  const secoes = [
    {
      id: 'prevention',
      nome: FIRE_PREVENTION_CONTENT.prevention.title,
      emoji: FIRE_PREVENTION_CONTENT.prevention.emoji,
      cor: '#4CAF50', // Green
      itens: FIRE_PREVENTION_CONTENT.prevention.sections.map(s => s.title),
      detalhes: FIRE_PREVENTION_CONTENT.prevention.sections
    },
    {
      id: 'action',
      nome: FIRE_PREVENTION_CONTENT.action.title,
      emoji: FIRE_PREVENTION_CONTENT.action.emoji,
      cor: '#F44336', // Red
      itens: FIRE_PREVENTION_CONTENT.action.steps,
      detalhes: null // Action steps are simple strings
    },
    {
      id: 'plan',
      nome: 'Plano de Fuga',
      emoji: '🗺️',
      cor: '#2196F3', // Blue
      itens: [
        'Desenhe a planta da casa',
        'Marque 2 saídas por cômodo',
        'Defina ponto de encontro externo',
        'Treine com a família 2x/ano'
      ],
      detalhes: null
    }
  ];

  if (!secaoSelecionada) {
    return (
      <View style={[s.container, { backgroundColor: theme.background }]}>
        <LinearGradient colors={['#F44336', '#EF5350']} style={s.header}>
          <TouchableOpacity style={s.backBtn} onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color="#FFF" />
          </TouchableOpacity>
          <Text style={s.headerEmoji}>🔥</Text>
          <Text style={s.title}>Plano de Incêndio</Text>
          <Text style={s.subtitle}>Preparação salva vidas</Text>
        </LinearGradient>

        <ScrollView style={s.content}>

          <View style={[s.alertCard, { backgroundColor: theme.danger }]}>
            <CustomIcon name="alerta" size={48} color="#FF9800" />
            <Text style={s.alertText}>
              <Text style={{ fontWeight: 'bold' }}>CRÍTICO:</Text> Você tem menos de 3 minutos para sair em um incêndio. Ter um plano pode salvar sua família! E jamais volte para buscar nada. Coisas se recuperam, vidas não.
            </Text>
          </View>

          <View style={[s.statsCard, { backgroundColor: theme.cardBackground }]}>
            <View style={s.statItem}>
              <Text style={s.statNumber}>3min</Text>
              <Text style={[s.statLabel, { color: theme.textSecondary }]}>Tempo para evacuar</Text>
            </View>
            <View style={[s.statDivider, { backgroundColor: theme.divider }]} />
            <View style={s.statItem}>
              <Text style={s.statNumber}>2x</Text>
              <Text style={[s.statLabel, { color: theme.textSecondary }]}>Treinar por ano</Text>
            </View>
          </View>

          <Text style={[s.sectionTitle, { color: theme.textPrimary }]}>Monte seu Plano:</Text>

          {secoes.map(secao => (
            <TouchableOpacity
              key={secao.id}
              style={[s.secaoCard, { backgroundColor: theme.cardBackground }]}
              onPress={() => setSecaoSelecionada(secao)}
            >
              <View style={[s.secaoIconBox, { backgroundColor: secao.cor + '20' }]}>
                <Text style={s.secaoEmoji}>{secao.emoji}</Text>
              </View>
              <View style={s.secaoInfo}>
                <Text style={[s.secaoNome, { color: theme.textPrimary }]}>{secao.nome}</Text>
                <Text style={[s.secaoItens, { color: theme.textSecondary }]}>
                  {secao.itens.length} passos essenciais
                </Text>
              </View>
              {/* Seta removida */}
            </TouchableOpacity>
          ))}

          <View style={[s.infoBox, { backgroundColor: theme.prioridadeBg, borderLeftColor: theme.primary }]}>
            <Text style={s.infoIcon}>💡</Text>
            <View style={s.infoContent}>
              <Text style={[s.infoTitle, { color: theme.primary }]}>Prevenção 3D Aplicada</Text>
              <Text style={[s.infoText, { color: theme.textSecondary }]}>
                • DIÁRIA: Verificar extintores e detectores{'\n'}
                • DINÂMICA: Atualizar plano conforme mudanças{'\n'}
                • DURADOURA: Treinar regularmente
              </Text>
            </View>
          </View>

          <View style={[s.emergenciaBox, { backgroundColor: theme.danger }]}>
            <CustomIcon name="emergencia" size={48} color="#F44336" />
            <Text style={s.emergenciaTitle}>Em Caso de Incêndio</Text>
            <Text style={s.emergenciaTexto}>
              🚒 Bombeiros: 193{'\n'}
              🚑 SAMU: 192{'\n'}
              {'\n'}
              SAIA PRIMEIRO, LIGUE DEPOIS!
            </Text>
          </View>

        </ScrollView>
      </View>
    );
  }

  return (
    <View style={[s.container, { backgroundColor: theme.background }]}>
      <LinearGradient colors={[secaoSelecionada.cor || '#6366F1', (secaoSelecionada.cor || '#6366F1') + 'DD']} style={s.header}>
        <TouchableOpacity style={s.backBtn} onPress={() => setSecaoSelecionada(null)}>
          <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={s.headerEmoji}>{secaoSelecionada.emoji}</Text>
        <Text style={s.title}>{secaoSelecionada.nome}</Text>
        <Text style={s.subtitle}>{secaoSelecionada.itens.length} passos essenciais</Text>
      </LinearGradient>

      <ScrollView style={s.content}>
        {secaoSelecionada.detalhes ? (
          secaoSelecionada.detalhes.map((item, idx) => (
            <View key={idx} style={[s.itemCard, { backgroundColor: theme.cardBackground, flexDirection: 'column', alignItems: 'flex-start' }]}>
              <Text style={[s.itemTitle, { color: secaoSelecionada.cor }]}>{item.title}</Text>
              <Text style={[s.itemTexto, { color: theme.textPrimary, marginTop: 4 }]}>{item.content}</Text>
            </View>
          ))
        ) : (
          secaoSelecionada.itens.map((item, idx) => (
            <View key={idx} style={[s.itemCard, { backgroundColor: theme.cardBackground }]}>
              <View style={[s.itemNumero, { backgroundColor: secaoSelecionada.cor }]}>
                <Text style={s.itemNumeroTexto}>{idx + 1}</Text>
              </View>
              <Text style={[s.itemTexto, { color: theme.textPrimary }]}>{item}</Text>
            </View>
          ))
        )}

        <View style={[s.lembreteBox, { backgroundColor: theme.lembreteBg, borderColor: theme.lembreteBorder }]}>
          <CustomIcon name="riscos-fisicos" size={48} color="#F44336" />
          <View style={s.lembreteContent}>
            <Text style={[s.lembreteTitle, { color: theme.badgeWarningText }]}>Lembre-se</Text>
            <Text style={[s.lembreteTexto, { color: theme.textSecondary }]}>
              A vida vem primeiro! Objetos podem ser substituídos. NUNCA volte para uma casa em chamas.
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingTop: 60, paddingBottom: 30, alignItems: 'center', paddingHorizontal: 20 },
  backBtn: { alignSelf: 'flex-start', marginBottom: 15, width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  headerEmoji: { fontSize: 64, marginBottom: 15 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 5, textAlign: 'center' },
  subtitle: { fontSize: 14, color: '#FFFFFF', opacity: 0.9 },

  content: { flex: 1, padding: 20 },

  alertCard: { padding: 20, borderRadius: 12, marginBottom: 20, flexDirection: 'row', alignItems: 'center', elevation: 4 },
  alertIcon: { fontSize: 32, marginRight: 15, color: '#FFFFFF' },
  alertText: { flex: 1, fontSize: 14, color: '#FFFFFF', lineHeight: 22, marginLeft: 16 },

  statsCard: { flexDirection: 'row', padding: 20, borderRadius: 12, marginBottom: 20, elevation: 2, alignItems: 'center' },
  statItem: { flex: 1, alignItems: 'center' },
  statNumber: { fontSize: 32, fontWeight: 'bold', color: '#F44336', marginBottom: 8 },
  statLabel: { fontSize: 13, textAlign: 'center' },
  statDivider: { width: 1, height: 50, marginHorizontal: 20 },

  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 15 },

  secaoCard: { flexDirection: 'row', padding: 18, borderRadius: 12, marginBottom: 12, elevation: 2, alignItems: 'center' },
  secaoIconBox: { width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  secaoEmoji: { fontSize: 32 },
  secaoInfo: { flex: 1 },
  secaoNome: { fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
  secaoItens: { fontSize: 13 },
  secaoSeta: { fontSize: 24, fontWeight: 'bold' },

  itemCard: { flexDirection: 'row', padding: 16, borderRadius: 12, marginBottom: 12, elevation: 2, alignItems: 'flex-start' },
  itemNumero: { width: 32, height: 32, borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginRight: 12, marginTop: 2 },
  itemNumeroTexto: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  itemTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
  itemTexto: { flex: 1, fontSize: 14, lineHeight: 22 },

  infoBox: { flexDirection: 'row', padding: 18, borderRadius: 12, marginTop: 20, marginBottom: 20, borderLeftWidth: 4 },
  infoIcon: { fontSize: 28, marginRight: 12 },
  infoContent: { flex: 1 },
  infoTitle: { fontSize: 15, fontWeight: 'bold', marginBottom: 10 },
  infoText: { fontSize: 13, lineHeight: 22 },

  emergenciaBox: { padding: 25, borderRadius: 16, marginBottom: 30, elevation: 4, alignItems: 'center' },
  emergenciaIcon: { fontSize: 48, marginBottom: 15, color: '#FFFFFF' },
  emergenciaTitle: { fontSize: 20, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 15 },
  emergenciaTexto: { fontSize: 15, color: '#FFFFFF', lineHeight: 26, textAlign: 'center' },

  lembreteBox: { padding: 18, borderRadius: 12, marginTop: 20, marginBottom: 30, borderWidth: 2, flexDirection: 'row' },
  lembreteIcon: { fontSize: 28, marginRight: 12 },
  lembreteContent: { flex: 1 },
  lembreteTitle: { fontSize: 15, fontWeight: 'bold', marginBottom: 8 },
  lembreteTexto: { fontSize: 13, lineHeight: 20 }
});

