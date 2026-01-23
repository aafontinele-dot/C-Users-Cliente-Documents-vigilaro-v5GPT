/**
 * QuemProtegerScreen.js
 * Hub de Perfis - Quem você está protegendo
 * Vigilaro Care V5 - Nova Arquitetura
 */

import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    StatusBar,
    Image,
    Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';
import ProfileService from '../services/ProfileService';

const PERFIL_KEY = '@perfil_principal';
const PERFIS_KEY = '@perfis';

// Riscos por tipo de perfil
const RISCOS_POR_PERFIL = {
    bebe: [
        { titulo: 'Engasgos', icon: 'restaurant', cor: '#F44336' },
        { titulo: 'Quedas', icon: 'trending-down', cor: '#FF9800' },
        { titulo: 'Intoxicação', icon: 'flask', cor: '#9C27B0' },
        { titulo: 'Afogamento', icon: 'water', cor: '#2196F3' },
    ],
    idoso: [
        { titulo: 'Quedas', icon: 'trending-down', cor: '#F44336' },
        { titulo: 'Medicação', icon: 'medkit', cor: '#FF9800' },
        { titulo: 'Mobilidade', icon: 'walk', cor: '#2196F3' },
    ],
    pet: [
        { titulo: 'Plantas Tóxicas', icon: 'leaf', cor: '#4CAF50' },
        { titulo: 'Alimentos Proibidos', icon: 'restaurant', cor: '#F44336' },
        { titulo: 'Quedas de Altura', icon: 'trending-down', cor: '#FF9800' },
    ],
    gestante: [
        { titulo: 'Quedas', icon: 'trending-down', cor: '#F44336' },
        { titulo: 'Produtos Químicos', icon: 'flask', cor: '#9C27B0' },
        { titulo: 'Esforço Físico', icon: 'fitness', cor: '#FF9800' },
    ],
};

