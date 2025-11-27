import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as ImagePicker from "expo-image-picker";
import { createProfile } from "../utils/profileSchema";
import { Ionicons } from "@expo/vector-icons";
import { Colors, Spacing, Typography, BorderRadius, Shadows } from "../utils/Theme";

export default function PerfilWizardScreen({ navigation }) {
  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState("");
  const [tipo, setTipo] = useState("pessoa"); // pessoa | pet
  const [especie, setEspecie] = useState("");
  const [foto, setFoto] = useState(null);

  // 📌 Selecionar foto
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

  // 📌 Salvar no AsyncStorage
  const salvarPerfil = async () => {
    if (!nome.trim()) return alert("Digite um nome antes de salvar.");

    const newProfile = createProfile({
      nome,
      idade: tipo === "pessoa" ? parseInt(idade) : null,
      tipo,
      especie: tipo === "pet" ? especie : null,
      foto,
    });

    try {
      const existing = await AsyncStorage.getItem("@perfis");
      const lista = existing ? JSON.parse(existing) : [];
      lista.push(newProfile);

      await AsyncStorage.setItem("@perfis", JSON.stringify(lista));

      // Se for o primeiro perfil, vai para o Briefing. Se não, volta para a lista.
      if (lista.length === 1) {
        navigation.replace("Briefing");
      } else {
        if (navigation.canGoBack()) {
          navigation.goBack();
        } else {
          navigation.replace("MainTabs");
        }
      }
    } catch (err) {
      console.log("Erro ao salvar perfil:", err);
      alert("Erro ao salvar. Tente novamente.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Criar Perfil</Text>

      {/* Foto */}
      <TouchableOpacity onPress={escolherFoto} style={styles.fotoContainer}>
        {foto ? (
          <Image source={{ uri: foto }} style={styles.foto} />
        ) : (
          <View style={styles.placeholderContainer}>
            <Ionicons name="camera" size={32} color={Colors.textTertiary} />
            <Text style={styles.placeholderText}>Adicionar Foto</Text>
          </View>
        )}
      </TouchableOpacity>

      {/* Nome */}
      <View style={styles.inputContainer}>
        <Ionicons name="person-outline" size={20} color={Colors.textSecondary} style={styles.inputIcon} />
        <TextInput
          placeholder="Nome"
          style={styles.input}
          value={nome}
          onChangeText={setNome}
          placeholderTextColor={Colors.textTertiary}
        />
      </View>

      {/* Pessoa ou Pet */}
      <View style={styles.toggle}>
        <TouchableOpacity
          style={[styles.toggleBtn, tipo === "pessoa" && styles.active]}
          onPress={() => setTipo("pessoa")}
        >
          <Ionicons name="person" size={20} color={tipo === "pessoa" ? Colors.white : Colors.textSecondary} style={{ marginRight: 8 }} />
          <Text style={[styles.toggleText, tipo === "pessoa" ? styles.activeText : styles.inactiveText]}>Pessoa</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.toggleBtn, tipo === "pet" && styles.active]}
          onPress={() => setTipo("pet")}
        >
          <Ionicons name="paw" size={20} color={tipo === "pet" ? Colors.white : Colors.textSecondary} style={{ marginRight: 8 }} />
          <Text style={[styles.toggleText, tipo === "pet" ? styles.activeText : styles.inactiveText]}>Pet</Text>
        </TouchableOpacity>
      </View>

      {/* Campos condicionais */}
      {tipo === "pessoa" ? (
        <View style={styles.inputContainer}>
          <Ionicons name="calendar-outline" size={20} color={Colors.textSecondary} style={styles.inputIcon} />
          <TextInput
            placeholder="Idade (anos)"
            keyboardType="numeric"
            style={styles.input}
            value={idade}
            onChangeText={setIdade}
            placeholderTextColor={Colors.textTertiary}
          />
        </View>
      ) : (
        <View style={styles.inputContainer}>
          <Ionicons name="information-circle-outline" size={20} color={Colors.textSecondary} style={styles.inputIcon} />
          <TextInput
            placeholder="Animal (ex: Cachorro, Gato)"
            style={styles.input}
            value={especie}
            onChangeText={setEspecie}
            placeholderTextColor={Colors.textTertiary}
          />
        </View>
      )}

      {/* Salvar */}
      <TouchableOpacity style={styles.botao} onPress={salvarPerfil}>
        <Text style={styles.botaoTexto}>Salvar Perfil</Text>
      </TouchableOpacity>
    </View>
  );
}

// ----------- ESTILOS -----------

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Spacing.lg,
    justifyContent: "center",
    backgroundColor: Colors.background,
    paddingBottom: 40, // Avoid Android footer overlap
  },
  titulo: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.xl,
    textAlign: "center",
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
  botao: {
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    marginTop: Spacing.lg,
    ...Shadows.sm,
  },
  botaoTexto: {
    color: Colors.white,
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.semibold,
    textAlign: "center",
  },
  toggle: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: Spacing.lg,
  },
  toggleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    marginHorizontal: Spacing.xs,
    borderRadius: BorderRadius.round,
    borderWidth: 1,
    borderColor: Colors.surfaceVariant,
    backgroundColor: Colors.surface,
  },
  active: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  toggleText: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.medium,
  },
  activeText: {
    color: Colors.white,
  },
  inactiveText: {
    color: Colors.textSecondary,
  },
  fotoContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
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
    marginTop: Spacing.xs,
  },
});
