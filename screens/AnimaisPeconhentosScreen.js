/**
 * AnimaisPeconhentosScreen.js
 * Lista de animais peçonhentos com dados do CIATOX.
 * Vigilaro Care V5
 */

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Modal, ScrollView, Linking } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { animaisPorEstado, animaisCatalog } from '../data/animais_ciatox';
import { BriefingService } from '../services/BriefingService';

const ESTADOS = Object.keys(animaisPorEstado).sort();

export default function AnimaisPeconhentosScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [selectedState, setSelectedState] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    loadUserLocation();
  }, []);

  const loadUserLocation = async () => {
    // 1. Tentar carregar do Perfil/Briefing
    const briefing = await BriefingService.getBriefing();
    if (briefing && briefing.estado && animaisPorEstado[briefing.estado]) {
      setSelectedState(briefing.estado);
    }
    // 2. Futuro: Implementar Geolocation aqui como fallback ou override
  };

  const handleCallCiatox = () => {
    Linking.openURL('tel:08007226001');
  };

  const renderCiatoxCard = () => (
    <View style={styles.ciatoxCard}>
      <View style={styles.ciatoxInfo}>
        <Text style={styles.ciatoxTitle}>Emergência Toxicológica</Text>
        <Text style={styles.ciatoxSubtitle}>
          {selectedState ? `CIATOX - ${animaisPorEstado[selectedState].estado}` : 'CIATOX Nacional'}
        </Text>
        <Text style={styles.ciatoxPhone}>0800 722 6001</Text>
      </View>
      <TouchableOpacity style={styles.callBtn} onPress={handleCallCiatox}>
        <Ionicons name="call" size={24} color="#FFF" />
        <Text style={styles.callBtnText}>Ligar</Text>
      </TouchableOpacity>
    </View>
  );

  const renderStateHeader = () => (
    <View style={styles.filterContainer}>
      <Text style={styles.filterLabel}>Localização Detectada:</Text>
      <TouchableOpacity
        style={styles.stateSelector}
        onPress={() => setModalVisible(true)}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Ionicons name="location" size={20} color={Colors.primary} style={{ marginRight: 8 }} />
          <Text style={styles.stateSelectorText}>
            {selectedState ? `${selectedState} - ${animaisPorEstado[selectedState].estado}` : 'Selecionar Manualmente'}
          </Text>
        </View>
        <Ionicons name="chevron-down" size={20} color={Colors.textSecondary} />
      </TouchableOpacity>
    </View>
  );

  const renderAnimalList = () => {
    if (!selectedState) {
      return (
        <View style={styles.emptyState}>
          <Ionicons name="map-outline" size={48} color={Colors.textTertiary} />
          <Text style={styles.emptyStateText}>
            Não identificamos sua localização automaticamente. Por favor, selecione seu estado acima.
          </Text>
          <Text style={styles.sectionTitle}>Guia Geral (Nacional)</Text>
          {animaisCatalog.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.card}
              onPress={() => navigation.navigate('AnimaisDetail', { animal: item })}
            >
              <View style={[styles.iconBox, { backgroundColor: '#FEF3C7' }]}>
                <Ionicons name="warning" size={24} color="#D97706" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.cardTitle}>{item.nomePopular}</Text>
                <Text style={styles.cardDesc} numberOfLines={2}>{item.descricao}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={Colors.textTertiary} />
            </TouchableOpacity>
          ))}
        </View>
      );
    }

    const data = animaisPorEstado[selectedState];

    return (
      <View style={styles.stateContent}>
        <View style={[styles.alertBox, { backgroundColor: '#FEF2F2', borderColor: '#F87171' }]}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
            <Ionicons name="skull-outline" size={20} color="#DC2626" style={{ marginRight: 8 }} />
            <Text style={[styles.alertTitle, { color: '#DC2626' }]}>Peçonhentos (Perigosos)</Text>
          </View>
          {data.peconhentos.map((animal, index) => (
            <Text key={index} style={styles.listItem}>• {animal}</Text>
          ))}
        </View>

        <View style={[styles.alertBox, { backgroundColor: '#ECFDF5', borderColor: '#34D399', marginTop: 16 }]}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
            <Ionicons name="checkmark-circle-outline" size={20} color="#059669" style={{ marginRight: 8 }} />
            <Text style={[styles.alertTitle, { color: '#059669' }]}>Não Peçonhentos / Comuns</Text>
          </View>
          {data.naoPeconhentos.map((animal, index) => (
            <Text key={index} style={styles.listItem}>• {animal}</Text>
          ))}
        </View>

        <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Catálogo Detalhado</Text>
        {animaisCatalog.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.card}
            onPress={() => navigation.navigate('AnimaisDetail', { animal: item })}
          >
            <View style={[styles.iconBox, { backgroundColor: '#FEF3C7' }]}>
              <Ionicons name="warning" size={24} color="#D97706" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>{item.nomePopular}</Text>
              <Text style={styles.cardDesc} numberOfLines={2}>{item.descricao}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={Colors.textTertiary} />
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#F59E0B', '#D97706']}
        style={[styles.header, { paddingTop: insets.top + 10 }]}
      >
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Animais Peçonhentos</Text>
        <Text style={styles.headerSubtitle}>Identificação e Prevenção</Text>
      </LinearGradient>

      <ScrollView contentContainerStyle={styles.content}>
        {renderCiatoxCard()}
        {renderStateHeader()}
        {renderAnimalList()}
      </ScrollView>

      {/* State Selection Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Selecione o Estado</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Ionicons name="close" size={24} color={Colors.textPrimary} />
              </TouchableOpacity>
            </View>
            <FlatList
              data={ESTADOS}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.modalItem}
                  onPress={() => {
                    setSelectedState(item);
                    setModalVisible(false);
                  }}
                >
                  <Text style={styles.modalItemText}>{item} - {animaisPorEstado[item].estado}</Text>
                  {selectedState === item && <Ionicons name="checkmark" size={20} color={Colors.primary} />}
                </TouchableOpacity>
              )}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { paddingHorizontal: Spacing.lg, paddingBottom: Spacing.xl, borderBottomLeftRadius: 24, borderBottomRightRadius: 24, ...Shadows.md },
  backBtn: { marginBottom: Spacing.md, width: 40, height: 40, justifyContent: 'center' },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#FFF', marginBottom: 4 },
  headerSubtitle: { fontSize: 14, color: 'rgba(255,255,255,0.9)' },
  content: { padding: Spacing.lg },
  ciatoxCard: { backgroundColor: '#DC2626', borderRadius: BorderRadius.lg, padding: Spacing.md, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: Spacing.lg, ...Shadows.md },
  ciatoxInfo: { flex: 1 },
  ciatoxTitle: { color: '#FFF', fontSize: 12, fontWeight: 'bold', textTransform: 'uppercase', opacity: 0.9 },
  ciatoxSubtitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold', marginVertical: 2 },
  ciatoxPhone: { color: '#FFF', fontSize: 14, opacity: 0.9 },
  callBtn: { backgroundColor: '#FFF', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, flexDirection: 'row', alignItems: 'center', gap: 6 },
  callBtnText: { color: '#DC2626', fontWeight: 'bold', fontSize: 14 },
  filterContainer: { marginBottom: Spacing.lg },
  filterLabel: { fontSize: 14, color: Colors.textSecondary, marginBottom: 8, fontWeight: '600' },
  stateSelector: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: Colors.surface, padding: Spacing.md, borderRadius: BorderRadius.md, borderWidth: 1, borderColor: Colors.border },
  stateSelectorText: { fontSize: 16, color: Colors.textPrimary, fontWeight: '500' },
  emptyState: { alignItems: 'center', marginTop: Spacing.xl },
  emptyStateText: { textAlign: 'center', color: Colors.textSecondary, marginTop: Spacing.md, marginBottom: Spacing.xl, fontSize: 16 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: Colors.textPrimary, marginBottom: Spacing.md, alignSelf: 'flex-start' },
  alertBox: { padding: Spacing.md, borderRadius: BorderRadius.md, borderWidth: 1 },
  alertTitle: { fontSize: 16, fontWeight: 'bold' },
  listItem: { fontSize: 14, color: Colors.textPrimary, marginLeft: 8, marginTop: 4, lineHeight: 20 },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.surface, padding: Spacing.md, borderRadius: BorderRadius.md, marginBottom: Spacing.md, ...Shadows.sm },
  iconBox: { width: 48, height: 48, borderRadius: 24, justifyContent: 'center', alignItems: 'center', marginRight: Spacing.md },
  cardTitle: { fontSize: 16, fontWeight: 'bold', color: Colors.textPrimary, marginBottom: 2 },
  cardDesc: { fontSize: 12, color: Colors.textSecondary },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: Colors.surface, borderTopLeftRadius: 20, borderTopRightRadius: 20, height: '70%', padding: Spacing.lg },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.lg },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: Colors.textPrimary },
  modalItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: Colors.border },
  modalItemText: { fontSize: 16, color: Colors.textPrimary },
});