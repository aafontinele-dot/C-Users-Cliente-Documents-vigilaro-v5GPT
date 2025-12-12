import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';
import ProfileService from '../services/ProfileService';

export default function ProfileRiskSummaryScreen({ navigation, route }) {
    const [profile, setProfile] = useState(null);
    const [homeMapping, setHomeMapping] = useState([]);
    const [risks, setRisks] = useState([]);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            let activeProfile = route.params?.profile;

            if (!activeProfile) {
                const savedProfile = await AsyncStorage.getItem('@user_security_profile'); // This key might be wrong for "active profile context", checking HomeScreen logic...
            }

            setProfile(activeProfile);

            const mappingData = await AsyncStorage.getItem('@home_mapping');
            let mapping = [];
            if (mappingData) {
                mapping = JSON.parse(mappingData);
                setHomeMapping(mapping);
            }

            calculateRisks(activeProfile, mapping);

        } catch (error) {
            console.error('Error loading summary data:', error);
        }
    };

    const calculateRisks = async (prof, map) => {
        // Use centralized logic from ProfileService to match HomeScreen
        try {
            const centralizedRisks = await ProfileService.analisarRiscos();

            // Map centralized risks to the screen's expected format if needed
            // ProfileService returns: { titulo, descricao, nivel, ... }
            // Screen expects: { title, desc, level, color, icon ... }

            const localRisks = centralizedRisks.map((r, index) => ({
                id: r.id || `risk-${index}`,
                title: r.titulo,
                desc: r.descricao,
                level: r.nivel,
                color: r.nivel === 'CRITICO' ? '#D32F2F' : (r.nivel === 'ALTO' ? '#F57C00' : '#FBC02D'),
                icon: r.tipo && r.tipo === 'pet' ? 'paw' : (r.titulo.includes('Piscina') ? 'water' : 'alert-circle') // Falback icon mapping
            }));

            setRisks(localRisks);
        } catch (e) {
            console.error("Error calculating risks in Summary:", e);
        }
    };

    const getProfileIcon = () => {
        if (!profile) return 'home';
        if (profile.tipo === 'pet') return 'paw';
        return 'person';
    };

    const getProfileColor = () => {
        if (!profile) return Colors.primary;
        if (profile.tipo === 'pet') return Colors.secondary;
        return Colors.info;
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor={getProfileColor()} />

            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                {/* Header / Ficha Técnica Topo */}
                <LinearGradient
                    colors={[getProfileColor(), '#424242']} // Gradient to dark
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.header}
                >
                    <SafeAreaView>
                        <View style={styles.headerTop}>
                            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                                <Ionicons name="arrow-back" size={24} color="#FFF" />
                            </TouchableOpacity>
                            <Text style={styles.headerTitle}>Alertas de Segurança</Text>
                            <View style={{ width: 40 }} />
                        </View>

                        <View style={styles.profileInfo}>
                            <View style={styles.avatarContainer}>
                                <Ionicons name={getProfileIcon()} size={48} color={getProfileColor()} />
                            </View>
                            <View>
                                <Text style={styles.profileName}>{profile ? profile.nome : 'Minha Casa'}</Text>
                                <Text style={styles.profileDetail}>
                                    {profile
                                        ? (profile.tipo === 'pet' ? `${profile.especie} • ${profile.raca || 'Raça não inf.'}` : `${profile.faixaEtaria || 'Familiar'}`)
                                        : 'Visão Geral do Ambiente'}
                                </Text>
                            </View>
                        </View>
                    </SafeAreaView>
                </LinearGradient>

                {/* Summary Cards */}
                <View style={styles.statsRow}>
                    <View style={styles.statCard}>
                        <Text style={styles.statValue}>{risks.length}</Text>
                        <Text style={styles.statLabel}>Riscos</Text>
                    </View>
                    <View style={styles.statCard}>
                        <Text style={styles.statValue}>{homeMapping.length}</Text>
                        <Text style={styles.statLabel}>Zonas</Text>
                    </View>
                    <View style={styles.statCard}>
                        <Ionicons name="shield-checkmark" size={24} color="#4CAF50" />
                        <Text style={[styles.statLabel, { marginTop: 4 }]}>Status</Text>
                    </View>
                </View>

                <Text style={styles.sectionTitle}>Análise de Vulnerabilidade</Text>
                <Text style={styles.sectionDesc}>
                    Baseado no perfil e no mapeamento da sua casa, identificamos os seguintes pontos de atenção:
                </Text>

                {risks.map((risk) => (
                    <View key={risk.id} style={[styles.riskCard, { borderLeftColor: risk.color }]}>
                        <View style={[styles.riskIcon, { backgroundColor: risk.color + '20' }]}>
                            <Ionicons name={risk.icon} size={24} color={risk.color} />
                        </View>
                        <View style={{ flex: 1 }}>
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Text style={[styles.riskTitle, { color: risk.color }]}>{risk.title}</Text>
                                <View style={[styles.badge, { backgroundColor: risk.color }]}>
                                    <Text style={styles.badgeText}>{risk.level}</Text>
                                </View>
                            </View>
                            <Text style={styles.riskDesc}>{risk.desc}</Text>
                        </View>
                    </View>
                ))}

                {risks.length === 0 && (
                    <View style={styles.emptyState}>
                        <Ionicons name="checkmark-circle-outline" size={64} color="#4CAF50" />
                        <Text style={styles.emptyText}>Nenhum risco crítico identificado para este perfil com o mapeamento atual.</Text>
                    </View>
                )}

                <TouchableOpacity style={styles.actionButton} onPress={() => navigation.navigate('ChecklistsMenu')}>
                    <Text style={styles.actionButtonText}>Realizar Inspeção Completa</Text>
                    <Ionicons name="arrow-forward" size={20} color="#FFF" />
                </TouchableOpacity>

                <View style={{ height: 40 }} />
            </ScrollView>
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
        borderBottomLeftRadius: 32,
        borderBottomRightRadius: 32,
        ...Shadows.md,
    },
    headerTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.lg,
        marginTop: Spacing.md,
    },
    backButton: {
        padding: 8,
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderRadius: 20,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#FFF',
    },
    profileInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: Spacing.md,
    },
    avatarContainer: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#FFF',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.lg,
        ...Shadows.md,
    },
    profileName: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#FFF',
        marginBottom: 4,
    },
    profileDetail: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.8)',
        fontWeight: '500',
    },
    content: {
        paddingBottom: Spacing.xl,
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: Spacing.xl,
        marginTop: Spacing.md, // Standard spacing
        marginHorizontal: Spacing.lg,
    },
    statCard: {
        backgroundColor: '#FFF',
        width: '30%',
        padding: Spacing.md,
        borderRadius: BorderRadius.lg,
        alignItems: 'center',
        ...Shadows.md,
    },
    statValue: {
        fontSize: 20,
        fontWeight: 'bold',
        color: Colors.textPrimary,
    },
    statLabel: {
        fontSize: 12,
        color: Colors.textSecondary,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: Colors.textPrimary,
        marginBottom: 8,
        marginHorizontal: Spacing.lg,
    },
    sectionDesc: {
        fontSize: 14,
        color: Colors.textSecondary,
        marginBottom: Spacing.lg,
        lineHeight: 20,
        marginHorizontal: Spacing.lg,
    },
    riskCard: {
        backgroundColor: '#FFF',
        borderRadius: BorderRadius.lg,
        padding: Spacing.md,
        marginBottom: Spacing.md,
        marginHorizontal: Spacing.lg,
        flexDirection: 'row',
        alignItems: 'flex-start',
        borderLeftWidth: 4,
        ...Shadows.sm,
    },
    riskIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.md,
    },
    riskTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    riskDesc: {
        fontSize: 13,
        color: Colors.textSecondary,
        lineHeight: 18,
    },
    badge: {
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 4,
    },
    badgeText: {
        fontSize: 10,
        fontWeight: 'bold',
        color: '#FFF',
        textTransform: 'uppercase',
    },
    emptyState: {
        alignItems: 'center',
        padding: Spacing.xl,
        backgroundColor: '#E8F5E9',
        borderRadius: BorderRadius.lg,
        borderWidth: 1,
        borderColor: '#C8E6C9',
        marginHorizontal: Spacing.lg,
    },
    emptyText: {
        textAlign: 'center',
        marginTop: Spacing.md,
        color: '#2E7D32',
        fontSize: 14,
    },
    actionButton: {
        backgroundColor: Colors.primary,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
        borderRadius: BorderRadius.lg,
        marginTop: Spacing.xl,
        marginHorizontal: Spacing.lg,
        ...Shadows.md,
    },
    actionButtonText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 16,
        marginRight: 8,
    },
});
