import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { RISK_GROUPS } from '../../data/visitChecklists';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../../utils/Theme';

export default function VisitRiskFormScreen({ route, navigation }) {
    const { visitType } = route.params;
    const [selectedRisks, setSelectedRisks] = useState({});

    const toggleRisk = (id) => {
        setSelectedRisks(prev => ({ ...prev, [id]: !prev[id] }));
    };

    const handleContinue = () => {
        navigation.navigate('ChecklistVisit', { visitType, selectedRisks });
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.inner}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>

                <Text style={styles.title}>Fatores de Risco</Text>
                <Text style={styles.subtitle}>Selecione quem estará presente nesta visita:</Text>

                <View style={styles.list}>
                    {RISK_GROUPS.map(risk => (
                        <View key={risk.id} style={styles.row}>
                            <View style={styles.rowInfo}>
                                <View style={styles.iconBox}>
                                    <Ionicons name={risk.icon} size={20} color={Colors.textSecondary} />
                                </View>
                                <Text style={styles.label}>{risk.label}</Text>
                            </View>
                            <Switch
                                value={!!selectedRisks[risk.id]}
                                onValueChange={() => toggleRisk(risk.id)}
                                trackColor={{ false: Colors.surfaceVariant, true: Colors.primary }}
                                thumbColor={Colors.white}
                            />
                        </View>
                    ))}
                </View>

                <TouchableOpacity style={styles.button} onPress={handleContinue}>
                    <Text style={styles.buttonText}>Gerar Checklist</Text>
                    <Ionicons name="arrow-forward" size={20} color={Colors.white} style={{ marginLeft: Spacing.sm }} />
                </TouchableOpacity>

            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.background },
    inner: { padding: Spacing.lg },
    backButton: { marginBottom: Spacing.lg },
    title: { fontSize: Typography.sizes.xl, fontWeight: Typography.weights.bold, color: Colors.textPrimary, marginBottom: Spacing.sm },
    subtitle: { fontSize: Typography.sizes.md, color: Colors.textSecondary, marginBottom: Spacing.xl },
    list: { backgroundColor: Colors.surface, borderRadius: BorderRadius.lg, padding: Spacing.sm, ...Shadows.sm },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: Spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: Colors.surfaceVariant,
    },
    rowInfo: { flexDirection: 'row', alignItems: 'center' },
    iconBox: {
        width: 36,
        height: 36,
        borderRadius: BorderRadius.sm,
        backgroundColor: Colors.background,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.md,
    },
    label: { fontSize: Typography.sizes.md, color: Colors.textPrimary, fontWeight: Typography.weights.medium },
    button: {
        marginTop: Spacing.xl,
        backgroundColor: Colors.primary,
        borderRadius: BorderRadius.md,
        paddingVertical: Spacing.md,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        ...Shadows.sm,
    },
    buttonText: { color: Colors.white, fontSize: Typography.sizes.lg, fontWeight: Typography.weights.bold },
});


