

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Modal, ScrollView, Linking, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { animaisPorEstado, animaisCatalog } from '../data/animais_ciatox';
import { BriefingService } from '../services/BriefingService';
import * as Location from 'expo-location';

const ESTADOS = Object.keys(animaisPorEstado).sort();

// Mapeamento de região para UF
const REGION_TO_UF = {
  'Acre': 'AC', 'Alagoas': 'AL', 'Amapá': 'AP', 'Amazonas': 'AM', 'Bahia': 'BA',
  'Ceará': 'CE', 'Distrito Federal': 'DF', 'Espírito Santo': 'ES', 'Goiás': 'GO',
  'Maranhão': 'MA', 'Mato Grosso': 'MT', 'Mato Grosso do Sul': 'MS', 'Minas Gerais': 'MG',
  'Pará': 'PA', 'Paraíba': 'PB', 'Paraná': 'PR', 'Pernambuco': 'PE', 'Piauí': 'PI',
  'Rio de Janeiro': 'RJ', 'Rio Grande do Norte': 'RN', 'Rio Grande do Sul': 'RS',
  'Rondônia': 'RO', 'Roraima': 'RR', 'Santa Catarina': 'SC', 'São Paulo': 'SP',
  'Sergipe': 'SE', 'Tocantins': 'TO'
};

