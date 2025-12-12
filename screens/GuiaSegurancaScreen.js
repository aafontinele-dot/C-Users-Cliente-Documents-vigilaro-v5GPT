import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Colors, Spacing, Typography, BorderRadius, Shadows } from "../utils/Theme";

const KNOWLEDGE_AREAS = [
  {
    id: "primeiros_socorros",
    titulo: "Primeiros Socorros",
    descricao: "Protocolos para emergências médicas.",
    icone: "medkit",
    cor: "#EF4444",
    route: "PrimeirosSocorros"
  },
  {
    id: "riscos_fisicos",
    titulo: "Riscos Físicos",
    descricao: "Eletricidade, fogo e acidentes.",
    icone: "flash",
    cor: "#F59E0B",
    route: "RiscosFisicos" // Ensure this route exists in App.js (it does via RiscosMenu logic, need to check if registered in Stack)
  },
  {
    id: "produtos_perigosos",
    titulo: "Produtos Perigosos",
    descricao: "Químicos e limpeza.",
    icone: "flask",
    cor: "#F97316",
    route: "ProdutosPerigosos"
  },
  {
    id: "utensilios",
    titulo: "Utensílios Domésticos",
    descricao: "Segurança na cozinha.",
    icone: "restaurant",
    cor: "#6366F1",
    route: "UtensiliosDomesticos"
  },
  {
    id: "animais",
    titulo: "Animais Peçonhentos",
    descricao: "Identificação e prevenção.",
    icone: "bug",
    cor: "#8B5CF6",
    route: "AnimaisPeconhentos"
  },
  {
    id: "plantas",
    titulo: "Plantas Tóxicas",
    descricao: "Guia visual de plantas.",
    icone: "leaf",
    cor: "#10B981",
    route: "PlantasToxicas"
  },
  {
    id: "areas_externas",
    titulo: "Áreas Externas",
    descricao: "Piscina, quintal e lazer.",
    icone: "sunny",
    cor: "#3B82F6",
    route: "AreasExternas"
  },
  {
    id: "areas_internas",
    titulo: "Áreas Internas",
    descricao: "Sala, cozinha e quartos.",
    icone: "home",
    cor: "Colors.success",
    route: "AreasInternas"
  },
  {
    id: "manutencao_geral",
    titulo: "Manutenção & Prevenção",
    descricao: "Limpeza e reparos seguros.",
    icone: "hammer",
    cor: "#8B5CF6",
    route: "ManutencaoGeral"
  },
  {
    id: "ferramentas_trabalho",
    titulo: "Ferramentas de Reparos Domésticos",
    descricao: "Segurança com manuais e elétricas.",
    icone: "construct",
    cor: "#FFA000",
    route: "FerramentasTrabalho"
  }
];

import GamificationService from "../services/GamificationService";

export default function GuiaSegurancaScreen({ navigation }) {

  const handlePress = async (route) => {
    try {
      navigation.navigate(route);
      GamificationService.addPoints('READ_GUIDE');
    } catch (e) {
      console.warn("Rota não encontrada:", route);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Central de Conhecimento</Text>
          <Text style={styles.headerSubtitle}>
            Sua biblioteca completa de prevenção.
          </Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

        {/* Seção de Guias */}
        <Text style={styles.sectionTitle}>Guias de Segurança</Text>
        <View style={styles.gridContainer}>
          {KNOWLEDGE_AREAS.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.gridCard}
              onPress={() => handlePress(item.route)}
              activeOpacity={0.7}
            >
              <View style={[styles.gridIcon, { backgroundColor: item.cor }]}>
                <Ionicons name={item.icone} size={32} color="#FFF" />
              </View>
              <Text style={[styles.gridTitle, { color: item.cor }]}>{item.titulo}</Text>
              <Text style={styles.gridDesc} numberOfLines={2}>{item.descricao}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background
  },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.surfaceVariant,
  },
  headerContent: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: Typography.sizes.xl,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: Typography.sizes.sm,
    fontFamily: Typography.fontFamily.regular,
    color: Colors.textSecondary,
  },
  scrollContent: {
    padding: Spacing.md,
    paddingBottom: Spacing.xl,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridCard: {
    width: '48%', // Keep 48% but rely on justifyContent space-between
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg, // Increase padding for better spacing
    marginBottom: Spacing.md,
    alignItems: 'center',
    ...Shadows.md, // Use medium shadow for depth
    elevation: 4, // Android elevation
  },
  gridIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.md,
  },
  gridTitle: {
    fontSize: Typography.sizes.md,
    fontFamily: Typography.fontFamily.bold,
    marginBottom: 8,
    textAlign: 'center',
  },
  gridDesc: {
    fontSize: Typography.sizes.sm, // Slightly larger for readability
    color: Colors.textSecondary,
    fontFamily: Typography.fontFamily.regular,
    textAlign: 'center',
    lineHeight: 18,
  },
});


