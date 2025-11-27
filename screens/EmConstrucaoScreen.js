import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function EmConstrucaoScreen({ route }) {
  const nome = route?.params?.nome ?? "Tela em construção";

  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>🚧</Text>
      <Text style={styles.title}>{nome}</Text>
      <Text style={styles.subtitle}>
        Este recurso ainda está sendo desenvolvido.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#FAFAFA",
  },
  emoji: { fontSize: 50, marginBottom: 10 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 6 },
  subtitle: {
    fontSize: 16,
    textAlign: "center",
    opacity: 0.6,
  },
});
