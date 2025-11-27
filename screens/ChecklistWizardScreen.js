// screens/ChecklistWizardScreen.js
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const AMBIENTES = [
  {
    id: "cozinha",
    nome: "Cozinha",
    descricao: "Fogão, forno, gás, líquidos quentes, cortes, produtos químicos.",
    prioridade: "Alta",
  },
  {
    id: "banheiro_infantil",
    nome: "Banheiro infantil",
    descricao: "Afogamento, escorregões, remédios e cosméticos.",
    prioridade: "Alta",
  },
  {
    id: "quarto_bebe",
    nome: "Quarto do bebê / criança pequena",
    descricao: "Berço, camas, janelas, brinquedos pequenos, sufocação.",
    prioridade: "Alta",
  },
  {
    id: "sala",
    nome: "Sala / áreas de circulação",
    descricao: "Tapetes, fios, quinas, quedas, TV e móveis pesados.",
    prioridade: "Média",
  },
  {
    id: "lavanderia",
    nome: "Lavanderia / área de serviço",
    descricao: "Baldes com água, produtos de limpeza, máquinas.",
    prioridade: "Média",
  },
  {
    id: "garagem",
    nome: "Garagem / vaga",
    descricao: "Veículos, manobras, produtos inflamáveis.",
    prioridade: "Média",
  },
  {
    id: "externa",
    nome: "Área externa / quintal / piscina",
    descricao: "Afogamento, animais, plantas tóxicas, desníveis.",
    prioridade: "Crítica",
  },
];

export default function ChecklistWizardScreen({ navigation }) {
  const [modo, setModo] = useState<"inicio" | "por_comodo">("inicio");

  const handlePular = () => {
    // Fluxo C: permite pular, mas deixa claro o risco.
    // Aqui enviamos o usuário para a navegação principal.
    navigation.navigate("MainTabs");
  };

  const handlePercorrerCasa = () => {
    // Por enquanto, usamos o mesmo modo "por cômodo",
    // mas podemos criar um fluxo 100% guiado depois.
    setModo("por_comodo");
  };

  const handleAmbientePress = (ambiente) => {
    // Aqui ligamos com a tela de Checklist que você já tem registrada
    // no App.js como: <Stack.Screen name="Checklist" component={ChecklistScreen} />
    navigation.navigate("Checklist", {
      ambienteId: ambiente.id,
      ambienteNome: ambiente.nome,
    });
  };

  // Tela inicial: explicação + escolha de modo
  if (modo === "inicio") {
    return (
      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Text style={styles.titulo}>Vamos conhecer sua casa 🏠</Text>

          <View style={styles.alertCard}>
            <Ionicons
              name="warning-outline"
              size={26}
              color="#D32F2F"
              style={{ marginRight: 8 }}
            />
            <View style={{ flex: 1 }}>
              <Text style={styles.alertTitle}>Importante</Text>
              <Text style={styles.alertText}>
                Sem o checklist completo, você e as pessoas que você ama podem
                estar parcialmente desprotegidos. O Vigilaro Care funciona melhor
                quando conhece o seu ambiente.
              </Text>
            </View>
          </View>

          <Text style={styles.texto}>
            Vamos começar mapeando os ambientes da sua casa. Isso faz parte do
            Método Prevenção 3D: Diário, Dinâmica e Duradoura.
          </Text>

          <TouchableOpacity
            style={[styles.botaoPrimario, { marginTop: 24 }]}
            onPress={handlePercorrerCasa}
          >
            <Ionicons
              name="walk-outline"
              size={22}
              color="#FFFFFF"
              style={{ marginRight: 8 }}
            />
            <Text style={styles.botaoPrimarioTexto}>
              Percorrer minha casa passo a passo
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.botaoSecundario}
            onPress={() => setModo("por_comodo")}
          >
            <Ionicons
              name="grid-outline"
              size={20}
              color="#1A73E8"
              style={{ marginRight: 6 }}
            />
            <Text style={styles.botaoSecundarioTexto}>
              Escolher por cômodo / ambiente
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.botaoTexto} onPress={handlePular}>
            <Text style={styles.botaoTextoLabel}>
              Pular por enquanto (não recomendado)
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    );
  }

  // Modo "por cômodo": lista de ambientes
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.titulo}>Quais ambientes vamos revisar hoje?</Text>
        <Text style={styles.texto}>
          Comece pelos ambientes de maior risco para sua realidade. Você pode
          voltar aqui quantas vezes quiser.
        </Text>

        {AMBIENTES.map((ambiente) => (
          <TouchableOpacity
            key={ambiente.id}
            style={styles.cardAmbiente}
            onPress={() => handleAmbientePress(ambiente)}
          >
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Ionicons
                name="home-outline"
                size={22}
                color="#1A73E8"
                style={{ marginRight: 10 }}
              />
              <View style={{ flex: 1 }}>
                <Text style={styles.ambienteNome}>{ambiente.nome}</Text>
                <Text style={styles.ambienteDescricao}>
                  {ambiente.descricao}
                </Text>
                <Text style={styles.ambientePrioridade}>
                  Prioridade: {ambiente.prioridade}
                </Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={20}
                color="#9E9E9E"
              />
            </View>
          </TouchableOpacity>
        ))}

        <TouchableOpacity style={styles.botaoTexto} onPress={handlePular}>
          <Text style={styles.botaoTextoLabel}>
            Voltar para o app sem concluir checklist
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.botaoSecundario, { marginBottom: 24 }]}
          onPress={() => setModo("inicio")}
        >
          <Ionicons
            name="arrow-back-outline"
            size={20}
            color="#1A73E8"
            style={{ marginRight: 6 }}
          />
          <Text style={styles.botaoSecundarioTexto}>Voltar ao início</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 32,
  },
  titulo: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1A202C",
    marginBottom: 12,
  },
  texto: {
    fontSize: 15,
    color: "#4A5568",
    lineHeight: 22,
  },
  alertCard: {
    flexDirection: "row",
    backgroundColor: "#FFEBEE",
    borderRadius: 12,
    padding: 12,
    marginTop: 12,
    marginBottom: 8,
  },
  alertTitle: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#C62828",
    marginBottom: 2,
  },
  alertText: {
    fontSize: 13,
    color: "#C62828",
  },
  botaoPrimario: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#1A73E8",
    paddingVertical: 12,
    borderRadius: 999,
  },
  botaoPrimarioTexto: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
  },
  botaoSecundario: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderColor: "#1A73E8",
    borderWidth: 1,
    paddingVertical: 11,
    borderRadius: 999,
    marginTop: 12,
  },
  botaoSecundarioTexto: {
    color: "#1A73E8",
    fontSize: 14,
    fontWeight: "500",
  },
  botaoTexto: {
    marginTop: 18,
    alignItems: "center",
  },
  botaoTextoLabel: {
    fontSize: 13,
    color: "#9E9E9E",
    textDecorationLine: "underline",
  },
  cardAmbiente: {
    backgroundColor: "#F7FAFC",
    borderRadius: 14,
    padding: 14,
    marginTop: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  ambienteNome: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1A202C",
  },
  ambienteDescricao: {
    fontSize: 13,
    color: "#4A5568",
    marginTop: 2,
  },
  ambientePrioridade: {
    fontSize: 12,
    color: "#E65100",
    marginTop: 6,
    fontWeight: "500",
  },
});
