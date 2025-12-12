import React from 'react';
import { View, Text, StyleSheet, ScrollView, StatusBar, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';

export default function KitRemediosScreen({ navigation }) {
    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Guia de Medicamentos</Text>
                <View style={{ width: 24 }} />
            </View>

            <ScrollView contentContainerStyle={styles.content}>

                {/* Intro Card */}
                <View style={styles.introCard}>
                    <Ionicons name="medical" size={48} color={Colors.primary} style={{ marginBottom: 16 }} />
                    <Text style={styles.introTitle}>Farmácia Doméstica Segura</Text>
                    <Text style={styles.introText}>
                        Medicamentos salvam vidas, mas exigem cuidados rigorosos. Aprenda como organizar e manter sua farmácia segura.
                    </Text>
                </View>

                {/* Section 1: Acondicionamento */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Ionicons name="cube-outline" size={24} color="#2E7D32" />
                        <Text style={styles.sectionTitle}>Como Acondicionar</Text>
                    </View>
                    <View style={styles.card}>
                        <View style={styles.bulletPoint}>
                            <Ionicons name="checkmark-circle" size={18} color="#2E7D32" />
                            <Text style={styles.bulletText}>Mantenha na embalagem original para preservar a validade e instruções.</Text>
                        </View>
                        <View style={styles.bulletPoint}>
                            <Ionicons name="checkmark-circle" size={18} color="#2E7D32" />
                            <Text style={styles.bulletText}>Guarde a bula junto com o medicamento.</Text>
                        </View>
                        <View style={styles.bulletPoint}>
                            <Ionicons name="thermometer-outline" size={18} color="#2E7D32" />
                            <Text style={styles.bulletText}>Local fresco e seco, longe da luz solar direta e umidade (evite banheiro!).</Text>
                        </View>
                    </View>
                </View>

                {/* Section 2: Segurança */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Ionicons name="shield-checkmark-outline" size={24} color="#D32F2F" />
                        <Text style={styles.sectionTitle}>Segurança & Crianças</Text>
                    </View>
                    <View style={[styles.card, { borderLeftColor: '#D32F2F' }]}>
                        <View style={styles.bulletPoint}>
                            <Ionicons name="lock-closed-outline" size={18} color="#D32F2F" />
                            <Text style={styles.bulletText}>Use caixas com trava ou armários altos, fora do alcance de crianças e pets.</Text>
                        </View>
                        <View style={styles.bulletPoint}>
                            <Ionicons name="alert-circle-outline" size={18} color="#D32F2F" />
                            <Text style={styles.bulletText}>Nunca chame remédio de "bala" ou "doce" para crianças.</Text>
                        </View>
                    </View>
                </View>

                {/* Section 3: Validade */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Ionicons name="calendar-outline" size={24} color="#F57C00" />
                        <Text style={styles.sectionTitle}>Controle de Validade</Text>
                    </View>
                    <View style={[styles.card, { borderLeftColor: '#F57C00' }]}>
                        <Text style={styles.cardText}>
                            Verifique sua farmácia a cada <Text style={{ fontWeight: 'bold' }}>6 meses</Text>.
                        </Text>
                    </View>
                </View>

                {/* Section 3.5: Descarte Consciente */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Ionicons name="leaf-outline" size={24} color="Colors.success" />
                        <Text style={styles.sectionTitle}>Descarte Consciente</Text>
                    </View>
                    <View style={[styles.card, { borderLeftColor: '#4CAF50', backgroundColor: '#F1F8E9' }]}>
                        <Text style={styles.cardLabel}>🚫 Onde NÃO jogar:</Text>
                        <Text style={styles.cardText}>
                            Nunca descarte no <Text style={{ fontWeight: 'bold' }}>lixo comum</Text>, <Text style={{ fontWeight: 'bold' }}>pia</Text> ou <Text style={{ fontWeight: 'bold' }}>vaso sanitário</Text>. Isso contamina a água e o solo.
                        </Text>
                        <View style={styles.divider} />
                        <Text style={styles.cardLabel}>✅ Onde levar:</Text>
                        <Text style={styles.cardText}>
                            Procure farmácias, drogarias ou Unidades Básicas de Saúde (UBS). Eles possuem coletores específicos para incineração segura.
                        </Text>
                    </View>
                </View>

                {/* Section 4: O que ter? */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Ionicons name="list-outline" size={24} color="Colors.primary" />
                        <Text style={styles.sectionTitle}>O que ter em casa?</Text>
                    </View>
                    <View style={[styles.card, { borderLeftColor: '#2196F3' }]}>
                        <Text style={styles.cardText}>
                            • Analgésicos e Antitérmicos{'\n'}
                            • Antialérgicos{'\n'}
                            • Termômetro{'\n'}
                            • Materiais de curativo (ver Kit Primeiros Socorros)
                        </Text>
                        <View style={styles.warningBox}>
                            <Ionicons name="warning" size={20} color="#856404" />
                            <Text style={styles.warningText}>Evite automedicação. Tenha apenas o básico recomendado pelo seu médico.</Text>
                        </View>
                    </View>
                </View>

            </ScrollView>
        </SafeAreaView >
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
        justifyContent: 'space-between',
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.md,
        backgroundColor: Colors.surface,
        borderBottomWidth: 1,
        borderBottomColor: Colors.surfaceVariant,
    },
    headerTitle: {
        fontSize: Typography.sizes.lg,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
    },
    backButton: {
        padding: 4,
    },
    content: {
        padding: Spacing.md,
        paddingBottom: Spacing.xl,
    },
    introCard: {
        alignItems: 'center',
        backgroundColor: Colors.surface,
        padding: Spacing.lg,
        borderRadius: BorderRadius.lg,
        marginBottom: Spacing.lg,
        ...Shadows.sm,
    },
    introTitle: {
        fontSize: Typography.sizes.xl,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
        marginBottom: Spacing.sm,
        textAlign: 'center',
    },
    introText: {
        fontSize: Typography.sizes.md,
        color: Colors.textSecondary,
        textAlign: 'center',
        lineHeight: 22,
    },
    section: {
        marginBottom: Spacing.lg,
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: Spacing.sm,
        gap: 8,
    },
    sectionTitle: {
        fontSize: Typography.sizes.lg,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
    },
    card: {
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.md,
        padding: Spacing.md,
        borderLeftWidth: 4,
        borderLeftColor: '#2E7D32', // Default green
        ...Shadows.sm,
    },
    bulletPoint: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 12,
        gap: 10,
    },
    bulletText: {
        flex: 1,
        fontSize: Typography.sizes.md,
        color: Colors.textPrimary,
        lineHeight: 20,
    },
    cardText: {
        fontSize: Typography.sizes.md,
        color: Colors.textPrimary,
        lineHeight: 22,
    },
    cardLabel: {
        fontSize: Typography.sizes.md,
        fontWeight: 'bold',
        color: Colors.textPrimary,
        marginBottom: 4,
    },
    divider: {
        height: 1,
        backgroundColor: Colors.surfaceVariant,
        marginVertical: 12,
    },
    warningBox: {
        flexDirection: 'row',
        backgroundColor: '#FFF3CD',
        padding: 12,
        borderRadius: BorderRadius.sm,
        marginTop: 12,
        alignItems: 'center',
        gap: 8,
    },
    warningText: {
        flex: 1,
        fontSize: Typography.sizes.sm,
        color: '#856404',
        fontWeight: '500',
    },
});


