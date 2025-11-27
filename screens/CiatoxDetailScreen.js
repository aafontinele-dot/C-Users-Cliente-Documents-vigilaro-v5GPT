/**
 * CiatoxDetailScreen.js
 * Tela de detalhes para animais peçonhentos e plantas tóxicas.
 * Fonte: CIATOX/PR
 * Vigilaro Care V5
 */

import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Image,
    TouchableOpacity,
    Linking,
    Platform
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';
import { BriefingService } from '../services/BriefingService';
import { CIATOX_REGIONS } from '../data/ciatox_regions';

export default function CiatoxDetailScreen({ route, navigation }) {
    const { item } = route.params;
    const [ciatoxData, setCiatoxData] = useState(CIATOX_REGIONS['DEFAULT']);

    useEffect(() => {
        loadRegion();
    }, []);

    const loadRegion = async () => {
        const briefing = await BriefingService.getBriefing();
        if (briefing && briefing.estado && CIATOX_REGIONS[briefing.estado]) {
            setCiatoxData(CIATOX_REGIONS[briefing.estado]);
        }
    };

    const handleCallCiatox = () => {
        const phoneNumber = ciatoxData.phone;
        if (Platform.OS === 'android') {
            Linking.openURL(`tel:${phoneNumber}`);
        } else {
            Linking.openURL(`telprompt:${phoneNumber}`);
        }
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Header com Imagem */}
            <View style={styles.headerImageContainer}>
                <Image source={item.imagem} style={styles.headerImage} resizeMode="cover" />
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                >
                    <Ionicons name="arrow-back" size={24} color={Colors.white} />
                </TouchableOpacity>
                <View style={styles.headerOverlay} />
                <View style={styles.headerTextContainer}>
                    <Text style={styles.title}>{item.nomePopular}</Text>
                    <Text style={styles.subtitle}>{item.nomeCientifico}</Text>
                </View>
            </View>

            <ScrollView style={styles.content} contentContainerStyle={styles.scrollContent}>

                {/* Descrição */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Identificação</Text>
                    <Text style={styles.text}>{item.descricao}</Text>
                </View>

                {/* Prevenção */}
                {item.prevencao && (
                    <View style={styles.section}>
                        <View style={styles.sectionHeaderRow}>
                            <Ionicons name="shield-checkmark" size={20} color={Colors.primary} />
                            <Text style={[styles.sectionTitle, { color: Colors.primary }]}>Como Prevenir</Text>
                        </View>
                        {Array.isArray(item.prevencao) ? (
                            item.prevencao.map((action, index) => (
                                <View key={index} style={styles.listItem}>
                                    <Ionicons name="ellipse" size={8} color={Colors.primary} style={{ marginTop: 8 }} />
                                    <Text style={styles.listText}>{action}</Text>
                                </View>
                            ))
                        ) : (
                            <Text style={styles.text}>{item.prevencao}</Text>
                        )}
                    </View>
                )}

                {/* Sintomas */}
                <View style={styles.section}>
                    <View style={styles.sectionHeaderRow}>
                        <Ionicons name="warning" size={20} color={Colors.warning} />
                        <Text style={[styles.sectionTitle, { color: Colors.warning }]}>Sintomas</Text>
                    </View>
                    <Text style={styles.text}>{item.sintomas}</Text>
                </View>

                {/* Primeiros Socorros */}
                <View style={[styles.card, styles.firstAidCard]}>
                    <View style={styles.cardHeader}>
                        <Ionicons name="medkit" size={24} color={Colors.success} />
                        <Text style={styles.cardTitle}>O que fazer</Text>
                    </View>
                    {item.primeirosSocorros.map((action, index) => (
                        <View key={index} style={styles.listItem}>
                            <Ionicons name="checkmark-circle" size={18} color={Colors.success} />
                            <Text style={styles.listText}>{action}</Text>
                        </View>
                    ))}
                </View>

                {/* O que NÃO fazer */}
                {item.oQueNaoFazer && (
                    <View style={[styles.card, styles.dontCard]}>
                        <View style={styles.cardHeader}>
                            <Ionicons name="close-circle" size={24} color={Colors.error} />
                            <Text style={[styles.cardTitle, { color: Colors.error }]}>O que NÃO fazer</Text>
                        </View>
                        {item.oQueNaoFazer.map((action, index) => (
                            <View key={index} style={styles.listItem}>
                                <Ionicons name="ban" size={18} color={Colors.error} />
                                <Text style={styles.listText}>{action}</Text>
                            </View>
                        ))}
                    </View>
                )}

                {/* Botão de Emergência */}
                <TouchableOpacity style={styles.emergencyButton} onPress={handleCallCiatox}>
                    <View style={styles.emergencyIconContainer}>
                        <Ionicons name="call" size={24} color={Colors.white} />
                    </View>
                    <View>
                        <Text style={styles.emergencyButtonText}>Ligar para {ciatoxData.name}</Text>
                        <Text style={styles.emergencyButtonSubtext}>{ciatoxData.phone} (24h)</Text>
                    </View>
                </TouchableOpacity>

                <View style={styles.sourceContainer}>
                    <Text style={styles.sourceText}>Fonte: Centro de Informação e Assistência Toxicológica (CIATOX)</Text>
                </View>

                <View style={{ height: 40 }} />
            </ScrollView>
        </SafeAreaView >
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    headerImageContainer: {
        height: 240,
        width: '100%',
        position: 'relative',
    },
    headerImage: {
        width: '100%',
        height: '100%',
    },
    headerOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.3)',
    },
    backButton: {
        position: 'absolute',
        top: Spacing.md,
        left: Spacing.md,
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 10,
    },
    headerTextContainer: {
        position: 'absolute',
        bottom: Spacing.lg,
        left: Spacing.lg,
        right: Spacing.lg,
    },
    title: {
        fontSize: Typography.sizes.xl,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.white,
        textShadowColor: 'rgba(0, 0, 0, 0.75)',
        textShadowOffset: { width: -1, height: 1 },
        textShadowRadius: 10,
    },
    subtitle: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.medium,
        color: Colors.white,
        fontStyle: 'italic',
        opacity: 0.9,
    },
    content: {
        flex: 1,
        marginTop: -20, // Overlap header
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        backgroundColor: Colors.background,
    },
    scrollContent: {
        padding: Spacing.lg,
    },
    section: {
        marginBottom: Spacing.lg,
    },
    sectionHeaderRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: Spacing.sm,
    },
    sectionTitle: {
        fontSize: Typography.sizes.lg,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
        marginBottom: Spacing.xs,
    },
    text: {
        fontSize: Typography.sizes.md,
        color: Colors.textSecondary,
        lineHeight: 24,
        fontFamily: Typography.fontFamily.regular,
    },
    card: {
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.lg,
        padding: Spacing.md,
        marginBottom: Spacing.lg,
        ...Shadows.sm,
    },
    firstAidCard: {
        borderLeftWidth: 4,
        borderLeftColor: Colors.success,
    },
    dontCard: {
        borderLeftWidth: 4,
        borderLeftColor: Colors.error,
        backgroundColor: '#FFF5F5',
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        marginBottom: Spacing.md,
    },
    cardTitle: {
        fontSize: Typography.sizes.lg,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.success,
    },
    listItem: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 10,
        gap: 10,
    },
    listText: {
        flex: 1,
        fontSize: Typography.sizes.md,
        color: Colors.textPrimary,
        lineHeight: 22,
    },
    emergencyButton: {
        flexDirection: 'row',
        backgroundColor: Colors.error,
        borderRadius: BorderRadius.lg,
        padding: Spacing.md,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 16,
        ...Shadows.md,
        marginTop: Spacing.sm,
    },
    emergencyIconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    emergencyButtonText: {
        fontSize: Typography.sizes.lg,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.white,
    },
    emergencyButtonSubtext: {
        fontSize: Typography.sizes.sm,
        color: Colors.white,
        opacity: 0.9,
    },
    sourceContainer: {
        marginTop: Spacing.lg,
        alignItems: 'center',
    },
    sourceText: {
        fontSize: 10,
        color: Colors.textTertiary,
        textAlign: 'center',
    },
});
