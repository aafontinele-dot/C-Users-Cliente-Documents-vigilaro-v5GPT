/**
 * EmergenciaModernoScreen.js
 * Tela de Emergência "Red Mode" com foco total em ação rápida.
 * Vigilaro Care V5
 */

import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    StatusBar,
    Linking,
    Alert,
    Platform
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';

export default function EmergenciaModernoScreen({ navigation }) {
    const [customContacts, setCustomContacts] = useState([]);
    const [activeTab, setActiveTab] = useState('humanos'); // 'humanos' | 'pets'

    useEffect(() => {
        loadContacts();
    }, []);

    const loadContacts = async () => {
        try {
            const json = await AsyncStorage.getItem("@emergency_contacts");
            if (json) setCustomContacts(JSON.parse(json));
        } catch (e) {
            console.error("Erro ao carregar contatos", e);
        }
    };

    const handleCall = (number) => {
        Linking.openURL(`tel:${number}`);
    };

    const handleOpenMap = () => {
        const query = activeTab === 'humanos' ? 'hospital emergencia' : 'veterinario 24h';
        const url = Platform.OS === 'ios'
            ? `http://maps.apple.com/?q=${query}`
            : `https://www.google.com/maps/search/?api=1&query=${query}`;
        Linking.openURL(url);
    };

    const renderContactCard = (name, role, number, icon = "person", isOfficial = false) => (
        <View style={styles.card}>
            <View style={styles.avatarContainer}>
                {isOfficial ? (
                    <Ionicons name="medical" size={32} color={Colors.error} />
                ) : (
                    <ImagePlaceholder name={name} />
                )}
            </View>

            <View style={styles.cardContent}>
                <Text style={styles.contactName}>{name}</Text>
                <Text style={styles.contactRole}>{role}</Text>
                <Text style={styles.contactNumber}>{number}</Text>
            </View>

            <TouchableOpacity style={styles.callButton} onPress={() => handleCall(number)}>
                <Ionicons name="call" size={24} color={Colors.success} />
            </TouchableOpacity>
        </View>
    );

    const ImagePlaceholder = ({ name }) => (
        <View style={styles.imagePlaceholder}>
            <Text style={styles.initials}>{name.charAt(0)}</Text>
        </View>
    );

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#7F1D1D" />
            <SafeAreaView style={{ flex: 1 }}>

                {/* Header */}
                <View style={styles.header}>
                    <Ionicons name="medical" size={32} color="rgba(255,255,255,0.5)" />
                    <TouchableOpacity style={styles.exitButton} onPress={() => navigation.goBack()}>
                        <Ionicons name="home" size={16} color="#FFF" />
                        <Text style={styles.exitText}>Sair do Modo Emergência</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.titleContainer}>
                    <Text style={styles.title}>MODO DE</Text>
                    <Text style={styles.title}>EMERGÊNCIA</Text>
                    <Text style={styles.title}>ATIVO</Text>
                </View>

                <View style={styles.sheetContainer}>
                    <View style={styles.sheetHandle} />
                    <Text style={styles.sheetTitle}>Contatos de Emergência</Text>

                    {/* Context Toggle */}
                    <View style={styles.toggleContainer}>
                        <TouchableOpacity
                            style={[styles.toggleButton, activeTab === 'humanos' && styles.toggleActive]}
                            onPress={() => setActiveTab('humanos')}
                        >
                            <Ionicons name="person" size={16} color={activeTab === 'humanos' ? '#FFF' : Colors.textSecondary} />
                            <Text style={[styles.toggleText, activeTab === 'humanos' && styles.toggleTextActive]}>Pessoas</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.toggleButton, activeTab === 'pets' && styles.toggleActive]}
                            onPress={() => setActiveTab('pets')}
                        >
                            <Ionicons name="paw" size={16} color={activeTab === 'pets' ? '#FFF' : Colors.textSecondary} />
                            <Text style={[styles.toggleText, activeTab === 'pets' && styles.toggleTextActive]}>Pets</Text>
                        </TouchableOpacity>
                    </View>

                    <ScrollView contentContainerStyle={styles.listContent} showsVerticalScrollIndicator={false}>

                        {/* Botão Localizar Ajuda */}
                        <TouchableOpacity style={styles.mapButton} onPress={handleOpenMap}>
                            <View style={styles.mapIconContainer}>
                                <Ionicons name="map" size={24} color={Colors.primary} />
                            </View>
                            <View style={{ flex: 1 }}>
                                <Text style={styles.mapTitle}>
                                    {activeTab === 'humanos' ? 'Localizar Hospital Próximo' : 'Localizar Veterinário 24h'}
                                </Text>
                                <Text style={styles.mapSubtitle}>Abrir no Google Maps</Text>
                            </View>
                            <Ionicons name="chevron-forward" size={24} color={Colors.textTertiary} />
                        </TouchableOpacity>

                        <Text style={styles.sectionLabel}>Serviços Oficiais</Text>
                        {/* Oficiais */}
                        {renderContactCard("SAMU", "Serviço de Urgência", "192", "medical", true)}
                        {renderContactCard("Bombeiros", "Resgate e Incêndio", "193", "flame", true)}
                        {renderContactCard("Polícia", "Emergência Policial", "190", "shield", true)}

                        <Text style={[styles.sectionLabel, { marginTop: Spacing.lg }]}>Meus Contatos</Text>
                        {/* Personalizados */}
                        {customContacts.map((contact) => (
                            <View key={contact.id}>
                                {renderContactCard(contact.name, "Contato Pessoal", contact.phone)}
                            </View>
                        ))}

                        <TouchableOpacity
                            style={styles.manageButton}
                            onPress={() => navigation.navigate('EmergenciaConfig')}
                        >
                            <Text style={styles.manageText}>Gerenciar Contatos (Configurações)</Text>
                        </TouchableOpacity>

                    </ScrollView>
                </View>

            </SafeAreaView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#7F1D1D', // Dark Red
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: Spacing.lg,
        paddingTop: Spacing.md,
    },
    exitButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.3)',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: BorderRadius.md,
        gap: 8,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
    },
    exitText: {
        color: '#FFF',
        fontFamily: Typography.fontFamily.bold,
        fontSize: 12,
    },
    titleContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 40,
    },
    title: {
        fontSize: 32,
        fontFamily: Typography.fontFamily.black, // Extra Bold
        color: 'rgba(255,255,255,0.9)',
        textAlign: 'center',
        lineHeight: 36,
        letterSpacing: 1,
    },
    sheetContainer: {
        flex: 1,
        backgroundColor: '#F3F4F6', // Light Gray
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        paddingTop: Spacing.lg,
        paddingHorizontal: Spacing.lg,
    },
    sheetHandle: {
        width: 40,
        height: 4,
        backgroundColor: '#D1D5DB',
        borderRadius: 2,
        alignSelf: 'center',
        marginBottom: Spacing.lg,
    },
    sheetTitle: {
        fontSize: Typography.sizes.lg,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
        textAlign: 'center',
        marginBottom: Spacing.lg,
    },
    listContent: {
        paddingBottom: 40,
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFF',
        padding: Spacing.md,
        borderRadius: BorderRadius.lg,
        marginBottom: Spacing.md,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        ...Shadows.sm,
    },
    avatarContainer: {
        marginRight: Spacing.md,
    },
    imagePlaceholder: {
        width: 48,
        height: 48,
        borderRadius: 8,
        backgroundColor: '#F3F4F6',
        justifyContent: 'center',
        alignItems: 'center',
    },
    initials: {
        fontSize: 20,
        fontFamily: Typography.fontFamily.bold,
        color: '#9CA3AF',
    },
    cardContent: {
        flex: 1,
    },
    contactName: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
    },
    contactRole: {
        fontSize: 12,
        color: Colors.textSecondary,
        marginBottom: 2,
    },
    contactNumber: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.medium,
        color: Colors.primary,
    },
    callButton: {
        padding: 8,
    },
    manageButton: {
        alignItems: 'center',
        marginTop: Spacing.md,
    },
    manageText: {
        color: Colors.textTertiary,
        fontSize: 12,
        textDecorationLine: 'underline',
    },
    toggleContainer: {
        flexDirection: 'row',
        backgroundColor: '#E5E7EB',
        borderRadius: BorderRadius.full,
        padding: 4,
        marginBottom: Spacing.lg,
    },
    toggleButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 8,
        borderRadius: BorderRadius.full,
        gap: 6,
    },
    toggleActive: {
        backgroundColor: Colors.primary,
    },
    toggleText: {
        fontSize: Typography.sizes.sm,
        fontFamily: Typography.fontFamily.medium,
        color: Colors.textSecondary,
    },
    toggleTextActive: {
        color: '#FFF',
        fontFamily: Typography.fontFamily.bold,
    },
    mapButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#EFF6FF', // Light Blue
        padding: Spacing.md,
        borderRadius: BorderRadius.lg,
        marginBottom: Spacing.lg,
        borderWidth: 1,
        borderColor: '#BFDBFE',
    },
    mapIconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#DBEAFE',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.md,
    },
    mapTitle: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.primary,
    },
    mapSubtitle: {
        fontSize: 12,
        color: Colors.textSecondary,
    },
    sectionLabel: {
        fontSize: 12,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textTertiary,
        textTransform: 'uppercase',
        marginBottom: Spacing.sm,
        letterSpacing: 0.5,
    },
});
