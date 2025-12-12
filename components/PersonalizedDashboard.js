/**
 * PersonalizedDashboard.js
 * Dashboard Personalizado - Efeito WOW
 * 
 * Features:
 * - Saudacao dinamica por horario
 * - Emojis por tipo de pessoa
 * - Alertas de risco personalizados
 * - Animacao pulsante
 * - Bordas e contraste melhorados
 * - Integração com ProfileContext para perfil ativo
 */

import React, { useState, useEffect, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ActivityIndicator,
    Animated,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient'
import { Colors, Typography, BorderRadius, Shadows } from '../utils/Theme';
import ProfileService from '../services/ProfileService';
import { useProfiles } from '../contexts/ProfileContext';

// Emoji por tipo de perfil
const getProfileEmoji = (perfil) => {
    if (!perfil) return '👤';

    if (perfil.tipo === 'pet') {
        const especie = (perfil.especie || '').toLowerCase();
        if (especie.includes('cachorro') || especie.includes('cao')) return '🐕';
        if (especie.includes('gato')) return '🐈';
        if (especie.includes('passaro') || especie.includes('ave')) return '🐦';
        return '🐾';
    }

    const idade = ProfileService.calcularIdade(perfil.dataNascimento);
    if (idade !== null) {
        if (idade < 2) return '👶';
        if (idade < 12) return '🧒';
        if (idade < 18) return '🧑';
        if (idade < 60) return perfil.genero === 'feminino' ? '👩' : '👨';
        return perfil.genero === 'feminino' ? '👵' : '👴';
    }

    return perfil.genero === 'feminino' ? '👩' : '👨';
};

// Saudacao por horario
const getSaudacao = () => {
    const hora = new Date().getHours();
    if (hora < 12) return 'Bom dia';
    if (hora < 18) return 'Boa tarde';
    return 'Boa noite';
};

// Cor por nivel de risco
const getRiskColor = (nivel) => {
    switch (nivel) {
        case 'CRITICO':
        case 'critical': return '#D32F2F';
        case 'ALTO':
        case 'high': return '#F57C00';
        case 'MEDIO':
        case 'medium': return '#FBC02D';
        default: return '#4CAF50';
    }
};

// Icone por nivel de risco
const getRiskIcon = (nivel) => {
    switch (nivel) {
        case 'CRITICO':
        case 'critical': return 'warning';
        case 'ALTO':
        case 'high': return 'alert-circle';
        default: return 'information-circle';
    }
};

// Tema/cores por faixa etária do perfil
const getProfileTheme = (perfil) => {
    if (!perfil) return { gradient: [Colors.primary, '#42A5F5'], label: 'Casa', emoji: '🏠' };

    if (perfil.tipo === 'pet') {
        return { gradient: ['#4CAF50', '#66BB6A'], label: perfil.nome, emoji: getProfileEmoji(perfil) };
    }

    const idade = parseInt(perfil.idade) || ProfileService.calcularIdade(perfil.dataNascimento) || 30;

    if (idade < 2) return { gradient: ['#E91E63', '#F06292'], label: perfil.nome, emoji: '👶' };
    if (idade < 12) return { gradient: ['#FF9800', '#FFB74D'], label: perfil.nome, emoji: '🧒' };
    if (idade < 18) return { gradient: ['#9C27B0', '#BA68C8'], label: perfil.nome, emoji: '🧑' };
    if (idade >= 60) return { gradient: ['#607D8B', '#90A4AE'], label: perfil.nome, emoji: '👴' };
    return { gradient: ['#00BCD4', '#4DD0E1'], label: perfil.nome, emoji: '👨' };
};

export default function PersonalizedDashboard({ navigation }) {
    const [loading, setLoading] = useState(true);
    const [moradia, setMoradia] = useState(null);
    const [perfis, setPerfis] = useState([]);
    const [riscos, setRiscos] = useState([]);
    const [perfilAtivo, setPerfilAtivo] = useState(null);

    // Contexto global de perfis
    const { primaryProfile, getPrioritizedAlerts, profiles: contextProfiles, loading: contextLoading } = useProfiles();

    // Animacao pulsante
    const pulseAnim = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        loadData();
        startPulse();
    }, [primaryProfile]); // Recarrega quando muda o perfil principal

    const startPulse = () => {
        Animated.loop(
            Animated.sequence([
                Animated.timing(pulseAnim, {
                    toValue: 1.1,
                    duration: 800,
                    useNativeDriver: true
                }),
                Animated.timing(pulseAnim, {
                    toValue: 1,
                    duration: 800,
                    useNativeDriver: true
                }),
            ])
        ).start();
    };

    const loadData = async () => {
        try {
            const moradiaData = await ProfileService.getMoradia();
            const perfisData = await ProfileService.getPerfis();
            const riscosData = await ProfileService.analisarRiscos();

            // Usa o perfil principal do contexto se disponível
            const ativoData = primaryProfile || await ProfileService.getPerfilAtivo();

            setMoradia(moradiaData);
            setPerfis(perfisData || contextProfiles || []);

            // Se há um perfil principal, adiciona alertas específicos do contexto
            if (primaryProfile && getPrioritizedAlerts) {
                const alertasContexto = getPrioritizedAlerts();
                // Combina alertas do ProfileService com alertas do contexto
                const combinedRiscos = [
                    ...alertasContexto.map(a => ({
                        titulo: a.title,
                        descricao: a.description,
                        nivel: a.priority === 'critical' ? 'CRITICO' : a.priority === 'high' ? 'ALTO' : 'MEDIO',
                        recomendacao: a.description,
                        screen: a.screen,
                        params: a.params,
                    })),
                    ...(riscosData || [])
                ];
                // Remove duplicatas por título
                const uniqueRiscos = combinedRiscos.filter((r, i, arr) =>
                    arr.findIndex(x => x.titulo === r.titulo) === i
                );
                setRiscos(uniqueRiscos);
            } else {
                setRiscos(riscosData || []);
            }

            setPerfilAtivo(ativoData);
        } catch (error) {
            console.error('PersonalizedDashboard error:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="small" color={Colors.primary} />
            </View>
        );
    }

    // Se nao tem dados configurados
    const hasMoradia = moradia && moradia.tipo;
    const hasPerfis = perfis && perfis.length > 0;

    if (!hasMoradia && !hasPerfis) {
        return (
            <TouchableOpacity
                style={styles.setupCard}
                onPress={() => navigation.navigate('MoradiaConfig', { onboarding: true })}
                activeOpacity={0.9}
            >
                <LinearGradient
                    colors={[Colors.primary, '#42A5F5']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.setupGradient}
                >
                    <View style={styles.setupIconCircle}>
                        <MaterialCommunityIcons name="shield-home" size={36} color={Colors.primary} />
                    </View>
                    <View style={styles.setupContent}>
                        <Text style={styles.setupTitle}>Configure seu Vigilaro</Text>
                        <Text style={styles.setupSubtitle}>
                            Personalize a protecao para sua familia
                        </Text>
                    </View>
                    <View style={styles.setupArrow}>
                        <Ionicons name="chevron-forward" size={24} color="#FFF" />
                    </View>
                </LinearGradient>
            </TouchableOpacity>
        );
    }

    const humanos = perfis.filter(p => p.tipo === 'humano');
    const pets = perfis.filter(p => p.tipo === 'pet');
    const riscosCriticos = riscos.filter(r => r.nivel === 'CRITICO' || r.nivel === 'ALTO');
    const nomeUsuario = perfilAtivo?.nome || (humanos[0]?.nome) || 'Família';
    const primeiroNome = nomeUsuario.split(' ')[0];
    const temRiscos = riscosCriticos.length > 0;

    // Tema do perfil ativo
    const profileTheme = getProfileTheme(primaryProfile);

    return (
        <View style={styles.container}>
            {/* Card de Perfil Ativo Premium - quando um perfil específico está selecionado */}
            {primaryProfile && (
                <TouchableOpacity
                    style={styles.activeProfileCard}
                    onPress={() => navigation.navigate('ProfileSelector')}
                    activeOpacity={0.9}
                >
                    <LinearGradient
                        colors={profileTheme.gradient}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.activeProfileGradient}
                    >
                        <View style={styles.activeProfileLeft}>
                            <View style={styles.activeProfileEmoji}>
                                <Text style={{ fontSize: 32 }}>{profileTheme.emoji}</Text>
                            </View>
                            <View style={styles.activeProfileInfo}>
                                <Text style={styles.activeProfileLabel}>Protegendo</Text>
                                <Text style={styles.activeProfileName}>{primaryProfile.nome}</Text>
                                <Text style={styles.activeProfileAge}>
                                    {primaryProfile.tipo === 'pet'
                                        ? `🐾 ${primaryProfile.especie || 'Pet'}`
                                        : `${primaryProfile.idade || '?'} anos`
                                    }
                                </Text>
                            </View>
                        </View>
                        <View style={styles.activeProfileRight}>
                            <View style={styles.switchBadge}>
                                <Ionicons name="swap-horizontal" size={16} color="#FFF" />
                                <Text style={styles.switchText}>Trocar</Text>
                            </View>
                        </View>
                        {/* Decoração circular */}
                        <View style={styles.profileDecoration} />
                    </LinearGradient>
                </TouchableOpacity>
            )}

            {/* Alertas de Risco - quando existem */}
            {temRiscos && (
                <View style={styles.alertsSection}>
                    <Text style={styles.alertsTitle}>
                        {primaryProfile
                            ? `⚠️ Atenção para ${primaryProfile.nome.split(' ')[0]}:`
                            : '⚠️ Atenção Especial:'
                        }
                    </Text>
                    {riscosCriticos.slice(0, 3).map((risco, index) => (
                        <TouchableOpacity
                            key={index}
                            style={[
                                styles.alertCard,
                                { borderLeftColor: getRiskColor(risco.nivel) }
                            ]}
                            onPress={() => {
                                if (risco.screen) {
                                    navigation.navigate(risco.screen, risco.params || {});
                                } else {
                                    navigation.navigate('ProfileRiskSummary');
                                }
                            }}
                            activeOpacity={0.8}
                        >
                            <View style={[
                                styles.alertIconCircle,
                                { backgroundColor: getRiskColor(risco.nivel) + '15' }
                            ]}>
                                <Ionicons
                                    name={getRiskIcon(risco.nivel)}
                                    size={22}
                                    color={getRiskColor(risco.nivel)}
                                />
                            </View>
                            <View style={styles.alertContent}>
                                <Text style={styles.alertTitle}>{risco.titulo}</Text>
                                {risco.perfisAfetados && risco.perfisAfetados.length > 0 && (
                                    <Text style={styles.alertAffected}>
                                        {risco.perfisAfetados.join(', ')}
                                    </Text>
                                )}
                                <Text style={styles.alertRec} numberOfLines={1}>
                                    {risco.recomendacao}
                                </Text>
                            </View>
                            <Ionicons name="chevron-forward" size={20} color="#9E9E9E" />
                        </TouchableOpacity>
                    ))}

                    {riscos.length > 3 && (
                        <TouchableOpacity
                            style={styles.seeAllBtn}
                            onPress={() => navigation.navigate('ProfileRiskSummary')}
                        >
                            <Text style={styles.seeAllText}>
                                Ver todos os {riscos.length} alertas
                            </Text>
                            <Ionicons name="arrow-forward" size={16} color={Colors.primary} />
                        </TouchableOpacity>
                    )}
                </View>
            )}

            {/* Card Híbrido - Proteção Ativa + Família (quando SEM riscos) */}
            {!temRiscos && (
                <TouchableOpacity
                    style={styles.protectionCard}
                    onPress={() => navigation.navigate('ProfileRiskSummary')}
                    activeOpacity={0.8}
                >
                    <View style={styles.protectionLeft}>
                        <View style={styles.protectionIconCircle}>
                            <MaterialCommunityIcons name="shield-check" size={28} color="#4CAF50" />
                        </View>
                        <View style={styles.protectionContent}>
                            <Text style={styles.protectionTitle}>
                                {primaryProfile
                                    ? `${primaryProfile.nome.split(' ')[0]} Protegido(a)`
                                    : 'Proteção Ativa da Sua Família'
                                }
                            </Text>
                            <Text style={styles.protectionSubtitle}>Nenhum Risco Crítico</Text>
                        </View>
                    </View>

                    {/* Avatares da família */}
                    {!primaryProfile && (humanos.length > 0 || pets.length > 0) && (
                        <View style={styles.protectionAvatars}>
                            {humanos.slice(0, 3).map((p, i) => (
                                <View
                                    key={p.id || ('h' + i)}
                                    style={[
                                        styles.miniAvatar,
                                        i > 0 && { marginLeft: -8 }
                                    ]}
                                >
                                    <Text style={styles.miniAvatarEmoji}>{getProfileEmoji(p)}</Text>
                                </View>
                            ))}
                            {pets.slice(0, 2).map((p, i) => (
                                <View
                                    key={p.id || ('p' + i)}
                                    style={[
                                        styles.miniAvatar,
                                        styles.miniPetAvatar,
                                        { marginLeft: -8 }
                                    ]}
                                >
                                    <Text style={styles.miniAvatarEmoji}>{getProfileEmoji(p)}</Text>
                                </View>
                            ))}
                        </View>
                    )}

                    <Ionicons name="chevron-forward" size={20} color="#9E9E9E" />
                </TouchableOpacity>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 8,
    },
    loadingContainer: {
        padding: 40,
        alignItems: 'center',
    },

    // Active Profile Card - Premium
    activeProfileCard: {
        marginHorizontal: 20,
        marginTop: 12,
        borderRadius: 20,
        overflow: 'hidden',
        ...Shadows.lg,
    },
    activeProfileGradient: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 18,
        justifyContent: 'space-between',
        position: 'relative',
        overflow: 'hidden',
    },
    activeProfileLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    activeProfileEmoji: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: 'rgba(255,255,255,0.25)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: 'rgba(255,255,255,0.4)',
    },
    activeProfileInfo: {
        marginLeft: 14,
        flex: 1,
    },
    activeProfileLabel: {
        fontSize: 11,
        color: 'rgba(255,255,255,0.85)',
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 0.8,
    },
    activeProfileName: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#FFF',
        marginTop: 2,
    },
    activeProfileAge: {
        fontSize: 13,
        color: 'rgba(255,255,255,0.9)',
        marginTop: 2,
    },
    activeProfileRight: {
        alignItems: 'flex-end',
    },
    switchBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.2)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 16,
        gap: 4,
    },
    switchText: {
        fontSize: 12,
        color: '#FFF',
        fontWeight: '600',
    },
    profileDecoration: {
        position: 'absolute',
        top: -40,
        right: -40,
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: 'rgba(255,255,255,0.1)',
    },

    // Setup Card
    setupCard: {
        marginHorizontal: 20,
        marginTop: 12,
        borderRadius: 16,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.05)',
        ...Shadows.md,
    },
    setupGradient: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 20,
    },
    setupIconCircle: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#FFF',
        justifyContent: 'center',
        alignItems: 'center',
    },
    setupContent: {
        flex: 1,
        marginLeft: 16,
    },
    setupTitle: {
        fontSize: Typography.sizes.lg,
        fontWeight: 'bold',
        color: '#FFF',
    },
    setupSubtitle: {
        fontSize: Typography.sizes.sm,
        color: 'rgba(255,255,255,0.9)',
        marginTop: 4,
    },
    setupArrow: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },

    // Header Card
    headerCard: {
        marginHorizontal: 20,
        marginTop: 12,
        borderRadius: 16,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.08)',
        ...Shadows.md,
    },
    headerGradient: {
        padding: 20,
    },
    topRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    statusArea: {
        flex: 1,
        paddingRight: 12,
    },
    statusMessage: {
        fontSize: Typography.sizes.md,
        fontWeight: '600',
        color: '#FFF',
        lineHeight: 22,
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.25)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.3)',
    },
    statusDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginRight: 6,
    },
    statusText: {
        fontSize: 11,
        fontWeight: 'bold',
        color: '#FFF',
        letterSpacing: 0.5,
    },
    familyRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 20,
        paddingTop: 16,
        borderTopWidth: 1,
        borderTopColor: 'rgba(255,255,255,0.2)',
    },
    familyAvatars: {
        flexDirection: 'row',
    },
    avatar: {
        width: 38,
        height: 38,
        borderRadius: 19,
        backgroundColor: '#FFF',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: 'rgba(255,255,255,0.8)',
        ...Shadows.sm,
    },
    petAvatar: {
        backgroundColor: '#FFE0B2',
    },
    avatarEmoji: {
        fontSize: 18,
    },
    familyText: {
        marginLeft: 14,
        fontSize: Typography.sizes.sm,
        color: '#FFF',
        fontWeight: '600',
    },

    // Alerts Section
    alertsSection: {
        marginHorizontal: 20,
        marginTop: 16,
    },
    alertsTitle: {
        fontSize: Typography.sizes.md,
        fontWeight: 'bold',
        color: Colors.textPrimary,
        marginBottom: 12,
    },
    alertCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFF',
        padding: 14,
        borderRadius: 12,
        marginBottom: 10,
        borderLeftWidth: 4,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        ...Shadows.sm,
    },
    alertIconCircle: {
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
    },
    alertContent: {
        flex: 1,
        marginLeft: 12,
    },
    alertTitle: {
        fontSize: Typography.sizes.sm,
        fontWeight: 'bold',
        color: Colors.textPrimary,
    },
    alertAffected: {
        fontSize: Typography.sizes.xs,
        color: Colors.primary,
        fontWeight: '600',
        marginTop: 3,
    },
    alertRec: {
        fontSize: Typography.sizes.xs,
        color: Colors.textSecondary,
        marginTop: 3,
    },
    seeAllBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 10,
        gap: 6,
    },
    seeAllText: {
        fontSize: Typography.sizes.sm,
        color: Colors.primary,
        fontWeight: '600',
    },

    // Protection Card (Híbrido)
    protectionCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFF',
        marginHorizontal: 20,
        marginTop: 12,
        padding: 16,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: '#C8E6C9',
        ...Shadows.sm,
    },
    protectionLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    protectionIconCircle: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#E8F5E9',
        justifyContent: 'center',
        alignItems: 'center',
    },
    protectionContent: {
        flex: 1,
        marginLeft: 12,
    },
    protectionTitle: {
        fontSize: Typography.sizes.md,
        fontWeight: 'bold',
        color: '#2E7D32',
    },
    protectionSubtitle: {
        fontSize: Typography.sizes.sm,
        color: '#558B2F',
        marginTop: 2,
    },
    protectionAvatars: {
        flexDirection: 'row',
        marginRight: 8,
    },
    miniAvatar: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: '#E3F2FD',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#FFF',
    },
    miniPetAvatar: {
        backgroundColor: '#FFF3E0',
    },
    miniAvatarEmoji: {
        fontSize: 14,
    },
});
