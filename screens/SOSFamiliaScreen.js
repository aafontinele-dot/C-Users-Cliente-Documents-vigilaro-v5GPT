/**
 * SOSFamiliaScreen.js
 * Emergência para Família - Acesso rápido a contatos e primeiros socorros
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
import * as Location from 'expo-location';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';

const CONTATOS_KEY = '@contatos_emergencia';

// Contatos oficiais de emergência
const CONTATOS_OFICIAIS = [
    { id: 'samu', numero: '192', nome: 'SAMU', desc: 'Urgência médica', icon: 'medical', color: '#F44336' },
    { id: 'bombeiros', numero: '193', nome: 'Bombeiros', desc: 'Incêndio, resgate', icon: 'flame', color: '#FF5722' },
    { id: 'policia', numero: '190', nome: 'Polícia', desc: 'Segurança', icon: 'shield', color: '#2196F3' },
    { id: 'ciatox', numero: '0800-722-6001', nome: 'CIATOX', desc: 'Intoxicação', icon: 'flask', color: '#9C27B0' },
];

// Primeiros socorros rápidos
const PRIMEIROS_SOCORROS = [
    { id: 'engasgo', titulo: 'Engasgo', icon: 'restaurant', color: '#F44336', route: 'PrimeirosSocorros' },
    { id: 'queimadura', titulo: 'Queimadura', icon: 'flame', color: '#FF9800', route: 'PrimeirosSocorros' },
    { id: 'corte', titulo: 'Corte/Sangramento', icon: 'water', color: '#E91E63', route: 'PrimeirosSocorros' },
    { id: 'queda', titulo: 'Queda', icon: 'trending-down', color: '#9C27B0', route: 'PrimeirosSocorros' },
    { id: 'choque', titulo: 'Choque Elétrico', icon: 'flash', color: '#FFC107', route: 'PrimeirosSocorros' },
    { id: 'afogamento', titulo: 'Afogamento', icon: 'water', color: '#2196F3', route: 'PrimeirosSocorros' },
];

export default function SOSFamiliaScreen({ navigation }) {
    const [contatosPessoais, setContatosPessoais] = useState([]);
    const [compartilharLocalizacao, setCompartilharLocalizacao] = useState(false);
    const [localizacao, setLocalizacao] = useState(null);

    useEffect(() => {
        loadContatos();
        Vibration.vibrate(100); // Vibração de entrada
    }, []);

    const loadContatos = async () => {
        try {
            const saved = await AsyncStorage.getItem(CONTATOS_KEY);
            if (saved) {
                setContatosPessoais(JSON.parse(saved));
            }
        } catch (error) {
            console.error('Error loading contacts:', error);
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

    const compartilharLocal = async () => {
        try {
            const { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                Alert.alert('Permissão negada', 'Precisamos da localização para compartilhar');
                return;
            }

            const location = await Location.getCurrentPositionAsync({});
            setLocalizacao(location);
            setCompartilharLocalizacao(true);

            // Aqui você poderia enviar para contatos via SMS
            const { latitude, longitude } = location.coords;
            const mapsUrl = `https://maps.google.com/?q=${latitude},${longitude}`;
            Alert.alert(
                'Localização Obtida',
                `Coordenadas: ${latitude.toFixed(5)}, ${longitude.toFixed(5)}`,
                [
                    { text: 'Copiar Link', onPress: () => Linking.openURL(mapsUrl) },
                    { text: 'OK' },
                ]
            );
        } catch (error) {
            Alert.alert('Erro', 'Não foi possível obter localização');
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Header Emergência */}
            <LinearGradient
                colors={['#D32F2F', '#F44336']}
                style={styles.header}
            >
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="close" size={28} color="#FFF" />
                </TouchableOpacity>
                <View style={styles.headerContent}>
                    <Ionicons name="warning" size={32} color="#FFF" />
                    <Text style={styles.headerTitle}>🆘 SOS Família</Text>
                    <Text style={styles.headerSubtitle}>Emergência para pessoas</Text>
                </View>
            </LinearGradient>

            <ScrollView contentContainerStyle={styles.content}>
                {/* Contatos Oficiais */}
                <Text style={styles.sectionTitle}>📞 Contatos de Emergência</Text>
                <View style={styles.contatosGrid}>
                    {CONTATOS_OFICIAIS.map((contato) => (
                        <TouchableOpacity
                            key={contato.id}
                            style={[styles.contatoCard, { borderColor: contato.color }]}
                            onPress={() => ligar(contato.numero)}
                            activeOpacity={0.7}
                        >
                            <View style={[styles.contatoIcon, { backgroundColor: contato.color }]}>
                                <Ionicons name={contato.icon} size={24} color="#FFF" />
                            </View>
                            <Text style={styles.contatoNumero}>{contato.numero}</Text>
                            <Text style={styles.contatoNome}>{contato.nome}</Text>
                            <Text style={styles.contatoDesc}>{contato.desc}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Meus Contatos */}
                {contatosPessoais.length > 0 && (
                    <>
                        <Text style={styles.sectionTitle}>👨‍👩‍👧 Meus Contatos</Text>
                        {contatosPessoais.slice(0, 3).map((contato, index) => (
                            <TouchableOpacity
                                key={index}
                                style={styles.contatoPessoalCard}
                                onPress={() => ligar(contato.telefone || contato.numero)}
                            >
                                <View style={styles.contatoPessoalAvatar}>
                                    <Ionicons name="person" size={24} color={Colors.primary} />
                                </View>
                                <View style={styles.contatoPessoalInfo}>
                                    <Text style={styles.contatoPessoalNome}>{contato.nome}</Text>
                                    <Text style={styles.contatoPessoalRelacao}>{contato.relacao || 'Contato'}</Text>
                                </View>
                                <TouchableOpacity
                                    style={styles.ligarBtn}
                                    onPress={() => ligar(contato.telefone || contato.numero)}
                                >
                                    <Ionicons name="call" size={20} color="#FFF" />
                                </TouchableOpacity>
                            </TouchableOpacity>
                        ))}
                    </>
                )}

                {/* Link para adicionar contatos */}
                <TouchableOpacity
                    style={styles.addContatoBtn}
                    onPress={() => navigation.navigate('UrgentContacts')}
                >
                    <Ionicons name="add-circle-outline" size={20} color={Colors.primary} />
                    <Text style={styles.addContatoText}>Gerenciar Contatos de Emergência</Text>
                </TouchableOpacity>

                {/* Primeiros Socorros Rápidos */}
                <Text style={styles.sectionTitle}>🩹 Primeiros Socorros</Text>
                <View style={styles.socorrosGrid}>
                    {PRIMEIROS_SOCORROS.map((item) => (
                        <TouchableOpacity
                            key={item.id}
                            style={styles.socorroCard}
                            onPress={() => navigation.navigate(item.route, { tipo: item.id })}
                        >
                            <View style={[styles.socorroIcon, { backgroundColor: item.color }]}>
                                <Ionicons name={item.icon} size={20} color="#FFF" />
                            </View>
                            <Text style={styles.socorroTitulo}>{item.titulo}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Compartilhar Localização */}
                <TouchableOpacity
                    style={[styles.localizacaoBtn, compartilharLocalizacao && styles.localizacaoBtnActive]}
                    onPress={compartilharLocal}
                >
                    <Ionicons
                        name={compartilharLocalizacao ? "location" : "location-outline"}
                        size={24}
                        color={compartilharLocalizacao ? "#FFF" : Colors.primary}
                    />
                    <Text style={[styles.localizacaoText, compartilharLocalizacao && { color: '#FFF' }]}>
                        {compartilharLocalizacao ? 'Localização Compartilhada' : 'Compartilhar Minha Localização'}
                    </Text>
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
    headerTitle: {
        fontSize: Typography.sizes.xxl,
        fontFamily: Typography.fontFamily.bold,
        color: '#FFF',
        marginTop: Spacing.sm,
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
    contatosGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: Spacing.sm,
    },
    contatoCard: {
        width: '48%',
        padding: Spacing.md,
        borderRadius: BorderRadius.lg,
        backgroundColor: Colors.surface,
        alignItems: 'center',
        borderWidth: 2,
        ...Shadows.sm,
    },
    contatoIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: Spacing.sm,
    },
    contatoNumero: {
        fontSize: Typography.sizes.xl,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
    },
    contatoNome: {
        fontSize: Typography.sizes.sm,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
    },
    contatoDesc: {
        fontSize: Typography.sizes.xs,
        color: Colors.textSecondary,
    },
    contatoPessoalCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.surface,
        padding: Spacing.md,
        borderRadius: BorderRadius.md,
        marginBottom: Spacing.sm,
        ...Shadows.sm,
    },
    contatoPessoalAvatar: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#E3F2FD',
        justifyContent: 'center',
        alignItems: 'center',
    },
    contatoPessoalInfo: {
        flex: 1,
        marginLeft: Spacing.md,
    },
    contatoPessoalNome: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
    },
    contatoPessoalRelacao: {
        fontSize: Typography.sizes.sm,
        color: Colors.textSecondary,
    },
    ligarBtn: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#4CAF50',
        justifyContent: 'center',
        alignItems: 'center',
    },
    addContatoBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: Spacing.md,
        marginTop: Spacing.sm,
    },
    addContatoText: {
        fontSize: Typography.sizes.sm,
        color: Colors.primary,
        marginLeft: Spacing.xs,
    },
    socorrosGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: Spacing.sm,
    },
    socorroCard: {
        width: '31%',
        padding: Spacing.md,
        borderRadius: BorderRadius.md,
        backgroundColor: Colors.surface,
        alignItems: 'center',
        ...Shadows.sm,
    },
    socorroIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: Spacing.xs,
    },
    socorroTitulo: {
        fontSize: Typography.sizes.xs,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
        textAlign: 'center',
    },
    localizacaoBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: Spacing.md,
        borderRadius: BorderRadius.lg,
        borderWidth: 2,
        borderColor: Colors.primary,
        marginTop: Spacing.lg,
    },
    localizacaoBtnActive: {
        backgroundColor: Colors.primary,
        borderColor: Colors.primary,
    },
    localizacaoText: {
        fontSize: Typography.sizes.md,
        color: Colors.primary,
        fontWeight: '600',
        marginLeft: Spacing.sm,
    },
});
