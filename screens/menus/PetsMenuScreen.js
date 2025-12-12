/**
 * PetsMenuScreen.js
 * Menu de Segurança para Pets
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
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Shadows, BorderRadius } from '../../utils/Theme';
import { PET_SAFETY_CONTENT } from '../../data/pet_safety_content';

export default function PetsMenuScreen({ navigation }) {
    const insets = useSafeAreaInsets();

    const items = [
        {
            id: 'prenhez',
            titulo: 'Prenhêz e Ninhadas',
            subtitulo: 'Gestação e Parto',
            descricao: 'Cuidados especiais para a mamãe e os filhotes.',
            emoji: '🐾',
            cor: '#F3E5F5',
            corIcone: '#E1BEE7',
            tela: 'PetPregnancy', // Links to existing screen
        },
        {
            id: 'filhotes',
            titulo: PET_SAFETY_CONTENT['filhotes'].title,
            subtitulo: '0 a 12 meses',
            descricao: PET_SAFETY_CONTENT['filhotes'].description,
            emoji: '🐶',
            cor: '#E3F2FD',
            corIcone: '#90CAF9',
            tela: 'AgeGroupDetail', // Reusing generic detail screen
            risks: PET_SAFETY_CONTENT['filhotes'].risks,
            checklist: PET_SAFETY_CONTENT['filhotes'].checklist
        },
        {
            id: 'adultos',
            titulo: PET_SAFETY_CONTENT['adultos'].title,
            subtitulo: 'Vida Adulta',
            descricao: PET_SAFETY_CONTENT['adultos'].description,
            emoji: '🐕',
            cor: '#E8F5E9',
            corIcone: '#A5D6A7',
            tela: 'AgeGroupDetail',
            risks: PET_SAFETY_CONTENT['adultos'].risks,
            checklist: PET_SAFETY_CONTENT['adultos'].checklist
        }
    ];

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor={Colors.secondary} />

            {/* Header com Gradiente */}
            <LinearGradient
                colors={[Colors.secondary, '#FFB74D']}
                style={styles.header}
            >
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#FFF" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Segurança Pet</Text>
                <Text style={styles.headerSubtitle}>Proteção para seu melhor amigo</Text>
            </LinearGradient>

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={[styles.scrollContent, { paddingBottom: 100 + insets.bottom }]}
                showsVerticalScrollIndicator={false}
            >
                {/* Info */}
                <View style={styles.infoBox}>
                    <Text style={styles.infoText}>
                        Nossos pets são curiosos e dependem de nós para ficarem seguros. Escolha uma categoria abaixo.
                    </Text>
                </View>

                {/* Grid de cards */}
                <View style={styles.grid}>
                    {items.map((item) => (
                        <TouchableOpacity
                            key={item.id}
                            style={[styles.card, { backgroundColor: item.cor }]}
                            onPress={() => navigation.navigate(item.tela, item.tela === 'AgeGroupDetail' ? {
                                group: {
                                    title: item.titulo,
                                    subtitle: item.subtitulo,
                                    description: item.descricao,
                                    color: item.corIcone,
                                    icon: 'paw',
                                    risks: item.risks,
                                    checklist: item.checklist
                                }
                            } : undefined)}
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


