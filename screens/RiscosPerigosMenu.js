/**
 * RiscosPerigosMenu.js
 * Submenu com GRID 2x2 - Riscos e Perigos
 * Vigilaro Care V5
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Platform,
} from 'react-native';
import { Colors, Typography } from '../utils/Theme';

export default function RiscosPerigosMenu({ navigation }) {
  const menuItems = [
    { 
      icon: '🐍', 
      title: 'Animais Peçonhentos', 
      route: 'AnimaisPeconhentos',
      color: '#FF9800'
    },
    { 
      icon: '🌿', 
      title: 'Plantas Tóxicas', 
      route: 'PlantasToxicas',
      color: '#4CAF50'
    },
    { 
      icon: '🧪', 
      title: 'Produtos Perigosos', 
      route: 'ProdutosPerigosos',
      color: '#9C27B0'
    },
    { 
      icon: '⚡', 
      title: 'Riscos Físicos', 
      route: 'RiscosFisicos',
      color: '#F44336'
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar 
        barStyle="light-content" 
        backgroundColor="#FF9800"
        translucent={false}
      />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Riscos e Perigos</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Grid 2x2 */}
        <View style={styles.grid}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.gridCard, { borderLeftColor: item.color }]}
              onPress={() => navigation.navigate(item.route)}
            >
              {/* Ícone grande */}
              <Text style={styles.cardIcon}>{item.icon}</Text>
              
              {/* Título */}
              <Text style={styles.cardTitle}>{item.title}</Text>
            </TouchableOpacity>
          ))}
        </View>
        
        <View style={styles.bottomSpace} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 0 : 0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FF9800',
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    fontSize: 28,
    color: Colors.white,
    fontWeight: Typography.weights.bold,
  },
  headerTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: Typography.weights.bold,
    color: Colors.white,
    textAlign: 'center',
    marginHorizontal: 8,
  },
  headerSpacer: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  // GRID 2x2
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 8,
    justifyContent: 'space-between',
  },
  gridCard: {
    width: '48%',
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 20,
    marginBottom: 12,
    alignItems: 'center',
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    minHeight: 120,
    justifyContent: 'center',
  },
  cardIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: Typography.weights.semibold,
    color: Colors.textPrimary,
    textAlign: 'center',
    lineHeight: 18,
  },
  bottomSpace: {
    height: 100,
  },
});