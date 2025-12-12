import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Colors, Spacing, Typography, BorderRadius, Shadows } from "../utils/Theme";
import { ChecklistService } from "../services/ChecklistService";
import GamificationService from "../services/GamificationService";

export default function ChecklistAuditScreen({ navigation, route }) {
    const { area } = route.params;
    const [itemsState, setItemsState] = useState({}); // { [itemTitulo]: 'sim' | 'nao' | 'na' }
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
        const totalItems = area.itens.length;
        if (totalItems === 0) {
            setProgress(0);
            return;
        }

        const answeredCount = Object.values(currentState).filter(val => val).length;
        const pct = Math.round((answeredCount / totalItems) * 100);
        setProgress(pct);
    };

    const handleAnswer = async (itemTitulo, answer) => {
        const updatedState = { ...itemsState, [itemTitulo]: answer };
        setItemsState(updatedState);
        updateProgress(updatedState);
        await ChecklistService.saveItemState(area.id, itemTitulo, answer);
    };

    const concluirAuditoria = async () => {
        if (progress === 100) {
            await GamificationService.addPoints('CHECKLIST_COMPLETE');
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
                <Text style={styles.headerTitle} numberOfLines={1}>{area.titulo}</Text>
                <View style={{ width: 24 }} />
            </View>

            {/* Progress Bar */}
            <View style={styles.progressContainer}>
                <Text style={styles.progressLabel}>Progresso da Auditoria: {progress}%</Text>
                <View style={styles.progressBarBg}>
                    <View style={[styles.progressBarFill, { width: `${progress}%`, backgroundColor: area.cor }]} />
                </View>
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                {area.itens.map((item, index) => {
                    const currentAnswer = itemsState[item.titulo]; // 'sim', 'nao', 'na'

                    return (
                        <View key={index} style={styles.itemCard}>
                            <View style={styles.itemHeader}>
                                <Text style={styles.itemTitle}>{item.titulo}</Text>
                                {item.tipo === 'perigo' && (
                                    <Ionicons name="warning" size={20} color="#D32F2F" style={{ marginLeft: 8 }} />
                                )}
                            </View>

                            {/* Tags */}
                            <View style={styles.tagRow}>
                                {item.tipo === 'perigo' && (
                                    <View style={styles.tagPerigo}>
                                        <Text style={styles.tagPerigoText}>Risco Crítico</Text>
                                    </View>
                                )}
                                {item.tags && item.tags.map(t => (
                                    <View key={t} style={styles.tagInfo}>
                                        <Text style={styles.tagInfoText}>#{t}</Text>
                                    </View>
                                ))}
                            </View>

                            {/* Action Buttons */}
                            <View style={styles.actionRow}>
                                <TouchableOpacity
                                    style={[styles.optionBtn, currentAnswer === 'sim' && styles.optionBtnSelected, { borderColor: '#4CAF50' }]}
                                    onPress={() => handleAnswer(item.titulo, 'sim')}
                                >
                                    <Text style={[styles.optionText, currentAnswer === 'sim' && styles.optionTextSelected, { color: currentAnswer === 'sim' ? '#FFF' : '#4CAF50' }]}>Sim</Text>
                                </TouchableOpacity>

                                <TouchableOpacity
                                    style={[styles.optionBtn, currentAnswer === 'nao' && styles.optionBtnSelected, { borderColor: '#F44336' }]}
                                    onPress={() => handleAnswer(item.titulo, 'nao')}
                                >
                                    <Text style={[styles.optionText, currentAnswer === 'nao' && styles.optionTextSelected, { color: currentAnswer === 'nao' ? '#FFF' : '#F44336' }]}>Não</Text>
                                </TouchableOpacity>

                                <TouchableOpacity
                                    style={[styles.optionBtn, currentAnswer === 'na' && styles.optionBtnSelected, { borderColor: '#9E9E9E' }]}
                                    onPress={() => handleAnswer(item.titulo, 'na')}
                                >
                                    <Text style={[styles.optionText, currentAnswer === 'na' && styles.optionTextSelected, { color: currentAnswer === 'na' ? '#FFF' : '#9E9E9E' }]}>N/A</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    );
                })}

                <TouchableOpacity style={[styles.finishButton, { backgroundColor: area.cor }]} onPress={concluirAuditoria}>
                    <Ionicons name="save-outline" size={24} color="#FFF" style={{ marginRight: 8 }} />
                    <Text style={styles.finishButtonText}>Salvar e Finalizar</Text>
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
        flex: 1,
        textAlign: 'center',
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
        backgroundColor: Colors.surface,
        padding: Spacing.md,
        borderRadius: BorderRadius.lg,
        marginBottom: Spacing.md,
        ...Shadows.sm,
    },
    itemHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 8,
    },
    itemTitle: {
        fontSize: Typography.sizes.md,
        color: Colors.textPrimary,
        fontFamily: Typography.fontFamily.medium,
        lineHeight: 22,
        flex: 1,
    },
    tagRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        marginBottom: 16,
    },
    tagPerigo: {
        backgroundColor: '#FFEBEE',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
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
    actionRow: {
        flexDirection: 'row',
        gap: 12,
    },
    optionBtn: {
        flex: 1,
        paddingVertical: 10,
        borderRadius: 8,
        borderWidth: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FFF',
    },
    optionBtnSelected: {
    },
    optionText: {
        fontSize: 14,
        fontWeight: '600',
    },
    optionTextSelected: {
        color: '#FFF',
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


