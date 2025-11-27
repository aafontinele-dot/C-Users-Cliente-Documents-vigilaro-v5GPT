import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Colors, Spacing, Typography, BorderRadius, Shadows } from "../utils/Theme";
import { ChecklistService } from "../services/ChecklistService";
import { GamificationService } from "../services/GamificationService";

export default function ChecklistAuditScreen({ navigation, route }) {
    const { area } = route.params;
    const [itemsState, setItemsState] = useState({});
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        loadState();
    }, []);

    const loadState = async () => {
        const allState = await ChecklistService.getAllState();
        const areaState = allState[area.id] || {};
        setItemsState(areaState);
        updateProgress(areaState);
    };

    const updateProgress = (currentState) => {
        const checkedCount = Object.values(currentState).filter(val => val === true).length;
        const total = area.itens.length;
        const pct = total > 0 ? Math.round((checkedCount / total) * 100) : 0;
        setProgress(pct);
    };

    const toggleItem = async (itemTitulo) => {
        const newState = !itemsState[itemTitulo];
        const updatedState = { ...itemsState, [itemTitulo]: newState };

        setItemsState(updatedState);
        updateProgress(updatedState);

        await ChecklistService.saveItemState(area.id, itemTitulo, newState);
    };

    const concluirAuditoria = async () => {
        if (progress === 100) {
            await GamificationService.addPoints('CHECKLIST_COMPLETE');
            // Alert is handled by the Toast now, but we can keep a specific message if needed.
            // For now, let's remove the alert to avoid double feedback, or keep it as a "Completion" modal.
            // Actually, the Toast is better.
        }
        navigation.goBack();
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={[styles.header, { backgroundColor: area.cor }]}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back" size={24} color="#FFF" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>{area.titulo}</Text>
                <View style={{ width: 24 }} />
            </View>

            {/* Progress Bar */}
            <View style={styles.progressContainer}>
                <Text style={styles.progressLabel}>Segurança da Área: {progress}%</Text>
                <View style={styles.progressBarBg}>
                    <View style={[styles.progressBarFill, { width: `${progress}%`, backgroundColor: area.cor }]} />
                </View>
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                {area.itens.map((item, index) => {
                    const isChecked = itemsState[item.titulo];
                    return (
                        <TouchableOpacity
                            key={index}
                            style={[
                                styles.itemCard,
                                isChecked && { backgroundColor: area.cor + '10', borderColor: area.cor, borderWidth: 1 }
                            ]}
                            onPress={() => toggleItem(item.titulo)}
                            activeOpacity={0.7}
                        >
                            <View style={[
                                styles.checkbox,
                                isChecked && { backgroundColor: area.cor, borderColor: area.cor }
                            ]}>
                                {isChecked && <Ionicons name="checkmark" size={20} color="#FFF" />}
                            </View>

                            <View style={{ flex: 1 }}>
                                <Text style={[
                                    styles.itemTitle,
                                    isChecked && { color: area.cor, textDecorationLine: 'line-through' }
                                ]}>
                                    {item.titulo}
                                </Text>
                                <View style={styles.tagRow}>
                                    {item.tipo === 'perigo' && (
                                        <View style={styles.tagPerigo}>
                                            <Ionicons name="warning" size={12} color="#D32F2F" />
                                            <Text style={styles.tagPerigoText}>Risco Crítico</Text>
                                        </View>
                                    )}
                                    {item.tags && item.tags.map(t => (
                                        <View key={t} style={styles.tagInfo}>
                                            <Text style={styles.tagInfoText}>#{t}</Text>
                                        </View>
                                    ))}
                                </View>
                            </View>
                        </TouchableOpacity>
                    );
                })}

                <TouchableOpacity style={[styles.finishButton, { backgroundColor: area.cor }]} onPress={concluirAuditoria}>
                    <Ionicons name="save-outline" size={24} color="#FFF" style={{ marginRight: 8 }} />
                    <Text style={styles.finishButtonText}>Salvar Progresso</Text>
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
        paddingTop: Spacing.lg,
    },
    headerTitle: {
        fontSize: Typography.sizes.lg,
        fontFamily: Typography.fontFamily.bold,
        color: "#FFF",
    },
    progressContainer: {
        padding: Spacing.md,
        backgroundColor: Colors.surface,
        borderBottomWidth: 1,
        borderBottomColor: Colors.surfaceVariant,
    },
    progressLabel: {
        fontSize: Typography.sizes.sm,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textSecondary,
        marginBottom: Spacing.xs,
    },
    progressBarBg: {
        height: 8,
        backgroundColor: Colors.surfaceVariant,
        borderRadius: 4,
        overflow: "hidden",
    },
    progressBarFill: {
        height: "100%",
        borderRadius: 4,
    },
    content: {
        padding: Spacing.md,
    },
    itemCard: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: Colors.surface,
        padding: Spacing.md,
        borderRadius: BorderRadius.lg,
        marginBottom: Spacing.md,
        borderWidth: 1,
        borderColor: 'transparent',
        ...Shadows.sm,
        gap: Spacing.md,
    },
    itemTitle: {
        fontSize: Typography.sizes.md,
        color: Colors.textPrimary,
        fontFamily: Typography.fontFamily.medium,
        marginBottom: 6,
        lineHeight: 22,
    },
    tagRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    tagPerigo: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFEBEE',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
        gap: 4,
    },
    tagPerigoText: {
        fontSize: 12,
        color: '#D32F2F',
        fontWeight: 'bold',
    },
    tagInfo: {
        backgroundColor: '#F5F5F5',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },
    tagInfoText: {
        fontSize: 12,
        color: '#757575',
    },
    checkbox: {
        width: 28,
        height: 28,
        borderRadius: 8,
        borderWidth: 2,
        borderColor: Colors.textTertiary,
        alignItems: "center",
        justifyContent: "center",
    },
    finishButton: {
        flexDirection: 'row',
        padding: Spacing.md,
        borderRadius: BorderRadius.lg,
        alignItems: "center",
        justifyContent: 'center',
        marginTop: Spacing.lg,
        marginBottom: Spacing.xl,
        ...Shadows.md,
    },
    finishButtonText: {
        color: "#FFF",
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
    },
});
