import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { VISIT_TYPES } from '../../data/visitChecklists';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../../utils/Theme';

export default function VisitTypeScreen({ navigation }) {
    const handleSelect = (type) => {
        navigation.navigate('VisitRiskForm', { visitType: type });
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.inner}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>

                <Text style={styles.title}>Tipo de Visita</Text>
                <Text style={styles.subtitle}>Você está recebendo alguém ou indo visitar?</Text>

                <TouchableOpacity style={styles.card} onPress={() => handleSelect(VISIT_TYPES.RECEIVING)}>
                    <View style={[styles.iconWrap, { backgroundColor: Colors.primary }]}>
                        <Ionicons name="home" size={32} color={Colors.white} />
                    </View>
                    <View style={styles.cardBody}>
                        <Text style={styles.cardTitle}>Recebendo Visita</Text>
                        <Text style={styles.cardSub}>Preparar minha casa para convidados</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={24} color={Colors.textTertiary} />
                </TouchableOpacity>

                <TouchableOpacity style={styles.card} onPress={() => handleSelect(VISIT_TYPES.VISITING)}>
                    <View style={[styles.iconWrap, { backgroundColor: Colors.secondary }]}>
                        <Ionicons name="walk" size={32} color={Colors.white} />
                    </View>
                    <View style={styles.cardBody}>
                        <Text style={styles.cardTitle}>Indo Visitar</Text>
                        <Text style={styles.cardSub}>Cuidados ao ir na casa de outros</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={24} color={Colors.textTertiary} />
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
    card: {
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.lg,
        padding: Spacing.md,
        marginBottom: Spacing.md,
        flexDirection: 'row',
        alignItems: 'center',
        ...Shadows.sm,
    },
    iconWrap: {
        width: 60,
        height: 60,
        borderRadius: BorderRadius.md,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.md,
    },
    cardBody: { flex: 1 },
    cardTitle: { fontSize: Typography.sizes.lg, fontWeight: Typography.weights.bold, color: Colors.textPrimary },
    cardSub: { fontSize: Typography.sizes.sm, color: Colors.textSecondary, marginTop: Spacing.xs },
});


