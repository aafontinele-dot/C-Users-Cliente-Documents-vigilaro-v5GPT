/**
 * AlertasSazonaisScreen.js
 * Tela de Alertas de Segurança Sazonais
 * Vigilaro Care V5
 */

import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    StatusBar,
    Animated
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';
import { ALERTAS_SAZONAIS } from '../data/alertas_sazonais';
import VoiceAlert from '../services/VoiceAlertService';

export default function AlertasSazonaisScreen({ navigation }) {
    const [expandedId, setExpandedId] = useState(null);
    const [currentAlert, setCurrentAlert] = useState(null);

    // Detectar período atual automaticamente
    useEffect(() => {
        const now = new Date();
        const month = now.getMonth() + 1; // 1-12
        const day = now.getDate();

        // Verificar qual período sazonal é relevante
        let relevantAlert = null;

        // Usar ALERTAS_SAZONAIS.periodos (estrutura correta)
        const periodos = ALERTAS_SAZONAIS.periodos || [];
        periodos.forEach(periodo => {
            if (periodo.meses && periodo.meses.includes(month - 1)) { // month-1 pois JS meses são 0-11
                relevantAlert = periodo;
            }
        });

        // Se é dezembro, priorizar Natal
        if (month === 12) {
            relevantAlert = periodos.find(p => p.id === 'natal_ano_novo');
        }

        if (relevantAlert) {
            setCurrentAlert(relevantAlert);
            // Anunciar por voz
            VoiceAlert.notify(`Alerta sazonal ativo: ${relevantAlert.titulo}. Fique atento aos riscos desta época.`);
        }
    }, []);

    const toggleExpand = (id) => {
        setExpandedId(expandedId === id ? null : id);
    };

    const getIconForAlert = (id) => {
        const icons = {
            'natal_ano_novo': 'gift',
            'carnaval': 'color-palette',
            'festas_juninas': 'flame',
            'ferias_verao': 'sunny',
            'inverno': 'snow'
        };
        return icons[id] || 'calendar';
    };

    const getColorForAlert = (id) => {
        const colors = {
            'natal_ano_novo': ['#C41E3A', '#228B22'],
            'carnaval': ['#FF1493', '#FFD700'],
            'festas_juninas': ['#FF6B35', '#F7931E'],
            'ferias_verao': ['#00CED1', '#20B2AA'],
            'inverno': ['#4A90D9', '#6B5B95']
        };
        return colors[id] || ['#6366F1', '#8B5CF6'];
    };

    const renderAlertCard = (alerta) => {
        const isExpanded = expandedId === alerta.id;
        const isCurrent = currentAlert?.id === alerta.id;
        const colors = getColorForAlert(alerta.id);

        return (
            <Animated.View key={alerta.id} style={styles.cardWrapper}>
                <TouchableOpacity
                    onPress={() => toggleExpand(alerta.id)}
                    activeOpacity={0.8}
                >
                    <LinearGradient
                        colors={colors}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={[styles.card, isCurrent && styles.currentCard]}
                    >
                        {isCurrent && (
                            <View style={styles.currentBadge}>
                                <Text style={styles.currentBadgeText}>ATIVO AGORA</Text>
                            </View>
                        )}

                        <View style={styles.cardHeader}>
                            <View style={styles.iconContainer}>
                                <Ionicons
                                    name={getIconForAlert(alerta.id)}
                                    size={32}
                                    color="#FFF"
                                />
                            </View>
                            <View style={styles.cardInfo}>
                                <Text style={styles.cardTitle}>{alerta.titulo}</Text>
                                <Text style={styles.cardSubtitle}>{alerta.alertas?.length || 0} alertas específicos</Text>
                            </View>
                            <Ionicons
                                name={isExpanded ? 'chevron-up' : 'chevron-down'}
                                size={24}
                                color="#FFF"
                            />
                        </View>

                        {isExpanded && (
                            <View style={styles.expandedContent}>
                                {/* Riscos Específicos */}
                                <View style={styles.section}>
                                    <Text style={styles.sectionTitle}>⚠️ Alertas Específicos</Text>
                                    {alerta.alertas?.map((item, index) => (
                                        <View key={index} style={styles.riskItem}>
                                            <Text style={styles.riskTitle}>{item.titulo}</Text>
                                            <Text style={styles.riskDescription}>{item.descricao}</Text>
                                            {item.prevencao?.map((dica, i) => (
                                                <Text key={i} style={styles.tipText}>• {dica}</Text>
                                            ))}
                                        </View>
                                    ))}
                                </View>

                                {/* Botão para Falar */}
                                <TouchableOpacity
                                    style={styles.speakButton}
                                    onPress={() => {
                                        const riscosText = alerta.alertas?.map(a => a.titulo).join(', ');
                                        VoiceAlert.speak(
                                            `${alerta.titulo}. Alertas: ${riscosText}.`,
                                            { rate: 0.85 }
                                        );
                                    }}
                                >
                                    <Ionicons name="volume-high" size={20} color="#FFF" />
                                    <Text style={styles.speakButtonText}>Ouvir Resumo</Text>
                                </TouchableOpacity>
                            </View>
                        )}
                    </LinearGradient>
                </TouchableOpacity>
            </Animated.View>
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />

            {/* Header */}
            <LinearGradient
                colors={[Colors.primary, Colors.primaryDark]}
                style={styles.header}
            >
                <View style={styles.headerTop}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Ionicons name="arrow-back" size={24} color="#FFF" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Alertas Sazonais</Text>
                    <View style={{ width: 24 }} />
                </View>
                <Text style={styles.headerSubtitle}>
                    Segurança para datas especiais e estações do ano
                </Text>
            </LinearGradient>

            <ScrollView
                style={styles.content}
                contentContainerStyle={styles.contentContainer}
                showsVerticalScrollIndicator={false}
            >
                {/* Aviso de Alerta Atual */}
                {currentAlert && (
                    <View style={styles.currentAlertBanner}>
                        <Ionicons name="alert-circle" size={24} color="#F59E0B" />
                        <Text style={styles.currentAlertText}>
                            Período de {currentAlert.titulo} - Fique atento aos riscos!
                        </Text>
                    </View>
                )}

                {/* Cards de Alertas */}
                {(ALERTAS_SAZONAIS.periodos || []).map(renderAlertCard)}

                {/* Dica Final */}
                <View style={styles.tipCard}>
                    <MaterialCommunityIcons name="lightbulb-on" size={24} color="#F59E0B" />
                    <Text style={styles.tipCardText}>
                        Configure notificações para receber alertas automáticos antes de cada período sazonal.
                    </Text>
                </View>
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
        padding: Spacing.md,
        paddingTop: Spacing.lg,
        borderBottomLeftRadius: BorderRadius.xl,
        borderBottomRightRadius: BorderRadius.xl,
    },
    headerTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.sm,
    },
    headerTitle: {
        fontSize: Typography.sizes.xl,
        fontFamily: Typography.fontFamily.bold,
        color: '#FFF',
    },
    headerSubtitle: {
        fontSize: Typography.sizes.sm,
        color: '#E8E8E8',
        textAlign: 'center',
    },
    content: {
        flex: 1,
    },
    contentContainer: {
        padding: Spacing.md,
        paddingBottom: Spacing.xxl,
    },
    currentAlertBanner: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FEF3C7',
        padding: Spacing.md,
        borderRadius: BorderRadius.md,
        marginBottom: Spacing.md,
        gap: 10,
    },
    currentAlertText: {
        flex: 1,
        color: '#92400E',
        fontFamily: Typography.fontFamily.medium,
    },
    cardWrapper: {
        marginBottom: Spacing.md,
    },
    card: {
        borderRadius: BorderRadius.lg,
        padding: Spacing.md,
        ...Shadows.md,
    },
    currentCard: {
        borderWidth: 3,
        borderColor: '#FFD700',
    },
    currentBadge: {
        position: 'absolute',
        top: -10,
        right: 10,
        backgroundColor: '#FFD700',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: BorderRadius.sm,
    },
    currentBadgeText: {
        fontSize: 12,
        fontFamily: Typography.fontFamily.bold,
        color: '#000',
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconContainer: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.md,
    },
    cardInfo: {
        flex: 1,
    },
    cardTitle: {
        fontSize: Typography.sizes.lg,
        fontFamily: Typography.fontFamily.bold,
        color: '#FFF',
    },
    cardSubtitle: {
        fontSize: Typography.sizes.sm,
        color: 'rgba(255,255,255,0.8)',
    },
    expandedContent: {
        marginTop: Spacing.md,
        paddingTop: Spacing.md,
        borderTopWidth: 1,
        borderTopColor: 'rgba(255,255,255,0.2)',
    },
    section: {
        marginBottom: Spacing.md,
    },
    sectionTitle: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
        color: '#FFF',
        marginBottom: Spacing.sm,
    },
    riskItem: {
        backgroundColor: 'rgba(255,255,255,0.15)',
        padding: Spacing.sm,
        borderRadius: BorderRadius.sm,
        marginBottom: Spacing.sm,
    },
    riskTitle: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
        color: '#FFF',
        marginBottom: 4,
    },
    riskDescription: {
        fontSize: Typography.sizes.sm,
        color: 'rgba(255,255,255,0.9)',
        marginBottom: Spacing.xs,
    },
    tipText: {
        fontSize: Typography.sizes.sm,
        color: '#FFF',
        marginLeft: Spacing.sm,
        marginBottom: 4,
    },
    speakButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(255,255,255,0.2)',
        padding: Spacing.sm,
        borderRadius: BorderRadius.md,
        gap: 8,
    },
    speakButtonText: {
        color: '#FFF',
        fontFamily: Typography.fontFamily.medium,
    },
    tipCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.surface,
        padding: Spacing.md,
        borderRadius: BorderRadius.md,
        marginTop: Spacing.md,
        gap: 12,
        ...Shadows.sm,
    },
    tipCardText: {
        flex: 1,
        fontSize: Typography.sizes.sm,
        color: Colors.textSecondary,
    },
});

