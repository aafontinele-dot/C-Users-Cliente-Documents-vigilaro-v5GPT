/**
 * LazerFeriasMenuScreen.js
 * Menu intermediário para Lazer e Férias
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
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../../utils/Theme';

const { width } = Dimensions.get('window');

export default function LazerFeriasMenuScreen({ navigation }) {
    const insets = useSafeAreaInsets();

    const menuItems = [
        {
            id: 'lazer',
            titulo: 'Lazer & Diversão',
            subtitulo: 'Praia, Piscina, Parques',
            descricao: 'Segurança em momentos de lazer, camping e atividades ao ar livre.',
            emoji: '🏖️',
            cor: '#E0F7FA', // Cyan 50
            corIcone: '#B2EBF2', // Cyan 100
            tela: 'SegurancaLazer',
        },
        {
            id: 'ferias',
            titulo: 'Férias & Viagem',
            subtitulo: 'Estrada, Hotel, Avião',
            descricao: 'Cuidados na estrada, segurança em hotéis e documentos de viagem.',
            emoji: '✈️',
            cor: '#F3E5F5', // Purple 50
            corIcone: '#E1BEE7', // Purple 100
            tela: 'SegurancaFerias',
        }
    ];

    return (
        <SafeAreaView style={[styles.container, { paddingTop: insets.top }]} edges={['left', 'right']}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                >
                    <Ionicons name="arrow-back" size={24} color={Colors.primary} />
                </TouchableOpacity>
                <View style={styles.headerContent}>
                    <Text style={styles.headerTitle}>Lazer & Férias</Text>
                    <Text style={styles.headerSubtitle}>Diversão com Segurança</Text>
                </View>
            </View>

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={[styles.scrollContent, { paddingBottom: 100 + insets.bottom }]}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.introBox}>
                    <Text style={styles.introText}>
                        Escolha o tipo de atividade para ver as orientações de segurança.
                    </Text>
                </View>

                <View style={styles.grid}>
                    {menuItems.map((item) => (
                        <TouchableOpacity
                            key={item.id}
                            style={[styles.card, { backgroundColor: item.cor }]}
                            onPress={() => navigation.navigate(item.tela)}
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
                            <Ionicons name="chevron-forward" size={24} color={Colors.textSecondary} style={{ opacity: 0.5 }} />
                        </TouchableOpacity>
                    ))}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F5',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 16,
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#E0E0E0',
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 8,
    },
    headerContent: {
        flex: 1,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#212121',
    },
    headerSubtitle: {
        fontSize: 14,
        color: '#757575',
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


