/**
 * ProtocoloDetalhesScreen.js
 * Tela interativa passo-a-passo para emergências
 * Vigilaro Care V5 - Redesign
 */

import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    StatusBar,
    ScrollView,
    Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Colors, Spacing, Typography, BorderRadius, Shadows } from "../utils/Theme";

const { width } = Dimensions.get("window");

export default function ProtocoloDetalhesScreen({ route, navigation }) {
    const { protocolo } = route.params;
    const [passoAtual, setPassoAtual] = useState(0);

    const steps = protocolo.passos || [];
    const totalPassos = steps.length;
    const isLastStep = passoAtual === totalPassos - 1;

    const avancar = () => {
        if (passoAtual < totalPassos - 1) {
            setPassoAtual(passoAtual + 1);
        } else {
            navigation.goBack();
        }
    };

    const voltar = () => {
        if (passoAtual > 0) {
            setPassoAtual(passoAtual - 1);
        } else {
            navigation.goBack();
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor={protocolo.cor} />

            {/* Header Colorido */}
            <View style={[styles.header, { backgroundColor: protocolo.cor }]}>
                <TouchableOpacity onPress={voltar} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={28} color="#FFF" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>{protocolo.titulo}</Text>
                <View style={{ width: 28 }} />
            </View>

            {/* Barra de Progresso */}
            <View style={styles.progressBarContainer}>
                {steps.map((_, index) => (
                    <View
                        key={index}
                        style={[
                            styles.progressStep,
                            {
                                backgroundColor:
                                    index <= passoAtual ? protocolo.cor : Colors.surfaceVariant,
                                flex: 1,
                            },
                        ]}
                    />
                ))}
            </View>

            {/* Conteúdo do Passo */}
            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.stepCard}>
                    <View style={[styles.stepNumber, { backgroundColor: protocolo.cor + "20" }]}>
                        <Text style={[styles.stepNumberText, { color: protocolo.cor }]}>
                            {passoAtual + 1}
                        </Text>
                    </View>

                    <Text style={styles.stepTitle}>{steps[passoAtual].titulo}</Text>

                    <View style={styles.stepDescriptionContainer}>
                        <Text style={styles.stepDescription}>
                            {steps[passoAtual].descricao}
                        </Text>
                    </View>

                    {steps[passoAtual].aviso && (
                        <View style={styles.warningBox}>
                            <Ionicons name="warning" size={24} color={Colors.warning} />
                            <Text style={styles.warningText}>{steps[passoAtual].aviso}</Text>
                        </View>
                    )}
                </View>
            </ScrollView>

            {/* Botões de Navegação */}
            <View style={styles.footer}>
                <TouchableOpacity
                    style={[styles.navButton, { borderColor: protocolo.cor, borderWidth: 1 }]}
                    onPress={voltar}
                >
                    <Text style={[styles.navButtonText, { color: protocolo.cor }]}>
                        {passoAtual === 0 ? "Sair" : "Voltar"}
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.navButton, { backgroundColor: protocolo.cor }]}
                    onPress={avancar}
                >
                    <Text style={[styles.navButtonText, { color: "#FFF" }]}>
                        {isLastStep ? "Concluir" : "Próximo"}
                    </Text>
                    {!isLastStep && <Ionicons name="arrow-forward" size={20} color="#FFF" />}
                </TouchableOpacity>
            </View>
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
        paddingTop: Spacing.lg,
    },
    headerTitle: {
        fontSize: Typography.sizes.xl,
        fontFamily: Typography.fontFamily.bold,
        color: "#FFF",
    },
    progressBarContainer: {
        flexDirection: "row",
        padding: Spacing.md,
        gap: 4,
    },
    progressStep: {
        height: 4,
        borderRadius: 2,
    },
    content: {
        padding: Spacing.lg,
        alignItems: "center",
    },
    stepCard: {
        width: "100%",
        alignItems: "center",
    },
    stepNumber: {
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: Spacing.lg,
    },
    stepNumberText: {
        fontSize: 24,
        fontFamily: Typography.fontFamily.bold,
    },
    stepTitle: {
        fontSize: 28,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
        textAlign: "center",
        marginBottom: Spacing.md,
    },
    stepDescriptionContainer: {
        backgroundColor: Colors.surface,
        padding: Spacing.lg,
        borderRadius: BorderRadius.lg,
        width: "100%",
        ...Shadows.sm,
    },
    stepDescription: {
        fontSize: 20, // Texto grande para emergência
        color: Colors.textSecondary,
        textAlign: "center",
        lineHeight: 30,
        fontFamily: Typography.fontFamily.medium,
    },
    warningBox: {
        flexDirection: "row",
        backgroundColor: "#FFFBEB",
        padding: Spacing.md,
        borderRadius: BorderRadius.md,
        marginTop: Spacing.lg,
        alignItems: "center",
        gap: Spacing.sm,
        width: "100%",
        borderLeftWidth: 4,
        borderLeftColor: Colors.warning,
    },
    warningText: {
        flex: 1,
        color: "#92400E",
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.medium,
    },
    footer: {
        flexDirection: "row",
        padding: Spacing.lg,
        gap: Spacing.md,
        backgroundColor: Colors.surface,
        borderTopWidth: 1,
        borderTopColor: Colors.surfaceVariant,
    },
    navButton: {
        flex: 1,
        height: 56,
        borderRadius: BorderRadius.md,
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "row",
        gap: 8,
    },
    navButtonText: {
        fontSize: Typography.sizes.lg,
        fontFamily: Typography.fontFamily.bold,
    },
});
