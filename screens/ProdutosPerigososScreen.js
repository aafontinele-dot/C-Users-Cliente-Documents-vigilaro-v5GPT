import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput, Linking, Modal, ScrollView, StatusBar } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { produtosPerigosos } from '../data/produtos_perigosos';

export default function ProdutosPerigososScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState('');
  const [guideModalVisible, setGuideModalVisible] = useState(false);

  const filteredData = produtosPerigosos.filter(item =>
    item.nome.toLowerCase().includes(search.toLowerCase()) ||
    item.categoria.toLowerCase().includes(search.toLowerCase())
  );

  const handleCallCiatox = () => {
    Linking.openURL('tel:08007226001');
  };

  const getDangerColor = (level) => {
    switch (level) {
      case 'Extremo': return '#DC2626';
      case 'Muito Alto': return '#EA580C';
      case 'Alto': return '#D97706';
      default: return '#059669';
    }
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
        <Text style={styles.guideBtnSubtitle}>Armazenamento e Primeiros Socorros</Text>
      </View>
      <Ionicons name="chevron-forward" size={24} color="#FFF" style={{ marginLeft: 'auto' }} />
    </TouchableOpacity>
  );

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('ProdutoDetail', { produto: item })}
      activeOpacity={0.9}
    >
      <View style={[styles.iconBox, { backgroundColor: '#FFEBEE' }]}>
        <Text style={{ fontSize: 32 }}>{item.emoji}</Text>
      </View>
      <View style={styles.cardContent}>
        <View style={styles.cardHeaderRow}>
          <Text style={styles.cardTitle}>{item.nome}</Text>
        </View>
        <Text style={styles.cardCategory}>{item.categoria}</Text>
        <Text style={styles.cardDesc} numberOfLines={2}>{item.descricao}</Text>

        <View style={[styles.badge, { backgroundColor: getDangerColor(item.nivelPerigo) + '20', alignSelf: 'flex-start', marginTop: 8 }]}>
          <View style={[styles.toxicidadeDot, { backgroundColor: getDangerColor(item.nivelPerigo) }]} />
          <Text style={[styles.badgeText, { color: getDangerColor(item.nivelPerigo) }]}>Risco: {item.nivelPerigo}</Text>
        </View>
      </View>
      <Ionicons name="chevron-forward" size={20} color={Colors.textTertiary} />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />

      <LinearGradient
        colors={['#F44336', '#E57373']}
        style={[styles.header, { paddingTop: insets.top + 10 }]}
      >
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Produtos Perigosos</Text>
        <Text style={styles.headerSubtitle}>Guia de Prevenção e Riscos</Text>
      </LinearGradient>

      <View style={styles.listContent}>
        <FlatList
          data={filteredData}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          ListHeaderComponent={
            <>

              {renderGuideButton()}
              <View style={styles.searchContainer}>
                <Ionicons name="search" size={20} color={Colors.textSecondary} style={{ marginRight: 8 }} />
                <TextInput
                  style={styles.searchInput}
                  placeholder="Buscar produto..."
                  value={search}
                  onChangeText={setSearch}
                />
              </View>
              <Text style={[styles.sectionTitle, { marginTop: 8 }]}>Catálogo de Produtos</Text>
              <Text style={styles.resultadoText}>{filteredData.length} produtos encontrados</Text>
            </>
          }
          contentContainerStyle={{ paddingBottom: 40 }}
          showsVerticalScrollIndicator={false}
        />
      </View>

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
                <Text style={styles.guideSectionTitle}>Armazenamento Seguro</Text>
                <Text style={styles.listItem}>• Mantenha produtos em armários altos e trancados.</Text>
                <Text style={styles.listItem}>• NUNCA transfira produtos para garrafas PET ou de suco.</Text>
                <Text style={styles.listItem}>• Mantenha os rótulos originais intactos.</Text>
                <Text style={styles.listItem}>• Separe produtos de limpeza de alimentos.</Text>
              </View>

              <View style={[styles.guideSection, { borderBottomWidth: 0 }]}>
                <Text style={styles.guideSectionTitle}>Primeiros Socorros</Text>
                <View style={[styles.alertBox, { backgroundColor: '#FEF2F2', borderColor: '#F87171' }]}>
                  <Text style={[styles.alertTitle, { color: '#DC2626', marginBottom: 4 }]}>O QUE NÃO FAZER:</Text>
                  <Text style={styles.listItem}>❌ NÃO provoque vômito (risco de queimadura dupla).</Text>
                  <Text style={styles.listItem}>❌ NÃO ofereça água ou leite sem orientação médica.</Text>
                </View>
                <View style={[styles.alertBox, { backgroundColor: '#ECFDF5', borderColor: '#34D399', marginTop: 12 }]}>
                  <Text style={[styles.alertTitle, { color: '#059669', marginBottom: 4 }]}>O QUE FAZER:</Text>
                  <Text style={styles.listItem}>✅ Identifique o produto ingerido ou derramado.</Text>
                  <Text style={styles.listItem}>✅ Lave a pele/olhos com água corrente por 15 min.</Text>
                  <Text style={styles.listItem}>✅ Ligue para o CIATOX (0800 722 6001).</Text>
                  <Text style={styles.listItem}>✅ Leve a embalagem do produto ao hospital.</Text>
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
  listContent: { flex: 1, paddingHorizontal: Spacing.lg, paddingTop: Spacing.lg },

  ciatoxCard: { backgroundColor: '#DC2626', borderRadius: BorderRadius.lg, padding: Spacing.md, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: Spacing.lg, ...Shadows.md },
  ciatoxInfo: { flex: 1 },
  ciatoxTitle: { color: '#FFF', fontSize: 12, fontWeight: 'bold', textTransform: 'uppercase', opacity: 0.9 },
  ciatoxSubtitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold', marginVertical: 2 },
  ciatoxPhone: { color: '#FFF', fontSize: 14, opacity: 0.9 },
  callBtn: { backgroundColor: '#FFF', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, flexDirection: 'row', alignItems: 'center', gap: 6 },
  callBtnText: { color: '#DC2626', fontWeight: 'bold', fontSize: 14 },

  guideBtn: { backgroundColor: '#F57C00', borderRadius: BorderRadius.lg, padding: Spacing.md, flexDirection: 'row', alignItems: 'center', marginBottom: Spacing.lg, ...Shadows.md },
  guideBtnTitle: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  guideBtnSubtitle: { color: 'rgba(255,255,255,0.9)', fontSize: 12 },

  searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.surface, paddingHorizontal: Spacing.md, height: 48, borderRadius: BorderRadius.md, borderWidth: 1, borderColor: Colors.border, marginBottom: 16 },
  searchInput: { flex: 1, fontSize: 16, color: Colors.textPrimary },

  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: Colors.textPrimary, marginBottom: 8, alignSelf: 'flex-start' },
  resultadoText: { fontSize: 13, color: '#666', marginBottom: 16 },

  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.surface, padding: Spacing.md, borderRadius: BorderRadius.lg, marginBottom: Spacing.md, ...Shadows.sm },
  iconBox: { width: 64, height: 64, borderRadius: 12, backgroundColor: Colors.background, justifyContent: 'center', alignItems: 'center', marginRight: Spacing.md },
  cardContent: { flex: 1 },
  cardHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 2 },
  cardTitle: { fontSize: 16, fontWeight: 'bold', color: Colors.textPrimary, flex: 1 },
  badge: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  badgeText: { fontSize: 12, fontWeight: 'bold' },
  toxicidadeDot: { width: 6, height: 6, borderRadius: 3, marginRight: 6 },
  cardCategory: { fontSize: 12, color: Colors.textSecondary, marginBottom: 4, fontWeight: '500' },
  cardDesc: { fontSize: 12, color: Colors.textTertiary, lineHeight: 16 },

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


