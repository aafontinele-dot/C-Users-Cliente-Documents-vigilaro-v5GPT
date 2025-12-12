import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { useTheme } from '../utils/ThemeContext';
import CustomIcon from '../components/CustomIcon';

export default function ConceitoDetailScreen({ route, navigation }) {
  const { conceito } = route.params;
  const { theme } = useTheme();
  const styles = getStyles(theme);

  const renderSection = (title, icon, items) => {
    if (!items || items.length === 0) return null;

    return (
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{icon} {title}</Text>
        {items.map((item, index) => (
          <View key={index} style={styles.itemContainer}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.itemText}>{item}</Text>
          </View>
        ))}
      </View>
    );
  };

  const renderTextBox = (title, content, backgroundColor, borderColor, textColor) => {
    if (!content) return null;

    return (
      <View style={[styles.textBox, { backgroundColor, borderLeftColor: borderColor }]}>
        <Text style={[styles.textBoxTitle, { color: textColor }]}>{title}</Text>
        <Text style={[styles.textBoxContent, { color: textColor }]}>{content}</Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.emoji}>{conceito.emoji}</Text>
          <Text style={styles.title}>{conceito.titulo}</Text>
        </View>

        <View style={styles.content}>
          {renderTextBox(
            '📖 Definição',
            conceito.definicao,
            '#E8EAF6',
            '#3F51B5',
            '#1A237E'
          )}

          {renderTextBox(
            '⭐ Por que é importante?',
            conceito.importancia,
            '#E3F2FD',
            '#2196F3',
            '#0D47A1'
          )}

          {conceito.exemplos && conceito.exemplos.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>💡 Exemplos Práticos</Text>
              {conceito.exemplos.map((exemplo, index) => (
                <View key={index} style={styles.exampleCard}>
                  <Text style={styles.exampleText}>{exemplo}</Text>
                </View>
              ))}
            </View>
          )}

          {renderSection('🔍 Como Identificar', '🔍', conceito.comoIdentificar)}

          {renderSection('✅ Como Evitar/Prevenir', '✅', conceito.comoEvitar)}

          {conceito.estatisticas && (
            <View style={styles.statsSection}>
              <Text style={styles.statsSectionTitle}>📊 Estatísticas</Text>
              <Text style={styles.statsText}>{conceito.estatisticas}</Text>
            </View>
          )}

          {conceito.curiosidades && conceito.curiosidades.length > 0 && (
            <View style={styles.curiositySection}>
              <Text style={styles.curiositySectionTitle}>🤔 Você Sabia?</Text>
              {conceito.curiosidades.map((curiosidade, index) => (
                <View key={index} style={styles.curiosityItem}>
                  <Text style={styles.curiosityBullet}>💡</Text>
                  <Text style={styles.curiosityText}>{curiosidade}</Text>
                </View>
              ))}
            </View>
          )}

          <View style={styles.finalCard}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <CustomIcon name="alerta" size={20} />
              <Text style={styles.finalTitle}> Lembre-se</Text>
            </View>
            <Text style={styles.finalText}>
              Conhecimento é poder quando aplicado na prática. Use este conceito para tornar sua 
              casa mais segura e proteger quem você ama. A prevenção começa com compreensão e 
              termina com ação!
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <CustomIcon name="voltar" size={20} />
            <Text style={styles.backButtonText}> Voltar</Text>
          </View>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const getStyles = (theme) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    backgroundColor: '#3F51B5',
    padding: 24,
    alignItems: 'center',
  },
  emoji: {
    fontSize: 64,
    marginBottom: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  content: {
    padding: 16,
  },
  textBox: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    borderLeftWidth: 4,
  },
  textBoxTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  textBoxContent: {
    fontSize: 15,
    lineHeight: 24,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.text,
    marginBottom: 12,
  },
  itemContainer: {
    flexDirection: 'row',
    marginBottom: 10,
    paddingLeft: 8,
  },
  bullet: {
    fontSize: 16,
    color: '#3F51B5',
    marginRight: 8,
    fontWeight: 'bold',
  },
  itemText: {
    flex: 1,
    fontSize: 15,
    color: theme.text,
    lineHeight: 22,
  },
  exampleCard: {
    backgroundColor: theme.card,
    padding: 14,
    borderRadius: 10,
    marginBottom: 10,
    borderLeftWidth: 3,
    borderLeftColor: '#3F51B5',
  },
  exampleText: {
    fontSize: 15,
    color: theme.text,
    lineHeight: 22,
  },
  statsSection: {
    backgroundColor: '#E3F2FD',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
  },
  statsSectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1565C0',
    marginBottom: 12,
  },
  statsText: {
    fontSize: 14,
    color: '#0D47A1',
    lineHeight: 22,
  },
  curiositySection: {
    backgroundColor: '#FFF3E0',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#FF9800',
  },
  curiositySectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#E65100',
    marginBottom: 12,
  },
  curiosityItem: {
    flexDirection: 'row',
    marginBottom: 10,
    alignItems: 'flex-start',
  },
  curiosityBullet: {
    fontSize: 16,
    marginRight: 8,
  },
  curiosityText: {
    flex: 1,
    fontSize: 14,
    color: '#E65100',
    lineHeight: 20,
  },
  finalCard: {
    backgroundColor: '#E8F5E9',
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
    marginBottom: 80,
  },
  finalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 8,
  },
  finalText: {
    fontSize: 14,
    color: '#1B5E20',
    lineHeight: 22,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: theme.background,
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: theme.border,
  },
  backButton: {
    backgroundColor: '#3F51B5',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  backButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

