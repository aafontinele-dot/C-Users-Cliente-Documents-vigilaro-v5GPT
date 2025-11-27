/**
 * TabNavigator.js
 * Navegação por Tabs (Bottom Tab Navigator)
 * Vigilaro Care V5 - Redesign Minimalista
 * CORREÇÃO: Footer com espaço para botões Android
 */

import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography } from '../utils/Theme';

// Importar telas principais
import HomeCompletaScreen from '../screens/HomeCompletaScreen';
import ChecklistScreen from '../screens/ChecklistScreen';
import EmergenciaScreen from '../screens/EmergenciaScreen';
import PerfisScreen from '../screens/PerfisScreen';

const Tab = createBottomTabNavigator();

// ============================================
// ÍCONES CUSTOMIZADOS
// ============================================

const TabIcon = ({ focused, iconName, label }) => {
  return (
    <View style={styles.iconContainer}>
      <Ionicons
        name={focused ? iconName : `${iconName}-outline`}
        size={24}
        color={focused ? Colors.primary : Colors.textTertiary}
      />
      <Text style={[
        styles.iconLabel,
        { color: focused ? Colors.primary : Colors.textTertiary }
      ]}>
        {label}
      </Text>
    </View>
  );
};

// ============================================
// TAB NAVIGATOR COM CORREÇÃO DE FOOTER
// ============================================

export default function TabNavigator() {
  const insets = useSafeAreaInsets();

  // Ajuste manual para Android para garantir visibilidade acima da navbar
  const isAndroid = Platform.OS === 'android';

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: Colors.white,
          borderTopWidth: 1,
          borderTopColor: Colors.surfaceVariant,
          elevation: 8,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.1,
          shadowRadius: 3,

          // UX/UI: Layout limpo e nativo
          // Confiamos no app.json para a barra do sistema e usamos o safe area padrão
          paddingBottom: Math.max(insets.bottom, 10),
          paddingTop: 12,
          height: undefined,
          minHeight: 70,
        },
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.textTertiary,
        tabBarShowLabel: false,
      }}
    >
      {/* Home */}
      <Tab.Screen
        name="HomeTab"
        component={HomeCompletaScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} iconName="home" label="Início" />
          ),
        }}
      />

      {/* Emergência */}
      <Tab.Screen
        name="EmergenciaTab"
        component={EmergenciaScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} iconName="alert-circle" label="SOS" />
          ),
        }}
      />

      {/* Checklists */}
      <Tab.Screen
        name="ChecklistTab"
        component={ChecklistScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} iconName="checkbox" label="Listas" />
          ),
        }}
      />

      {/* Perfil */}
      <Tab.Screen
        name="PerfilTab"
        component={PerfisScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} iconName="person" label="Perfil" />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

// ============================================
// ESTILOS
// ============================================

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.surfaceVariant,
    paddingTop: 8,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },

  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
  },

  iconLabel: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.medium,
  },
});