export default function AnimaisPeconhentosScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [selectedState, setSelectedState] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [guideModalVisible, setGuideModalVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadUserLocation();
  }, []);

  const loadUserLocation = async () => {
    try {
      // Primeiro, tentar obter do briefing
      const briefing = await BriefingService.getBriefing();
      if (briefing && briefing.estado && animaisPorEstado[briefing.estado]) {
        setSelectedState(briefing.estado);
        setIsLoading(false);
        return;
      }

      // Se não tem no briefing, tentar geolocalização
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === 'granted') {
        const location = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });

        const [address] = await Location.reverseGeocodeAsync({
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
        });

        if (address && address.region) {
          const uf = REGION_TO_UF[address.region];
          if (uf && animaisPorEstado[uf]) {
            setSelectedState(uf);
          }
        }
      }
    } catch (error) {
      console.log('Erro ao obter localização:', error);
    } finally {
      setIsLoading(false);
    }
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

  const renderGuideButton = () => (
    <TouchableOpacity
      style={styles.guideBtn}
      onPress={() => setGuideModalVisible(true)}
    >
      <Ionicons name="book-outline" size={24} color="#FFF" />
      <View style={{ marginLeft: 12 }}>
        <Text style={styles.guideBtnTitle}>Guia de Prevenção</Text>
        <Text style={styles.guideBtnSubtitle}>Diferenças e Cuidados Gerais</Text>
      </View>
      <Ionicons name="chevron-forward" size={24} color="#FFF" style={{ marginLeft: 'auto' }} />
    </TouchableOpacity>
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
              <View style={[styles.iconBox, { backgroundColor: '#FEF3C7', overflow: 'hidden' }]}>
                {item.imagem ? (
                  <Image source={item.imagem} style={{ width: '100%', height: '100%' }} resizeMode="cover" />
                ) : (
                  <Ionicons name="warning" size={24} color="#D97706" />
                )}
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
            <View style={[styles.iconBox, { backgroundColor: '#FEF3C7', overflow: 'hidden' }]}>
              {item.imagem ? (
                <Image source={item.imagem} style={{ width: '100%', height: '100%' }} resizeMode="cover" />
              ) : (
                <Ionicons name="warning" size={24} color="#D97706" />
              )}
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
        {renderGuideButton()}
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

      {/* Guide Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={guideModalVisible}
        onRequestClose={() => setGuideModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { height: '85%' }]}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Guia de Segurança</Text>
              <TouchableOpacity onPress={() => setGuideModalVisible(false)}>
                <Ionicons name="close" size={24} color={Colors.textPrimary} />
              </TouchableOpacity>
            </View>
            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={styles.guideSection}>
                <Text style={styles.guideSectionTitle}>Peçonhento vs Venenoso</Text>
                <View style={styles.guideRow}>
                  <Text style={styles.guideEmoji}>🐍</Text>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.guideLabel}>Peçonhento</Text>
                    <Text style={styles.guideText}>Possui ferrão ou dentes para INJETAR o veneno (ex: cobras, escorpiões, abelhas).</Text>
                  </View>
                </View>
                <View style={styles.guideRow}>
                  <Text style={styles.guideEmoji}>🐸</Text>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.guideLabel}>Venenoso</Text>
                    <Text style={styles.guideText}>Tóxico se tocado ou ingerido, mas não ataca (ex: sapos, algumas plantas).</Text>
                  </View>
                </View>
              </View>

              <View style={styles.guideSection}>
                <Text style={styles.guideSectionTitle}>Prevenção em Casa</Text>
                <Text style={styles.listItem}>• Sacuda roupas e sapatos antes de usar.</Text>
                <Text style={styles.listItem}>• Afaste as camas das paredes (mínimo 10cm).</Text>
                <Text style={styles.listItem}>• Não deixe lençóis encostarem no chão.</Text>
                <Text style={styles.listItem}>• Mantenha o quintal limpo e sem entulhos.</Text>
                <Text style={styles.listItem}>• Vede frestas em portas e janelas.</Text>
                <Text style={styles.listItem}>• Telas em ralos são essenciais.</Text>
              </View>

              <View style={[styles.guideSection, { borderBottomWidth: 0 }]}>
                <Text style={styles.guideSectionTitle}>Primeiros Socorros Gerais</Text>
                <View style={[styles.alertBox, { backgroundColor: '#FEF2F2', borderColor: '#F87171' }]}>
                  <Text style={[styles.alertTitle, { color: '#DC2626', marginBottom: 4 }]}>O QUE NÃO FAZER:</Text>
                  <Text style={styles.listItem}>❌ NÃO faça torniquete ou garrote.</Text>
                  <Text style={styles.listItem}>❌ NÃO corte ou fure o local.</Text>
                  <Text style={styles.listItem}>❌ NÃO coloque pó de café ou folhas.</Text>
                  <Text style={styles.listItem}>❌ NÃO dê álcool para beber.</Text>
                </View>
                <View style={[styles.alertBox, { backgroundColor: '#ECFDF5', borderColor: '#34D399', marginTop: 12 }]}>
                  <Text style={[styles.alertTitle, { color: '#059669', marginBottom: 4 }]}>O QUE FAZER:</Text>
                  <Text style={styles.listItem}>✅ Lave o local com água e sabão.</Text>
                  <Text style={styles.listItem}>✅ Mantenha a vítima calma e deitada.</Text>
                  <Text style={styles.listItem}>✅ Mantenha o membro elevado.</Text>
                  <Text style={styles.listItem}>✅ Ligue 192 ou vá ao hospital IMEDIATAMENTE.</Text>
                </View>
              </View>
            </ScrollView>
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
  guideBtn: {
    backgroundColor: Colors.secondary,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.lg,
    ...Shadows.md,
  },
  guideBtnTitle: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  guideBtnSubtitle: { color: 'rgba(255,255,255,0.9)', fontSize: 12 },
  guideSection: { marginBottom: 24, borderBottomWidth: 1, borderBottomColor: Colors.border, paddingBottom: 16 },
  guideSectionTitle: { fontSize: 18, fontWeight: 'bold', color: Colors.textPrimary, marginBottom: 12 },
  guideRow: { flexDirection: 'row', marginBottom: 12 },
  guideEmoji: { fontSize: 24, marginRight: 12 },
  guideLabel: { fontSize: 16, fontWeight: 'bold', color: Colors.textPrimary },
  guideText: { fontSize: 14, color: Colors.textSecondary, lineHeight: 20 },
});

