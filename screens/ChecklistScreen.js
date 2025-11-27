import React, { useState, useCallback } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "@react-navigation/native";
import { Colors, Spacing, Typography, BorderRadius, Shadows } from "../utils/Theme";
import { GamificationService } from "../services/GamificationService";
import { ChecklistService } from "../services/ChecklistService";

import { CHECKLISTS } from "../data/SafetyContent";

const checklistItens = CHECKLISTS;

export default function ChecklistScreen({ navigation }) {
  const [progressData, setProgressData] = useState({});

  useFocusEffect(
    useCallback(() => {
      loadProgress();
    }, [])
  );

  const loadProgress = async () => {
    const progressMap = {};
    for (const area of checklistItens) {
      const data = await ChecklistService.getAreaProgress(area.id, area.itens.length);
      progressMap[area.id] = data.percentage;
    }
    setProgressData(progressMap);
  };

  const handleAbrirChecklist = (area) => {
    navigation.navigate("ChecklistAuditScreen", { area });
  };

  const concluirVerificacaoGeral = async () => {
    const score = await ChecklistService.getGlobalSafetyScore(checklistItens);

    Alert.alert(
      "Relatório de Segurança",
      `Sua casa está ${score}% segura baseada nos itens verificados.`,
      [
        { text: "OK" }
      ]
    );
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
          <Text style={styles.headerTitle}>Checklist de Prevenção</Text>
          <Text style={styles.headerSubtitle}>
            Verifique cada cômodo para aumentar sua pontuação.
          </Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.listContent} showsVerticalScrollIndicator={false}>

        {/* GRUPO: CÔMODOS */}
        <View style={styles.groupHeader}>
          <Text style={styles.groupTitle}>🏠 Cômodos da Casa</Text>
        </View>
        {checklistItens.filter(i => i.grupo === 'comodos').map((item) => {
          const percentage = progressData[item.id] || 0;
          return (
            <TouchableOpacity
              key={item.id}
              style={[styles.card, { borderLeftColor: item.cor }]}
              onPress={() => handleAbrirChecklist(item)}
              activeOpacity={0.7}
            >
              <View style={[styles.iconeContainer, { backgroundColor: item.cor + "20" }]}>
                <Ionicons name={item.icone} size={24} color={item.cor} />
              </View>

              <View style={styles.textContainer}>
                <Text style={styles.cardTitulo}>{item.titulo}</Text>
                <View style={styles.progressContainer}>
                  <View style={styles.progressBarBg}>
                    <View style={[styles.progressBarFill, { width: `${percentage}%`, backgroundColor: item.cor }]} />
                  </View>
                  <Text style={styles.progressText}>{percentage}%</Text>
                </View>
              </View>

              <Ionicons name="chevron-forward" size={20} color={Colors.textTertiary} />
            </TouchableOpacity>
          );
        })}

        {/* GRUPO: VISITAS */}
        <View style={styles.groupHeader}>
          <Text style={styles.groupTitle}>👥 Visitas Seguras</Text>
        </View>
        {checklistItens.filter(i => i.grupo === 'visitas').map((item) => {
          const percentage = progressData[item.id] || 0;
          return (
            <TouchableOpacity
              key={item.id}
              style={[styles.card, { borderLeftColor: item.cor }]}
              onPress={() => handleAbrirChecklist(item)}
              activeOpacity={0.7}
            >
              <View style={[styles.iconeContainer, { backgroundColor: item.cor + "20" }]}>
                <Ionicons name={item.icone} size={24} color={item.cor} />
              </View>

              <View style={styles.textContainer}>
                <Text style={styles.cardTitulo}>{item.titulo}</Text>
                <View style={styles.progressContainer}>
                  <View style={styles.progressBarBg}>
                    <View style={[styles.progressBarFill, { width: `${percentage}%`, backgroundColor: item.cor }]} />
                  </View>
                  <Text style={styles.progressText}>{percentage}%</Text>
                </View>
              </View>

              <Ionicons name="chevron-forward" size={20} color={Colors.textTertiary} />
            </TouchableOpacity>
          );
        })}

        {/* GRUPO: REFORMAS */}
        <View style={styles.groupHeader}>
          <Text style={styles.groupTitle}>🛠️ Reformas e Manutenção</Text>
        </View>
        {checklistItens.filter(i => i.grupo === 'reformas').map((item) => {
          const percentage = progressData[item.id] || 0;
          return (
            <TouchableOpacity
              key={item.id}
              style={[styles.card, { borderLeftColor: item.cor }]}
              onPress={() => handleAbrirChecklist(item)}
              activeOpacity={0.7}
            >
              <View style={[styles.iconeContainer, { backgroundColor: item.cor + "20" }]}>
                <Ionicons name={item.icone} size={24} color={item.cor} />
              </View>

              <View style={styles.textContainer}>
                <Text style={styles.cardTitulo}>{item.titulo}</Text>
                <View style={styles.progressContainer}>
                  <View style={styles.progressBarBg}>
                    <View style={[styles.progressBarFill, { width: `${percentage}%`, backgroundColor: item.cor }]} />
                  </View>
                  <Text style={styles.progressText}>{percentage}%</Text>
                </View>
              </View>

              <Ionicons name="chevron-forward" size={20} color={Colors.textTertiary} />
            </TouchableOpacity>
          );
        })}

        <TouchableOpacity style={styles.completeButton} onPress={concluirVerificacaoGeral}>
          <Ionicons name="analytics-outline" size={24} color="#FFF" />
          <Text style={styles.completeButtonText}>Ver Relatório Geral</Text>
        </TouchableOpacity>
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
  headerSubtitle: {
    fontSize: Typography.sizes.sm,
    fontFamily: Typography.fontFamily.regular,
    color: Colors.textSecondary,
  },
  listContent: {
    padding: Spacing.md,
    paddingBottom: Spacing.xl,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.md,
    borderLeftWidth: 4,
    ...Shadows.sm,
  },
  iconeContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.md,
  },
  textContainer: { flex: 1 },
  cardTitulo: {
    fontSize: Typography.sizes.md,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  progressBarBg: {
    flex: 1,
    height: 6,
    backgroundColor: Colors.surfaceVariant,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 3,
  },
  progressText: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
    width: 30,
    textAlign: 'right',
  },
  completeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginTop: Spacing.md,
    gap: Spacing.sm,
    ...Shadows.md,
  },
  completeButtonText: {
    color: '#FFF',
    fontSize: Typography.sizes.md,
    fontFamily: Typography.fontFamily.bold,
  },
  groupHeader: {
    marginTop: Spacing.md,
    marginBottom: Spacing.sm,
    paddingHorizontal: Spacing.xs,
  },
  groupTitle: {
    fontSize: Typography.sizes.lg,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.textPrimary,
  },
});
