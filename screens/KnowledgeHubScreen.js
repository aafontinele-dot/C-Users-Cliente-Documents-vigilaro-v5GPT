import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, StatusBar, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Colors, Spacing, Typography, BorderRadius, Shadows } from "../utils/Theme";

const CATEGORIAS_CONHECIMENTO = [
    {
        id: "prevencao",
        titulo: "Prevenção de Incêndios",
        descricao: "Extintores, cozinha e elétrica.",
        icone: "flame",
        cor: Colors.error,
        rota: "GuiaSegurancaScreen", // Por enquanto, reaproveita a tela de guias
        filtro: "Geral"
    },
    {
        id: "primeiros_socorros",
        titulo: "Primeiros Socorros",
        descricao: "O que fazer em emergências.",
        icone: "medkit",
        cor: Colors.primary,
        rota: "Emergencia",
        filtro: null
    },
    {
        id: "guias_gerais",
        titulo: "Guias de Segurança",
        descricao: "Dicas para todos os ambientes.",
        icone: "book",
        cor: Colors.secondary,
        rota: "GuiaSegurancaScreen",
        filtro: "Todos"
    },
    {
        id: "pets",
        titulo: "Segurança Pet",
        descricao: "Cuidados com animais.",
        icone: "paw",
        cor: "#8B5CF6",
        rota: "GuiaSegurancaScreen", // Poderia ter um filtro específico
        filtro: "Geral" // Ajustar conforme tags
    }
];

export default function KnowledgeHubScreen({ navigation }) {
    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Centro de Conhecimento</Text>
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.subtitle}>
                    Aprenda a prevenir acidentes e proteger sua família.
                </Text>

                <View style={styles.grid}>
                    {CATEGORIAS_CONHECIMENTO.map((item) => (
                        <TouchableOpacity
                            key={item.id}
                            style={[styles.card, { borderTopColor: item.cor }]}
                            onPress={() => navigation.navigate(item.rota)}
                        >
                            <View style={[styles.iconContainer, { backgroundColor: item.cor + '15' }]}>
                                <Ionicons name={item.icone} size={32} color={item.cor} />
                            </View>
                            <Text style={styles.cardTitle}>{item.titulo}</Text>
                            <Text style={styles.cardDesc}>{item.descricao}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Destaque Educativo */}
                <View style={styles.tipCard}>
                    <Ionicons name="bulb" size={24} color="#FBC02D" />
                    <View style={styles.tipContent}>
                        <Text style={styles.tipTitle}>Você sabia?</Text>
                        <Text style={styles.tipText}>
                            A maioria dos acidentes domésticos acontece na cozinha e no banheiro. Mantenha o piso seco!
                        </Text>
                    </View>
                </View>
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
        flexDirection: 'row',
        alignItems: 'center',
        padding: Spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: Colors.surfaceVariant,
    },
    backButton: {
        marginRight: Spacing.md,
    },
    headerTitle: {
        fontSize: Typography.sizes.lg,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
    },
    content: {
        padding: Spacing.md,
    },
    subtitle: {
        fontSize: Typography.sizes.md,
        color: Colors.textSecondary,
        marginBottom: Spacing.lg,
        lineHeight: 22,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
        marginBottom: Spacing.lg,
    },
    card: {
        width: '48%',
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.md,
        padding: Spacing.md,
        borderTopWidth: 4,
        ...Shadows.sm,
        minHeight: 140,
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: Spacing.sm,
    },
    cardTitle: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
        marginBottom: 4,
    },
    cardDesc: {
        fontSize: Typography.sizes.sm,
        color: Colors.textSecondary,
        lineHeight: 18,
    },
    tipCard: {
        flexDirection: 'row',
        backgroundColor: '#FFF9C4', // Amarelo claro
        padding: Spacing.md,
        borderRadius: BorderRadius.md,
        alignItems: 'flex-start',
    },
    tipContent: {
        flex: 1,
        marginLeft: Spacing.md,
    },
    tipTitle: {
        fontSize: Typography.sizes.sm,
        fontWeight: 'bold',
        color: '#FBC02D', // Amarelo escuro
        marginBottom: 2,
    },
    tipText: {
        fontSize: Typography.sizes.sm,
        color: Colors.textPrimary,
    },
});
