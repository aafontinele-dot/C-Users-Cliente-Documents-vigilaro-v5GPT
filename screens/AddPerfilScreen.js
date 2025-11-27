/**
 * AddPerfilScreen.js
 * Tela de cadastro de perfil humano (Familiar)
 * Vigilaro Care V5 - Redesign
 */

import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Colors, Spacing, Typography, BorderRadius, Shadows } from "../utils/Theme";
import { GamificationService } from "../services/GamificationService";

const FAIXAS_ETARIAS = [
  { id: "bebe", label: "Bebê (0-2 anos)", icon: "happy-outline" },
  { id: "crianca", label: "Criança (3-12 anos)", icon: "bicycle-outline" },
  { id: "adulto", label: "Adulto (13-59 anos)", icon: "person-outline" },
  { id: "idoso", label: "Idoso (60+ anos)", icon: "glasses-outline" },
];

export default function AddPerfilScreen({ navigation }) {
  const [tipoPerfil, setTipoPerfil] = useState('pessoa'); // 'pessoa' or 'pet'
  const [nome, setNome] = useState("");
  const [faixaEtaria, setFaixaEtaria] = useState(null);
  const [mobilidadeReduzida, setMobilidadeReduzida] = useState(false);
  const [condicoesMedicas, setCondicoesMedicas] = useState("");
  const [raca, setRaca] = useState("");

  const salvarPerfil = async () => {
    if (!nome.trim()) {
      Alert.alert("Atenção", "Preencha o nome.");
      return;
    }

    if (tipoPerfil === 'pessoa' && !faixaEtaria) {
      Alert.alert("Atenção", "Selecione a faixa etária.");
      return;
    }

    try {
      const novoPerfil = {
        id: Date.now().toString(),
        tipo: tipoPerfil,
        nome: nome.trim(),
        faixaEtaria: tipoPerfil === 'pessoa' ? faixaEtaria.label : 'Pet',
        faixaEtariaId: tipoPerfil === 'pessoa' ? faixaEtaria.id : 'pet',
        mobilidadeReduzida: tipoPerfil === 'pessoa' ? mobilidadeReduzida : false,
        condicoesMedicas: condicoesMedicas.trim(),
        raca: tipoPerfil === 'pet' ? raca.trim() : null,
        dataCriacao: new Date().toISOString(),
      };

      const armazenados = await AsyncStorage.getItem("@perfis");
      const lista = armazenados ? JSON.parse(armazenados) : [];
      lista.push(novoPerfil);
      await AsyncStorage.setItem("@perfis", JSON.stringify(lista));

      // Gamification Logic
      await GamificationService.addPoints('PROFILE_COMPLETE');
      const badge = await GamificationService.unlockBadge("perfil_completo");

      let msg = "Perfil salvo com sucesso! (+100 XP)";
      if (badge && badge.unlocked) {
        msg += `\n\n🏆 Conquista Desbloqueada: ${badge.badge.nome}!`;
      }

      Alert.alert("Sucesso", msg, [
        { text: "OK", onPress: () => navigation.goBack() }
      ]);
    } catch (error) {
      console.log("Erro ao salvar:", error);
      Alert.alert("Erro", "Não foi possível salvar o perfil.");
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
        <Text style={styles.headerTitle}>Novo Familiar</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Tipo de Perfil Selector */}
        <Text style={styles.label}>Quem você quer proteger?</Text>
        <View style={styles.grid}>
          <TouchableOpacity
            style={[
              styles.optionCard,
              { width: '48%' },
              tipoPerfil === 'pessoa' && styles.optionCardSelected
            ]}
            onPress={() => setTipoPerfil('pessoa')}
          >
            <Ionicons
              name="person"
              size={24}
              color={tipoPerfil === 'pessoa' ? Colors.primary : Colors.textSecondary}
            />
            <Text style={[styles.optionText, tipoPerfil === 'pessoa' && styles.optionTextSelected]}>
              Pessoa
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.optionCard,
              { width: '48%' },
              tipoPerfil === 'pet' && styles.optionCardSelected
            ]}
            onPress={() => setTipoPerfil('pet')}
          >
            <Ionicons
              name="paw"
              size={24}
              color={tipoPerfil === 'pet' ? Colors.primary : Colors.textSecondary}
            />
            <Text style={[styles.optionText, tipoPerfil === 'pet' && styles.optionTextSelected]}>
              Pet
            </Text>
          </TouchableOpacity>
        </View>

        {/* Nome */}
        <Text style={styles.label}>Nome</Text>
        <TextInput
          style={styles.input}
          placeholder={tipoPerfil === 'pet' ? "Ex: Rex" : "Ex: Maria"}
          placeholderTextColor={Colors.textTertiary}
          value={nome}
          onChangeText={setNome}
        />

        {tipoPerfil === 'pessoa' ? (
          <>
            {/* Faixa Etária (Apenas para Pessoas) */}
            <Text style={styles.label}>Faixa Etária</Text>
            <Text style={styles.helperText}>Isso define os checklists de segurança.</Text>
            <View style={styles.grid}>
              {FAIXAS_ETARIAS.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.optionCard,
                    faixaEtaria?.id === item.id && styles.optionCardSelected,
                  ]}
                  onPress={() => setFaixaEtaria(item)}
                >
                  <Ionicons
                    name={item.icon}
                    size={24}
                    color={faixaEtaria?.id === item.id ? Colors.primary : Colors.textSecondary}
                  />
                  <Text
                    style={[
                      styles.optionText,
                      faixaEtaria?.id === item.id && styles.optionTextSelected
                    ]}
                  >
                    {item.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Mobilidade */}
            <Text style={styles.label}>Mobilidade</Text>
            <TouchableOpacity
              style={[styles.toggleCard, mobilidadeReduzida && styles.toggleCardActive]}
              onPress={() => setMobilidadeReduzida(!mobilidadeReduzida)}
            >
              <View style={styles.toggleInfo}>
                <Ionicons
                  name="body-outline"
                  size={24}
                  color={mobilidadeReduzida ? Colors.primary : Colors.textSecondary}
                />
                <View>
                  <Text style={styles.toggleTitle}>Mobilidade Reduzida</Text>
                  <Text style={styles.toggleSubtitle}>Usa andador, cadeira de rodas ou tem dificuldade de locomoção?</Text>
                </View>
              </View>
              <Ionicons
                name={mobilidadeReduzida ? "checkbox" : "square-outline"}
                size={24}
                color={mobilidadeReduzida ? Colors.primary : Colors.textTertiary}
              />
            </TouchableOpacity>
          </>
        ) : (
          <>
            {/* Campos Específicos para Pets */}
            <Text style={styles.label}>Espécie / Raça</Text>
            <TextInput
              style={styles.input}
              placeholder="Ex: Cachorro - Labrador"
              placeholderTextColor={Colors.textTertiary}
              value={raca}
              onChangeText={setRaca}
            />
          </>
        )}

        {/* Condições Médicas (Comum a ambos) */}
        <Text style={styles.label}>{tipoPerfil === 'pet' ? 'Observações Médicas' : 'Condições Médicas (Opcional)'}</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder={tipoPerfil === 'pet' ? "Ex: Alérgico a frango..." : "Ex: Diabetes, Alergia a Penicilina..."}
          placeholderTextColor={Colors.textTertiary}
          value={condicoesMedicas}
          onChangeText={setCondicoesMedicas}
          multiline
          numberOfLines={3}
        />

        <TouchableOpacity style={styles.saveButton} onPress={salvarPerfil}>
          <Text style={styles.saveButtonText}>Salvar Perfil</Text>
        </TouchableOpacity>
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
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: Spacing.md,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.surfaceVariant,
  },
  backButton: {
    padding: Spacing.sm,
  },
  headerTitle: {
    fontSize: Typography.sizes.lg,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.textPrimary,
  },
  content: {
    padding: Spacing.lg,
    paddingBottom: 100, // Extra padding for Android footer
  },
  label: {
    fontSize: Typography.sizes.md,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.textPrimary,
    marginTop: Spacing.md,
    marginBottom: Spacing.xs,
  },
  helperText: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
  },
  input: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.surfaceVariant,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    fontSize: Typography.sizes.md,
    color: Colors.textPrimary,
  },
  textArea: {
    height: 100,
    textAlignVertical: "top",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.sm,
  },
  optionCard: {
    width: "48%",
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.surfaceVariant,
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.xs,
  },
  optionCardSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primary + "10",
  },
  optionText: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
    textAlign: "center",
    fontFamily: Typography.fontFamily.medium,
  },
  optionTextSelected: {
    color: Colors.primary,
    fontFamily: Typography.fontFamily.bold,
  },
  toggleCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.surfaceVariant,
  },
  toggleCardActive: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primary + "05",
  },
  toggleInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    flex: 1,
  },
  toggleTitle: {
    fontSize: Typography.sizes.md,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.textPrimary,
  },
  toggleSubtitle: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  saveButton: {
    backgroundColor: Colors.primary,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    marginTop: Spacing.xl,
    marginBottom: Spacing.xl,
    ...Shadows.sm,
  },
  saveButtonText: {
    color: "#FFF",
    fontSize: Typography.sizes.md,
    fontFamily: Typography.fontFamily.bold,
    color: "#FFF",
  },
});
