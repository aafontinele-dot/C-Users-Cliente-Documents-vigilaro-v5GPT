import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  StatusBar,
  Image,
  Alert,
  Modal,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from 'expo-linear-gradient';
import { useFocusEffect } from "@react-navigation/native";
import ProfileService from "../services/ProfileService";
import { Colors, Spacing, Typography, BorderRadius, Shadows } from "../utils/Theme";

export default function PerfisScreen({ navigation }) {
  const [perfis, setPerfis] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const insets = useSafeAreaInsets();
  const TAB_BAR_HEIGHT = 60 + (insets.bottom > 0 ? insets.bottom : 10) + 20; // Approx height + spacing

  useFocusEffect(
    useCallback(() => {
      carregarPerfis();
    }, [])
  );

  const carregarPerfis = async () => {
    try {
      // Usar ProfileService ao inves de chave direta
      const todosPerfis = await ProfileService.getPerfis();
      setPerfis(todosPerfis || []);
    } catch (error) {
      console.log("Erro ao carregar perfis:", error);
      Alert.alert("Erro", "Nao foi possivel carregar os perfis. Tente reiniciar o app.");
    }
  };

  const handleDelete = (profile) => {
    Alert.alert(
      "Excluir Perfil",
      `Tem certeza que deseja excluir ${profile.nome}?`,
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Excluir",
          style: "destructive",
          onPress: async () => {
            try {
              // Usar ProfileService ao inves de chave direta
              await ProfileService.removePerfil(profile.id);
              carregarPerfis(); // Refresh list
            } catch (error) {
              console.log("Erro ao excluir:", error);
            }
          },
        },
      ]
    );
  };

  const renderPerfil = ({ item }) => {
    const isPet = item.tipo === "pet";
    const iconName = isPet
      ? (item.especie === "Gato" ? "logo-octocat" : "paw-outline")
      : "person-outline";

    const badgeColor = isPet ? Colors.secondary : Colors.primary;

    return (
      <View style={styles.cardContainer}>
        <TouchableOpacity
          style={styles.card}
          onPress={() => navigation.navigate("PerfilDetalhesScreen", { perfil: item })}
          activeOpacity={0.7}
        >
          <View style={[styles.avatarContainer, { backgroundColor: badgeColor + "20" }]}>
            <Ionicons name={iconName} size={32} color={badgeColor} />
          </View>

          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>{item.nome || `Perfil ${item.id ? item.id.substr(0, 4) : ''}`}</Text>
            <Text style={styles.cardSubtitle}>
              {isPet
                ? `${item.especie || 'Pet'} • ${item.raca || "Raça não inf."}`
                : (() => {
                  let displayAge = item.age;
                  if (item.birthDate) {
                    const [day, month, year] = item.birthDate.split('/');
                    if (day && month && year) {
                      const birth = new Date(year, month - 1, day);
                      const today = new Date();
                      let age = today.getFullYear() - birth.getFullYear();
                      const m = today.getMonth() - birth.getMonth();
                      if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
                        age--;
                      }
                      displayAge = age;
                    }
                  }

                  return (displayAge || item.gender)
                    ? `${displayAge ? displayAge + ' anos' : ''}${(displayAge && item.gender) ? ' • ' : ''}${item.gender || ''}`
                    : "Familiar";
                })()}
            </Text>
          </View>

          <Ionicons name="chevron-forward" size={20} color={Colors.textTertiary} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.deleteAction}
          onPress={() => handleDelete(item)}
        >
          <Ionicons name="trash-outline" size={20} color={Colors.error} />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#F57C00" />

      {/* Header */}
      <LinearGradient
        colors={['#F57C00', '#FF9800']} // Amber/Orange Gradient
        style={styles.header}
      >
        <View>
          <Text style={styles.headerTitle}>Gestão de Perfis</Text>
          <Text style={styles.headerSubtitle}>Administre sua casa e família.</Text>
        </View>
        <View style={{ flexDirection: 'row', gap: 12 }}>
          <TouchableOpacity
            style={styles.headerIcon}
            onPress={() => navigation.navigate('VoiceConfig')}
          >
            <Ionicons name="mic" size={24} color="#FFF" />
          </TouchableOpacity>
          <View style={styles.headerIcon}>
            <Ionicons name="people" size={28} color="#FFF" />
          </View>
        </View>
      </LinearGradient>

      {/* Perfil da Casa (Novo) */}
      <View style={{ paddingHorizontal: Spacing.md, marginTop: Spacing.md }}>
        <TouchableOpacity
          style={styles.houseCard}
          onPress={() => navigation.navigate('HomeMapping')} // Link to mapping for now
        >
          <View style={styles.houseIconBox}>
            <Ionicons name="home" size={32} color="#FFF" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.houseTitle}>Perfil da Casa</Text>
            <Text style={styles.houseDesc}>Estrutura, reformas e ambientes.</Text>
          </View>
        </TouchableOpacity>
        <Text style={styles.sectionTitle}>Membros da Família</Text>
      </View>

      {/* Lista ou Empty State */}
      {perfis.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Image
            source={{ uri: "https://img.icons8.com/clouds/200/family.png" }}
            style={styles.emptyImage}
          />
          <Text style={styles.emptyTitle}>Adicione sua família</Text>
          <Text style={styles.emptyText}>
            Cadastre pessoas e pets para receber dicas de segurança personalizadas.
          </Text>
        </View>
      ) : (
        <FlatList
          data={perfis}
          keyExtractor={(item) => item.id}
          renderItem={renderPerfil}
          contentContainerStyle={[styles.listContent, { paddingBottom: TAB_BAR_HEIGHT + 100 }]}
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* Botões de Ação */}
      <View style={[styles.footer, { bottom: TAB_BAR_HEIGHT + 20 }]}>
        <Text style={styles.footerTitle}>Ações</Text>
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: Colors.primary }]}
            onPress={() => setModalVisible(true)}
          >
            <Ionicons name="add-circle-outline" size={24} color="#FFF" />
            <Text style={styles.actionButtonText}>Criar Novo Perfil</Text>
          </TouchableOpacity>
        </View>
      </View>
      {/* Modal de Seleção de Tipo */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Quem você quer adicionar?</Text>
            <Text style={styles.modalSubtitle}>Escolha o tipo de perfil para continuar.</Text>

            <View style={styles.modalGrid}>
              <TouchableOpacity
                style={styles.modalOption}
                onPress={() => {
                  setModalVisible(false);
                  navigation.navigate("AddPerfil");
                }}
              >
                <View style={[styles.modalIcon, { backgroundColor: '#E3F2FD' }]}>
                  <Ionicons name="person" size={32} color={Colors.primary} />
                </View>
                <Text style={styles.modalOptionText}>Pessoa</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.modalOption}
                onPress={() => {
                  setModalVisible(false);
                  navigation.navigate("AddPetScreen");
                }}
              >
                <View style={[styles.modalIcon, { backgroundColor: '#FFF3E0' }]}>
                  <Ionicons name="paw" size={32} color={Colors.secondary} />
                </View>
                <Text style={styles.modalOptionText}>Pet</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.modalCloseButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.modalCloseText}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View >
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.xl,
    paddingTop: 60,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    ...Shadows.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
  },
  headerIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  settingsButton: {
    padding: Spacing.sm,
  },
  listContent: {
    padding: Spacing.md,
  },
  cardContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.md,
    gap: 8,
  },
  card: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    ...Shadows.sm,
  },
  deleteAction: {
    width: 48,
    height: 48,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: '#FFF0F0',
    borderRadius: BorderRadius.md,
    ...Shadows.sm,
  },
  avatarContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    marginRight: Spacing.md,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: Typography.sizes.md,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.textPrimary,
  },
  cardSubtitle: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
    fontFamily: Typography.fontFamily.regular,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: Spacing.xl,
  },
  emptyImage: {
    width: 150,
    height: 150,
    marginBottom: Spacing.lg,
  },
  emptyTitle: {
    fontSize: Typography.sizes.lg,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
  },
  emptyText: {
    textAlign: "center",
    color: Colors.textSecondary,
    fontSize: Typography.sizes.md,
    lineHeight: 24,
  },
  footer: {
    position: "absolute",
    left: 0,
    right: 0,
    alignItems: 'center', // Center horizontally
    zIndex: 100,
    pointerEvents: 'box-none', // Allow clicks through transparent areas
  },
  footerTitle: {
    display: 'none', // Hide title for floating button look
  },
  buttonRow: {
    flexDirection: "row",
    gap: Spacing.md,
  },
  actionButton: {
    backgroundColor: Colors.primary,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 30, // Pill shape
    gap: 8,
    ...Shadows.lg,
    minWidth: 200,
  },
  actionButtonText: {
    color: "#FFF",
    fontSize: Typography.sizes.md,
    fontFamily: Typography.fontFamily.bold,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.lg,
  },
  modalContent: {
    width: '100%',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.xl,
    alignItems: 'center',
    ...Shadows.lg,
  },
  modalTitle: {
    fontSize: Typography.sizes.lg,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.textPrimary,
    marginBottom: 8,
    textAlign: 'center',
  },
  modalSubtitle: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
    marginBottom: Spacing.xl,
    textAlign: 'center',
  },
  modalGrid: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  modalOption: {
    flex: 1,
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.surfaceVariant,
    backgroundColor: Colors.background,
  },
  modalIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  modalOptionText: {
    fontSize: Typography.sizes.md,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.textPrimary,
  },
  modalCloseText: {
    fontSize: Typography.sizes.md,
    color: Colors.textSecondary,
    fontFamily: Typography.fontFamily.medium,
  },
  houseCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.lg,
    ...Shadows.md,
    borderLeftWidth: 4,
    borderLeftColor: Colors.primary,
  },
  houseIconBox: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  houseTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.textPrimary,
  },
  houseDesc: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
    marginLeft: Spacing.xs,
  },
});


