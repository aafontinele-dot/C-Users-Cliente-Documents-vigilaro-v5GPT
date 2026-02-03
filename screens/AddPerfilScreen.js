

import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from 'expo-linear-gradient';
import ProfileService from "../services/ProfileService";
import { Colors, Spacing, Typography, BorderRadius, Shadows } from "../utils/Theme";
import GamificationService from "../services/GamificationService";

const FAIXAS_ETARIAS = [
  { id: "bebe", label: "Bebê (0-2 anos)", icon: "happy-outline" },
  { id: "crianca", label: "Criança (3-12 anos)", icon: "bicycle-outline" },
  { id: "adulto", label: "Adulto (13-59 anos)", icon: "person-outline" },
  { id: "idoso", label: "Idoso (60+ anos)", icon: "glasses-outline" },
];

export default function AddPerfilScreen({ navigation, route }) {
  const perfilEditar = route.params?.perfil;
  const isEditing = !!perfilEditar;

  const [nome, setNome] = useState(perfilEditar?.nome || "");
  const [faixaEtaria, setFaixaEtaria] = useState(
    perfilEditar ? FAIXAS_ETARIAS.find(f => f.id === perfilEditar.faixaEtariaId) : null
  );
  const [mobilidadeReduzida, setMobilidadeReduzida] = useState(perfilEditar?.mobilidadeReduzida || false);
  const [condicoesMedicas, setCondicoesMedicas] = useState(perfilEditar?.condicoesMedicas || "");
  const [tipoSanguineo, setTipoSanguineo] = useState(perfilEditar?.tipoSanguineo || "");
  const [contatoEmergencia, setContatoEmergencia] = useState(perfilEditar?.contatoEmergencia || "");
  const [isLoading, setIsLoading] = useState(false);

  const salvarPerfil = async () => {
    if (!nome.trim()) {
      Alert.alert("Atenção", "Preencha o nome.");
      return;
    }

    if (!faixaEtaria) {
      Alert.alert("Atenção", "Selecione a faixa etária.");
      return;
    }

    setIsLoading(true);

    try {
      const perfilAtualizado = {
        id: isEditing ? perfilEditar.id : Date.now().toString(),
        tipo: 'pessoa',
        nome: nome.trim(),
        faixaEtaria: faixaEtaria.label,
        faixaEtariaId: faixaEtaria.id,
        mobilidadeReduzida: mobilidadeReduzida,
        condicoesMedicas: condicoesMedicas.trim(),
        tipoSanguineo: tipoSanguineo.trim(),
        contatoEmergencia: contatoEmergencia.trim(),
        dataCriacao: isEditing ? perfilEditar.dataCriacao : new Date().toISOString(),
        dataAtualizacao: new Date().toISOString(),
      };

      // Usar ProfileService ao inves de chave direta
      if (isEditing) {
        await ProfileService.updatePerfil(perfilAtualizado.id, perfilAtualizado);
      } else {
        await ProfileService.addPerfil(perfilAtualizado, 'humano');
        await GamificationService.addPoints('PROFILE_COMPLETE');
        await GamificationService.unlockBadge("perfil_completo");
      }

      Alert.alert(
        "Sucesso",
        isEditing ? "Perfil atualizado com sucesso!" : "Perfil criado com sucesso!",
        [{ text: "OK", onPress: () => navigation.goBack() }]
      );
    } catch (error) {
      console.log("Erro ao salvar:", error);
      Alert.alert("Erro", "Nao foi possivel salvar o perfil.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />

      {/* Header */}
      <LinearGradient
        colors={[Colors.primary, '#64B5F6']}
        style={styles.header}
      >
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          accessibilityLabel="Voltar"
          accessibilityRole="button"
        >
          <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{isEditing ? "Editar Familiar" : "Novo Familiar"}</Text>
        <View style={{ width: 40 }} />
      </LinearGradient>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {!isEditing && (
            <View style={styles.introBox}>
              <View style={styles.introIconContainer}>
                <Ionicons name="person" size={28} color={Colors.primary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.introTitle}>Perfil de Pessoa</Text>
                <Text style={styles.introText}>
                  Cadastre seus familiares para receber dicas personalizadas de segurança.
                </Text>
              </View>
            </View>
          )}

          {/* Nome */}
          <Text style={styles.label}>Nome Completo</Text>
          <View style={styles.inputCard}>
            <Ionicons name="person-outline" size={20} color={Colors.textTertiary} style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Ex: Maria Silva"
              placeholderTextColor={Colors.textTertiary}
              value={nome}
              onChangeText={setNome}
              accessibilityLabel="Nome Completo"
              returnKeyType="next"
            />
          </View>

          {/* Faixa Etária */}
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
                activeOpacity={0.7}
                accessibilityRole="radio"
                accessibilityState={{ checked: faixaEtaria?.id === item.id }}
                accessibilityLabel={item.label}
              >
                <Ionicons
                  name={item.icon}
                  size={28}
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
            activeOpacity={0.7}
            accessibilityRole="switch"
            accessibilityState={{ checked: mobilidadeReduzida }}
            accessibilityLabel="Mobilidade Reduzida"
            accessibilityHint="Toque duas vezes para alternar"
          >
            <View style={styles.toggleInfo}>
              <View style={[styles.iconBox, { backgroundColor: mobilidadeReduzida ? Colors.primary + '20' : Colors.surfaceVariant }]}>
                <Ionicons
                  name="body-outline"
                  size={24}
                  color={mobilidadeReduzida ? Colors.primary : Colors.textSecondary}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.toggleTitle}>Mobilidade Reduzida</Text>
                <Text style={styles.toggleSubtitle}>Usa andador, cadeira de rodas ou tem dificuldade?</Text>
              </View>
            </View>
            <Ionicons
              name={mobilidadeReduzida ? "checkbox" : "square-outline"}
              size={24}
              color={mobilidadeReduzida ? Colors.primary : Colors.textTertiary}
            />
          </TouchableOpacity>

          {/* Informações Médicas */}
          <View style={styles.sectionDivider}>
            <Text style={styles.sectionHeader}>Saúde e Emergência</Text>
          </View>

          <Text style={styles.label}>Tipo Sanguíneo (Opcional)</Text>
          <View style={styles.inputCard}>
            <Ionicons name="water-outline" size={20} color={Colors.textTertiary} style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Ex: O+"
              placeholderTextColor={Colors.textTertiary}
              value={tipoSanguineo}
              onChangeText={setTipoSanguineo}
              accessibilityLabel="Tipo Sanguíneo"
              returnKeyType="next"
            />
          </View>

          <Text style={styles.label}>Condições Médicas / Alergias</Text>
          <View style={[styles.inputCard, styles.textAreaCard]}>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Ex: Diabetes, Alergia a Penicilina..."
              placeholderTextColor={Colors.textTertiary}
              value={condicoesMedicas}
              onChangeText={setCondicoesMedicas}
              multiline
              numberOfLines={3}
              accessibilityLabel="Condições Médicas"
            />
          </View>

          <Text style={styles.label}>Contato de Emergência (Opcional)</Text>
          <View style={styles.inputCard}>
            <Ionicons name="call-outline" size={20} color={Colors.textTertiary} style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Nome e Telefone"
              placeholderTextColor={Colors.textTertiary}
              value={contatoEmergencia}
              onChangeText={setContatoEmergencia}
              accessibilityLabel="Contato de Emergência"
              returnKeyType="done"
            />
          </View>

          <TouchableOpacity onPress={salvarPerfil} activeOpacity={0.8} disabled={isLoading}>
            <LinearGradient
              colors={[Colors.primary, Colors.primary]}
              style={styles.saveButton}
            >
              {isLoading ? (
                <ActivityIndicator size="small" color="#FFF" />
              ) : (
                <>
                  <Text style={styles.saveButtonText}>{isEditing ? "Salvar Alterações" : "Criar Perfil"}</Text>
                  <Ionicons name="checkmark-circle-outline" size={24} color="#FFF" />
                </>
              )}
            </LinearGradient>
          </TouchableOpacity>

        </ScrollView>
      </KeyboardAvoidingView>
    </View>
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
  backButton: {
    padding: Spacing.sm,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
    flex: 1,
    textAlign: 'center',
  },
  content: {
    padding: Spacing.lg,
    paddingBottom: 100,
  },
  introBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E3F2FD',
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.lg,
    gap: Spacing.md,
    borderWidth: 1,
    borderColor: '#BBDEFB',
  },
  introIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  introTitle: {
    fontSize: Typography.sizes.md,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.textPrimary,
  },
  introText: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
    flexWrap: 'wrap',
  },
  sectionDivider: {
    marginTop: Spacing.xl,
    marginBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.surfaceVariant,
    paddingBottom: Spacing.xs,
  },
  sectionHeader: {
    fontSize: Typography.sizes.lg,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.primary,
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
  inputCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.surfaceVariant,
    ...Shadows.sm,
    height: 56,
  },
  inputIcon: {
    marginRight: Spacing.sm,
  },
  input: {
    flex: 1,
    fontSize: Typography.sizes.md,
    color: Colors.textPrimary,
    height: '100%',
  },
  textAreaCard: {
    height: 'auto',
    paddingVertical: Spacing.sm,
    alignItems: 'flex-start',
  },
  textArea: {
    height: 80,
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
    ...Shadows.sm,
  },
  optionCardSelected: {
    borderColor: Colors.primary,
    backgroundColor: '#E3F2FD',
    borderWidth: 2,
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
    ...Shadows.sm,
  },
  toggleCardActive: {
    borderColor: Colors.primary,
    backgroundColor: '#E3F2FD',
    borderWidth: 2,
  },
  toggleInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    flex: 1,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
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
    flexDirection: 'row',
    alignItems: "center",
    justifyContent: 'center',
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginTop: Spacing.xl,
    marginBottom: Spacing.xl,
    gap: Spacing.sm,
    ...Shadows.md,
  },
  saveButtonText: {
    color: "#FFF",
    fontSize: Typography.sizes.lg,
    fontFamily: Typography.fontFamily.bold,
  },
});
