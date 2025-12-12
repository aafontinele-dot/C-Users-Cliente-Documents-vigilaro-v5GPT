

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
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';
import { EBOOK_CONTENT } from '../data/ebook_age_content';

const { width } = Dimensions.get('window');

export default function HomeCompletaScreen({ navigation }) {
  const categorias = [
    {
      id: 'animais',
      emoji: '🕷️',
      titulo: 'Animais Peçonhentos',
      descricao: 'Aranhas, escorpiões e cobras',
      cor: Colors.warning,
      corFundo: '#FFF3E0',
      corIcone: '#FFE0B2',
      tela: 'AnimaisPeconhentos',
    },
    {
      id: 'plantas',
      emoji: '🌿',
      titulo: 'Plantas Tóxicas',
      descricao: 'Plantas perigosas comuns',
      cor: Colors.success,
      corFundo: '#E8F5E9',
      corIcone: '#C8E6C9',
      tela: 'PlantasToxicas',
    },
    {
      id: 'produtos',
      emoji: '🧪',
      titulo: 'Produtos Perigosos',
      descricao: 'Limpeza e medicamentos',
      cor: Colors.error,
      corFundo: '#FFEBEE',
      corIcone: '#FFCDD2',
      tela: 'ProdutosPerigosos',
    },
    {
      id: 'fisicos',
      emoji: '⚡',
      titulo: 'Riscos Físicos',
      descricao: 'Eletricidade, quedas e fogo',
      cor: Colors.warning,
      corFundo: '#FFF8E1',
      corIcone: '#FFECB3',
      tela: 'RiscosFisicos',
    },
    {
      id: 'utensilios',
      emoji: '🔪',
      titulo: 'Utensílios Domésticos',
      descricao: 'Facas, vidros e plásticos',
      cor: Colors.info,
      corFundo: '#E3F2FD',
      corIcone: '#BBDEFB',
      tela: 'UtensiliosDomesticos',
    },
    {
      id: 'ferramentas',
      emoji: '🔨',
      titulo: 'Ferramentas de Reparos',
      descricao: 'Uso seguro de equipamentos',
      cor: Colors.secondary,
      corFundo: '#F3E5F5',
      corIcone: '#E1BEE7',
      tela: 'FerramentasTrabalho',
    },
    {
      id: 'gestantes',
      emoji: '🤰',
      titulo: 'Gestantes e Recém Nascido',
      descricao: 'Cuidados na gestação e primeiros meses',
      cor: Colors.secondary,
      corFundo: '#F3E5F5',
      corIcone: '#E1BEE7',
      tela: 'GestanteMenu',
    },
    {
      id: 'pets',
      emoji: '🐾',
      titulo: 'Segurança Pet',
      descricao: 'Prenhêz, filhotes e adultos',
      cor: Colors.secondary,
      corFundo: '#FFF3E0',
      corIcone: '#FFB74D',
      tela: 'PetsMenu',
    },
    {
      id: 'pcds',
      emoji: '♿',
      titulo: 'Acessibilidade (PCD)',
      descricao: 'Autonomia e segurança',
      cor: Colors.info,
      corFundo: '#FCE4EC',
      corIcone: '#F8BBD0',
      tela: 'AgeGroupDetail',
      params: {
        group: {
          title: EBOOK_CONTENT['pcds'].title,
          subtitle: 'Acessibilidade',
          description: EBOOK_CONTENT['pcds'].description,
          color: '#F8BBD0',
          icon: 'accessibility',
          risks: EBOOK_CONTENT['pcds'].risks,
          checklist: EBOOK_CONTENT['pcds'].checklist
        }
      }
    },
    {
      id: 3,
      emoji: '👶',
      titulo: 'Prevenção por Idade',
      descricao: 'Do bebê ao idoso',
      cor: Colors.info,
      corFundo: '#E0F7FA',
      corIcone: '#B2EBF2',
      tela: 'FasesVidaMenu',
      itens: '10 opções',
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />

      {/* Header com Gradiente - Vertical Layout */}
      <LinearGradient
        colors={['#3A7BD5', '#00D2FF']}
        style={styles.header}
      >
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Prevenção de Riscos e Perigos</Text>
        <Text style={styles.headerSubtitle}>Você e quem você ama, sempre protegidos!</Text>
      </LinearGradient>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>

        <View style={styles.grid}>
          {categorias.map((categoria) => (
            <TouchableOpacity
              key={categoria.id}
              style={[styles.card, { backgroundColor: categoria.corFundo || Colors.surface }]}
              onPress={() => {
                if (categoria.tela) {
                  navigation.navigate(categoria.tela, categoria.params);
                }
              }}
            >
              {categoria.itens && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{categoria.itens}</Text>
                </View>
              )}

              {/* Ícone */}
              <View style={[styles.iconContainer, { backgroundColor: categoria.corIcone }]}>
                <Text style={styles.cardEmoji}>{categoria.emoji}</Text>
              </View>

              {/* Textos */}
              <Text style={styles.cardTitulo}>{categoria.titulo}</Text>
              <Text style={styles.cardDescricao}>{categoria.descricao}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Box de dica */}
        <View style={styles.tipBox}>
          <Ionicons name="bulb" size={24} color="#F57C00" style={{ marginRight: 12 }} />
          <View style={styles.tipContent}>
            <Text style={styles.tipTitle}>Lembrete de Segurança</Text>
            <Text style={styles.tipText}>
              Use o botão <Text style={styles.tipBold}>SOS</Text> flutuante (canto direito) para emergências e o botão <Text style={styles.tipBold}>Chat</Text> (canto esquerdo) para falar com a IA!
            </Text>
          </View>
        </View>

        <View style={{ height: 32 }} />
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
    paddingVertical: Spacing.xl,
    paddingTop: 60, // Added explicit padding top to account for status bar if not using SafeAreaView for header
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    ...Shadows.md,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    marginBottom: Spacing.md,
  },
  headerTitle: {
    fontSize: 24,
    fontFamily: Typography.fontFamily.bold,
    color: '#FFF',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    fontFamily: Typography.fontFamily.regular,
    color: 'rgba(255,255,255,0.9)',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: Spacing.md,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.sm,
    paddingBottom: Spacing.lg,
  },
  card: {
    width: '48%',
    height: 220,
    marginBottom: Spacing.md,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    ...Shadows.sm,
    justifyContent: 'space-between',
  },
  badge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: Colors.surface,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  badgeText: {
    fontSize: 12,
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


