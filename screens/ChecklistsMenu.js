

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Spacing, Shadows } from '../utils/Theme';

import { AMBIENTES, CHECKLISTS } from '../data/mapeamento_dados';

export default function ChecklistsMenu({ navigation, route }) {
  const insets = useSafeAreaInsets();
  const { environmentId } = route.params || {};

  const isLevel2 = !!environmentId;

  let displayItems = [];
  let headerTitle = 'Mapeamento Doméstico';
  let headerSubtitle = 'Auditoria por Ambientes';
  let headerColors = ['#0097A7', '#00BCD4']; // Cyan Gradient default
  let headerIcon = 'home';

  if (!isLevel2) {
    displayItems = AMBIENTES;
  } else {
    const envData = AMBIENTES.find(a => a.id === environmentId);
    const checklistData = CHECKLISTS[environmentId];

    if (envData && checklistData) {
      headerTitle = envData.nome;
      headerSubtitle = 'Selecione uma categoria para auditar';
      headerColors = [envData.cor, envData.cor]; // Use environment color or a gradient variant
      headerIcon = envData.emoji; // Use emoji as icon logic or generic

      displayItems = checklistData.categorias.map((cat, index) => ({
        id: `${environmentId}-${index}`,
        nome: cat.nome,
        emoji: cat.emoji,
        descricao: `${cat.itens.length} itens de verificação`,
        cor: '#FFF', // White card
        iconColor: envData.cor, // Icon matches env color
        auditData: {
          id: `${environmentId}-${index}`,
          titulo: `${cat.nome} (${envData.nome})`,
          cor: envData.cor,
          itens: cat.itens
        }
      }));
    }
  }

  const handlePress = (item) => {
    if (!isLevel2) {
      navigation.push('ChecklistsMenu', { environmentId: item.id });
    } else {
      navigation.navigate('ChecklistAuditScreen', { area: item.auditData });
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />

      {/* Header com Gradiente */}
      <LinearGradient
        colors={isLevel2 ? [headerColors[0], headerColors[0]] : ['#00695C', '#00897B']} // Teal Gradient for Main
        style={styles.header}
      >
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{headerTitle}</Text>
        <Text style={styles.headerSubtitle}>{headerSubtitle}</Text>
      </LinearGradient>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: 100 + insets.bottom }]}
        showsVerticalScrollIndicator={false}
      >
        {!isLevel2 && (
          <View style={styles.introBox}>
            <Text style={styles.introText}>
              Selecione um ambiente da sua casa para iniciar a inspeção de segurança.
            </Text>
          </View>
        )}

        <View style={styles.grid}>
          {displayItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.card,
                { backgroundColor: item.cor || '#FFF' },
              ]}
              onPress={() => handlePress(item)}
              activeOpacity={0.8}
            >
              <View style={[
                styles.iconContainer,
                { backgroundColor: isLevel2 ? item.iconColor + '20' : '#FFF' } // Light bg for level 2 icons
              ]}>
                <Text style={styles.cardEmoji}>{item.emoji}</Text>
              </View>

              <View style={styles.cardContent}>
                <Text style={[styles.cardTitulo, !isLevel2 && { color: '#FFF' }]}>{item.nome}</Text>
                <Text style={[styles.cardDescricao, !isLevel2 && { color: 'rgba(255,255,255,0.9)' }]}>
                  {item.descricao}
                </Text>
              </View>

              {isLevel2 && (
                <Ionicons name="chevron-forward" size={20} color="#BDBDBD" />
              )}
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
    backgroundColor: '#F5F5F5',
  },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.xl,
    paddingTop: 60,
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
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
  },
  introBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  introText: {
    fontSize: 14,
    color: '#424242',
    textAlign: 'center',
  },
  grid: {
    gap: 12,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    minHeight: 80,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
    backgroundColor: 'rgba(255,255,255,0.2)', // Default for colored cards
  },
  cardEmoji: {
    fontSize: 24,
  },
  cardContent: {
    flex: 1,
  },
  cardTitulo: {
    fontSize: 18,
    fontWeight: '700',
    color: '#212121',
    marginBottom: 4,
  },
  cardDescricao: {
    fontSize: 12,
    color: '#616161',
  },
});


