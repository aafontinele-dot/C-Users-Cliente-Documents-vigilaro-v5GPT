import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';

const KIT_ITEMS = [
  { id: '1', text: 'Lanterna e pilhas extras', category: 'Básico' },
  { id: '2', text: 'Kit de Primeiros Socorros', category: 'Saúde' },
  { id: '3', text: 'Água potável (2L por pessoa)', category: 'Sobrevivência' },
  { id: '4', text: 'Alimentos não perecíveis', category: 'Sobrevivência' },
  { id: '5', text: 'Apito (para sinalização)', category: 'Básico' },
  { id: '6', text: 'Cópia de documentos', category: 'Documentos' },
  { id: '7', text: 'Dinheiro em espécie', category: 'Financeiro' },
  { id: '8', text: 'Lista de contatos de emergência', category: 'Documentos' },
];

export default function KitEmergenciaScreen({ navigation }) {
  const [checkedItems, setCheckedItems] = useState([]);

  useEffect(() => {
    loadState();
  }, []);

  const loadState = async () => {
    try {
      const saved = await AsyncStorage.getItem('@kit_emergencia_state');
      if (saved) {
        setCheckedItems(JSON.parse(saved));
      }
    } catch (error) {
      console.error('Error loading kit state:', error);
    }
  };

  const toggleItem = async (id) => {
    let newItems;
    if (checkedItems.includes(id)) {
      newItems = checkedItems.filter(item => item !== id);
    } else {
      newItems = [...checkedItems, id];
    }
    setCheckedItems(newItems);
    try {
      await AsyncStorage.setItem('@kit_emergencia_state', JSON.stringify(newItems));
    } catch (error) {
      console.error('Error saving kit state:', error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Kit de Emergência</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.infoCard}>
          <Ionicons name="medkit-outline" size={48} color={Colors.primary} />
          <Text style={styles.infoTitle}>Esteja Preparado</Text>
          <Text style={styles.infoDesc}>
            Mantenha este kit em local de fácil acesso. Verifique a validade dos itens a cada 6 meses.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Checklist do Kit</Text>

        <View style={styles.listContainer}>
          {KIT_ITEMS.map((item) => {
            const isChecked = checkedItems.includes(item.id);
            return (
              <TouchableOpacity
                key={item.id}
                style={styles.itemRow}
                onPress={() => toggleItem(item.id)}
                activeOpacity={0.7}
              >
                <View style={[styles.checkbox, isChecked && styles.checkboxChecked]}>
                  {isChecked && <Ionicons name="checkmark" size={16} color="#FFF" />}
                </View>
                <View style={styles.itemTextContainer}>
                  <Text style={[styles.itemText, isChecked && styles.itemTextChecked]}>
                    {item.text}
                  </Text>
                  <Text style={styles.itemCategory}>{item.category}</Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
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
    padding: Spacing.lg,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.surfaceVariant,
    gap: Spacing.md,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: Typography.sizes.lg,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.textPrimary,
  },
  content: {
    padding: Spacing.md,
  },
  infoCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xl,
    padding: Spacing.xl,
    alignItems: 'center',
    marginBottom: Spacing.xl,
    ...Shadows.md,
  },
  infoTitle: {
    fontSize: Typography.sizes.xl,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.textPrimary,
    marginTop: Spacing.md,
    marginBottom: Spacing.xs,
  },
  infoDesc: {
    fontSize: Typography.sizes.md,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  sectionTitle: {
    fontSize: Typography.sizes.lg,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
    marginLeft: Spacing.xs,
  },
  listContainer: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    ...Shadows.sm,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.surfaceVariant,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  checkboxChecked: {
    backgroundColor: Colors.primary,
  },
  itemTextContainer: {
    flex: 1,
  },
  itemText: {
    fontSize: Typography.sizes.md,
    color: Colors.textPrimary,
  },
  itemTextChecked: {
    textDecorationLine: 'line-through',
    color: Colors.textTertiary,
  },
  itemCategory: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
    marginTop: 2,
  },
});

