import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function PerfilFormScreen({ navigation }) {
  const [nome, setNome] = useState("");
  const [faixaEtaria, setFaixaEtaria] = useState(null);
  const [condicoes, setCondicoes] = useState([]);

  const opcoesFaixa = [
    "Gestante",
    "Bebê (0-12 meses)",
    "Criança pequena (1-5 anos)",
    "Criança (6-12 anos)",
    "Adolescente",
    "Adulto",
    "Idoso (60+)",
  ];

  const condicoesPossiveis = [
    "Asma",
    "Alergia severa",
    "Coração",
    "Epilepsia",
    "Autismo",
    "Mobilidade reduzida",
  ];

  const toggleCondicao = (item) => {
    if (condicoes.includes(item)) {
      setCondicoes(condicoes.filter((c) => c !== item));
    } else {
      setCondicoes([...condicoes, item]);
    }
  };

  const salvarPerfil = async () => {
    if (!nome.trim()) {
      Alert.alert("Aviso", "O nome é obrigatório.");
      return;
    }

    const novoPerfil = {
      id: Date.now(),
      nome,
      faixaEtaria,
      condicoes,
      tipo: faixaEtaria === "Pet 🐾" ? "pet" : "humano",
    };

    try {
      const lista = await AsyncStorage.getItem("@perfis");
      const perfisExistentes = lista ? JSON.parse(lista) : [];

      await AsyncStorage.setItem(
        "@perfis",
        JSON.stringify([...perfisExistentes, novoPerfil])
      );

      Alert.alert("Sucesso", "Perfil salvo com sucesso!");

      navigation.goBack();
    } catch (e) {
      Alert.alert("Erro", "Não foi possível salvar.");
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titulo}>Criar Perfil</Text>

      {/* Perfil Pet Toggle */}
      <View style={styles.field}>
        <TouchableOpacity
          style={styles.checkboxRow}
          onPress={() =>
            setFaixaEtaria(faixaEtaria === "Pet 🐾" ? null : "Pet 🐾")
          }
        >
          <View
            style={[
              styles.checkboxBox,
              faixaEtaria === "Pet 🐾" && styles.checkboxBoxChecked,
            ]}
          >
            {faixaEtaria === "Pet 🐾" && <Text style={styles.checkmark}>✓</Text>}
          </View>
          <Text style={styles.checkboxLabel}>Perfil de Pet 🐾</Text>
        </TouchableOpacity>
      </View>

      {/* Nome */}
      {/* Campo exibido somente se for PET */}
{faixaEtaria === "Pet 🐾" && (
  <>
    <Text style={styles.label}>Espécie</Text>

    {["Cachorro", "Gato", "Pássaro", "Peixe", "Tartaruga", "Hamster", "Outro"].map(
      (tipo) => (
        <TouchableOpacity
          key={tipo}
          style={styles.checkboxRow}
          onPress={() => setCondicoes([tipo])}
        >
          <View
            style={[
              styles.checkboxBox,
              condicoes.includes(tipo) && styles.checkboxBoxChecked,
            ]}
          >
            {condicoes.includes(tipo) && <Text style={styles.checkmark}>✓</Text>}
          </View>
          <Text style={styles.checkboxLabel}>{tipo}</Text>
        </TouchableOpacity>
      )
    )}
  </>
)}


      {/* Condições Especiais */}
      <Text style={[styles.label, { marginTop: 20 }]}>Condições de saúde</Text>

      {condicoesPossiveis.map((item) => (
        <TouchableOpacity
          key={item}
          style={styles.checkboxRow}
          onPress={() => toggleCondicao(item)}
        >
          <View
            style={[
              styles.checkboxBox,
              condicoes.includes(item) && styles.checkboxBoxChecked,
            ]}
          >
            {condicoes.includes(item) && <Text style={styles.checkmark}>✓</Text>}
          </View>
          <Text style={styles.checkboxLabel}>{item}</Text>
        </TouchableOpacity>
      ))}

      {/* Botão Salvar */}
      <TouchableOpacity style={styles.botao} onPress={salvarPerfil}>
        <Text style={styles.botaoTexto}>Salvar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: "Colors.white" },
  titulo: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
  label: { marginTop: 15, marginBottom: 6, fontSize: 16, fontWeight: "600" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
  },
  checkboxRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 6,
  },
  checkboxBox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#777",
    marginRight: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxBoxChecked: {
    borderColor: "#1A73E8",
    backgroundColor: "#1A73E8",
  },
  checkboxLabel: { fontSize: 16 },
  checkmark: { color: "Colors.white", fontWeight: "bold" },
  botao: {
    backgroundColor: "#1A73E8",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 30,
  },
  botaoTexto: { color: "Colors.white", fontSize: 18, fontWeight: "600" },
});


