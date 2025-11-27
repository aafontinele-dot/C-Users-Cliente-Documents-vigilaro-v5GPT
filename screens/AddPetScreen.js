/**
 * AddPetScreen.js
 * Tela de cadastro de perfil de Pet
 * Vigilaro Care V5 - Redesign
 */

import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    ScrollView,
    StatusBar,
    Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Colors, Spacing, Typography, BorderRadius, Shadows } from "../utils/Theme";
import { GamificationService } from "../services/GamificationService";

const ESPECIES = [
    { id: "Cachorro", label: "Cachorro", icon: "paw-outline" },
    { id: "Gato", label: "Gato", icon: "logo-octocat" },
    { id: "Outro", label: "Outro", icon: "egg-outline" },
];

export default function AddPetScreen({ navigation }) {
    const [nome, setNome] = useState("");
    const [especie, setEspecie] = useState(null);
    const [raca, setRaca] = useState("");
    const [idade, setIdade] = useState("");
    const [peso, setPeso] = useState("");

    const salvarPet = async () => {
        if (!nome.trim() || !especie) {
            Alert.alert("Atenção", "Preencha o nome e selecione a espécie.");
            return;
        }

        try {
            const novoPet = {
                id: Date.now().toString(),
                tipo: "pet",
                nome: nome.trim(),
                especie: especie.id,
                raca: raca.trim(),
                idade: idade.trim(),
                peso: peso.trim(),
                dataCriacao: new Date().toISOString(),
            };

            const armazenados = await AsyncStorage.getItem("@perfis");
            const lista = armazenados ? JSON.parse(armazenados) : [];
            lista.push(novoPet);
            await AsyncStorage.setItem("@perfis", JSON.stringify(lista));

            // Gamification
            await GamificationService.addPoints('PROFILE_COMPLETE');
            const badge = await GamificationService.unlockBadge("perfil_completo");

            let msg = "Pet salvo com sucesso! (+50 XP)";
            if (badge && badge.unlocked) {
                msg += `\n\n🏆 Conquista Desbloqueada: ${badge.badge.nome}!`;
            }

            Alert.alert("Sucesso", msg, [
                { text: "OK", onPress: () => navigation.goBack() }
            ]);
        } catch (error) {
            console.log("Erro ao salvar pet:", error);
            Alert.alert("Erro", "Não foi possível salvar o pet.");
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                >
                    <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Novo Pet</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                {/* Nome */}
                <Text style={styles.label}>Nome do Pet</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Ex: Rex"
                    placeholderTextColor={Colors.textTertiary}
                    value={nome}
                    onChangeText={setNome}
                />

                {/* Espécie */}
                <Text style={styles.label}>Espécie</Text>
                <View style={styles.grid}>
                    {ESPECIES.map((item) => (
                        <TouchableOpacity
                            key={item.id}
                            style={[
                                styles.optionCard,
                                especie?.id === item.id && styles.optionCardSelected,
                            ]}
                            onPress={() => setEspecie(item)}
                        >
                            <Ionicons
                                name={item.icon}
                                size={24}
                                color={especie?.id === item.id ? Colors.secondary : Colors.textSecondary}
                            />
                            <Text
                                style={[
                                    styles.optionText,
                                    especie?.id === item.id && styles.optionTextSelected
                                ]}
                            >
                                {item.label}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Detalhes */}
                <View style={styles.row}>
                    <View style={styles.col}>
                        <Text style={styles.label}>Raça (Opcional)</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Ex: Labrador"
                            placeholderTextColor={Colors.textTertiary}
                            value={raca}
                            onChangeText={setRaca}
                        />
                    </View>
                    <View style={styles.col}>
                        <Text style={styles.label}>Idade (anos)</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Ex: 5"
                            placeholderTextColor={Colors.textTertiary}
                            value={idade}
                            onChangeText={setIdade}
                            keyboardType="numeric"
                        />
                    </View>
                </View>

                <Text style={styles.label}>Peso (kg) (Opcional)</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Ex: 12.5"
                    placeholderTextColor={Colors.textTertiary}
                    value={peso}
                    onChangeText={setPeso}
                    keyboardType="numeric"
                />

                <TouchableOpacity style={styles.saveButton} onPress={salvarPet}>
                    <Text style={styles.saveButtonText}>Salvar Pet</Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        padding: Spacing.md,
        backgroundColor: Colors.surface,
        borderBottomWidth: 1,
        borderBottomColor: Colors.surfaceVariant,
    },
    backButton: {
        padding: Spacing.sm,
    },
    headerTitle: {
        fontSize: Typography.sizes.lg,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
    },
    content: {
        padding: Spacing.lg,
    },
    label: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
        marginTop: Spacing.md,
        marginBottom: Spacing.xs,
    },
    input: {
        backgroundColor: Colors.surface,
        borderWidth: 1,
        borderColor: Colors.surfaceVariant,
        borderRadius: BorderRadius.md,
        padding: Spacing.md,
        fontSize: Typography.sizes.md,
        color: Colors.textPrimary,
    },
    grid: {
        flexDirection: "row",
        gap: Spacing.sm,
    },
    optionCard: {
        flex: 1,
        backgroundColor: Colors.surface,
        padding: Spacing.md,
        borderRadius: BorderRadius.md,
        borderWidth: 1,
        borderColor: Colors.surfaceVariant,
        alignItems: "center",
        justifyContent: "center",
        gap: Spacing.xs,
    },
    optionCardSelected: {
        borderColor: Colors.secondary,
        backgroundColor: Colors.secondary + "10",
    },
    optionText: {
        fontSize: Typography.sizes.sm,
        color: Colors.textSecondary,
        textAlign: "center",
        fontFamily: Typography.fontFamily.medium,
    },
    optionTextSelected: {
        color: Colors.secondary,
        fontFamily: Typography.fontFamily.bold,
    },
    row: {
        flexDirection: "row",
        gap: Spacing.md,
    },
    col: {
        flex: 1,
    },
    saveButton: {
        backgroundColor: Colors.secondary,
        padding: Spacing.md,
        borderRadius: BorderRadius.md,
        alignItems: "center",
        marginTop: Spacing.xl,
        marginBottom: Spacing.xl,
        ...Shadows.sm,
    },
    saveButtonText: {
        color: "#FFF",
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
    },
});
