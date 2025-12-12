/**
 * GestanteMenuScreen.js
 * Menu intermediário para Maternidade (Gestação e Recém-nascido)
 * Vigilaro Care V5
 */

import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Dimensions,
    StatusBar,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../../utils/Theme';
import { GESTACAO_DADOS, CHECKLIST_MATERNIDADE } from '../../data/gestantes_data';
import { RISCOS_RECEM_NASCIDO, CHECKLIST_RECEM_NASCIDO } from '../../data/seguranca_recem_nascido';

const { width } = Dimensions.get('window');

export default function GestanteMenuScreen({ navigation }) {
    const insets = useSafeAreaInsets();

    // Helper to flatten risks for Gestante
    const getGestanteRisks = () => {
        const allRisks = [];
        if (GESTACAO_DADOS && GESTACAO_DADOS.fases) {
            GESTACAO_DADOS.fases.forEach(fase => {
                if (fase.risks) {
                    fase.risks.forEach(risk => {
                        allRisks.push({
                            id: `${fase.id}-${risk.tipo}`,
                            titulo: `${risk.tipo} (${fase.nome})`,
                            descricao: risk.descricao,
                            prevencao: risk.prevencoes ? risk.prevencoes[0] : '',
                            icone: risk.icone === '⚠️' ? 'alert-circle' : 'warning',
                            cor: risk.cor
                        });
                    });
                }
            });
        }
        return allRisks.slice(0, 8);
    };

    // Helper to flatten checklist for Gestante
    const getGestanteChecklist = () => {
        const checklistItems = [];
        if (CHECKLIST_MATERNIDADE && CHECKLIST_MATERNIDADE.categorias) {
            CHECKLIST_MATERNIDADE.categorias.forEach(cat => {
                cat.itens.forEach((item, index) => {
                    checklistItems.push({
                        id: `${cat.categoria}-${index}`,
                        text: `${item} (${cat.categoria})`
                    });
                });
            });
        }
        return checklistItems;
    };

    const menuItems = [
        {
            id: 'gestacao',
            titulo: 'Prepare-se para a chegada',
            subtitulo: 'Gestação & Maternidade',
            descricao: 'Guia completo por trimestres, mala da maternidade e preparação do ninho.',
            emoji: '🤰',
            cor: '#F3E5F5', // Purple 50
            corIcone: '#E1BEE7', // Purple 100
            tela: 'AgeGroupDetail',
            params: {
                group: {
                    title: 'Gestação',
                    subtitle: 'Doce Espera',
                    description: 'Acompanhe cada fase da sua gestação com segurança.',
                    color: '#E1BEE7',
                    icon: 'woman',
                    risks: getGestanteRisks(),
                    checklist: getGestanteChecklist()
                }
            }
        },
        {
            id: 'recem-nascido',
            titulo: 'Recém-nascido',
            subtitulo: '0 a 3 meses',
            descricao: 'Cuidados essenciais, sono seguro, banho e prevenção de acidentes.',
            emoji: '👶',
            cor: '#E0F7FA', // Cyan 50
            corIcone: '#B2EBF2', // Cyan 100
            tela: 'AgeGroupDetail',
            params: {
                group: {
                    title: 'Recém-nascido',
                    subtitle: 'Primeiros Cuidados',
                    description: 'Guia de segurança para os primeiros meses de vida.',
                    color: '#B2EBF2',
                    icon: 'happy',
                    risks: RISCOS_RECEM_NASCIDO,
                    checklist: CHECKLIST_RECEM_NASCIDO
                }
            }
        }
    ];

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />

            {/* Header com Gradiente */}
            <LinearGradient
                colors={['#EC407A', '#F48FB1']}
                style={styles.header}
            >
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#FFF" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Maternidade</Text>
                <Text style={styles.headerSubtitle}>Jornada de Cuidado</Text>
            </LinearGradient>

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={[styles.scrollContent, { paddingBottom: 100 + insets.bottom }]}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.introBox}>
                    <Text style={styles.introText}>
                        Selecione a fase para ver orientações específicas de segurança e cuidados.
                    </Text>
                </View>

                <View style={styles.grid}>
                    {menuItems.map((item) => (
                        <TouchableOpacity
                            key={item.id}
                            style={[styles.card, { backgroundColor: item.cor }]}
                            onPress={() => navigation.navigate(item.tela, item.params)}
                            activeOpacity={0.8}
                        >
                            <View style={[styles.iconContainer, { backgroundColor: item.corIcone }]}>
                                <Text style={styles.cardEmoji}>{item.emoji}</Text>
                            </View>
                            <View style={styles.cardContent}>
                                <Text style={styles.cardTitulo}>{item.titulo}</Text>
                                <Text style={styles.cardSubtitulo}>{item.subtitulo}</Text>
                                <Text style={styles.cardDescricao}>{item.descricao}</Text>
                            </View>

                        </TouchableOpacity>
                    ))}
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F5',
    },
    header: {
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.xl,
        paddingTop: 60,
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
        ...Shadows.md,
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        marginBottom: Spacing.md,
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
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        padding: 16,
    },
    introBox: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
    },
    introText: {
        fontSize: 14,
        color: '#424242',
        textAlign: 'center',
    },
    grid: {
        gap: 16,
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 16,
        padding: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    iconContainer: {
        width: 56,
        height: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    cardEmoji: {
        fontSize: 28,
    },
    cardContent: {
        flex: 1,
    },
    cardTitulo: {
        fontSize: 18,
        fontWeight: '700',
        color: '#212121',
        marginBottom: 4,
    },
    cardSubtitulo: {
        fontSize: 14,
        fontWeight: '600',
        color: '#757575',
        marginBottom: 4,
    },
    cardDescricao: {
        fontSize: 12,
        color: '#616161',
        lineHeight: 16,
    },
});


