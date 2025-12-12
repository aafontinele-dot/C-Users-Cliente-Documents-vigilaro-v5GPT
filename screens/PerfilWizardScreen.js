import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as ImagePicker from "expo-image-picker";
import { Ionicons } from "@expo/vector-icons";
import { Colors, Spacing, Typography, BorderRadius, Shadows } from "../utils/Theme";
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

const STORAGE_KEY = "@perfil_principal";

const BLOOD_TYPES = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-", "Não sei"];

const COMMON_CONDITIONS = [
  "Diabetes",
  "Hipertensão",
  "Asma",
  "Cardiopatia",
  "Epilepsia",
  "Mobilidade reduzida",
  "Deficiência visual",
  "Deficiência auditiva",
];

const HOUSING_TYPES = [
  { id: "casa", label: "Casa", icon: "home" },
  { id: "apartamento", label: "Apartamento", icon: "business" },
  { id: "sobrado", label: "Sobrado", icon: "layers" },
  { id: "condominio", label: "Condomínio", icon: "grid" },
];

const HOUSING_FEATURES = [
  { id: "escadas", label: "Escadas", icon: "trending-up" },
  { id: "varanda", label: "Varanda/Sacada", icon: "sunny" },
  { id: "piscina", label: "Piscina", icon: "water" },
  { id: "jardim", label: "Jardim/Quintal", icon: "leaf" },
  { id: "churrasqueira", label: "Churrasqueira", icon: "flame" },
  { id: "lareira", label: "Lareira", icon: "bonfire" },
];

const SAFETY_EQUIPMENT = [
  { id: "extintor", label: "Extintor de incêndio", icon: "flame" },
  { id: "detector_fumaca", label: "Detector de fumaça", icon: "alert-circle" },
  { id: "alarme", label: "Alarme/Monitoramento", icon: "shield" },
  { id: "cerca_eletrica", label: "Cerca elétrica", icon: "flash" },
];

