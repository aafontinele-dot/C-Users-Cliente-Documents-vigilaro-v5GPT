/**
 * SegurancaIdadeMenu.js
 * Menu principal de Segurança por Idade
 * Vigilaro Care V5
 */

import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    StatusBar,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { RISCOS_RECEM_NASCIDO, CHECKLIST_RECEM_NASCIDO } from '../../data/seguranca_recem_nascido';
import { GESTACAO_DADOS, CHECKLIST_MATERNIDADE } from '../../data/gestantes_data';

import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Shadows, BorderRadius } from '../../utils/Theme';

export default function SegurancaIdadeMenu({ navigation }) {
    const insets = useSafeAreaInsets();

    // Import E-book content
    const { EBOOK_CONTENT } = require('../../data/ebook_age_content');

    // Helper to map EBOOK_CONTENT to items array
    const items = [
        {
            id: 'bebes-0-6',
            titulo: EBOOK_CONTENT['bebes-0-6'].title,
            subtitulo: '0 a 6 meses',
            descricao: 'Riscos de asfixia, quedas e queimaduras.',
            emoji: '👶',
            cor: '#E3F2FD',
            corIcone: '#90CAF9',
            tela: 'AgeGroupDetail',
            risks: EBOOK_CONTENT['bebes-0-6'].risks,
            checklist: EBOOK_CONTENT['bebes-0-6'].checklist
        },
        {
            id: 'bebes-7-12',
            titulo: EBOOK_CONTENT['bebes-7-12'].title,
            subtitulo: '7 a 12 meses',
            descricao: 'Engatinhar, cozinha e primeiros passos.',
            emoji: '🧸',
            cor: '#FFF3E0',
            corIcone: '#FFE0B2',
            tela: 'AgeGroupDetail',
            risks: EBOOK_CONTENT['bebes-7-12'].risks,
            checklist: EBOOK_CONTENT['bebes-7-12'].checklist
        },
        {
            id: 'criancas-1-3',
            titulo: EBOOK_CONTENT['criancas-1-3'].title,
            subtitulo: '1 a 3 anos',
            descricao: 'Curiosidade, portas e ingestão de objetos.',
            emoji: '🦆',
            cor: '#E8F5E9',
            corIcone: '#C8E6C9',
            tela: 'AgeGroupDetail',
            risks: EBOOK_CONTENT['criancas-1-3'].risks,
            checklist: EBOOK_CONTENT['criancas-1-3'].checklist
        },
        {
            id: 'criancas-3-5',
            titulo: EBOOK_CONTENT['criancas-3-5'].title,
            subtitulo: '3 a 5 anos',
            descricao: 'Exploração, bicicletas e comportamento.',
            emoji: '🚲',
            cor: '#F3E5F5',
            corIcone: '#E1BEE7',
            tela: 'AgeGroupDetail',
            risks: EBOOK_CONTENT['criancas-3-5'].risks,
            checklist: EBOOK_CONTENT['criancas-3-5'].checklist
        },
        {
            id: 'criancas-6-14',
            titulo: EBOOK_CONTENT['criancas-6-14'].title,
            subtitulo: '6 a 14 anos',
            descricao: 'Energia, autonomia e responsabilidade.',
            emoji: '🎒',
            cor: '#E0F7FA',
            corIcone: '#B2EBF2',
            tela: 'AgeGroupDetail',
            risks: EBOOK_CONTENT['criancas-6-14'].risks,
            checklist: EBOOK_CONTENT['criancas-6-14'].checklist
        },
        {
            id: 'dicas-ouro',
            titulo: EBOOK_CONTENT['dicas-ouro'].title,
            subtitulo: 'Prevenção Geral',
            descricao: 'Segurança estrutural e cuidados essenciais.',
            emoji: '⭐',
            cor: '#FFFDE7',
            corIcone: '#FFF59D',
            tela: 'AgeGroupDetail',
            risks: EBOOK_CONTENT['dicas-ouro'].risks,
            checklist: EBOOK_CONTENT['dicas-ouro'].checklist
        },
        {
            id: 'brinquedos',
            titulo: EBOOK_CONTENT['brinquedos'].title,
            subtitulo: 'Segurança',
            descricao: 'Escolha, manutenção e riscos de brinquedos.',
            emoji: '🎮',
            cor: '#FFEBEE',
            corIcone: '#FFCDD2',
            tela: 'AgeGroupDetail',
            risks: EBOOK_CONTENT['brinquedos'].risks,
            checklist: EBOOK_CONTENT['brinquedos'].checklist
        },
        {
            id: 'adolescentes',
            titulo: EBOOK_CONTENT['adolescentes'].title,
            subtitulo: 'Adolescência',
            descricao: 'Comportamento, trânsito e diálogo.',
            emoji: '🎧',
            cor: '#EDE7F6',
            corIcone: '#D1C4E9',
            tela: 'AgeGroupDetail',
            risks: EBOOK_CONTENT['adolescentes'].risks,
            checklist: EBOOK_CONTENT['adolescentes'].checklist
        },
        {
            id: 'adultos',
            titulo: EBOOK_CONTENT['adultos'].title,
            subtitulo: 'Vida Adulta',
            descricao: 'Prevenção no dia a dia e manutenção.',
            emoji: '💼',
            cor: '#ECEFF1',
            corIcone: '#CFD8DC',
            tela: 'AgeGroupDetail',
            risks: EBOOK_CONTENT['adultos'].risks,
            checklist: EBOOK_CONTENT['adultos'].checklist
        },

        {
            id: 'idosos',
            titulo: EBOOK_CONTENT['idosos'].title,
            subtitulo: 'Melhor Idade',
            descricao: 'Prevenção de quedas e casa segura.',
            emoji: '👓',
            cor: '#FFF8E1',
            corIcone: '#FFECB3',
            tela: 'AgeGroupDetail',
            risks: EBOOK_CONTENT['idosos'].risks,
            checklist: EBOOK_CONTENT['idosos'].checklist
        }
    ];

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />

            {/* Header com Gradiente */}
            <LinearGradient
                colors={['#29B6F6', '#4FC3F7']}
                style={styles.header}
            >
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#FFF" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Fases da Vida</Text>
                <Text style={styles.headerSubtitle}>Jornada de Cuidado</Text>
            </LinearGradient>

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={[styles.scrollContent, { paddingBottom: 100 + insets.bottom }]}
                showsVerticalScrollIndicator={false}
            >
                {/* Info */}
                <View style={styles.infoBox}>
                    <Text style={styles.infoText}>
                        Cada fase da vida exige cuidados específicos. Selecione a fase atual do seu filho para ver riscos e checklist.
                    </Text>
                </View>

                {/* Grid de cards */}
                <View style={styles.grid}>
                    {items.map((item) => (
                        <TouchableOpacity
                            key={item.id}
                            style={[styles.card, { backgroundColor: item.cor }]}
                            onPress={() => navigation.navigate(item.tela, {
                                group: {
                                    title: item.titulo,
                                    subtitle: item.subtitulo,
                                    description: item.descricao,
                                    color: item.corIcone, // Using icon color for main theme
                                    icon: 'happy', // Generic icon, can be customized per item if needed
                                    risks: item.risks,
                                    checklist: item.checklist
                                }
                            })}
                            activeOpacity={0.7}
                        >
                            <View style={[styles.iconContainer, { backgroundColor: item.corIcone }]}>
                                <Text style={styles.cardEmoji}>{item.emoji}</Text>
                            </View>
                            <Text style={styles.cardTitulo}>{item.titulo}</Text>
                            <Text style={styles.cardSubtitulo}>{item.subtitulo}</Text>
                            <Text style={styles.cardDescricao}>{item.descricao}</Text>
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
        paddingBottom: 120,
    },
    infoBox: {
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
    infoText: {
        fontSize: 14,
        color: '#424242',
        lineHeight: 20,
        textAlign: 'center',
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    card: {
        width: '48%',
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        minHeight: 180,
    },
    iconContainer: {
        width: 56,
        height: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
    },
    cardEmoji: {
        fontSize: 28,
    },
    cardTitulo: {
        fontSize: 16,
        fontWeight: '600',
        color: '#212121',
        marginBottom: 4,
    },
    cardSubtitulo: {
        fontSize: 12,
        color: '#757575',
        marginBottom: 8,
        fontWeight: '500',
    },
    cardDescricao: {
        fontSize: 11,
        color: '#9E9E9E',
        lineHeight: 14,
    },
});


