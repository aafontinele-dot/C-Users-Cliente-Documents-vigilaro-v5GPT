// screens/ChecklistReformaScreen.js
import React, { useState, useMemo, useEffect } from 'react';
import { SafeAreaView, View, Text, StyleSheet, Switch, TouchableOpacity, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { RENOVATION_CHECKLISTS, RENOVATION_TYPES } from '../data/renovationChecklists';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';
import GamificationService from '../services/GamificationService';

export default function ChecklistReformaScreen({ route, navigation }) {
  const { renovationType = RENOVATION_TYPES.HOME } = route.params || {};

  const ITEMS = useMemo(() => {
    return RENOVATION_CHECKLISTS[renovationType] || RENOVATION_CHECKLISTS[RENOVATION_TYPES.HOME];
  }, [renovationType]);

  const [state, setState] = useState({});
  const [durationDays, setDurationDays] = useState(7);

  // Load saved state
  useEffect(() => {
    async function loadState() {
      try {
        const key = `@checklist_reforma_${renovationType}`;
        const saved = await AsyncStorage.getItem(key);
        if (saved) {
          setState(JSON.parse(saved));
        } else {
          // Initialize default
          const initialState = ITEMS.reduce((s, it) => ({ ...s, [it.key]: false }), {});
          setState(initialState);
        }
      } catch (e) {
        console.warn('Failed to load checklist state', e);
      }
    }
    loadState();
  }, [ITEMS, renovationType]);

  // Save state on change
  const toggle = async (key) => {
    const newState = { ...state, [key]: !state[key] };
    setState(newState);
    try {
      const keyStorage = `@checklist_reforma_${renovationType}`;
      await AsyncStorage.setItem(keyStorage, JSON.stringify(newState));
    } catch (e) {
      console.warn('Failed to save checklist state', e);
    }
  };

  const completedCount = useMemo(() => ITEMS.filter(i => state[i.key]).length, [state, ITEMS]);

  const tempIndex = useMemo(() => {
    const base = 90;
    const penalty = ((ITEMS.length - completedCount) / ITEMS.length) * 40;
    return Math.max(10, Math.round(base - penalty));
  }, [completedCount, ITEMS]);

  async function ativarModo() {
    await GamificationService.addPoints('CHECKLIST_COMPLETE');
    navigation.navigate('ModoSituacaoAtiva', {
      type: 'reforma',
      title: `Reforma (${renovationType})`,
      durationDays,
      tempIndex,
      checklistState: state,
    });
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.inner}>
        <Text style={styles.title}>Checklist: Reforma</Text>
        <Text style={styles.subtitle}>Tipo: {renovationType.toUpperCase()}</Text>

        <View style={styles.indexRow}>
          <View>
            <Text style={styles.indexLabel}>Índice temporário</Text>
            <Text style={styles.indexValue}>{tempIndex}%</Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={{ color: Colors.textSecondary }}>Duração estimada</Text>
            <Text style={{ fontWeight: Typography.weights.bold, color: Colors.textPrimary }}>{durationDays} dias</Text>
          </View>
        </View>

        <View style={{ marginTop: Spacing.md }}>
          {ITEMS.map(it => (
            <View key={it.key} style={styles.itemRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.itemLabel}>{it.label}</Text>
              </View>
              <Switch
                value={!!state[it.key]}
                onValueChange={() => toggle(it.key)}
                trackColor={{ false: Colors.surfaceVariant, true: Colors.primary }}
                thumbColor={Colors.white}
              />
            </View>
          ))}
        </View>

        <TouchableOpacity style={styles.primaryButton} onPress={ativarModo}>
          <Text style={styles.primaryText}>Ativar modo Reforma</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.ghostButton} onPress={() => navigation.goBack()}>
          <Text style={styles.ghostText}>Voltar</Text>
        </TouchableOpacity>

        <View style={{ height: Spacing.xl }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  inner: { padding: Spacing.lg },
  title: { fontSize: Typography.sizes.xl, fontWeight: Typography.weights.bold, color: Colors.textPrimary },
  subtitle: { color: Colors.textSecondary, marginTop: Spacing.xs, fontSize: Typography.sizes.md },
  indexRow: { marginTop: Spacing.md, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  indexLabel: { color: Colors.textSecondary, fontSize: Typography.sizes.sm },
  indexValue: { fontSize: Typography.sizes.xxl, fontWeight: Typography.weights.bold, color: Colors.primary },
  itemRow: {
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    ...Shadows.sm,
  },
  itemLabel: { color: Colors.textPrimary, fontWeight: Typography.weights.medium, fontSize: Typography.sizes.sm },
  primaryButton: {
    marginTop: Spacing.lg,
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    ...Shadows.sm,
  },
  primaryText: { color: Colors.white, fontWeight: Typography.weights.bold, fontSize: Typography.sizes.md },
  ghostButton: { marginTop: Spacing.md, alignItems: 'center' },
  ghostText: { color: Colors.textSecondary, fontSize: Typography.sizes.sm },
});