export default function PerfilWizardScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [currentStep, setCurrentStep] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  // Step 1: Dados Básicos
  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState("");
  const [genero, setGenero] = useState("");
  const [foto, setFoto] = useState(null);

  // Step 2: Saúde (ICE)
  const [tipoSanguineo, setTipoSanguineo] = useState("");
  const [alergias, setAlergias] = useState("");
  const [condicoes, setCondicoes] = useState([]);
  const [medicamentos, setMedicamentos] = useState("");
  const [planoSaude, setPlanoSaude] = useState("");
  const [medicoResponsavel, setMedicoResponsavel] = useState("");

  // Step 3: Moradia
  const [tipoMoradia, setTipoMoradia] = useState("");
  const [andares, setAndares] = useState("");
  const [caracteristicas, setCaracteristicas] = useState([]);
  const [equipamentos, setEquipamentos] = useState([]);

  // Step 4: Moradores (navegará para outra tela se necessário)
  const [moradores, setMoradores] = useState([]);

  const steps = [
    { id: "basico", title: "Dados Básicos", icon: "person" },
    { id: "saude", title: "Saúde", icon: "heart" },
    { id: "moradia", title: "Moradia", icon: "home" },
    { id: "moradores", title: "Moradores", icon: "people" },
  ];

  useEffect(() => {
    loadExistingProfile();
  }, []);

  const loadExistingProfile = async () => {
    try {
      const saved = await AsyncStorage.getItem(STORAGE_KEY);
      if (saved) {
        const perfil = JSON.parse(saved);
        // Preencher dados existentes
        setNome(perfil.nome || "");
        setIdade(perfil.idade?.toString() || "");
        setGenero(perfil.genero || "");
        setFoto(perfil.foto || null);
        setTipoSanguineo(perfil.saude?.tipoSanguineo || "");
        setAlergias(perfil.saude?.alergias || "");
        setCondicoes(perfil.saude?.condicoes || []);
        setMedicamentos(perfil.saude?.medicamentos || "");
        setPlanoSaude(perfil.saude?.planoSaude || "");
        setMedicoResponsavel(perfil.saude?.medicoResponsavel || "");
        setTipoMoradia(perfil.ambiente?.tipo || "");
        setAndares(perfil.ambiente?.andares?.toString() || "");
        setCaracteristicas(perfil.ambiente?.caracteristicas || []);
        setEquipamentos(perfil.ambiente?.equipamentos || []);
        setMoradores(perfil.moradores || []);
      }
    } catch (error) {
      console.error("Error loading profile:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const escolherFoto = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setFoto(result.assets[0].uri);
    }
  };

  const toggleArrayItem = (array, setArray, item) => {
    if (array.includes(item)) {
      setArray(array.filter(i => i !== item));
    } else {
      setArray([...array, item]);
    }
  };

  const validateStep = () => {
    switch (currentStep) {
      case 0:
        if (!nome.trim()) {
          Alert.alert("Atenção", "Por favor, informe seu nome.");
          return false;
        }
        return true;
      case 1:
      case 2:
      case 3:
        return true; // Campos opcionais
      default:
        return true;
    }
  };

  const nextStep = () => {
    if (validateStep()) {
      if (currentStep < steps.length - 1) {
        setCurrentStep(currentStep + 1);
      } else {
        salvarPerfil();
      }
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const salvarPerfil = async () => {
    const perfil = {
      id: Date.now().toString(),
      nome,
      idade: idade ? parseInt(idade) : null,
      genero,
      foto,
      saude: {
        tipoSanguineo,
        alergias,
        condicoes,
        medicamentos,
        planoSaude,
        medicoResponsavel,
      },
      ambiente: {
        tipo: tipoMoradia,
        andares: andares ? parseInt(andares) : null,
        caracteristicas,
        equipamentos,
      },
      moradores,
      wizardCompleto: true,
      atualizadoEm: new Date().toISOString(),
    };

    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(perfil));

      // Verificar se é o primeiro perfil (para fluxo de onboarding)
      const existingProfiles = await AsyncStorage.getItem("@perfis");
      const perfis = existingProfiles ? JSON.parse(existingProfiles) : [];

      if (perfis.length === 0) {
        // Adicionar à lista de perfis também
        perfis.push({ id: perfil.id, nome: perfil.nome, tipo: "pessoa", idade: perfil.idade });
        await AsyncStorage.setItem("@perfis", JSON.stringify(perfis));
        navigation.replace("Briefing");
      } else {
        Alert.alert(
          "Perfil Salvo!",
          "Suas informações foram atualizadas com sucesso.",
          [{ text: "OK", onPress: () => navigation.goBack() }]
        );
      }
    } catch (error) {
      console.error("Error saving profile:", error);
      Alert.alert("Erro", "Não foi possível salvar o perfil. Tente novamente.");
    }
  };

  const getProgress = () => ((currentStep + 1) / steps.length) * 100;

  const renderStepIndicator = () => (
    <View style={styles.stepIndicator}>
      {steps.map((step, index) => (
        <View key={step.id} style={styles.stepItem}>
          <View style={[
            styles.stepCircle,
            index < currentStep && styles.stepCompleted,
            index === currentStep && styles.stepCurrent,
          ]}>
            {index < currentStep ? (
              <Ionicons name="checkmark" size={16} color="#FFF" />
            ) : (
              <Ionicons name={step.icon} size={16} color={index === currentStep ? "#FFF" : Colors.textTertiary} />
            )}
          </View>
          <Text style={[
            styles.stepLabel,
            index === currentStep && styles.stepLabelActive
          ]}>
            {step.title}
          </Text>
        </View>
      ))}
    </View>
  );

  const renderStep1 = () => (
    <View style={styles.stepContent}>
      <Text style={styles.stepTitle}>👤 Dados Básicos</Text>
      <Text style={styles.stepDesc}>Informações pessoais para personalizar sua experiência.</Text>

      {/* Foto */}
      <TouchableOpacity onPress={escolherFoto} style={styles.fotoContainer}>
        {foto ? (
          <Image source={{ uri: foto }} style={styles.foto} />
        ) : (
          <View style={styles.placeholderContainer}>
            <Ionicons name="camera" size={32} color={Colors.textTertiary} />
            <Text style={styles.placeholderText}>Foto (opcional)</Text>
          </View>
        )}
      </TouchableOpacity>

      {/* Nome */}
      <View style={styles.inputContainer}>
        <Ionicons name="person-outline" size={20} color={Colors.textSecondary} style={styles.inputIcon} />
        <TextInput
          placeholder="Nome completo *"
          style={styles.input}
          value={nome}
          onChangeText={setNome}
          placeholderTextColor={Colors.textTertiary}
        />
      </View>

      {/* Idade */}
      <View style={styles.inputContainer}>
        <Ionicons name="calendar-outline" size={20} color={Colors.textSecondary} style={styles.inputIcon} />
        <TextInput
          placeholder="Idade"
          keyboardType="numeric"
          style={styles.input}
          value={idade}
          onChangeText={setIdade}
          placeholderTextColor={Colors.textTertiary}
        />
      </View>

      {/* Gênero */}
      <Text style={styles.fieldLabel}>Gênero</Text>
      <View style={styles.optionsRow}>
        {["Masculino", "Feminino", "Outro"].map((g) => (
          <TouchableOpacity
            key={g}
            style={[styles.optionBtn, genero === g && styles.optionBtnActive]}
            onPress={() => setGenero(g)}
          >
            <Text style={[styles.optionText, genero === g && styles.optionTextActive]}>{g}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderStep2 = () => (
    <View style={styles.stepContent}>
      <Text style={styles.stepTitle}>❤️ Informações de Saúde</Text>
      <Text style={styles.stepDesc}>Dados importantes para emergências (opcionais, mas recomendados).</Text>

      {/* Tipo Sanguíneo */}
      <Text style={styles.fieldLabel}>Tipo Sanguíneo</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
        {BLOOD_TYPES.map((type) => (
          <TouchableOpacity
            key={type}
            style={[styles.bloodBtn, tipoSanguineo === type && styles.bloodBtnActive]}
            onPress={() => setTipoSanguineo(type)}
          >
            <Text style={[styles.bloodText, tipoSanguineo === type && styles.bloodTextActive]}>{type}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Alergias */}
      <View style={styles.inputContainer}>
        <Ionicons name="alert-circle-outline" size={20} color={Colors.textSecondary} style={styles.inputIcon} />
        <TextInput
          placeholder="Alergias (ex: penicilina, amendoim...)"
          style={styles.input}
          value={alergias}
          onChangeText={setAlergias}
          placeholderTextColor={Colors.textTertiary}
        />
      </View>

      {/* Condições Médicas */}
      <Text style={styles.fieldLabel}>Condições de Saúde</Text>
      <View style={styles.chipsContainer}>
        {COMMON_CONDITIONS.map((cond) => (
          <TouchableOpacity
            key={cond}
            style={[styles.chip, condicoes.includes(cond) && styles.chipActive]}
            onPress={() => toggleArrayItem(condicoes, setCondicoes, cond)}
          >
            <Text style={[styles.chipText, condicoes.includes(cond) && styles.chipTextActive]}>{cond}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Medicamentos */}
      <View style={styles.inputContainer}>
        <Ionicons name="medkit-outline" size={20} color={Colors.textSecondary} style={styles.inputIcon} />
        <TextInput
          placeholder="Medicamentos de uso contínuo"
          style={styles.input}
          value={medicamentos}
          onChangeText={setMedicamentos}
          placeholderTextColor={Colors.textTertiary}
        />
      </View>

      {/* Plano de Saúde */}
      <View style={styles.inputContainer}>
        <Ionicons name="card-outline" size={20} color={Colors.textSecondary} style={styles.inputIcon} />
        <TextInput
          placeholder="Plano de saúde (opcional)"
          style={styles.input}
          value={planoSaude}
          onChangeText={setPlanoSaude}
          placeholderTextColor={Colors.textTertiary}
        />
      </View>
    </View>
  );

  const renderStep3 = () => (
    <View style={styles.stepContent}>
      <Text style={styles.stepTitle}>🏠 Sua Moradia</Text>
      <Text style={styles.stepDesc}>Nos ajuda a identificar riscos específicos do seu ambiente.</Text>

      {/* Tipo de Moradia */}
      <Text style={styles.fieldLabel}>Tipo de Moradia</Text>
      <View style={styles.housingGrid}>
        {HOUSING_TYPES.map((type) => (
          <TouchableOpacity
            key={type.id}
            style={[styles.housingCard, tipoMoradia === type.id && styles.housingCardActive]}
            onPress={() => setTipoMoradia(type.id)}
          >
            <Ionicons name={type.icon} size={28} color={tipoMoradia === type.id ? Colors.primary : Colors.textSecondary} />
            <Text style={[styles.housingLabel, tipoMoradia === type.id && styles.housingLabelActive]}>{type.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Andares */}
      <View style={styles.inputContainer}>
        <Ionicons name="layers-outline" size={20} color={Colors.textSecondary} style={styles.inputIcon} />
        <TextInput
          placeholder="Número de andares"
          keyboardType="numeric"
          style={styles.input}
          value={andares}
          onChangeText={setAndares}
          placeholderTextColor={Colors.textTertiary}
        />
      </View>

      {/* Características */}
      <Text style={styles.fieldLabel}>Características</Text>
      <View style={styles.chipsContainer}>
        {HOUSING_FEATURES.map((feat) => (
          <TouchableOpacity
            key={feat.id}
            style={[styles.chip, caracteristicas.includes(feat.id) && styles.chipActive]}
            onPress={() => toggleArrayItem(caracteristicas, setCaracteristicas, feat.id)}
          >
            <Ionicons name={feat.icon} size={14} color={caracteristicas.includes(feat.id) ? "#FFF" : Colors.textSecondary} style={{ marginRight: 4 }} />
            <Text style={[styles.chipText, caracteristicas.includes(feat.id) && styles.chipTextActive]}>{feat.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Equipamentos de Segurança */}
      <Text style={styles.fieldLabel}>Equipamentos de Segurança</Text>
      <View style={styles.chipsContainer}>
        {SAFETY_EQUIPMENT.map((eq) => (
          <TouchableOpacity
            key={eq.id}
            style={[styles.chip, equipamentos.includes(eq.id) && styles.chipActive]}
            onPress={() => toggleArrayItem(equipamentos, setEquipamentos, eq.id)}
          >
            <Ionicons name={eq.icon} size={14} color={equipamentos.includes(eq.id) ? "#FFF" : Colors.textSecondary} style={{ marginRight: 4 }} />
            <Text style={[styles.chipText, equipamentos.includes(eq.id) && styles.chipTextActive]}>{eq.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderStep4 = () => (
    <View style={styles.stepContent}>
      <Text style={styles.stepTitle}>👨‍👩‍👧‍👦 Moradores</Text>
      <Text style={styles.stepDesc}>Informe quem mora com você para recomendações personalizadas.</Text>

      {/* Lista de moradores existentes */}
      {moradores.length > 0 && (
        <View style={styles.membersList}>
          {moradores.map((morador, index) => (
            <View key={index} style={styles.memberCard}>
              <Ionicons name={morador.tipo === "pet" ? "paw" : "person"} size={24} color={Colors.primary} />
              <View style={styles.memberInfo}>
                <Text style={styles.memberName}>{morador.nome}</Text>
                <Text style={styles.memberDetail}>{morador.faixaEtaria || morador.especie}</Text>
              </View>
              <TouchableOpacity onPress={() => {
                setMoradores(moradores.filter((_, i) => i !== index));
              }}>
                <Ionicons name="close-circle" size={24} color={Colors.error} />
              </TouchableOpacity>
            </View>
          ))}
        </View>
      )}

      {/* Botão para adicionar morador */}
      <TouchableOpacity
        style={styles.addMemberBtn}
        onPress={() => navigation.navigate("AddPerfil")}
      >
        <Ionicons name="add-circle-outline" size={24} color={Colors.primary} />
        <Text style={styles.addMemberText}>Adicionar Morador ou Pet</Text>
      </TouchableOpacity>

      <View style={styles.infoBox}>
        <Ionicons name="information-circle" size={20} color={Colors.primary} />
        <Text style={styles.infoText}>
          Você pode adicionar ou editar moradores depois nas configurações de perfil.
        </Text>
      </View>
    </View>
  );

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 0: return renderStep1();
      case 1: return renderStep2();
      case 2: return renderStep3();
      case 3: return renderStep4();
      default: return null;
    }
  };

  if (isLoading) {
    return (
      <View style={[styles.container, styles.loadingContainer]}>
        <Text style={styles.loadingText}>Carregando...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Ionicons name="close" size={24} color={Colors.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Configurar Perfil</Text>
          <View style={{ width: 24 }} />
        </View>

        {/* Progress Bar */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${getProgress()}%` }]} />
          </View>
        </View>

        {/* Step Indicator */}
        {renderStepIndicator()}

        {/* Content */}
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          {renderCurrentStep()}
        </ScrollView>

        {/* Navigation Buttons */}
        <View style={[styles.navigation, { paddingBottom: insets.bottom + Spacing.md }]}>
          {currentStep > 0 && (
            <TouchableOpacity style={styles.backBtn} onPress={prevStep}>
              <Ionicons name="arrow-back" size={20} color={Colors.textPrimary} />
              <Text style={styles.backBtnText}>Voltar</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity
            style={[styles.nextBtn, currentStep === 0 && { flex: 1 }]}
            onPress={nextStep}
          >
            <Text style={styles.nextBtnText}>
              {currentStep === steps.length - 1 ? "Concluir" : "Próximo"}
            </Text>
            <Ionicons name={currentStep === steps.length - 1 ? "checkmark" : "arrow-forward"} size={20} color="#FFF" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  loadingContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: Colors.textSecondary,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.md,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.surfaceVariant,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: Typography.sizes.lg,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.textPrimary,
  },
  progressContainer: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    backgroundColor: Colors.surface,
  },
  progressBar: {
    height: 4,
    backgroundColor: Colors.surfaceVariant,
    borderRadius: 2,
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 2,
  },
  stepIndicator: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: Spacing.md,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.surfaceVariant,
  },
  stepItem: {
    alignItems: 'center',
  },
  stepCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.surfaceVariant,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  stepCompleted: {
    backgroundColor: Colors.success,
  },
  stepCurrent: {
    backgroundColor: Colors.primary,
  },
  stepLabel: {
    fontSize: Typography.sizes.xs,
    color: Colors.textTertiary,
  },
  stepLabelActive: {
    color: Colors.primary,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: Spacing.lg,
    paddingBottom: 100,
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    fontSize: Typography.sizes.xl,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  stepDesc: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
    marginBottom: Spacing.xl,
    lineHeight: 20,
  },
  fotoContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: Colors.surfaceVariant,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginBottom: Spacing.lg,
    backgroundColor: Colors.surface,
    overflow: 'hidden',
  },
  foto: {
    width: "100%",
    height: "100%",
  },
  placeholderContainer: {
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: Typography.sizes.xs,
    color: Colors.textTertiary,
    marginTop: 4,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.surfaceVariant,
  },
  inputIcon: {
    marginRight: Spacing.sm,
  },
  input: {
    flex: 1,
    paddingVertical: Spacing.md,
    fontSize: Typography.sizes.md,
    color: Colors.textPrimary,
  },
  fieldLabel: {
    fontSize: Typography.sizes.sm,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
    marginTop: Spacing.md,
  },
  optionsRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  optionBtn: {
    flex: 1,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.surfaceVariant,
    alignItems: 'center',
  },
  optionBtnActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  optionText: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
  },
  optionTextActive: {
    color: '#FFF',
    fontWeight: '600',
  },
  horizontalScroll: {
    marginBottom: Spacing.md,
  },
  bloodBtn: {
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.round,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.surfaceVariant,
    marginRight: Spacing.sm,
  },
  bloodBtnActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  bloodText: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
  },
  bloodTextActive: {
    color: '#FFF',
    fontWeight: '600',
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.xs,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.round,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.surfaceVariant,
  },
  chipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  chipText: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
  },
  chipTextActive: {
    color: '#FFF',
  },
  housingGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  housingCard: {
    width: '48%',
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.surfaceVariant,
    alignItems: 'center',
  },
  housingCardActive: {
    borderColor: Colors.primary,
    backgroundColor: '#E3F2FD',
  },
  housingLabel: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
  },
  housingLabelActive: {
    color: Colors.primary,
    fontWeight: '600',
  },
  membersList: {
    marginBottom: Spacing.md,
  },
  memberCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.surfaceVariant,
  },
  memberInfo: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  memberName: {
    fontSize: Typography.sizes.md,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.textPrimary,
  },
  memberDetail: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
  },
  addMemberBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.lg,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: Colors.primary,
    marginBottom: Spacing.lg,
  },
  addMemberText: {
    fontSize: Typography.sizes.md,
    color: Colors.primary,
    fontWeight: '600',
    marginLeft: Spacing.sm,
  },
  infoBox: {
    flexDirection: 'row',
    backgroundColor: '#E3F2FD',
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    alignItems: 'flex-start',
    gap: Spacing.sm,
  },
  infoText: {
    flex: 1,
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  navigation: {
    flexDirection: 'row',
    padding: Spacing.lg,
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.surfaceVariant,
    gap: Spacing.md,
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.surfaceVariant,
  },
  backBtnText: {
    fontSize: Typography.sizes.md,
    color: Colors.textPrimary,
    marginLeft: Spacing.xs,
  },
  nextBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.primary,
    ...Shadows.sm,
  },
  nextBtnText: {
    fontSize: Typography.sizes.md,
    color: '#FFF',
    fontWeight: '600',
    marginRight: Spacing.xs,
  },
});
