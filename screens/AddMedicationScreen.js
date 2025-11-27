/**
 * AddMedicationScreen.js
 * Tela para adicionar novos medicamentos
 * Vigilaro Care V5 - Redesign
 */

import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  StatusBar,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Colors, Spacing, Typography, BorderRadius, Shadows } from "../utils/Theme";

export default function AddMedicationScreen({ navigation }) {
  const [nome, setNome] = useState("");
  const [horario, setHorario] = useState("");

  const salvarMedicacao = async () => {
    if (!nome.trim() || !horario.trim()) {
      Alert.alert("Atenção", "Preencha o nome e o horário.");
      return;
    }

    try {
      const data = await AsyncStorage.getItem("lista_medicacoes");
      const lista = data ? JSON.parse(data) : [];

      const nova = {
        id: Date.now(),
        nome,
        horario,
      };

      lista.push(nova);

      await AsyncStorage.setItem("lista_medicacoes", JSON.stringify(lista));

      navigation.goBack();
    } catch (error) {
      console.log("❌ Erro ao salvar medicação", error);
      Alert.alert("Erro", "Não foi possível salvar a medicação.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Nova Medicação</Text>
        </View>
      </View>

      <View style={styles.content}>
        <Text style={styles.label}>Nome do Medicamento</Text>
        <View style={styles.inputContainer}>
          <Ionicons name="medkit-outline" size={20} color={Colors.textSecondary} style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="Ex: Paracetamol"
            placeholderTextColor={Colors.textTertiary}
            value={nome}
            onChangeText={setNome}
          />
        </View>

        <Text style={styles.label}>Horário</Text>
        <View style={styles.inputContainer}>
          <Ionicons name="time-outline" size={20} color={Colors.textSecondary} style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="Ex: 08:00"
            placeholderTextColor={Colors.textTertiary}
            value={horario}
            onChangeText={setHorario}
            keyboardType="numbers-and-punctuation"
          />
        </View>

        <TouchableOpacity style={styles.botaoSalvar} onPress={salvarMedicacao}>
          <Text style={styles.textoSalvar}>Salvar Medicação</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.surfaceVariant,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.sm,
  },
  headerContent: {
    flex: 1,
  },
  headerTitle: {
    fontSize: Typography.sizes.lg,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.textPrimary,
  },
  content: {
    padding: Spacing.lg,
  },
  label: {
    fontSize: Typography.sizes.md,
    fontFamily: Typography.fontFamily.medium,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
    marginTop: Spacing.md,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.surfaceVariant,
    paddingHorizontal: Spacing.md,
    height: 50,
  },
  inputIcon: {
    marginRight: Spacing.sm,
  },
  input: {
    flex: 1,
    fontSize: Typography.sizes.md,
    fontFamily: Typography.fontFamily.regular,
    color: Colors.textPrimary,
  },
  botaoSalvar: {
    backgroundColor: Colors.primary,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    marginTop: Spacing.xl,
    ...Shadows.sm,
  },
  textoSalvar: {
    color: "#fff",
    fontSize: Typography.sizes.md,
    fontWeight: "bold",
    fontFamily: Typography.fontFamily.bold,
  },
});
