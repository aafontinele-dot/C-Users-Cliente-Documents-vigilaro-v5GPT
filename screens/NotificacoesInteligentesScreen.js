/**
 * NotificacoesInteligentesScreen.js
 * Sistema de lembretes e alertas preventivos locais
 * Vigilaro Care V5
 */

import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert, Switch } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Colors, Spacing, Typography, BorderRadius, Shadows } from "../utils/Theme";
import { BriefingService } from "../services/BriefingService";

// Deep imports to avoid side-effects (Push Token Auto Registration) that crash Expo Go SDK 53+
import { setNotificationHandler } from 'expo-notifications/build/NotificationsHandler';
import { scheduleNotificationAsync } from 'expo-notifications/build/scheduleNotificationAsync';
import { cancelAllScheduledNotificationsAsync } from 'expo-notifications/build/cancelAllScheduledNotificationsAsync';
import { requestPermissionsAsync } from 'expo-notifications/build/NotificationPermissions';

// Configuração de comportamento das notificações
setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function NotificacoesInteligentesScreen({ navigation }) {
  const [briefing, setBriefing] = useState(null);
  const [statusPermissao, setStatusPermissao] = useState(false);
  const [notificacoesAtivas, setNotificacoesAtivas] = useState(false);

  useEffect(() => {
    solicitarPermissao();
    carregarBriefing();
  }, []);

  const solicitarPermissao = async () => {
    try {
      const { status } = await requestPermissionsAsync();
      setStatusPermissao(status === 'granted');
    } catch (error) {
      console.log("Erro ao solicitar permissão:", error);
      // Em Expo Go, isso pode falhar silenciosamente ou lançar erro se tentar push remoto
    }
  };

  const carregarBriefing = async () => {
    const data = await BriefingService.getBriefing();
    setBriefing(data);
  };

  const agendarLembrete = async (titulo, corpo, segundos) => {
    try {
      await scheduleNotificationAsync({
        content: { title: titulo, body: corpo },
        trigger: { seconds: segundos },
      });
    } catch (error) {
      // Log removed for production
    }
  };

  const toggleNotificacoes = async (valor) => {
    if (valor && !statusPermissao) {
      Alert.alert('Permissão negada', 'Ative as notificações nas configurações do seu celular.');
      return;
    }

    setNotificacoesAtivas(valor);

    if (valor) {
      await agendarRotinaInteligente();
      Alert.alert('Ativado!', 'O Vigilaro agora cuidará da sua casa proativamente.');
    } else {
      await cancelAllScheduledNotificationsAsync();
      Alert.alert('Desativado', 'Todas as notificações agendadas foram canceladas.');
    }
  };

  const agendarRotinaInteligente = async () => {
    await cancelAllScheduledNotificationsAsync();

    // 1. Lembretes Gerais (Para todos)
    await agendarLembrete('🏠 Bom dia, Família!', 'Que tal uma rápida verificação de segurança hoje?', 60 * 60 * 9); // 9h
    await agendarLembrete('🌙 Boa noite!', 'Verifique portas e gás antes de dormir.', 60 * 60 * 21); // 21h

    // 2. Lembretes baseados no Briefing
    if (briefing) {
      const { caracteristicas, tipo } = briefing;

      if (caracteristicas.includes('piscina')) {
        await agendarLembrete('🏊 Atenção à Piscina', 'O portão da piscina está trancado? Verifique agora.', 60 * 60 * 14);
      }

      if (caracteristicas.includes('gas_encanado')) {
        await agendarLembrete('🔥 Gás Encanado', 'Lembre-se de fechar o registro se for viajar.', 60 * 60 * 48);
      }

      if (caracteristicas.includes('idosos')) {
        await agendarLembrete('👴 Cuidado com Tapetes', 'Verifique se não há tapetes soltos no caminho.', 60 * 60 * 18);
      }

      if (caracteristicas.includes('pets')) {
        await agendarLembrete('🐾 Água do Pet', 'Seu amigo está com água fresca?', 60 * 60 * 12);
      }
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notificações Inteligentes</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.iconContainer}>
              <Ionicons name="notifications" size={24} color={Colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>Ativar Proteção Proativa</Text>
              <Text style={styles.cardDesc}>Receba lembretes baseados no seu perfil.</Text>
            </View>
            <Switch
              value={notificacoesAtivas}
              onValueChange={toggleNotificacoes}
              trackColor={{ false: "#767577", true: Colors.primary }}
              thumbColor={notificacoesAtivas ? "#fff" : "#f4f3f4"}
            />
          </View>
        </View>

        <Text style={styles.sectionTitle}>O que será monitorado:</Text>

        <View style={styles.monitorItem}>
          <Ionicons name="time-outline" size={20} color={Colors.textSecondary} />
          <Text style={styles.monitorText}>Rotina Diária (Manhã/Noite)</Text>
        </View>

        {briefing?.caracteristicas.includes('piscina') && (
          <View style={styles.monitorItem}>
            <Ionicons name="water-outline" size={20} color={Colors.primary} />
            <Text style={styles.monitorText}>Segurança da Piscina</Text>
          </View>
        )}

        {briefing?.caracteristicas.includes('idosos') && (
          <View style={styles.monitorItem}>
            <Ionicons name="body-outline" size={20} color={Colors.secondary} />
            <Text style={styles.monitorText}>Prevenção de Quedas</Text>
          </View>
        )}

        {briefing?.caracteristicas.includes('pets') && (
          <View style={styles.monitorItem}>
            <Ionicons name="paw-outline" size={20} color="#8B5CF6" />
            <Text style={styles.monitorText}>Bem-estar Animal</Text>
          </View>
        )}

        {!briefing && (
          <TouchableOpacity
            style={styles.warningBox}
            onPress={() => navigation.navigate('BriefingScreen')}
          >
            <Ionicons name="alert-circle" size={24} color={Colors.warning} />
            <Text style={styles.warningText}>Configure seu Briefing para ter alertas personalizados.</Text>
          </TouchableOpacity>
        )}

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
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.surfaceVariant,
  },
  backButton: {
    marginRight: Spacing.md,
  },
  headerTitle: {
    fontSize: Typography.sizes.lg,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.textPrimary,
  },
  content: {
    padding: Spacing.md,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.lg,
    ...Shadows.sm,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primary + '15',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: Typography.sizes.md,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.textPrimary,
  },
  cardDesc: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
  },
  sectionTitle: {
    fontSize: Typography.sizes.md,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  monitorItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.surfaceVariant,
    gap: 12,
  },
  monitorText: {
    fontSize: Typography.sizes.md,
    color: Colors.textPrimary,
  },
  warningBox: {
    flexDirection: 'row',
    backgroundColor: '#FFF3E0',
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    gap: 12,
    marginTop: Spacing.lg,
  },
  warningText: {
    flex: 1,
    fontSize: Typography.sizes.sm,
    color: Colors.warning,
    fontFamily: Typography.fontFamily.medium,
  },
});
