/**
 * SOSPetsScreen.js
 * Emergência para Pets - Veterinários, CIATOX animal, primeiros socorros
 * Vigilaro Care V5 - Nova Arquitetura
 */

import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Linking,
    Vibration,
    Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';

const PETS_KEY = '@perfis';

// Tipos de pet
const TIPOS_PET = [
    { id: 'cachorro', label: 'Cachorro', icon: 'paw', emoji: '🐕' },
    { id: 'gato', label: 'Gato', icon: 'paw-outline', emoji: '🐈' },
    { id: 'ave', label: 'Ave', icon: 'egg', emoji: '🐦' },
    { id: 'outro', label: 'Outro', icon: 'help-circle', emoji: '🐾' },
];

// Emergências comuns para pets
const EMERGENCIAS_PETS = [
    {
        id: 'engasgo',
        titulo: 'Engasgo',
        desc: 'Objeto ou alimento preso',
        icon: 'alert-circle',
        color: '#F44336',
        acao: 'Ver procedimento',
    },
    {
        id: 'envenenamento',
        titulo: 'Envenenamento',
        desc: 'Substância tóxica ingerida',
        icon: 'flask',
        color: '#9C27B0',
        acao: 'Ligar CIATOX',
        telefone: '0800-722-6001',
    },
    {
        id: 'atropelamento',
        titulo: 'Atropelamento',
        desc: 'Trauma por acidente',
        icon: 'car',
        color: '#FF9800',
        acao: 'Primeiros socorros',
    },
    {
        id: 'mordida',
        titulo: 'Mordida/Briga',
        desc: 'Ferimento por outro animal',
        icon: 'paw',
        color: '#E91E63',
        acao: 'Ver procedimento',
    },
    {
        id: 'queda',
        titulo: 'Queda de Altura',
        desc: 'Janela, varanda',
        icon: 'trending-down',
        color: '#2196F3',
        acao: 'Ver procedimento',
    },
    {
        id: 'convulsao',
        titulo: 'Convulsão',
        desc: 'Tremores, espasmos',
        icon: 'pulse',
        color: '#673AB7',
        acao: 'Ver procedimento',
    },
];

// Alimentos tóxicos para pets (destaque)
const ALIMENTOS_TOXICOS = [
    { nome: 'Chocolate', icon: '🍫' },
    { nome: 'Uva/Passa', icon: '🍇' },
    { nome: 'Cebola', icon: '🧅' },
    { nome: 'Alho', icon: '🧄' },
    { nome: 'Abacate', icon: '🥑' },
    { nome: 'Xilitol', icon: '🍬' },
];

