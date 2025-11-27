/**
 * BriefingScreen.js
 * Tela de configuração inicial da residência (Casa/Apto, Piscina, Crianças, etc.)
 * Vigilaro Care V5
 */

import React, { useState, useEffect } from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    StatusBar,
    Alert,
    Animated,
    Easing
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Colors, Spacing, Typography, BorderRadius, Shadows } from "../utils/Theme";
import { BriefingService } from "../services/BriefingService";

const RESIDENCE_TYPES = [
    { id: "casa", label: "Casa", icon: "home-outline" },
    { id: "apartamento", label: "Apartamento", icon: "business-outline" },
    { id: "sitio", label: "Sítio/Chácara", icon: "leaf-outline" },
];

const FEATURES = [
    { id: "piscina", label: "Piscina", icon: "water-outline" },
    { id: "escadas", label: "Escadas", icon: "stats-chart-outline" }, // improvisado
    { id: "gas_encanado", label: "Gás Encanado", icon: "flame-outline" },
    { id: "criancas", label: "Crianças Pequenas", icon: "happy-outline" },
    { id: "idosos", label: "Idosos", icon: "body-outline" },
    { id: "pets", label: "Animais de Estimação", icon: "paw-outline" },
];

import { ESTADOS_BRASIL } from "../data/ciatox_regions";

// ... (imports)

