import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as ImagePicker from "expo-image-picker";

export default function EditPerfilScreen({ route, navigation }) {
  const { id } = route.params;
  const [nome, setNome] = useState("");
  const [tipo, setTipo] = useState("");
  const [foto, setFoto] = useState(null);

  useEffect(() => {
    async function load() {
      const data = await AsyncStorage.getItem("@perfis");
      const lista = data ? JSON.parse(data) : [];
      const perfil = lista.find((p) => p.id === id);

      if (perfil) {
        setNome(perfil.nome);
        setTipo(perfil.tipo);
        setFoto(perfil.foto);
      }
    }
    load();
  }, []);

  const salvar = async () => {
    const data = await AsyncStorage.getItem("@perfis");
    let lista = data ? JSON.parse(data) : [];

    lista = lista.map((p) =>
      p.id === id ? { ...p, nome, tipo, foto } : p
    );

    await AsyncStorage.setItem("@perfis", JSON.stringify(lista));
    navigation.goBack();
  };

  const excluir = () => {
    Alert.alert(
      "Excluir perfil?",
      "Essa ação não pode ser desfeita.",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Excluir",
          style: "destructive",
          onPress: async () => {
            const data = await AsyncStorage.getItem("@perfis");
            let lista = data ? JSON.parse(data) : [];
            lista = lista.filter((p) => p.id !== id);

            await AsyncStorage.setItem("@perfis", JSON.stringify(lista));
            navigation.goBack();
          },
        },
      ]
    );
  };

  const selecionarFoto = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
      aspect: [1, 1],
    });

    if (!result.canceled) {
      setFoto(result.assets[0].uri);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Editar Perfil</Text>

      <TouchableOpacity style={styles.avatarArea} onPress={selecionarFoto}>
        {foto ? (
          <Image source={{ uri: foto }} style={styles.avatar} />
        ) : (
          <Ionicons name="person-circle-outline" size={110} color="#aaa" />
        )}
      </TouchableOpacity>

      <TextInput
        style={styles.input}
        value={nome}
        onChangeText={setNome}
      />

      <TouchableOpacity style={styles.salvar} onPress={salvar}>
        <Text style={styles.salvarTexto}>Salvar</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.excluir} onPress={excluir}>
        <Text style={styles.excluirTexto}>Excluir Perfil</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  titulo: { fontSize: 22, fontWeight: "bold", textAlign: "center", marginBottom: 20, color: "#1A73E8" },

  avatarArea: { alignSelf: "center", marginBottom: 20 },
  avatar: { width: 110, height: 110, borderRadius: 55, borderWidth: 2, borderColor: "#1A73E8" },

  input: {
    borderWidth: 1,
    padding: 12,
    borderRadius: 10,
    borderColor: "#ccc",
    marginBottom: 20,
    fontSize: 18,
  },

  salvar: {
    backgroundColor: "#1A73E8",
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: "center",
    marginBottom: 15,
  },
  salvarTexto: { color: "#fff", fontSize: 18, fontWeight: "bold" },

  excluir: { paddingVertical: 12, alignItems: "center" },
  excluirTexto: { color: "red", fontSize: 16, fontWeight: "bold" },
});