export default function SOSPetsScreen({ navigation }) {
    const [petSelecionado, setPetSelecionado] = useState(null);
    const [meusPets, setMeusPets] = useState([]);

    useEffect(() => {
        loadPets();
        Vibration.vibrate(100);
    }, []);

    const loadPets = async () => {
        try {
            const saved = await AsyncStorage.getItem(PETS_KEY);
            if (saved) {
                const perfis = JSON.parse(saved);
                const pets = perfis.filter(p => p.tipo === 'pet');
                setMeusPets(pets);
                if (pets.length === 1) {
                    setPetSelecionado(pets[0]);
                }
            }
        } catch (error) {
            console.error('Error loading pets:', error);
        }
    };

    const ligar = (numero) => {
        Vibration.vibrate(50);
        const phoneNumber = `tel:${numero}`;
        Linking.canOpenURL(phoneNumber)
            .then((supported) => {
                if (supported) {
                    Linking.openURL(phoneNumber);
                } else {
                    Alert.alert('Erro', 'Não foi possível fazer a ligação');
                }
            });
    };

    const handleEmergencia = (emergencia) => {
        if (emergencia.telefone) {
            Alert.alert(
                emergencia.titulo,
                `Em caso de ${emergencia.titulo.toLowerCase()}, ligue imediatamente para o CIATOX.`,
                [
                    { text: 'Cancelar', style: 'cancel' },
                    { text: 'Ligar Agora', onPress: () => ligar(emergencia.telefone) },
                ]
            );
        } else {
            navigation.navigate('EmergenciaPet', { tipo: emergencia.id });
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Header Emergência Pet */}
            <LinearGradient
                colors={['#FF9800', '#F57C00']}
                style={styles.header}
            >
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="close" size={28} color="#FFF" />
                </TouchableOpacity>
                <View style={styles.headerContent}>
                    <Text style={styles.headerEmoji}>🐾</Text>
                    <Text style={styles.headerTitle}>SOS Pets</Text>
                    <Text style={styles.headerSubtitle}>Emergência para animais</Text>
                </View>
            </LinearGradient>

            <ScrollView contentContainerStyle={styles.content}>
                {/* Selecionar Tipo de Pet */}
                {!petSelecionado && (
                    <>
                        <Text style={styles.sectionTitle}>Qual é o seu pet?</Text>
                        <View style={styles.petsGrid}>
                            {TIPOS_PET.map((tipo) => (
                                <TouchableOpacity
                                    key={tipo.id}
                                    style={styles.petTypeCard}
                                    onPress={() => setPetSelecionado({ especie: tipo.id })}
                                >
                                    <Text style={styles.petEmoji}>{tipo.emoji}</Text>
                                    <Text style={styles.petLabel}>{tipo.label}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </>
                )}

                {/* Pet Selecionado */}
                {petSelecionado && (
                    <View style={styles.petAtivo}>
                        <Text style={styles.petAtivoEmoji}>
                            {TIPOS_PET.find(t => t.id === petSelecionado.especie)?.emoji || '🐾'}
                        </Text>
                        <Text style={styles.petAtivoNome}>
                            {petSelecionado.nome || 'Seu Pet'}
                        </Text>
                        <TouchableOpacity onPress={() => setPetSelecionado(null)}>
                            <Text style={styles.trocarPet}>Trocar</Text>
                        </TouchableOpacity>
                    </View>
                )}

                {/* Emergências Comuns */}
                <Text style={styles.sectionTitle}>⚠️ Emergências Comuns</Text>
                <View style={styles.emergenciasGrid}>
                    {EMERGENCIAS_PETS.map((emergencia) => (
                        <TouchableOpacity
                            key={emergencia.id}
                            style={[styles.emergenciaCard, { borderLeftColor: emergencia.color }]}
                            onPress={() => handleEmergencia(emergencia)}
                        >
                            <View style={[styles.emergenciaIcon, { backgroundColor: emergencia.color }]}>
                                <Ionicons name={emergencia.icon} size={20} color="#FFF" />
                            </View>
                            <View style={styles.emergenciaInfo}>
                                <Text style={styles.emergenciaTitulo}>{emergencia.titulo}</Text>
                                <Text style={styles.emergenciaDesc}>{emergencia.desc}</Text>
                            </View>
                            <View style={styles.emergenciaAcao}>
                                <Text style={[styles.emergenciaAcaoText, { color: emergencia.color }]}>
                                    {emergencia.acao}
                                </Text>
                            </View>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* CIATOX Destaque */}
                <TouchableOpacity
                    style={styles.ciatoxCard}
                    onPress={() => ligar('0800-722-6001')}
                >
                    <LinearGradient
                        colors={['#9C27B0', '#7B1FA2']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.ciatoxGradient}
                    >
                        <Ionicons name="call" size={32} color="#FFF" />
                        <View style={styles.ciatoxInfo}>
                            <Text style={styles.ciatoxNumero}>0800-722-6001</Text>
                            <Text style={styles.ciatoxNome}>CIATOX - Centro de Intoxicação</Text>
                            <Text style={styles.ciatoxDesc}>Atende humanos e animais 24h</Text>
                        </View>
                    </LinearGradient>
                </TouchableOpacity>

                {/* Alimentos Tóxicos */}
                <Text style={styles.sectionTitle}>🚫 Alimentos Tóxicos</Text>
                <View style={styles.alimentosGrid}>
                    {ALIMENTOS_TOXICOS.map((alimento, index) => (
                        <View key={index} style={styles.alimentoCard}>
                            <Text style={styles.alimentoEmoji}>{alimento.icon}</Text>
                            <Text style={styles.alimentoNome}>{alimento.nome}</Text>
                        </View>
                    ))}
                </View>
                <TouchableOpacity
                    style={styles.verMaisBtn}
                    onPress={() => navigation.navigate('PlantasToxicas')}
                >
                    <Text style={styles.verMaisText}>Ver lista completa de tóxicos</Text>
                    <Ionicons name="chevron-forward" size={16} color={Colors.primary} />
                </TouchableOpacity>

                {/* Veterinário de Emergência */}
                <Text style={styles.sectionTitle}>🏥 Veterinário 24h</Text>
                <View style={styles.vetCard}>
                    <Ionicons name="medical" size={32} color={Colors.primary} />
                    <View style={styles.vetInfo}>
                        <Text style={styles.vetTitulo}>Encontrar Veterinário</Text>
                        <Text style={styles.vetDesc}>Clínicas 24h próximas a você</Text>
                    </View>
                    <TouchableOpacity
                        style={styles.vetBtn}
                        onPress={() => Linking.openURL('https://www.google.com/maps/search/veterinario+24+horas')}
                    >
                        <Ionicons name="navigate" size={20} color="#FFF" />
                    </TouchableOpacity>
                </View>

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
        padding: Spacing.lg,
        paddingTop: Spacing.md,
    },
    backButton: {
        position: 'absolute',
        top: Spacing.md,
        right: Spacing.lg,
        zIndex: 1,
        padding: 4,
    },
    headerContent: {
        alignItems: 'center',
        paddingTop: Spacing.md,
    },
    headerEmoji: {
        fontSize: 48,
    },
    headerTitle: {
        fontSize: Typography.sizes.xxl,
        fontFamily: Typography.fontFamily.bold,
        color: '#FFF',
        marginTop: Spacing.xs,
    },
    headerSubtitle: {
        fontSize: Typography.sizes.md,
        color: 'rgba(255,255,255,0.9)',
    },
    content: {
        padding: Spacing.lg,
    },
    sectionTitle: {
        fontSize: Typography.sizes.lg,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
        marginBottom: Spacing.md,
        marginTop: Spacing.md,
    },
    petsGrid: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: Spacing.lg,
    },
    petTypeCard: {
        width: '23%',
        aspectRatio: 1,
        borderRadius: BorderRadius.lg,
        backgroundColor: Colors.surface,
        alignItems: 'center',
        justifyContent: 'center',
        ...Shadows.sm,
    },
    petEmoji: {
        fontSize: 32,
        marginBottom: 4,
    },
    petLabel: {
        fontSize: Typography.sizes.xs,
        color: Colors.textPrimary,
    },
    petAtivo: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFF3E0',
        padding: Spacing.md,
        borderRadius: BorderRadius.lg,
        marginBottom: Spacing.md,
    },
    petAtivoEmoji: {
        fontSize: 32,
        marginRight: Spacing.md,
    },
    petAtivoNome: {
        flex: 1,
        fontSize: Typography.sizes.lg,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
    },
    trocarPet: {
        fontSize: Typography.sizes.sm,
        color: Colors.primary,
        fontWeight: '600',
    },
    emergenciasGrid: {
        gap: Spacing.sm,
    },
    emergenciaCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.surface,
        padding: Spacing.md,
        borderRadius: BorderRadius.md,
        borderLeftWidth: 4,
        ...Shadows.sm,
    },
    emergenciaIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emergenciaInfo: {
        flex: 1,
        marginLeft: Spacing.md,
    },
    emergenciaTitulo: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
    },
    emergenciaDesc: {
        fontSize: Typography.sizes.xs,
        color: Colors.textSecondary,
    },
    emergenciaAcao: {
        padding: Spacing.sm,
    },
    emergenciaAcaoText: {
        fontSize: Typography.sizes.xs,
        fontWeight: 'bold',
    },
    ciatoxCard: {
        borderRadius: BorderRadius.xl,
        overflow: 'hidden',
        marginTop: Spacing.lg,
        ...Shadows.md,
    },
    ciatoxGradient: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: Spacing.lg,
    },
    ciatoxInfo: {
        marginLeft: Spacing.md,
    },
    ciatoxNumero: {
        fontSize: Typography.sizes.xl,
        fontFamily: Typography.fontFamily.bold,
        color: '#FFF',
    },
    ciatoxNome: {
        fontSize: Typography.sizes.sm,
        color: 'rgba(255,255,255,0.9)',
    },
    ciatoxDesc: {
        fontSize: Typography.sizes.xs,
        color: 'rgba(255,255,255,0.7)',
    },
    alimentosGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: Spacing.sm,
    },
    alimentoCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFEBEE',
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.sm,
        borderRadius: BorderRadius.round,
    },
    alimentoEmoji: {
        fontSize: 16,
        marginRight: 4,
    },
    alimentoNome: {
        fontSize: Typography.sizes.sm,
        color: '#D32F2F',
        fontWeight: '600',
    },
    verMaisBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: Spacing.md,
    },
    verMaisText: {
        fontSize: Typography.sizes.sm,
        color: Colors.primary,
    },
    vetCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.surface,
        padding: Spacing.lg,
        borderRadius: BorderRadius.lg,
        ...Shadows.sm,
    },
    vetInfo: {
        flex: 1,
        marginLeft: Spacing.md,
    },
    vetTitulo: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
    },
    vetDesc: {
        fontSize: Typography.sizes.sm,
        color: Colors.textSecondary,
    },
    vetBtn: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: Colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
