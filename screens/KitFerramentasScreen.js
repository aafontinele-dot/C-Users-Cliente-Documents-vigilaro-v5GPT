import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Colors, Spacing, Shadows, BorderRadius } from '../utils/Theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import GamificationService from '../services/GamificationService';

const STORAGE_KEY = '@kit_ferramentas_state';

export default function KitFerramentasScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [checkedItems, setCheckedItems] = useState({});

  useEffect(() => {
    loadState();
  }, []);

  const loadState = async () => {
    try {
      const saved = await AsyncStorage.getItem(STORAGE_KEY);
      if (saved) {
        setCheckedItems(JSON.parse(saved));
      }
    } catch (error) {
      console.error('Error loading ferramentas state:', error);
    }
  };

  const toggleItem = async (id) => {
    const newState = { ...checkedItems, [id]: !checkedItems[id] };
    setCheckedItems(newState);

    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newState));
    } catch (error) {
      console.error('Error saving ferramentas state:', error);
    }

    if (!checkedItems[id]) {
      GamificationService.addPoints('CHECKLIST_ITEM');
    }
  };

  const tools = [
    { id: 'martelo', name: 'Martelo', desc: 'Para pregos e ajustes.', icon: 'hammer' },
    { id: 'chave_fenda', name: 'Chave de Fenda', desc: 'Para parafusos com fenda reta.', icon: 'construct' },
    { id: 'chave_philips', name: 'Chave Philips', desc: 'Para parafusos em cruz.', icon: 'construct' },
    { id: 'alicate', name: 'Alicate Universal', desc: 'Cortar fios e segurar peças.', icon: 'cut' },
    { id: 'trena', name: 'Trena (3m ou 5m)', desc: 'Para medições.', icon: 'resize' },
    { id: 'fita_isolante', name: 'Fita Isolante', desc: 'Reparos elétricos temporários.', icon: 'flash-off' },
    { id: 'lanterna', name: 'Lanterna', desc: 'Para locais escuros.', icon: 'flashlight' },
    { id: 'estilete', name: 'Estilete', desc: 'Cortes precisos.', icon: 'create' },
    { id: 'nivel', name: 'Nível', desc: 'Alinhar quadros e prateleiras.', icon: 'swap-horizontal' },
    { id: 'parafusos', name: 'Kit Parafusos/Pregos', desc: 'Tamanhos variados.', icon: 'apps' },
  ];

  const progress = Object.values(checkedItems).filter(Boolean).length / tools.length;

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Kit de Ferramentas</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.heroCard}>
          <View style={styles.heroIconCircle}>
            <Ionicons name="construct" size={40} color="#FFF" />
          </View>
          <Text style={styles.heroTitle}>Kit Básico Doméstico</Text>
          <Text style={styles.heroSubtitle}>
            Itens essenciais para pequenos reparos e manutenção da casa.
          </Text>

          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: `${progress * 100}%` }]} />
          </View>
          <Text style={styles.progressText}>{Math.round(progress * 100)}% completo</Text>
        </View>

        <Text style={styles.sectionTitle}>Lista de Itens</Text>

        {tools.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={[styles.itemCard, checkedItems[item.id] && styles.itemCardChecked]}
            onPress={() => toggleItem(item.id)}
            activeOpacity={0.7}
          >
            <View style={[styles.itemIcon, checkedItems[item.id] ? styles.itemIconChecked : styles.itemIconUnchecked]}>
              <Ionicons name={checkedItems[item.id] ? "checkmark" : item.icon} size={20} color={checkedItems[item.id] ? "#FFF" : "#666"} />
            </View>
            <View style={styles.itemInfo}>
              <Text style={[styles.itemName, checkedItems[item.id] && styles.itemNameChecked]}>{item.name}</Text>
              <Text style={styles.itemDesc}>{item.desc}</Text>
            </View>
            <View style={styles.checkbox}>
              {checkedItems[item.id] && <Ionicons name="checkmark" size={16} color="#FFF" />}
            </View>
          </TouchableOpacity>
        ))}

        <View style={styles.tipBox}>
          <Ionicons name="bulb" size={24} color="#F59E0B" />
          <Text style={styles.tipText}>
            Mantenha sua caixa de ferramentas em local seco e longe do alcance de crianças.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F7',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 16,
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  backBtn: {
    marginRight: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.textPrimary,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  heroCard: {
    backgroundColor: '#2196F3',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    marginBottom: 24,
    ...Shadows.md,
  },
  heroIconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 8,
    textAlign: 'center',
  },
  heroSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
    marginBottom: 20,
  },
  progressBarBg: {
    width: '100%',
    height: 8,
    backgroundColor: 'rgba(0,0,0,0.2)',
    borderRadius: 4,
    marginBottom: 8,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#FFF',
    borderRadius: 4,
  },
  progressText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#EEE',
  },
  itemCardChecked: {
    backgroundColor: '#F0F9FF',
    borderColor: '#2196F3',
  },
  itemIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  itemIconUnchecked: {
    backgroundColor: '#F5F5F5',
  },
  itemIconChecked: {
    backgroundColor: '#2196F3',
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 2,
  },
  itemNameChecked: {
    color: '#2196F3',
    textDecorationLine: 'line-through',
  },
  itemDesc: {
    fontSize: 12,
    color: '#888',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#DDD',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
  },
  tipBox: {
    flexDirection: 'row',
    backgroundColor: '#FFF8E1',
    padding: 16,
    borderRadius: 12,
    marginTop: 12,
    alignItems: 'center',
    borderLeftWidth: 4,
    borderLeftColor: '#F59E0B',
  },
  tipText: {
    flex: 1,
    marginLeft: 12,
    color: '#D97706',
    fontSize: 14,
  },
});


