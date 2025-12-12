import React, { useState, useCallback } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    StatusBar,
    Linking,
    Platform
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';

export default function MedicalIDScreen({ navigation }) {
    const [profiles, setProfiles] = useState([]);
    const [medications, setMedications] = useState([]);
    const [selectedProfile, setSelectedProfile] = useState(null);

    useFocusEffect(
        useCallback(() => {
            loadData();
        }, [])
    );

    const loadData = async () => {
        try {
            const profilesJson = await AsyncStorage.getItem('@perfis');
            const allProfiles = profilesJson ? JSON.parse(profilesJson) : [];
            const humans = allProfiles.filter(p => p.tipo !== 'pet');
            setProfiles(humans);

            if (humans.length > 0 && !selectedProfile) {
                setSelectedProfile(humans[0]);
            }

            const medsJson = await AsyncStorage.getItem('@medications_timeline');
            setMedications(medsJson ? JSON.parse(medsJson) : []);

        } catch (error) {
            console.error('Error loading ICE data:', error);
        }
    };

    const handleCallEmergency = (contactString) => {
        if (!contactString) return;

        const phoneMatch = contactString.match(/[\d\-\(\)\s]{8,}/);
        if (phoneMatch) {
            Linking.openURL(`tel:${phoneMatch[0]}`);
        } else {
            Linking.openURL('tel:');
        }
    };

    if (profiles.length === 0) {
        return (
            <SafeAreaView style={styles.container}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                        <Ionicons name="arrow-back" size={24} color="#FFF" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Ficha Médica (ICE)</Text>
                    <View style={{ width: 40 }} />
                </View>
                <View style={styles.emptyState}>
                    <Ionicons name="medical-outline" size={64} color={Colors.textTertiary} />
                    <Text style={styles.emptyText}>Nenhum perfil cadastrado.</Text>
                    <TouchableOpacity
                        style={styles.createButton}
                        onPress={() => navigation.navigate('AddPerfil')}
                    >
                        <Text style={styles.createButtonText}>Criar Perfil</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        );
    }

    const currentProfile = selectedProfile || profiles[0];

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <StatusBar barStyle="light-content" backgroundColor="#B91C1C" />

            {/* Emergency Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#FFF" />
                </TouchableOpacity>
                <View style={styles.headerTitleContainer}>
                    <Text style={styles.headerTitle}>FICHA MÉDICA</Text>
                    <Text style={styles.headerSubtitle}>Em caso de emergência (ICE)</Text>
                </View>
                <View style={{ width: 40 }} />
            </View>

            {/* Profile Selector (if multiple) */}
            {profiles.length > 1 && (
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.profileSelector}>
                    {profiles.map(p => (
                        <TouchableOpacity
                            key={p.id}
                            style={[
                                styles.profileTab,
                                currentProfile.id === p.id && styles.profileTabActive
                            ]}
                            onPress={() => setSelectedProfile(p)}
                        >
                            <Text style={[
                                styles.profileTabText,
                                currentProfile.id === p.id && styles.profileTabTextActive
                            ]}>
                                {p.nome.split(' ')[0]}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            )}

            <ScrollView contentContainerStyle={styles.content}>

                {/* Main Info Card */}
                <View style={styles.mainCard}>
                    <View style={styles.nameRow}>
                        <View>
                            <Text style={styles.label}>NOME</Text>
                            <Text style={styles.valueLarge}>{currentProfile.nome}</Text>
                        </View>
                        {currentProfile.tipoSanguineo ? (
                            <View style={styles.bloodTypeContainer}>
                                <Text style={styles.bloodLabel}>TIPO</Text>
                                <Text style={styles.bloodValue}>{currentProfile.tipoSanguineo}</Text>
                            </View>
                        ) : null}
                    </View>

                    <View style={styles.row}>
                        <View style={styles.col}>
                            <Text style={styles.label}>IDADE / FAIXA</Text>
                            <Text style={styles.value}>{currentProfile.faixaEtaria}</Text>
                        </View>
                    </View>
                </View>

                {/* Medical Conditions / Allergies */}
                <View style={styles.sectionCard}>
                    <View style={styles.cardHeader}>
                        <Ionicons name="alert-circle" size={24} color="#B91C1C" />
                        <Text style={styles.cardTitle}>Condições Médicas & Alergias</Text>
                    </View>
                    <Text style={styles.bodyText}>
                        {currentProfile.condicoesMedicas || "Nenhuma condição registrada."}
                    </Text>
                </View>

                {/* Emergency Contact */}
                {currentProfile.contatoEmergencia ? (
                    <TouchableOpacity
                        style={styles.emergencyContactCard}
                        onPress={() => handleCallEmergency(currentProfile.contatoEmergencia)}
                    >
                        <View>
                            <Text style={styles.contactLabel}>CONTATO DE EMERGÊNCIA</Text>
                            <Text style={styles.contactValue}>{currentProfile.contatoEmergencia}</Text>
                        </View>
                        <View style={styles.callButton}>
                            <Ionicons name="call" size={24} color="#FFF" />
                        </View>
                    </TouchableOpacity>
                ) : (
                    <View style={styles.warningCard}>
                        <Text style={styles.warningText}>Sem contato de emergência cadastrado.</Text>
                    </View>
                )}

                {/* Medications List */}
                <View style={styles.sectionCard}>
                    <View style={styles.cardHeader}>
                        <Ionicons name="medkit" size={24} color={Colors.primary} />
                        <Text style={[styles.cardTitle, { color: Colors.primary }]}>Medicamentos em Uso</Text>
                    </View>
                    {medications.length > 0 ? (
                        medications.map((med, index) => (
                            <View key={index} style={styles.medRow}>
                                <Text style={styles.medName}>{med.name}</Text>
                                <Text style={styles.medDetail}>{med.dosage} • {med.time}</Text>
                            </View>
                        ))
                    ) : (
                        <Text style={styles.bodyText}>Nenhum medicamento registrado.</Text>
                    )}
                </View>

            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F3F4F6',
    },
    header: {
        backgroundColor: '#B91C1C', // Strong Red for Emergency
        padding: Spacing.md,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingBottom: Spacing.xl,
    },
    backButton: {
        padding: 8,
    },
    headerTitleContainer: {
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '900',
        color: '#FFF',
        letterSpacing: 1,
    },
    headerSubtitle: {
        fontSize: 12,
        color: 'rgba(255,255,255,0.8)',
        fontWeight: 'bold',
    },
    profileSelector: {
        backgroundColor: '#991B1B',
        maxHeight: 50,
    },
    profileTab: {
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderBottomWidth: 4,
        borderBottomColor: 'transparent',
    },
    profileTabActive: {
        borderBottomColor: '#FFF',
    },
    profileTabText: {
        color: 'rgba(255,255,255,0.6)',
        fontWeight: 'bold',
    },
    profileTabTextActive: {
        color: '#FFF',
    },
    content: {
        padding: Spacing.lg,
        gap: Spacing.md,
    },
    mainCard: {
        backgroundColor: '#FFF',
        borderRadius: BorderRadius.lg,
        padding: Spacing.lg,
        ...Shadows.md,
        borderLeftWidth: 6,
        borderLeftColor: '#B91C1C',
    },
    nameRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: Spacing.md,
    },
    label: {
        fontSize: 12,
        color: '#6B7280',
        fontWeight: 'bold',
        marginBottom: 4,
    },
    valueLarge: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#111827',
    },
    value: {
        fontSize: 18,
        fontWeight: '600',
        color: '#374151',
    },
    bloodTypeContainer: {
        alignItems: 'center',
        backgroundColor: '#FEF2F2',
        padding: 8,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#FECACA',
    },
    bloodLabel: {
        fontSize: 12,
        color: '#B91C1C',
        fontWeight: 'bold',
    },
    bloodValue: {
        fontSize: 20,
        fontWeight: '900',
        color: '#B91C1C',
    },
    sectionCard: {
        backgroundColor: '#FFF',
        borderRadius: BorderRadius.lg,
        padding: Spacing.lg,
        ...Shadows.sm,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: Spacing.md,
        gap: 8,
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#1F2937',
    },
    bodyText: {
        fontSize: 16,
        color: '#4B5563',
        lineHeight: 24,
    },
    emergencyContactCard: {
        backgroundColor: '#DC2626',
        borderRadius: BorderRadius.lg,
        padding: Spacing.lg,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        ...Shadows.md,
    },
    contactLabel: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 12,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    contactValue: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: 'bold',
    },
    callButton: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    medRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#F3F4F6',
    },
    medName: {
        fontSize: 16,
        fontWeight: '600',
        color: '#374151',
    },
    medDetail: {
        fontSize: 14,
        color: '#6B7280',
    },
    emptyState: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: Spacing.xl,
    },
    emptyText: {
        fontSize: 18,
        color: Colors.textSecondary,
        marginTop: Spacing.md,
        marginBottom: Spacing.lg,
    },
    createButton: {
        backgroundColor: Colors.primary,
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: BorderRadius.md,
    },
    createButtonText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 16,
    },
    warningCard: {
        backgroundColor: '#FFF7ED',
        padding: Spacing.md,
        borderRadius: BorderRadius.md,
        borderWidth: 1,
        borderColor: '#FED7AA',
    },
    warningText: {
        color: '#C2410C',
        fontSize: 14,
    }
});



