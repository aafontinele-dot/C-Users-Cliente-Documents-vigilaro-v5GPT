import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { manutencaoGeral } from '../data/manutencao_geral';

export default function ManutencaoGeralScreen({ navigation }) {
    const insets = useSafeAreaInsets();
    const [expandedId, setExpandedId] = useState(null);

    const toggleExpand = (id) => {
        setExpandedId(expandedId === id ? null : id);
    };

    const renderItem = ({ item }) => {
        const isExpanded = expandedId === item.id;

        return (
            <TouchableOpacity
                style={[styles.card, isExpanded && styles.cardExpanded]}
                onPress={() => toggleExpand(item.id)}
                activeOpacity={0.9}
            >
                <View style={styles.cardHeader}>
                    <View style={[styles.iconBox, { backgroundColor: isExpanded ? '#EDE9FE' : '#F5F3FF' }]}>
                        <Text style={{ fontSize: 32 }}>{item.emoji}</Text>
                    </View>
                    <View style={styles.cardContent}>
                        <Text style={styles.cardTitle}>{item.titulo}</Text>
                        <Text style={styles.cardSituation}>{item.situacao}</Text>
                    </View>
                    <View style={[styles.chevronBox, isExpanded && { backgroundColor: '#8B5CF6' }]}>
                        <Ionicons
                            name={isExpanded ? "chevron-up" : "chevron-down"}
                            size={20}
                            color={isExpanded ? "#FFF" : Colors.textTertiary}
                        />
                    </View>
                </View>

                {isExpanded && (
                    <View style={styles.cardBody}>
                        {/* O QUE FAZER */}
                        <View style={styles.sectionContainer}>
                            <View style={styles.sectionHeader}>
                                <Ionicons name="checkmark-circle" size={20} color={Colors.success} />
                                <Text style={[styles.sectionLabel, { color: Colors.success }]}>RECOMENDADO</Text>
                            </View>
                            {item.oQueFazer.map((step, index) => (
                                <View key={index} style={styles.stepRow}>
                                    <Text style={styles.stepNumber}>{index + 1}.</Text>
                                    <Text style={styles.stepText}>{step}</Text>
                                </View>
                            ))}
                        </View>

                        {/* O QUE NÃO FAZER */}
                        <View style={styles.sectionContainer}>
                            <View style={styles.sectionHeader}>
                                <Ionicons name="close-circle" size={20} color={Colors.error} />
                                <Text style={[styles.sectionLabel, { color: Colors.error }]}>EVITE</Text>
                            </View>
                            {item.oQueNaoFazer.map((step, index) => (
                                <View key={index} style={styles.stepRow}>
                                    <View style={styles.bulletError} />
                                    <Text style={styles.stepText}>{step}</Text>
                                </View>
                            ))}
                        </View>

                        {/* CHAMAR AJUDA */}
                        <View style={[styles.alertBox, { backgroundColor: '#8B5CF6' }]}>
                            <View style={styles.alertHeader}>
                                <Ionicons name="alert-circle" size={20} color="#FFF" />
                                <Text style={styles.alertTitle}>ALERTA</Text>
                            </View>
                            <Text style={styles.alertText}>{item.quandoChamarAjuda}</Text>
                        </View>
                    </View>
                )}
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['#8B5CF6', '#7C3AED']}
                style={[styles.header, { paddingTop: insets.top + 10 }]}
            >
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                    <Ionicons name="arrow-back" size={24} color="#FFF" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Manutenção & Prevenção</Text>
                <Text style={styles.headerSubtitle}>Limpeza, Ferramentas e Cuidados</Text>
            </LinearGradient>

            <FlatList
                data={manutencaoGeral}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    header: {
        paddingHorizontal: Spacing.lg,
        paddingBottom: Spacing.xl,
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
        ...Shadows.md,
    },
    backBtn: {
        marginBottom: Spacing.md,
        width: 40,
        height: 40,
        justifyContent: 'center',
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#FFF',
        marginBottom: 4,
    },
    headerSubtitle: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.9)',
    },
    listContent: {
        padding: Spacing.lg,
    },
    card: {
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.xl,
        marginBottom: Spacing.md,
        ...Shadows.sm,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'transparent',
    },
    cardExpanded: {
        borderColor: '#8B5CF640',
        ...Shadows.md,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: Spacing.md,
    },
    iconBox: {
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.md,
    },
    cardContent: {
        flex: 1,
    },
    cardTitle: {
        fontSize: Typography.sizes.lg,
        fontWeight: 'bold',
        color: Colors.textPrimary,
        marginBottom: 4,
    },
    cardSituation: {
        fontSize: Typography.sizes.sm,
        color: Colors.textSecondary,
        fontFamily: Typography.fontFamily.medium,
    },
    chevronBox: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: Colors.background,
        justifyContent: 'center',
        alignItems: 'center',
    },
    cardBody: {
        padding: Spacing.lg,
        paddingTop: 0,
        backgroundColor: Colors.surface,
    },
    sectionContainer: {
        marginTop: Spacing.lg,
        backgroundColor: Colors.background,
        padding: Spacing.md,
        borderRadius: BorderRadius.md,
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
        gap: 8,
    },
    sectionLabel: {
        fontSize: 14,
        fontWeight: '900',
        letterSpacing: 0.5,
    },
    stepRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 10,
    },
    stepNumber: {
        fontSize: 15,
        fontWeight: 'bold',
        color: Colors.textSecondary,
        marginRight: 8,
        width: 20,
    },
    bulletError: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: Colors.error,
        marginTop: 8,
        marginRight: 12,
    },
    stepText: {
        fontSize: 15,
        color: Colors.textPrimary,
        flex: 1,
        lineHeight: 22,
    },
    alertBox: {
        padding: Spacing.md,
        borderRadius: BorderRadius.md,
        marginTop: Spacing.lg,
    },
    alertHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
        gap: 8,
    },
    alertTitle: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 14,
    },
    alertText: {
        color: '#FFF',
        fontSize: 14,
        lineHeight: 20,
    },
});


