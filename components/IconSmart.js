import React from "react";
import { Ionicons } from "@expo/vector-icons";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import { FontAwesome5 } from "@expo/vector-icons";

/**
 * Smart Icon Logic
 * Escolhe a biblioteca baseada no contexto
 */

export default function IconSmart({ name, size = 26, color = "#333" }) {
  
  // Regras por semântica
  const technicalIcons = ["gas-cylinder", "propane-tank", "electricity", "hazardous-materials"];
  const emotionalIcons = ["baby", "dog", "elderly", "home-heart"];
  const navigationIcons = ["home", "scan", "settings", "profile", "book"];

  if (technicalIcons.includes(name)) {
    return <MaterialCommunityIcons name={name} size={size} color={color} />;
  }

  if (emotionalIcons.includes(name)) {
    return <FontAwesome5 name={name} size={size} color={color} />;
  }

  if (navigationIcons.includes(name)) {
    return <Ionicons name={`${name}-outline`} size={size} color={color} />;
  }

  // fallback: Ionicons
  return <Ionicons name="alert-circle-outline" size={size} color={color} />;
}
