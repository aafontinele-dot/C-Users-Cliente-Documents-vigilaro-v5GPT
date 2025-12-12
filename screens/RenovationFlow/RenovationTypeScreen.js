import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { RENOVATION_TYPES } from '../../data/renovationChecklists';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../../utils/Theme';

export default function RenovationTypeScreen({ navigation }) {
    const handleSelect = (type) => {
        navigation.navigate('ChecklistReforma', { renovationType: type });
    };

    const options = [
        { key: RENOVATION_TYPES.HOME, title: 'Casa / Apartamento', icon: 'home' },
        { key: RENOVATION_TYPES.BUILDING, title: 'Prédio / Condomínio', icon: 'business' },
        { key: RENOVATION_TYPES.RURAL, title: 'Sítio / Área Rural', icon: 'leaf' },
    ];

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.inner}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>

                <Text style={styles.title}>Tipo de Reforma</Text>
                <Text style={styles.subtitle}>Onde a obra está acontecendo?</Text>

                <View style={styles.grid}>
                    {options.map(opt => (
                        <TouchableOpacity key={opt.key} style={styles.card} onPress={() => handleSelect(opt.key)}>
                            <View style={styles.iconWrap}>
                                <Ionicons name={opt.icon} size={28} color={Colors.white} />
                            </View>
                            <View style={styles.cardBody}>
                                <Text style={styles.cardTitle}>{opt.title}</Text>
                            </View>
                            <Ionicons name="chevron-forward" size={20} color={Colors.textTertiary} />
                        </TouchableOpacity>
                    ))}
                </View>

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
        width: 50,
        height: 50,
        borderRadius: BorderRadius.md,
        backgroundColor: Colors.warning,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.md,
    },
    cardBody: { flex: 1 },
    cardTitle: { fontSize: Typography.sizes.lg, fontWeight: Typography.weights.bold, color: Colors.textPrimary },
});


