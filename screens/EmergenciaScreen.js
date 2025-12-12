/**
 * @deprecated This file is marked for future removal.
 * 
 * REASON: Functionality migrated to SOSEmergencyModeScreen.js
 * - Emergency buttons (192/193) -> Already in SOSEmergencyModeScreen
 * - Custom contacts -> Migrated to SOSEmergencyModeScreen (CONTATOS button)
 * - Protocols -> Use PrimeirosSocorrosScreen instead
 * 
 * MIGRATION PATH:
 * - For emergency mode -> SOSEmergencyModeScreen.js
 * - For protocols/guides -> PrimeirosSocorrosScreen.js
 * 
 * DO NOT USE THIS SCREEN FOR NEW FEATURES.
 * Scheduled for removal in Session 7.4 (after testing period).
 */

import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Linking,
  StatusBar,
  Alert
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Colors, Spacing, Typography, BorderRadius, Shadows } from "../utils/Theme";
import { PROTOCOLS } from "../data/SafetyContent";

export default function EmergenciaScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState("humanos"); // 'humanos' | 'pets'
  const [customContacts, setCustomContacts] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [newContactName, setNewContactName] = useState("");
  const [newContactPhone, setNewContactPhone] = useState("");

  useEffect(() => {
    loadContacts();
  }, []);

  const loadContacts = async () => {
    try {
      const json = await AsyncStorage.getItem("@emergency_contacts");
      if (json) setCustomContacts(JSON.parse(json));
    } catch (e) {
      console.error("Erro ao carregar contatos", e);
    }
  };

  const saveContacts = async (contacts) => {
    try {
      await AsyncStorage.setItem("@emergency_contacts", JSON.stringify(contacts));
      setCustomContacts(contacts);
    } catch (e) {
      console.error("Erro ao salvar contatos", e);
    }
  };

  const addContact = () => {
    if (!newContactName || !newContactPhone) {
      Alert.alert("Erro", "Preencha nome e telefone.");
      return;
    }

    const newContact = {
      id: Date.now().toString(),
      name: newContactName,
      phone: newContactPhone,
      type: "custom"
    };

    const updated = [...customContacts, newContact];
    saveContacts(updated);
    setModalVisible(false);
    setNewContactName("");
    setNewContactPhone("");
  };

  const removeContact = (id) => {
    Alert.alert("Remover Contato", "Tem certeza?", [
      { text: "Cancelar" },
      {
        text: "Remover",
        style: "destructive",
        onPress: () => {
          const updated = customContacts.filter(c => c.id !== id);
          saveContacts(updated);
        }
      }
    ]);
  };

  const handleCall = (numero) => {
    Linking.openURL(`tel:${numero}`);
  };

  const handleAbrirProtocolo = (protocolo) => {
    navigation.navigate("ProtocoloDetalhesScreen", { protocolo });
  };

  const protocolosHumanos = [
    ...PROTOCOLS, // Novos protocolos do Blog/Ebook
    {
      id: "rcp",
      titulo: "Ressuscitação (RCP)",
      descricao: "Massagem cardíaca em adultos.",
      passos: [
        { texto: "Cheque a respiração e pulso.", imagem: "checar" },
        { texto: "Ligue 192 imediatamente.", imagem: "ligar" },
        { texto: "Inicie compressões no centro do peito.", imagem: "compressao" },
        { texto: "Mantenha ritmo de 100-120 por minuto.", imagem: "ritmo" },
      ]
    }
  ];

  const protocolosPets = [
    {
      id: "engasgo_pet",
      titulo: "Engasgo em Cães/Gatos",
      descricao: "Manobra para desobstruir via aérea.",
      passos: [
        { texto: "Abra a boca e veja se há objeto visível.", imagem: "boca_pet" },
        { texto: "Se não, faça compressão abdominal (atrás das costelas).", imagem: "heimlich_pet" },
      ]
    },
    {
      id: "intoxicacao",
      titulo: "Intoxicação/Veneno",
      descricao: "Ingestão de plantas ou químicos.",
      passos: [
        { texto: "Identifique o que foi ingerido.", imagem: "identificar" },
        { texto: "NÃO provoque vômito sem orientação.", imagem: "vomito" },
        { texto: "Leve ao veterinário com a embalagem/planta.", imagem: "veterinario" },
      ]
    }
  ];

  const listaAtual = modoPet ? protocolosPets : protocolosHumanos;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.error} />

      {/* Header de Emergência */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color="#FFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Central de Emergência</Text>
          <View style={{ width: 24 }} />
        </View>
        <Text style={styles.headerSubtitle}>Mantenha a calma. Estamos com você.</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>

        {/* Botões de Pânico (Padrão) */}
        <View style={styles.panicGrid}>
          <TouchableOpacity style={styles.panicButton} onPress={() => handleCall("192")}>
            <Ionicons name="medical" size={32} color="#FFF" />
            <Text style={styles.panicText}>SAMU 192</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.panicButton, { backgroundColor: "#D32F2F" }]} onPress={() => handleCall("193")}>
            <Ionicons name="flame" size={32} color="#FFF" />
            <Text style={styles.panicText}>Bombeiros 193</Text>
          </TouchableOpacity>
        </View>

        {/* Meus Contatos */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Meus Contatos</Text>
          <TouchableOpacity onPress={() => setModalVisible(true)}>
            <Text style={styles.addButton}>+ Adicionar</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.contactsGrid}>
          {customContacts.map(contact => (
            <TouchableOpacity
              key={contact.id}
              style={styles.contactCard}
              onPress={() => handleCall(contact.phone)}
              onLongPress={() => removeContact(contact.id)}
            >
              <View style={styles.contactIcon}>
                <Ionicons name="person" size={20} color={Colors.primary} />
              </View>
              <Text style={styles.contactName} numberOfLines={1}>{contact.name}</Text>
              <Text style={styles.contactPhone}>{contact.phone}</Text>
            </TouchableOpacity>
          ))}
          {customContacts.length === 0 && (
            <Text style={styles.emptyText}>Nenhum contato salvo. Adicione pediatra, vizinho ou parente.</Text>
          )}
        </View>

        {/* Toggle Humanos/Pets */}
        <View style={styles.toggleContainer}>
          <TouchableOpacity
            style={[styles.toggleButton, activeTab === 'humanos' && styles.toggleActive]}
            onPress={() => setActiveTab('humanos')}
          >
            <Text style={[styles.toggleText, activeTab === 'humanos' && styles.toggleTextActive]}>Pessoas</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.toggleButton, activeTab === 'pets' && styles.toggleActive]}
            onPress={() => setActiveTab('pets')}
          >
            <Text style={[styles.toggleText, activeTab === 'pets' && styles.toggleTextActive]}>Pets</Text>
          </TouchableOpacity>
        </View>

        {/* Lista de Protocolos */}
        <Text style={styles.sectionTitle}>Protocolos Rápidos</Text>
        {PROTOCOLS.map(renderProtocolCard)}

      </ScrollView>

      {/* Modal Adicionar Contato */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Novo Contato de Emergência</Text>

            <TextInput
              style={styles.input}
              placeholder="Nome (ex: Pediatra)"
              value={newContactName}
              onChangeText={setNewContactName}
            />
            <TextInput
              style={styles.input}
              placeholder="Telefone (apenas números)"
              value={newContactPhone}
              onChangeText={setNewContactPhone}
              keyboardType="phone-pad"
            />

            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.cancelButton} onPress={() => setModalVisible(false)}>
                <Text style={styles.cancelText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveButton} onPress={addContact}>
                <Text style={styles.saveText}>Salvar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    backgroundColor: Colors.error,
    padding: Spacing.md,
    paddingTop: Spacing.xl,
    borderBottomLeftRadius: BorderRadius.xl,
    borderBottomRightRadius: BorderRadius.xl,
    ...Shadows.md,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  headerTitle: {
    fontSize: Typography.sizes.xl,
    fontFamily: Typography.fontFamily.bold,
    color: '#FFF',
  },
  headerSubtitle: {
    fontSize: Typography.sizes.md,
    color: '#FFEBEE',
    textAlign: 'center',
  },
  content: {
    padding: Spacing.md,
  },
  panicGrid: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: Spacing.xl,
    marginTop: Spacing.sm,
  },
  panicButton: {
    flex: 1,
    backgroundColor: '#E53935',
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.md,
  },
  panicText: {
    color: '#FFF',
    fontFamily: Typography.fontFamily.bold,
    fontSize: Typography.sizes.lg,
    marginTop: 8,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  sectionTitle: {
    fontSize: Typography.sizes.lg,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.textPrimary,
  },
  addButton: {
    color: Colors.primary,
    fontFamily: Typography.fontFamily.bold,
    fontSize: Typography.sizes.md,
  },
  contactsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: Spacing.xl,
  },
  contactCard: {
    width: '30%',
    backgroundColor: Colors.surface,
    padding: Spacing.sm,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    ...Shadows.sm,
  },
  contactIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.primary + '15',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  contactName: {
    fontSize: Typography.sizes.xs,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  contactPhone: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  emptyText: {
    color: Colors.textTertiary,
    fontStyle: 'italic',
    fontSize: Typography.sizes.sm,
  },
  toggleContainer: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.full,
    padding: 4,
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.surfaceVariant,
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: BorderRadius.full,
  },
  toggleActive: {
    backgroundColor: Colors.primary,
  },
  toggleText: {
    fontFamily: Typography.fontFamily.medium,
    color: Colors.textSecondary,
  },
  toggleTextActive: {
    color: '#FFF',
    fontFamily: Typography.fontFamily.bold,
  },
  protocolCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.md,
    ...Shadows.sm,
  },
  protocolIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.error + '15',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  protocolInfo: {
    flex: 1,
  },
  protocolTitle: {
    fontSize: Typography.sizes.md,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  protocolDesc: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: Spacing.lg,
  },
  modalContent: {
    backgroundColor: '#FFF',
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    ...Shadows.lg,
  },
  modalTitle: {
    fontSize: Typography.sizes.lg,
    fontFamily: Typography.fontFamily.bold,
    marginBottom: Spacing.lg,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.surfaceVariant,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    fontSize: Typography.sizes.md,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 12,
    marginTop: Spacing.md,
  },
  cancelButton: {
    flex: 1,
    padding: Spacing.md,
    alignItems: 'center',
    backgroundColor: Colors.surfaceVariant,
    borderRadius: BorderRadius.md,
  },
  saveButton: {
    flex: 1,
    padding: Spacing.md,
    alignItems: 'center',
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.md,
  },
  cancelText: {
    fontFamily: Typography.fontFamily.bold,
    color: Colors.textSecondary,
  },
  saveText: {
    fontFamily: Typography.fontFamily.bold,
    color: '#FFF',
  },
});



