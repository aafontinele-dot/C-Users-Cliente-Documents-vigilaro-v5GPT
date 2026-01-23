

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

export default function PerfisConfiguracoesMenu({ navigation }) {
  const menuItems = [
    {
      icon: '👤',
      title: 'Perfis Familiares',
      route: 'PerfilWizard',
      color: '#2196F3'
    },
    {
      icon: '🎙️',
      title: 'Voz do Assistente',
      route: 'VoiceConfig',
      color: '#6366F1'
    },
    {
      icon: '🛡️',
      title: 'Dispositivos de Segurança',
      route: 'DispositivosSeguranca',
      color: '#4CAF50'
    },
    {
      icon: '📜',
      title: 'Termos de Uso',
      route: 'TermosCondicoes',
      color: '#FF9800'
    },
    {
      icon: 'ℹ️',
      title: 'Sobre o Vigilaro Care',
      route: 'Sobre',
      color: '#9C27B0'
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#9C27B0"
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
        <Text style={styles.headerTitle}>Perfis e Configurações</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.menuItem}
              onPress={() => navigation.navigate(item.route)}
            >
              <View style={[styles.itemBorder, { backgroundColor: item.color }]} />
              <Text style={styles.itemIcon}>{item.icon}</Text>
              <Text style={styles.itemTitle}>{item.title}</Text>
              <Text style={styles.itemArrow}>►</Text>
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
    backgroundColor: '#F5F7FA',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 0 : 0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#9C27B0',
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
  content: {
    padding: 16,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  itemBorder: {
    width: 4,
    height: '100%',
    position: 'absolute',
    left: 0,
    borderTopLeftRadius: 12,
    borderBottomLeftRadius: 12,
  },
  itemIcon: {
    fontSize: 28,
    marginLeft: 8,
    marginRight: 16,
  },
  itemTitle: {
    flex: 1,
    fontSize: 15,
    fontWeight: Typography.weights.medium,
    color: Colors.textPrimary,
  },
  itemArrow: {
    fontSize: 20,
    color: Colors.textTertiary,
  },
});

