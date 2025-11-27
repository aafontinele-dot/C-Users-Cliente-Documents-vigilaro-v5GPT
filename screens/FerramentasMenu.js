/**
 * FerramentasMenu.js
 * Menu principal de Ferramentas e Recursos
 * Vigilaro Care V5
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

export default function FerramentasMenu({ navigation }) {
  const insets = useSafeAreaInsets();
  const items = [
    // ... items (unchanged)
  ];

  return (
    <SafeAreaView style={[styles.container, { paddingTop: insets.top }]} edges={['left', 'right']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Text style={styles.headerEmoji}>🛠️</Text>
          <View>
            <Text style={styles.headerTitle}>Ferramentas</Text>
            <Text style={styles.headerSubtitle}>e Recursos</Text>
          </View>
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: 100 + insets.bottom }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Destaque */}
        <View style={styles.highlightBox}>
          <Text style={styles.highlightEmoji}>✨</Text>
          <View style={styles.highlightContent}>
            <Text style={styles.highlightTitle}>Novidade!</Text>
            <Text style={styles.highlightText}>
              Análise IA de Riscos agora disponível - tire uma foto e descubra perigos ocultos
            </Text>
          </View>
        </View>

        {/* Grid de cards */}
        <View style={styles.grid}>
          {items.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[styles.card, { backgroundColor: item.cor }]}
              onPress={() => navigation.navigate(item.tela)}
              activeOpacity={0.7}
            >
              <View style={[styles.iconContainer, { backgroundColor: item.corIcone }]}>
                <Text style={styles.cardEmoji}>{item.emoji}</Text>
              </View>
              <Text style={styles.cardTitulo}>{item.titulo}</Text>
              <Text style={styles.cardSubtitulo}>{item.subtitulo}</Text>
              <Text style={styles.cardDescricao}>{item.descricao}</Text>
              {item.badge && (
                <View style={[
                  styles.badge,
                  item.badge === 'Em breve' ? styles.badgeSoon : styles.badgeNew
                ]}>
                  <Text style={styles.badgeText}>{item.badge}</Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  backIcon: {
    fontSize: 28,
    color: '#007AFF',
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  headerEmoji: {
    fontSize: 32,
    marginRight: 12,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#212121',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#757575',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 120,
  },
  highlightBox: {
    flexDirection: 'row',
    backgroundColor: '#E3F2FD',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    alignItems: 'center',
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
  },
  highlightEmoji: {
    fontSize: 32,
    marginRight: 12,
  },
  highlightContent: {
    flex: 1,
  },
  highlightTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1565C0',
    marginBottom: 4,
  },
  highlightText: {
    fontSize: 13,
    color: '#424242',
    lineHeight: 18,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: '48%',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    minHeight: 180,
    position: 'relative',
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardEmoji: {
    fontSize: 28,
  },
  cardTitulo: {
    fontSize: 16,
    fontWeight: '600',
    color: '#212121',
    marginBottom: 4,
  },
  cardSubtitulo: {
    fontSize: 12,
    color: '#757575',
    marginBottom: 6,
    fontWeight: '500',
  },
  cardDescricao: {
    fontSize: 11,
    color: '#9E9E9E',
    lineHeight: 14,
  },
  badge: {
    position: 'absolute',
    top: 12,
    right: 12,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  badgeNew: {
    backgroundColor: '#4CAF50',
  },
  badgeSoon: {
    backgroundColor: '#FF9800',
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#fff',
  },
});
