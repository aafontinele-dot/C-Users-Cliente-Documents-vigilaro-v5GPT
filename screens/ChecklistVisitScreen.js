import React, { useState, useMemo, useEffect } from 'react';
import { SafeAreaView, View, Text, StyleSheet, Switch, TouchableOpacity, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { VISIT_CHECKLISTS } from '../data/visitChecklists';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';
import GamificationService from '../services/GamificationService';

export default function ChecklistVisitScreen({ route, navigation }) {
    const { visitType, selectedRisks } = route.params || {};

    // Generate items based on params
    const items = useMemo(() => {
        if (!visitType || !VISIT_CHECKLISTS[visitType]) return [];

        const config = VISIT_CHECKLISTS[visitType];
        let list = [...config.base];

        if (selectedRisks && config.risks) {
            Object.keys(selectedRisks).forEach(riskId => {
                if (selectedRisks[riskId] && config.risks[riskId]) {
                    list = [...list, ...config.risks[riskId]];
                }
            });
        }
        return list;
    }, [visitType, selectedRisks]);

    const [state, setState] = useState({});

    // Load saved state
    useEffect(() => {
        async function loadState() {
            try {
                const key = `@checklist_visit_${visitType}`;
                const saved = await AsyncStorage.getItem(key);
                if (saved) {
                    setState(JSON.parse(saved));
                } else {
                    // Initialize default
                    const initialState = items.reduce((acc, item) => ({ ...acc, [item.key]: false }), {});
                    setState(initialState);
                }
            } catch (e) {
                console.warn('Failed to load checklist state', e);
            }
        }
        loadState();
    }, [items, visitType]);

    // Save state on change
    const toggle = async (key) => {
        const newState = { ...state, [key]: !state[key] };
        setState(newState);
        try {
            const keyStorage = `@checklist_visit_${visitType}`;
            await AsyncStorage.setItem(keyStorage, JSON.stringify(newState));
        } catch (e) {
            console.warn('Failed to save checklist state', e);
        }
    };

    const completedCount = Object.values(state).filter(Boolean).length;
    const totalCount = items.length;

    const tempIndex = useMemo(() => {
        if (totalCount === 0) return 100;
        const base = 90;
        const penalty = ((totalCount - completedCount) / totalCount) * 40;
        return Math.max(10, Math.round(base - penalty));
    }, [completedCount, totalCount]);

    async function ativarModo() {
        await GamificationService.addPoints('CHECKLIST_COMPLETE');
        navigation.navigate('ModoSituacaoAtiva', {
            type: 'visita',
            title: visitType === 'recebendo' ? 'Recebendo Visita' : 'Indo Visitar',
            tempIndex,
            checklistState: state,
        });
    }

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.inner}>
                <Text style={styles.title}>Checklist: Visita</Text>
                <Text style={styles.subtitle}>
                    {visitType === 'recebendo' ? 'Prepare sua casa' : 'Fique atento ao visitar'}
                </Text>

                <View style={styles.indexRow}>
                    <View>
                        <Text style={styles.indexLabel}>Índice de Segurança</Text>
                        <Text style={styles.indexValue}>{tempIndex}%</Text>
                    </View>
                    <View style={{ alignItems: 'flex-end' }}>
                        <Text style={{ color: Colors.textSecondary }}>Itens</Text>
                        <Text style={{ fontWeight: Typography.weights.bold, color: Colors.textPrimary }}>{completedCount}/{totalCount}</Text>
                    </View>
                </View>

                <View style={{ marginTop: Spacing.md }}>
                    {items.map((it, idx) => (
                        <View key={it.key || idx} style={styles.itemRow}>
                            <View style={{ flex: 1 }}>
                                <Text style={styles.itemLabel}>{it.label}</Text>
                            </View>
                            <Switch
                                value={!!state[it.key]}
                                onValueChange={() => toggle(it.key)}
                                trackColor={{ false: Colors.surfaceVariant, true: Colors.primary }}
                                thumbColor={Colors.white}
                            />
                        </View>
                    ))}
                </View>

                <TouchableOpacity style={styles.primaryButton} onPress={ativarModo}>
                    <Text style={styles.primaryText}>Ativar Modo Visita</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.ghostButton} onPress={() => navigation.goBack()}>
                    <Text style={styles.ghostText}>Voltar</Text>
                </TouchableOpacity>

                <View style={{ height: Spacing.xl }} />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.background },
    inner: { padding: Spacing.lg },
    title: { fontSize: Typography.sizes.xl, fontWeight: Typography.weights.bold, color: Colors.textPrimary },
    subtitle: { color: Colors.textSecondary, marginTop: Spacing.xs, fontSize: Typography.sizes.md },
    indexRow: { marginTop: Spacing.md, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    indexLabel: { color: Colors.textSecondary, fontSize: Typography.sizes.sm },
    indexValue: { fontSize: Typography.sizes.xxl, fontWeight: Typography.weights.bold, color: Colors.primary },
    itemRow: {
        backgroundColor: Colors.surface,
        padding: Spacing.md,
        borderRadius: BorderRadius.md,
        marginBottom: Spacing.sm,
        flexDirection: 'row',
        alignItems: 'center',
        ...Shadows.sm,
    },
    itemLabel: { color: Colors.textPrimary, fontWeight: Typography.weights.medium, fontSize: Typography.sizes.sm },
    primaryButton: {
        marginTop: Spacing.lg,
        backgroundColor: Colors.primary,
        paddingVertical: Spacing.md,
        borderRadius: BorderRadius.md,
        alignItems: 'center',
        ...Shadows.sm,
    },
    primaryText: { color: Colors.white, fontWeight: Typography.weights.bold, fontSize: Typography.sizes.md },
    ghostButton: { marginTop: Spacing.md, alignItems: 'center' },
    ghostText: { color: Colors.textSecondary, fontSize: Typography.sizes.sm },
});
