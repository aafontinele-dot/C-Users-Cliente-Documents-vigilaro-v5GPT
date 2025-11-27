// screens/PerfilOpcoesScreen.js

import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function PerfilOpcoesScreen({ route, navigation }) {
  const { perfil } = route.params;

  const excluirPerfil = () => {
    Alert.alert(
      "Excluir perfil",
      `Tem certeza que deseja remover o perfil "${perfil.nome}"?`,
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Excluir",
          style: "destructive",
          onPress: async () => {
            const dados = await AsyncStorage.getItem("@perfis");
            let lista = JSON.parse(dados) || [];

            const novaLista = lista.filter((p) => p.id !== perfil.id);

            await AsyncStorage.setItem("@perfis", JSON.stringify(novaLista));
            navigation.goBack(); // retorno para tela anterior
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>{perfil.nome}</Text>
      <Text style={styles.subtitulo}>
        {perfil.tipo === "pet" ? "🐾 Pet" : "👤 Pessoa"}
      </Text>

      <View style={styles.menuContainer}>
        <TouchableOpacity
          style={styles.menuItem}
          onPress={() =>
            navigation.navigate("AddPerfil", { editar: true, perfil })
          }
        >
          <Ionicons name="create-outline" size={22} color="#1A73E8" />
          <Text style={styles.menuText}>Editar Perfil</Text>
          <Ionicons name="chevron-forward-outline" size={18} color="#888" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem} onPress={excluirPerfil}>
          <Ionicons name="trash-outline" size={22} color="#D9534F" />
          <Text style={[styles.menuText, { color: "#D9534F" }]}>
            Excluir Perfil
          </Text>
          <Ionicons name="chevron-forward-outline" size={18} color="#888" />
        </TouchableOpacity>

        {/* Futuras opções */}
        <View style={[styles.menuItem, { opacity: 0.4 }]}>
          <Ionicons name="heart-outline" size={22} color="#777" />
          <Text style={styles.menuText}>Recomendações (em breve)</Text>
          <Ionicons name="lock-closed-outline" size={18} color="#aaa" />
        </View>

        <View style={[styles.menuItem, { opacity: 0.4 }]}>
          <Ionicons name="medical-outline" size={22} color="#777" />
          <Text style={styles.menuText}>Histórico de segurança (em breve)</Text>
          <Ionicons name="lock-closed-outline" size={18} color="#aaa" />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 25, backgroundColor: "#fff" },
  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#1A73E8",
    marginBottom: 4,
  },
  subtitulo: {
    fontSize: 16,
    color: "#666",
    marginBottom: 25,
  },
  menuContainer: {
    backgroundColor: "#fff",
    borderRadius: 14,
    paddingVertical: 4,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 6,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  menuText: {
    flex: 1,
    marginLeft: 12,
    fontSize: 17,
  },
});
