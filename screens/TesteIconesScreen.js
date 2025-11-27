 import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import Icon from '../components/Icon';

const TesteIconesScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Teste de Ícones SVG</Text>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Navegação</Text>
        <View style={styles.iconRow}>
          <View style={styles.iconItem}>
            <Icon name="home" category="navigation" size={48} color="#2563EB" />
            <Text style={styles.iconLabel}>Home</Text>
          </View>
          <View style={styles.iconItem}>
            <Icon name="checklists" category="navigation" size={48} color="#2563EB" />
            <Text style={styles.iconLabel}>Checklists</Text>
          </View>
          <View style={styles.iconItem}>
            <Icon name="educacao" category="navigation" size={48} color="#2563EB" />
            <Text style={styles.iconLabel}>Educação</Text>
          </View>
        </View>
      </View>

      <Text style={styles.footer}>Total: 69 ícones disponíveis!</Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 20,
    textAlign: 'center',
  },
  section: {
    marginBottom: 30,
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2563EB',
    marginBottom: 15,
  },
  iconRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
  },
  iconItem: {
    alignItems: 'center',
    marginBottom: 15,
    width: 80,
  },
  iconLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 5,
    textAlign: 'center',
  },
  footer: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#10B981',
    textAlign: 'center',
    marginVertical: 30,
  },
});

export default TesteIconesScreen;
