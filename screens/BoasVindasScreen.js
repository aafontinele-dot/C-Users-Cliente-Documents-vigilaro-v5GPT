import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function BoasVindasScreen({ navigation }) {

  const iniciar = async () => {
    try {
      const perfis = await AsyncStorage.getItem("@perfis");
      const existePerfil = perfis && JSON.parse(perfis).length > 0;

      if (existePerfil) {
        navigation.replace("MainTabs"); // 🔥 Agora correto
      } else {
        navigation.replace("PerfilWizard"); // 🔥 Fluxo atualizado
      }

    } catch (error) {
      console.log("Erro ao validar perfis:", error);
      navigation.replace("PerfilWizard");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Bem-vindo ao Vigilaro Care 🛡️</Text>
      <Text style={styles.subtitulo}>
        Segurança inteligente para sua família.
      </Text>

      <TouchableOpacity style={styles.botao} onPress={iniciar}>
        <Text style={styles.botaoTexto}>Começar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "Colors.white",
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
  },
  subtitulo: {
    fontSize: 16,
    color: "#555",
    marginBottom: 30,
    textAlign: "center",
  },
  botao: {
    backgroundColor: "#1A73E8",
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 12,
  },
  botaoTexto: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "bold",
  },
});


