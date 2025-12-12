import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Image, StatusBar, Modal, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Spacing, Shadows, BorderRadius, Typography } from '../utils/Theme';
import { plantasCiatox } from '../data/plantas_ciatox';

export default function PlantasToxicasScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [searchText, setSearchText] = useState('');
  const [guideModalVisible, setGuideModalVisible] = useState(false);

  const plantasFiltradas = plantasCiatox.filter(planta =>
    planta.nomePopular.toLowerCase().includes(searchText.toLowerCase()) ||
    planta.nomeCientifico.toLowerCase().includes(searchText.toLowerCase())
  );

  const getToxicidadeColor = (nivel) => {
    switch (nivel) {
      case 'Muito Alto': return '#D32F2F';
      case 'Alto': return '#F44336';
      case 'Médio': return '#FF9800';
      case 'Baixo': return '#4CAF50';
      default: return '#999';
    }
  };

  const handleCallCiatox = () => {
    Linking.openURL('tel:08007226001');
  };

  const renderCiatoxCard = () => (
    <View style={styles.ciatoxCard}>
      <View style={styles.ciatoxInfo}>
        <Text style={styles.ciatoxTitle}>Emergência Toxicológica</Text>
        <Text style={styles.ciatoxSubtitle}>CIATOX Nacional</Text>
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
        <Text style={styles.guideBtnSubtitle}>Identificação e Primeiros Socorros</Text>
      </View>
      <Ionicons name="chevron-forward" size={24} color="#FFF" style={{ marginLeft: 'auto' }} />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />

      {/* Header com Gradiente */}
      <LinearGradient
        colors={[Colors.success, '#81C784']}
        style={[styles.header, { paddingTop: insets.top + 10 }]}
      >
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Plantas Tóxicas</Text>
        <Text style={styles.headerSubtitle}>Guia Visual e Cuidados</Text>
      </LinearGradient>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {renderCiatoxCard()}
        {renderGuideButton()}

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#666" />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar planta..."
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>

        <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Catálogo de Espécies</Text>
        <Text style={styles.resultadoText}>
          {plantasFiltradas.length} plantas encontradas
        </Text>

        {plantasFiltradas.map((planta) => (
          <TouchableOpacity
            key={planta.id}
            style={styles.card}
            onPress={() => navigation.navigate('PlantaDetail', { planta })}
            activeOpacity={0.7}
          >
            <View style={[styles.iconBox, { overflow: 'hidden', backgroundColor: '#E8F5E9' }]}>
              {planta.imagem ? (
                <Image source={planta.imagem} style={{ width: '100%', height: '100%' }} resizeMode="cover" />
              ) : (
                <Text style={styles.plantaEmoji}>{planta.emoji}</Text>
              )}
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>{planta.nomePopular}</Text>
              <Text style={styles.cardDesc} numberOfLines={2}>{planta.descricao}</Text>

              <View style={[styles.toxicidadeBadge, { backgroundColor: getToxicidadeColor(planta.nivelPerigo) + '20', alignSelf: 'flex-start', marginTop: 8 }]}>
                <View style={[styles.toxicidadeDot, { backgroundColor: getToxicidadeColor(planta.nivelPerigo) }]} />
                <Text style={[styles.toxicidadeText, { color: getToxicidadeColor(planta.nivelPerigo) }]}>
                  Risco: {planta.nivelPerigo}
                </Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color={Colors.textTertiary} />
          </TouchableOpacity>
        ))}

        {plantasFiltradas.length === 0 && (
          <View style={styles.emptyContainer}>
            <Ionicons name="leaf-outline" size={64} color="#ccc" />
            <Text style={styles.emptyText}>Nenhuma planta encontrada</Text>
          </View>
        )}

        <View style={{ height: 40 }} />
      </ScrollView>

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
                <Text style={styles.guideSectionTitle}>Prevenção em Casa</Text>
                <Text style={styles.listItem}>• Identifique todas as plantas da sua casa.</Text>
                <Text style={styles.listItem}>• Mantenha plantas tóxicas fora do alcance (lugares altos).</Text>
                <Text style={styles.listItem}>• Ensine crianças a não colocar folhas na boca.</Text>
                <Text style={styles.listItem}>• Use luvas ao podar ou manusear plantas desconhecidas.</Text>
              </View>

              <View style={[styles.guideSection, { borderBottomWidth: 0 }]}>
                <Text style={styles.guideSectionTitle}>Primeiros Socorros</Text>
                <View style={[styles.alertBox, { backgroundColor: '#FEF2F2', borderColor: '#F87171' }]}>
                  <Text style={[styles.alertTitle, { color: '#DC2626', marginBottom: 4 }]}>O QUE NÃO FAZER:</Text>
                  <Text style={styles.listItem}>? NÃO provoque vômito (pode queimar o esôfago).</Text>
                  <Text style={styles.listItem}>? NÃO dê leite ou azeite.</Text>
                </View>
                <View style={[styles.alertBox, { backgroundColor: '#ECFDF5', borderColor: '#34D399', marginTop: 12 }]}>
                  <Text style={[styles.alertTitle, { color: '#059669', marginBottom: 4 }]}>O QUE FAZER:</Text>
                  <Text style={styles.listItem}>? Lave a boca com água corrente abundante.</Text>
                  <Text style={styles.listItem}>? Guarde uma amostra da planta para identificação.</Text>
                  <Text style={styles.listItem}>? Ligue para o CIATOX (0800 722 6001).</Text>
                  <Text style={styles.listItem}>? Procure atendimento médico imediato.</Text>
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
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  header: { paddingHorizontal: Spacing.lg, paddingBottom: Spacing.xl, borderBottomLeftRadius: 24, borderBottomRightRadius: 24, ...Shadows.md },
  backButton: { marginBottom: Spacing.md, width: 40, height: 40, justifyContent: 'center' },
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

  guideBtn: { backgroundColor: '#4CAF50', borderRadius: BorderRadius.lg, padding: Spacing.md, flexDirection: 'row', alignItems: 'center', marginBottom: Spacing.lg, ...Shadows.md },
  guideBtnTitle: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  guideBtnSubtitle: { color: 'rgba(255,255,255,0.9)', fontSize: 12 },

  searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', paddingHorizontal: 15, paddingVertical: 12, borderRadius: 12, elevation: 2, marginBottom: 16 },
  searchInput: { flex: 1, marginLeft: 10, fontSize: 16, color: '#333' },

  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: Colors.textPrimary, marginBottom: 8, alignSelf: 'flex-start' },
  resultadoText: { fontSize: 13, color: '#666', marginBottom: 16 },

  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.surface, padding: Spacing.md, borderRadius: BorderRadius.md, marginBottom: Spacing.md, ...Shadows.sm },
  iconBox: { width: 64, height: 64, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: Spacing.md },
  cardTitle: { fontSize: 16, fontWeight: 'bold', color: Colors.textPrimary, marginBottom: 2 },
  cardDesc: { fontSize: 12, color: Colors.textSecondary },
  plantaEmoji: { fontSize: 32 },

  toxicidadeBadge: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  toxicidadeDot: { width: 6, height: 6, borderRadius: 3, marginRight: 6 },
  toxicidadeText: { fontSize: 12, fontWeight: '600' },

  emptyContainer: { alignItems: 'center', marginTop: 60 },
  emptyText: { fontSize: 16, color: '#999', marginTop: 15 },

  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: Colors.surface, borderTopLeftRadius: 20, borderTopRightRadius: 20, height: '70%', padding: Spacing.lg },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.lg },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: Colors.textPrimary },
  guideSection: { marginBottom: 24, borderBottomWidth: 1, borderBottomColor: Colors.border, paddingBottom: 16 },
  guideSectionTitle: { fontSize: 18, fontWeight: 'bold', color: Colors.textPrimary, marginBottom: 12 },
  listItem: { fontSize: 14, color: Colors.textPrimary, marginLeft: 8, marginTop: 4, lineHeight: 20 },
  alertBox: { padding: Spacing.md, borderRadius: BorderRadius.md, borderWidth: 1 },
  alertTitle: { fontSize: 16, fontWeight: 'bold' },
});