export default function QuemProtegerScreen({ navigation }) {
    const [perfilPrincipal, setPerfilPrincipal] = useState(null);
    const [moradores, setMoradores] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        loadPerfis();
    }, []);

    const loadPerfis = async () => {
        try {
            const principal = await AsyncStorage.getItem(PERFIL_KEY);
            if (principal) {
                setPerfilPrincipal(JSON.parse(principal));
            }

            const perfis = await AsyncStorage.getItem(PERFIS_KEY);
            if (perfis) {
                setMoradores(JSON.parse(perfis));
            }
        } catch (error) {
            console.error('Error loading perfis:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const getPerfilIcon = (perfil) => {
        if (perfil.tipo === 'pet') return 'paw';
        if (perfil.idade < 2) return 'happy';
        if (perfil.idade < 12) return 'happy-outline';
        if (perfil.idade >= 60) return 'body';
        if (perfil.genero === 'Feminino') return 'woman';
        return 'man';
    };

    const getPerfilColor = (perfil) => {
        if (perfil.tipo === 'pet') return '#FF9800';
        if (perfil.idade < 2) return '#E91E63';
        if (perfil.idade < 12) return '#4CAF50';
        if (perfil.idade >= 60) return '#9C27B0';
        return '#2196F3';
    };

    const getFaixaEtaria = (idade) => {
        if (!idade) return '';
        if (idade < 1) return 'Bebê';
        if (idade < 3) return 'Bebê/Toddler';
        if (idade < 12) return 'Criança';
        if (idade < 18) return 'Adolescente';
        if (idade < 60) return 'Adulto';
        return 'Idoso';
    };

    const getRiscosParaPerfil = () => {
        const riscos = [];

        // Verificar moradores
        moradores.forEach(m => {
            if (m.tipo === 'pet') {
                riscos.push(...(RISCOS_POR_PERFIL.pet || []));
            } else if (m.idade && m.idade < 3) {
                riscos.push(...(RISCOS_POR_PERFIL.bebe || []));
            } else if (m.idade && m.idade >= 60) {
                riscos.push(...(RISCOS_POR_PERFIL.idoso || []));
            }
        });

        // Remover duplicados
        const unique = [];
        const seen = new Set();
        riscos.forEach(r => {
            if (!seen.has(r.titulo)) {
                seen.add(r.titulo);
                unique.push(r);
            }
        });

        return unique.slice(0, 4);
    };

    const riscosDoPerfil = getRiscosParaPerfil();

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
                <View style={{ flex: 1 }}>
                    <Text style={styles.headerTitle}>👤 Quem Proteger</Text>
                    <Text style={styles.headerSubtitle}>Gerencie os perfis da sua casa</Text>
                </View>
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                {/* Perfil Principal */}
                <Text style={styles.sectionTitle}>Perfil Principal</Text>
                <TouchableOpacity
                    style={styles.mainProfileCard}
                    onPress={() => navigation.navigate('PerfilWizard')}
                >
                    <LinearGradient
                        colors={['#667eea', '#764ba2']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.mainProfileGradient}
                    >
                        <View style={styles.mainProfileContent}>
                            <View style={styles.profileAvatarLarge}>
                                {perfilPrincipal?.foto ? (
                                    <Image source={{ uri: perfilPrincipal.foto }} style={styles.profileImage} />
                                ) : (
                                    <Ionicons name="person" size={40} color="#FFF" />
                                )}
                            </View>
                            <View style={styles.profileInfo}>
                                <Text style={styles.profileName}>
                                    {perfilPrincipal?.nome || 'Configure seu perfil'}
                                </Text>
                                <Text style={styles.profileDetail}>
                                    {perfilPrincipal?.idade ? `${perfilPrincipal.idade} anos` : 'Toque para configurar'}
                                </Text>
                                {perfilPrincipal && (
                                    <View style={styles.activeBadge}>
                                        <Text style={styles.activeBadgeText}>Perfil Ativo</Text>
                                    </View>
                                )}
                            </View>
                            <Ionicons name="chevron-forward" size={24} color="rgba(255,255,255,0.7)" />
                        </View>
                    </LinearGradient>
                </TouchableOpacity>

                {/* Ações Rápidas de Perfil (Switch & Manage) */}
                <View style={styles.profileActionsRow}>
                    <TouchableOpacity
                        style={styles.actionCard}
                        onPress={() => navigation.navigate('ProfileSelector')}
                    >
                        <View style={[styles.actionIcon, { backgroundColor: '#E3F2FD' }]}>
                            <Ionicons name="swap-horizontal" size={20} color={Colors.primary} />
                        </View>
                        <Text style={styles.actionLabel}>Alternar Perfil</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.actionCard}
                        onPress={() => navigation.navigate('PerfisScreen')}
                    >
                        <View style={[styles.actionIcon, { backgroundColor: '#F3E5F5' }]}>
                            <Ionicons name="settings-outline" size={20} color={Colors.secondary} />
                        </View>
                        <Text style={styles.actionLabel}>Gerenciar</Text>
                    </TouchableOpacity>
                </View>

                {/* Outros Moradores */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Outros Moradores</Text>
                    <TouchableOpacity onPress={() => navigation.navigate('AddPerfil')}>
                        <Text style={styles.addLink}>+ Adicionar</Text>
                    </TouchableOpacity>
                </View>

                {moradores.length > 0 ? (
                    <View style={styles.moradoresGrid}>
                        {/* Ordenar: pessoas primeiro, depois pets */}
                        {[...moradores]
                            .sort((a, b) => {
                                if (a.tipo === 'pet' && b.tipo !== 'pet') return 1;
                                if (a.tipo !== 'pet' && b.tipo === 'pet') return -1;
                                return 0;
                            })
                            .map((morador, index) => (
                                <TouchableOpacity
                                    key={index}
                                    style={[styles.moradorCardGrid, { borderColor: getPerfilColor(morador) }]}
                                    onPress={() => navigation.navigate('PerfilDetalhesScreen', { perfil: morador })}
                                >
                                    <View style={[styles.moradorAvatar, { backgroundColor: getPerfilColor(morador) }]}>
                                        <Ionicons name={getPerfilIcon(morador)} size={24} color="#FFF" />
                                    </View>
                                    <Text style={styles.moradorName} numberOfLines={1}>{morador.nome?.split(' ')[0] || morador.nome}</Text>
                                    <Text style={styles.moradorDetail} numberOfLines={1}>
                                        {morador.tipo === 'pet' ? morador.especie : getFaixaEtaria(morador.idade)}
                                    </Text>
                                </TouchableOpacity>
                            ))}

                        {/* Card Adicionar */}
                        <TouchableOpacity
                            style={styles.addMoradorCardGrid}
                            onPress={() => navigation.navigate('AddPerfil')}
                        >
                            <Ionicons name="add-circle-outline" size={28} color={Colors.primary} />
                            <Text style={styles.addMoradorText}>Adicionar</Text>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <TouchableOpacity
                        style={styles.emptyCard}
                        onPress={() => navigation.navigate('AddPerfil')}
                    >
                        <Ionicons name="people-outline" size={48} color={Colors.textTertiary} />
                        <Text style={styles.emptyTitle}>Nenhum morador cadastrado</Text>
                        <Text style={styles.emptySubtitle}>Adicione membros da família para recomendações personalizadas</Text>
                    </TouchableOpacity>
                )}

                {/* Riscos Específicos */}
                {riscosDoPerfil.length > 0 && (
                    <>
                        <Text style={styles.sectionTitle}>Riscos para seu Perfil</Text>
                        <View style={styles.risksGrid}>
                            {riscosDoPerfil.map((risco, index) => (
                                <TouchableOpacity
                                    key={index}
                                    style={[styles.riskCard, { borderLeftColor: risco.cor }]}
                                    onPress={() => navigation.navigate('RiscosFisicos', { tipo: risco.titulo })}
                                >
                                    <View style={[styles.riskIcon, { backgroundColor: risco.cor }]}>
                                        <Ionicons name={risco.icon} size={20} color="#FFF" />
                                    </View>
                                    <Text style={styles.riskTitle}>{risco.titulo}</Text>
                                    <View style={styles.riskBadge}>
                                        <Text style={styles.riskBadgeText}>PARA VOCÊ</Text>
                                    </View>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </>
                )}

                {/* Link para Segurança por Idade */}
                <Text style={styles.sectionTitle}>Guias por Fase da Vida</Text>
                <View style={styles.guidesGrid}>
                    {[
                        {
                            id: 'bebe',
                            label: 'Bebês',
                            icon: 'happy',
                            color: '#E91E63',
                            ages: '0-2 anos',
                            route: 'AgeGroupDetail',
                            params: {
                                group: {
                                    title: 'Bebês (0-6 meses)',
                                    subtitle: 'Primeiros cuidados',
                                    description: 'Riscos de asfixia, quedas e queimaduras.',
                                    color: '#E91E63',
                                    icon: 'happy'
                                }
                            }
                        },
                        {
                            id: 'crianca',
                            label: 'Crianças',
                            icon: 'body',
                            color: '#4CAF50',
                            ages: '3-12 anos',
                            route: 'AgeGroupDetail',
                            params: {
                                group: {
                                    title: 'Crianças (3-12 anos)',
                                    subtitle: 'Fase de exploração',
                                    description: 'Curiosidade, portas e ingestão de objetos.',
                                    color: '#4CAF50',
                                    icon: 'body'
                                }
                            }
                        },
                        {
                            id: 'idoso',
                            label: 'Idosos',
                            icon: 'accessibility',
                            color: '#9C27B0',
                            ages: '60+ anos',
                            route: 'AgeGroupDetail',
                            params: {
                                group: {
                                    title: 'Idosos (60+ anos)',
                                    subtitle: 'Melhor idade',
                                    description: 'Prevenção de quedas e casa segura.',
                                    color: '#9C27B0',
                                    icon: 'accessibility'
                                }
                            }
                        },
                        { id: 'pet', label: 'Pets', icon: 'paw', color: '#FF9800', ages: 'Cães, gatos...', route: 'PetsMenu', params: {} },
                    ].map((guide) => (
                        <TouchableOpacity
                            key={guide.id}
                            style={styles.guideCard}
                            onPress={() => navigation.navigate(guide.route, guide.params)}
                        >
                            <View style={[styles.guideIcon, { backgroundColor: guide.color }]}>
                                <Ionicons name={guide.icon} size={24} color="#FFF" />
                            </View>
                            <Text style={styles.guideLabel}>{guide.label}</Text>
                            <Text style={styles.guideAges}>{guide.ages}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Botão de Reset (Zona de Perigo) */}
                <TouchableOpacity
                    style={styles.resetButton}
                    onPress={() => {
                        Alert.alert(
                            "Resetar Tudo?",
                            "Isso apagará TODOS os perfis e configurações para você começar do zero. Essa ação não pode ser desfeita.",
                            [
                                { text: "Cancelar", style: "cancel" },
                                {
                                    text: "Sim, apagar tudo",
                                    style: "destructive",
                                    onPress: async () => {
                                        await ProfileService.resetAllData();
                                        // Reset navigation to Initial Flow
                                        navigation.reset({
                                            index: 0,
                                            routes: [{ name: 'BoasVindas' }],
                                        });
                                    }
                                }
                            ]
                        );
                    }}
                >
                    <Ionicons name="trash-bin-outline" size={20} color="#EF4444" />
                    <Text style={styles.resetButtonText}>Resetar Aplicativo</Text>
                </TouchableOpacity>

                <View style={{ height: 40 }} />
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
        padding: Spacing.lg,
        backgroundColor: Colors.surface,
        borderBottomWidth: 1,
        borderBottomColor: Colors.surfaceVariant,
        gap: Spacing.md,
    },
    backButton: {
        padding: 4,
    },
    headerTitle: {
        fontSize: Typography.sizes.xl,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
    },
    headerSubtitle: {
        fontSize: Typography.sizes.sm,
        color: Colors.textSecondary,
    },
    content: {
        padding: Spacing.lg,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: Spacing.lg,
    },
    sectionTitle: {
        fontSize: Typography.sizes.lg,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
        marginBottom: Spacing.md,
    },
    addLink: {
        fontSize: Typography.sizes.md,
        color: Colors.primary,
        fontWeight: '600',
    },
    mainProfileCard: {
        borderRadius: BorderRadius.xl,
        overflow: 'hidden',
        ...Shadows.md,
    },
    mainProfileGradient: {
        padding: Spacing.md, // Reduced from lg
        paddingVertical: 20,
    },
    mainProfileContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    profileAvatarLarge: {
        width: 56, // Reduced from 72
        height: 56, // Reduced from 72
        borderRadius: 28, // Reduced from 36
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.md,
    },
    profileImage: {
        width: '100%',
        height: '100%',
        borderRadius: 28, // Reduced from 36
    },
    profileInfo: {
        flex: 1,
    },
    profileName: {
        fontSize: Typography.sizes.md, // Reduced from lg
        fontFamily: Typography.fontFamily.bold,
        color: '#FFF',
        marginBottom: 2,
    },
    profileDetail: {
        fontSize: Typography.sizes.xs, // Reduced from sm
        color: 'rgba(255,255,255,0.8)',
    },
    activeBadge: {
        backgroundColor: 'rgba(255,255,255,0.2)',
        paddingHorizontal: Spacing.xs, // Reduced from sm
        paddingVertical: 2,
        borderRadius: BorderRadius.round,
        alignSelf: 'flex-start',
        marginTop: 4,
    },
    activeBadgeText: {
        fontSize: 10,
        color: '#FFF',
        fontWeight: '600',
    },
    horizontalScroll: {
        marginBottom: Spacing.md,
    },
    moradoresGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: Spacing.sm,
        marginBottom: Spacing.md, // Reduced from lg
    },
    moradorCardGrid: {
        width: '31%',
        padding: Spacing.sm, // Reduced from md
        borderRadius: BorderRadius.md, // Reduced from lg
        backgroundColor: Colors.surface,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 2,
        minHeight: 90, // Reduced from 110
        ...Shadows.sm,
    },
    addMoradorCardGrid: {
        width: '31%',
        padding: Spacing.sm,
        borderRadius: BorderRadius.md,
        backgroundColor: Colors.surface,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 2,
        borderStyle: 'dashed',
        borderColor: Colors.primary,
        minHeight: 90, // Reduced from 110
    },
    moradorCard: {
        width: 90, // Reduced from 110
        height: 100, // Reduced from 120
        padding: Spacing.sm, // Reduced from md
        borderRadius: BorderRadius.md,
        backgroundColor: Colors.surface,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: Spacing.sm,
        borderWidth: 2,
        ...Shadows.sm,
    },
    moradorAvatar: {
        width: 36, // Reduced from 48
        height: 36, // Reduced from 48
        borderRadius: 18, // Reduced from 24
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: Spacing.xs, // Reduced from sm
    },
    moradorName: {
        fontSize: 12, // Reduced from sm
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
        textAlign: 'center',
    },
    moradorDetail: {
        fontSize: 10, // Reduced from xs
        color: Colors.textSecondary,
        textAlign: 'center',
    },
    addMoradorCard: {
        width: 80, // Reduced from 100
        padding: Spacing.sm,
        borderRadius: BorderRadius.md,
        backgroundColor: Colors.surface,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 2,
        borderStyle: 'dashed',
        borderColor: Colors.primary,
    },
    addMoradorText: {
        fontSize: 12, // Reduced from sm
        color: Colors.primary,
        marginTop: 2,
    },
    emptyCard: {
        padding: Spacing.lg, // Reduced from xl
        borderRadius: BorderRadius.md,
        backgroundColor: Colors.surface,
        alignItems: 'center',
        ...Shadows.sm,
    },
    emptyTitle: {
        fontSize: Typography.sizes.sm, // Reduced from md
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
        marginTop: Spacing.sm,
    },
    emptySubtitle: {
        fontSize: Typography.sizes.xs, // Reduced from sm
        color: Colors.textSecondary,
        textAlign: 'center',
        marginTop: 2,
    },
    risksGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: Spacing.sm,
        marginBottom: Spacing.md,
    },
    riskCard: {
        width: '48%',
        padding: Spacing.sm, // Reduced from md
        borderRadius: BorderRadius.md,
        backgroundColor: Colors.surface,
        borderLeftWidth: 3, // Reduced from 4
        ...Shadows.sm,
    },
    riskIcon: {
        width: 28, // Reduced from 36
        height: 28, // Reduced from 36
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: Spacing.xs,
    },
    riskTitle: {
        fontSize: 12, // Reduced from sm
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
    },
    riskBadge: {
        backgroundColor: '#FFEBEE',
        paddingHorizontal: Spacing.xs,
        paddingVertical: 2,
        borderRadius: BorderRadius.round,
        alignSelf: 'flex-start',
        marginTop: 4,
    },
    riskBadgeText: {
        fontSize: 10,
        color: '#D32F2F',
        fontWeight: 'bold',
    },
    guidesGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: Spacing.sm,
    },
    guideCard: {
        width: '48%',
        padding: Spacing.sm, // Reduced from md
        borderRadius: BorderRadius.md, // Reduced from lg
        backgroundColor: Colors.surface,
        alignItems: 'center',
        ...Shadows.sm,
    },
    guideIcon: {
        width: 36, // Reduced from 48
        height: 36, // Reduced from 48
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: Spacing.xs,
    },
    guideLabel: {
        fontSize: 13, // Reduced from md
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
    },
    guideAges: {
        fontSize: 10,
        color: Colors.textSecondary,
    },
    profileActionsRow: {
        flexDirection: 'row',
        gap: Spacing.sm,
        marginTop: Spacing.sm,
        marginBottom: Spacing.lg,
    },
    actionCard: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: Colors.surface,
        padding: Spacing.sm,
        borderRadius: BorderRadius.md,
        ...Shadows.sm,
    },
    actionIcon: {
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 8,
    },
    actionLabel: {
        fontSize: Typography.sizes.sm,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
    },
    resetButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: Spacing.md,
        marginTop: Spacing.xl,
        marginBottom: Spacing.md,
        opacity: 0.7,
        gap: 8,
    },
    resetButtonText: {
        color: '#EF4444',
        fontSize: Typography.sizes.sm,
        fontWeight: 'bold',
    },
});

