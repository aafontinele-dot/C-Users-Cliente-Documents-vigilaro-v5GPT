/**
 * HomeCompletaScreen.js
 * Tela de Menu Completo - 6 categorias principais
 * Vigilaro Care V5 - ATUALIZADO
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';

const { width } = Dimensions.get('window');

export default function HomeCompletaScreen({ navigation }) {
  const categorias = [
    {
      id: 1,
      emoji: '🚨',
      titulo: 'Emergências',
      subtitulo: 'Primeiros Socorros',
      descricao: 'SOS, telefones, planos de emergência',
      cor: Colors.error, // Usando cor do tema
      corFundo: '#FFEBEE',
      corIcone: '#FFCDD2',
      tela: 'Emergencia',
      itens: '8 recursos',
    },
    {
      id: 2,
      emoji: '⚠️',
      titulo: 'Riscos',
      subtitulo: 'Prevenção',
      descricao: 'Animais, plantas, produtos perigosos',
      cor: Colors.warning,
      corFundo: '#FFF3E0',
      corIcone: '#FFE0B2',
      tela: 'GuiaSegurancaScreen',
      itens: '8 categorias',
    },
    {
      id: 3,
      emoji: '👶',
      titulo: 'Segurança',
      subtitulo: 'Por Idade',
      descricao: 'Bebês, crianças, idosos, PcD',
      cor: Colors.primary,
      corFundo: '#E3F2FD',
      corIcone: '#BBDEFB',
      tela: 'SegurancaPorIdade',
      itens: '8 faixas',
    },
    {
      id: 4,
      emoji: '✅',
      titulo: 'Checklists',
      subtitulo: 'Inspeções',
      descricao: 'Inspecione cômodos e áreas',
      cor: Colors.success,
      corFundo: '#E8F5E9',
      corIcone: '#C8E6C9',
      tela: 'ChecklistScreen',
      itens: '10 listas',
    },
    {
      id: 5,
      emoji: '🛠️',
      titulo: 'Ferramentas',
      subtitulo: 'Recursos',
      descricao: 'Scanner IA, guias, dispositivos',
      cor: Colors.secondary,
      corFundo: '#F3E5F5',
      corIcone: '#E1BEE7',
      tela: 'Scanner',
      itens: '10 tools',
    },
    {
      id: 6,
      emoji: '👤',
      titulo: 'Perfil',
      subtitulo: 'Família & Dados',
      descricao: 'Gerenciar perfis e configurações',
      cor: Colors.info,
      corFundo: '#E0F7FA',
      corIcone: '#B2EBF2',
      tela: 'Perfil', // Redireciona para a tab de perfil ou tela específica
      itens: '10 opções',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color={Colors.white} />
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Menu Completo</Text>
          <Text style={styles.headerSubtitle}>Todas as funcionalidades</Text>
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Introdução */}
        <View style={styles.introBox}>
          <Ionicons name="grid-outline" size={24} color={Colors.primary} style={{ marginRight: 12 }} />
          <Text style={styles.introText}>
            Explore todas as funcionalidades do Vigilaro Care organizadas por categorias.
          </Text>
        </View>

        {/* Grid de categorias principais */}
        <View style={styles.grid}>
          {categorias.map((categoria) => (
            <TouchableOpacity
              key={categoria.id}
              style={[styles.card, { backgroundColor: categoria.corFundo }]}
              onPress={() => navigation.navigate(categoria.tela)}
              activeOpacity={0.7}
            >
              {/* Badge de itens */}
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{categoria.itens}</Text>
              </View>

              {/* Ícone */}
              <View style={[styles.iconContainer, { backgroundColor: categoria.corIcone }]}>
                <Text style={styles.cardEmoji}>{categoria.emoji}</Text>
              </View>

              {/* Textos */}
              <Text style={styles.cardTitulo}>{categoria.titulo}</Text>
              <Text style={styles.cardSubtitulo}>{categoria.subtitulo}</Text>
              <Text style={styles.cardDescricao}>{categoria.descricao}</Text>

              {/* Seta */}
              <View style={styles.arrow}>
                <Ionicons name="arrow-forward" size={20} color={Colors.textSecondary} opacity={0.5} />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Box de dica */}
        <View style={styles.tipBox}>
          <Ionicons name="bulb" size={24} color="#F57C00" style={{ marginRight: 12 }} />
          <View style={styles.tipContent}>
            <Text style={styles.tipTitle}>Dica Rápida</Text>
            <Text style={styles.tipText}>
              Use o botão <Text style={styles.tipBold}>SOS</Text> na barra inferior para acessar emergências rapidamente!
            </Text>
          </View>
        </View>

        <View style={{ height: 32 }} />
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
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    ...Shadows.sm,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.sm,
  },
  headerContent: {
    flex: 1,
  },
  headerTitle: {
    fontSize: Typography.sizes.lg,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.white,
  },
  headerSubtitle: {
    fontSize: Typography.sizes.sm,
    fontFamily: Typography.fontFamily.regular,
    color: 'rgba(255,255,255,0.8)',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: Spacing.md,
  },
  introBox: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.lg,
    alignItems: 'center',
    ...Shadows.sm,
  },
  introText: {
    flex: 1,
    fontSize: Typography.sizes.sm,
    fontFamily: Typography.fontFamily.regular,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: (width - 48) / 2, // Ajuste para padding (16*2 + gap)
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    ...Shadows.sm,
    minHeight: 200,
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(255,255,255,0.5)',
    borderRadius: BorderRadius.sm,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  badgeText: {
    fontSize: 10,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.textSecondary,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  cardEmoji: {
    fontSize: 28,
  },
  cardTitulo: {
    fontSize: Typography.sizes.md,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  cardSubtitulo: {
    fontSize: Typography.sizes.xs,
    fontFamily: Typography.fontFamily.medium,
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
  },
  cardDescricao: {
    fontSize: 11,
    fontFamily: Typography.fontFamily.regular,
    color: Colors.textTertiary,
    lineHeight: 14,
    marginBottom: Spacing.md,
  },
  arrow: {
    position: 'absolute',
    bottom: 12,
    right: 12,
  },
  tipBox: {
    flexDirection: 'row',
    backgroundColor: '#FFF3E0',
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginTop: Spacing.sm,
    marginBottom: Spacing.lg,
    borderLeftWidth: 4,
    borderLeftColor: Colors.warning,
  },
  tipContent: {
    flex: 1,
  },
  tipTitle: {
    fontSize: Typography.sizes.sm,
    fontFamily: Typography.fontFamily.bold,
    color: '#E65100',
    marginBottom: 4,
  },
  tipText: {
    fontSize: Typography.sizes.xs,
    fontFamily: Typography.fontFamily.regular,
    color: Colors.textSecondary,
    lineHeight: 18,
  },
  tipBold: {
    fontFamily: Typography.fontFamily.bold,
    color: '#E65100',
  },
});