export default function BriefingScreen({ navigation }) {
    const [tipoResidencia, setTipoResidencia] = useState(null);
    const [estado, setEstado] = useState(null); // Novo estado para UF
    const [caracteristicas, setCaracteristicas] = useState([]);
    const [loading, setLoading] = useState(true);

    // ... (animation state)

    useEffect(() => {
        loadBriefing();
    }, []);

    const loadBriefing = async () => {
        const data = await BriefingService.getBriefing();
        if (data) {
            setTipoResidencia(data.tipo);
            setEstado(data.estado); // Carregar estado salvo
            setCaracteristicas(data.caracteristicas);
        }
        setLoading(false);
    };

    const toggleFeature = (id) => {
        setCaracteristicas((prev) => {
            if (prev.includes(id)) {
                return prev.filter((item) => item !== id);
            } else {
                return [...prev, id];
            }
        });
    };

    const handleSave = async () => {
        if (!tipoResidencia) {
            Alert.alert("Atenção", "Selecione o tipo de residência.");
            return;
        }
        if (!estado) {
            Alert.alert("Atenção", "Selecione seu Estado (UF) para emergências.");
            return;
        }

        await BriefingService.saveBriefing({
            tipo: tipoResidencia,
            estado: estado,
            caracteristicas,
        });

        // Navigate to MainTabs after saving
        navigation.replace("MainTabs");
    };

    // ... (success render)

    return (
        <SafeAreaView style={styles.container}>
            {/* ... (header) */}

            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.sectionTitle}>Onde você mora?</Text>
                {/* ... (residence grid) */}
                <View style={styles.grid}>
                    {RESIDENCE_TYPES.map((item) => (
                        <TouchableOpacity
                            key={item.id}
                            style={[
                                styles.card,
                                tipoResidencia === item.id && styles.cardActive,
                            ]}
                            onPress={() => setTipoResidencia(item.id)}
                        >
                            <Ionicons
                                name={item.icon}
                                size={32}
                                color={tipoResidencia === item.id ? Colors.primary : Colors.textSecondary}
                            />
                            <Text
                                style={[
                                    styles.cardLabel,
                                    tipoResidencia === item.id && styles.cardLabelActive,
                                ]}
                            >
                                {item.label}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Seleção de Estado */}
                <Text style={styles.sectionTitle}>Qual seu Estado?</Text>
                <Text style={styles.sectionSubtitle}>Para direcionar o CIATOX correto.</Text>
                <View style={styles.ufGrid}>
                    {ESTADOS_BRASIL.map((uf) => (
                        <TouchableOpacity
                            key={uf.id}
                            style={[
                                styles.ufCard,
                                estado === uf.id && styles.ufCardActive,
                            ]}
                            onPress={() => setEstado(uf.id)}
                        >
                            <Text
                                style={[
                                    styles.ufText,
                                    estado === uf.id && styles.ufTextActive,
                                ]}
                            >
                                {uf.id}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <Text style={styles.sectionTitle}>O que tem na sua casa?</Text>
                {/* ... (features grid) */}
                <Text style={styles.sectionSubtitle}>Selecione tudo que se aplica.</Text>
                <View style={styles.grid}>
                    {FEATURES.map((item) => {
                        const isSelected = caracteristicas.includes(item.id);
                        return (
                            <TouchableOpacity
                                key={item.id}
                                style={[
                                    styles.card,
                                    isSelected && styles.cardActive,
                                ]}
                                onPress={() => toggleFeature(item.id)}
                            >
                                <Ionicons
                                    name={item.icon}
                                    size={32}
                                    color={isSelected ? Colors.primary : Colors.textSecondary}
                                />
                                <Text
                                    style={[
                                        styles.cardLabel,
                                        isSelected && styles.cardLabelActive,
                                    ]}
                                >
                                    {item.label}
                                </Text>
                                {isSelected && (
                                    <View style={styles.checkIcon}>
                                        <Ionicons name="checkmark-circle" size={20} color={Colors.primary} />
                                    </View>
                                )}
                            </TouchableOpacity>
                        );
                    })}
                </View>
            </ScrollView>

            <View style={styles.footer}>
                <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                    <Text style={styles.saveButtonText}>Salvar e Personalizar</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    // ... (existing styles)
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: Spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: Colors.surfaceVariant,
    },
    headerTitle: {
        fontSize: Typography.sizes.lg,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
    },
    content: {
        padding: Spacing.md,
        paddingBottom: 100,
    },
    sectionTitle: {
        fontSize: Typography.sizes.lg,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
        marginTop: Spacing.md,
        marginBottom: Spacing.xs,
    },
    sectionSubtitle: {
        fontSize: Typography.sizes.sm,
        color: Colors.textSecondary,
        marginBottom: Spacing.md,
    },
    grid: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 12,
    },
    card: {
        width: "30%",
        aspectRatio: 1,
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.md,
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 2,
        borderColor: "transparent",
        ...Shadows.sm,
        padding: 4,
    },
    cardActive: {
        borderColor: Colors.primary,
        backgroundColor: Colors.primary + "10",
    },
    cardLabel: {
        fontSize: Typography.sizes.xs,
        fontFamily: Typography.fontFamily.medium,
        color: Colors.textSecondary,
        marginTop: 8,
        textAlign: "center",
    },
    cardLabelActive: {
        color: Colors.primary,
        fontFamily: Typography.fontFamily.bold,
    },
    checkIcon: {
        position: "absolute",
        top: 4,
        right: 4,
    },
    ufGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    ufCard: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: Colors.surface,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: Colors.surfaceVariant,
    },
    ufCardActive: {
        backgroundColor: Colors.primary,
        borderColor: Colors.primary,
    },
    ufText: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textSecondary,
    },
    ufTextActive: {
        color: '#FFF',
    },
    footer: {
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        padding: Spacing.md,
        backgroundColor: Colors.surface,
        borderTopWidth: 1,
        borderTopColor: Colors.surfaceVariant,
    },
    saveButton: {
        backgroundColor: Colors.primary,
        padding: Spacing.md,
        borderRadius: BorderRadius.md,
        alignItems: "center",
    },
    saveButtonText: {
        color: "#FFF",
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
    },
    successContainer: {
        flex: 1,
        backgroundColor: Colors.background,
        justifyContent: 'center',
        alignItems: 'center',
    },
    successContent: {
        alignItems: 'center',
    },
    successTitle: {
        fontSize: Typography.sizes.xxl,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.success,
        marginTop: Spacing.md,
    },
    successDesc: {
        fontSize: Typography.sizes.md,
        color: Colors.textSecondary,
        marginTop: Spacing.sm,
    },
});
