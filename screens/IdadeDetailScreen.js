import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useTheme } from '../utils/ThemeContext';

export default function IdadeDetailScreen({ route }) {
  const { theme } = useTheme();
  const { idade } = route.params || {};

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.content}>
        <Text style={[styles.title, { color: theme.text }]}>
          Segurança para {idade?.faixa || 'Crianças'}
        </Text>
        <Text style={[styles.description, { color: theme.text }]}>
          Conteúdo em desenvolvimento
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
  },
});

