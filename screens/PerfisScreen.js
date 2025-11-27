/**
 * PerfisScreen.js
 * Hub da Família - Listagem de Humanos e Pets
 * Vigilaro Care V5 - Redesign
 */

import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  StatusBar,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native";
import { Colors, Spacing, Typography, BorderRadius, Shadows } from "../utils/Theme";

export default function PerfisScreen({ navigation }) {
  const [perfis, setPerfis] = useState([]);

  useFocusEffect(
    useCallback(() => {
      carregarPerfis();
    }, [])
  );

  const carregarPerfis = async () => {
    try {
      const data = await AsyncStorage.getItem("@perfis");
      if (data) {
        setPerfis(JSON.parse(data));
      }
    } catch (error) {
      console.log("Erro ao carregar perfis:", error);
    }
  };

  const renderPerfil = ({ item }) => {
    const isPet = item.tipo === "pet";
    const iconName = isPet
      ? (item.especie === "Gato" ? "logo-octocat" : "paw-outline")
      : "person-outline";

    const badgeColor = isPet ? Colors.secondary : Colors.primary;

    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate("PerfilDetalhesScreen", { perfil: item })}
        activeOpacity={0.7}
      >
        <View style={[styles.avatarContainer, { backgroundColor: badgeColor + "20" }]}>
          <Ionicons name={iconName} size={32} color={badgeColor} />
        </View>

        <View style={styles.cardContent}>
          <Text style={styles.cardTitle}>{item.nome}</Text>
          <Text style={styles.cardSubtitle}>
            {isPet ? `${item.especie} • ${item.raca || "Raça não inf."}` : `${item.faixaEtaria || "Familiar"}`}
          </Text>
        </View>

        <Ionicons name="chevron-forward" size={24} color={Colors.textTertiary} />
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Minha Família</Text>
          <Text style={styles.headerSubtitle}>Gerencie quem você protege.</Text>
        </View>
        <TouchableOpacity style={styles.settingsButton}>
          <Ionicons name="settings-outline" size={24} color={Colors.textPrimary} />
        </TouchableOpacity>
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
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* Botões de Ação */}
      <View style={styles.footer}>
        <Text style={styles.footerTitle}>Adicionar Novo</Text>
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: Colors.primary }]}
            onPress={() => navigation.navigate("AddPerfilScreen")}
          >
            <Ionicons name="person-add-outline" size={24} color="#FFF" />
            <Text style={styles.actionButtonText}>Pessoa</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: Colors.secondary }]}
            onPress={() => navigation.navigate("AddPetScreen")}
          >
            <Ionicons name="paw-outline" size={24} color="#FFF" />
            <Text style={styles.actionButtonText}>Pet</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    padding: Spacing.md,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.surfaceVariant,
  },
  headerTitle: {
    fontSize: Typography.sizes.xl,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.textPrimary,
  },
  headerSubtitle: {
    fontSize: Typography.sizes.sm,
    fontFamily: Typography.fontFamily.regular,
    color: Colors.textSecondary,
  },
  settingsButton: {
    padding: Spacing.sm,
  },
  listContent: {
    padding: Spacing.md,
    paddingBottom: 120,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.md,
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
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.surfaceVariant,
    ...Shadows.md,
  },
  footerTitle: {
    fontSize: Typography.sizes.sm,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
    textTransform: "uppercase",
  },
  buttonRow: {
    flexDirection: "row",
    gap: Spacing.md,
  },
  actionButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    gap: Spacing.sm,
    ...Shadows.sm,
  },
  actionButtonText: {
    color: "#FFF",
    fontSize: Typography.sizes.md,
    fontFamily: Typography.fontFamily.bold,
  },
});
