// components/SafeWrapper.js

import React from "react";
import { SafeAreaView, View, StyleSheet, Platform, StatusBar } from "react-native";

export default function SafeWrapper({
  children,
  padded = false,  // <- se true, aplica margin lateral
  background = "#FFFFFF",
}) {
  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: background }]}>
      <View
        style={[
          styles.content,
          padded && styles.padded, // aplica padding só quando pedido
        ]}
      >
        {children}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
  content: {
    flex: 1,
  },
  padded: {
    paddingHorizontal: 20,
  },
});
