// screens/CriarPerfilScreen.js
import React from "react";
import { View, Text, StyleSheet, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import PerfilForm from "../components/PerfilForm";

const STORAGE_KEY = "@vigilaro:perfis";

export default function CriarPerfilScreen({ navigation }) {

  const perfilInicial = {
    id: Date.now().toString(),
    nome: "",
    tipo: null,
    idade: null,
    emoji: "🙂",
    avatar: null,
    criadoEm: new Date().toISOString(),
  };

  const salvarPerfil = async (novoPerfil) => {
    try {
      const existe = await AsyncStorage.getItem(STORAGE_KEY);
      const lista = existe ? JSON.parse(existe) : [];

      const atualizado = [...lista, novoPerfil];
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(atualizado));

      Alert.alert("Sucesso", "Perfil criado com sucesso!");
      navigation.goBack();

    } catch (e) {
      console.error(e);
      Alert.alert("Erro", "Não foi possível salvar o perfil.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Criar Perfil</Text>

      <PerfilForm
        initialValues={perfilInicial}
        onSave={salvarPerfil}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 30 },
  titulo: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },
});
