import React from "react";
import { SafeAreaView, StyleSheet } from "react-native";

export default function SafeScreenWrapper({ children }) {
  return <SafeAreaView style={styles.safe}>{children}</SafeAreaView>;
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 20,
  },
});
