/**
 * PerfilDetalhesScreen.js
 * Detalhes do perfil (Humano ou Pet) com dicas personalizadas
 * Vigilaro Care V5 - Redesign
 */

import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Colors, Spacing, Typography, BorderRadius, Shadows } from "../utils/Theme";

export default function PerfilDetalhesScreen({ route, navigation }) {
  const { perfil } = route.params;
  const isPet = perfil.tipo === "pet";

  const deletarPerfil = async () => {
    Alert.alert(
      "Excluir Perfil",
      "Tem certeza que deseja excluir este perfil?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Excluir",
          style: "destructive",
          onPress: async () => {
            try {
              const armazenados = await AsyncStorage.getItem("@perfis");
              let lista = armazenados ? JSON.parse(armazenados) : [];
              lista = lista.filter((p) => p.id !== perfil.id);
              await AsyncStorage.setItem("@perfis", JSON.stringify(lista));
              navigation.goBack();
            } catch (error) {
              console.log("Erro ao excluir:", error);
            }
          },
        },
      ]
    );
  };

  const getDicasSeguranca = () => {
    if (isPet) {
      return [
        { titulo: "Plantas Tóxicas", texto: "Verifique se há plantas como Lírio ou Comigo-Ninguém-Pode ao alcance.", icon: "leaf-outline" },
        { titulo: "Fios Elétricos", texto: "Proteja fios que podem ser mordidos.", icon: "flash-outline" },
        { titulo: "Produtos de Limpeza", texto: "Mantenha fora do alcance, pets são curiosos.", icon: "flask-outline" },
      ];
    } else {
      // Humano
      if (perfil.faixaEtariaId === "bebe") {
        return [
          { titulo: "Berço Seguro", texto: "Sem travesseiros ou bichos de pelúcia em excesso.", icon: "bed-outline" },
          { titulo: "Tomadas", texto: "Use protetores em todas as tomadas baixas.", icon: "flash-outline" },
        ];
      } else if (perfil.faixaEtariaId === "idoso") {
        return [
          { titulo: "Tapetes", texto: "Remova tapetes soltos para evitar quedas.", icon: "alert-circle-outline" },
          { titulo: "Iluminação", texto: "Instale luzes noturnas no caminho para o banheiro.", icon: "bulb-outline" },
        ];
      }
      return [
        { titulo: "Checklist Geral", texto: "Mantenha o ambiente livre de obstáculos.", icon: "checkmark-circle-outline" },
      ];
    }
  };

  const dicas = getDicasSeguranca();
  const badgeColor = isPet ? Colors.secondary : Colors.primary;
  const iconName = isPet
    ? (perfil.especie === "Gato" ? "logo-octocat" : "paw-outline")
    : "person-outline";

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
        <Text style={styles.headerTitle}>Detalhes do Perfil</Text>
        <TouchableOpacity onPress={deletarPerfil}>
          <Ionicons name="trash-outline" size={24} color={Colors.error} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Profile Header Card */}
        <View style={styles.profileCard}>
          <View style={[styles.avatarContainer, { backgroundColor: badgeColor + "20" }]}>
            <Ionicons name={iconName} size={48} color={badgeColor} />
          </View>
          <Text style={styles.profileName}>{perfil.nome}</Text>
          <Text style={styles.profileType}>
            {isPet ? `${perfil.especie} • ${perfil.raca || "Raça não inf."}` : perfil.faixaEtaria}
          </Text>

          {/* Tags */}
          <View style={styles.tagsContainer}>
            {perfil.mobilidadeReduzida && (
              <View style={styles.tag}>
                <Ionicons name="body-outline" size={14} color={Colors.warning} />
                <Text style={styles.tagText}>Mobilidade Reduzida</Text>
              </View>
            )}
            {perfil.condicoesMedicas ? (
              <View style={[styles.tag, { backgroundColor: Colors.info + "20" }]}>
                <Ionicons name="medkit-outline" size={14} color={Colors.info} />
                <Text style={[styles.tagText, { color: Colors.info }]}>Cond. Médica</Text>
              </View>
            ) : null}
          </View>
        </View>

        {/* Info Section */}
        {perfil.condicoesMedicas && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Condições Médicas</Text>
            <Text style={styles.sectionText}>{perfil.condicoesMedicas}</Text>
          </View>
        )}

        {/* Safety Tips Section */}
        <Text style={styles.sectionTitle}>Dicas de Segurança Recomendadas</Text>
        {dicas.map((dica, index) => (
          <View key={index} style={styles.tipCard}>
            <View style={[styles.tipIcon, { backgroundColor: badgeColor + "20" }]}>
              <Ionicons name={dica.icon} size={24} color={badgeColor} />
            </View>
            <View style={styles.tipContent}>
              <Text style={styles.tipTitle}>{dica.titulo}</Text>
              <Text style={styles.tipText}>{dica.texto}</Text>
            </View>
          </View>
        ))}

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
  },
  profileCard: {
    alignItems: "center",
    backgroundColor: Colors.surface,
    padding: Spacing.xl,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.xl,
    ...Shadows.md,
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  profileName: {
    fontSize: Typography.sizes.xl,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  profileType: {
    fontSize: Typography.sizes.md,
    color: Colors.textSecondary,
    fontFamily: Typography.fontFamily.medium,
  },
  tagsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.sm,
    marginTop: Spacing.md,
    justifyContent: "center",
  },
  tag: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.warning + "20",
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
    gap: 4,
  },
  tagText: {
    fontSize: Typography.sizes.xs,
    color: Colors.warning,
    fontFamily: Typography.fontFamily.bold,
  },
  section: {
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    fontSize: Typography.sizes.lg,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  sectionText: {
    fontSize: Typography.sizes.md,
    color: Colors.textSecondary,
    lineHeight: 22,
  },
  tipCard: {
    flexDirection: "row",
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.md,
    ...Shadows.sm,
  },
  tipIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginRight: Spacing.md,
  },
  tipContent: {
    flex: 1,
  },
  tipTitle: {
    fontSize: Typography.sizes.md,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  tipText: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
});
