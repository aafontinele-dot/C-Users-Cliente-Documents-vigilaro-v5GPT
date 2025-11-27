import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';

export default function FamilyEmergencyCard() {
    const navigation = useNavigation();
    const [profiles, setProfiles] = useState([]);

    useFocusEffect(
        useCallback(() => {
            loadProfiles();
        }, [])
    );

    const loadProfiles = async () => {
        try {
            const storedProfiles = await AsyncStorage.getItem('@perfis');
            if (storedProfiles) {
                setProfiles(JSON.parse(storedProfiles));
            }
        } catch (error) {
            console.error("Erro ao carregar perfis:", error);
        }
    };

    const getProfileIcon = (type) => {
        return type === 'pet' ? 'paw' : 'person';
    };

    const getProfileColor = (type) => {
        return type === 'pet' ? Colors.warning : Colors.primary;
    };

    return (
        <View style={styles.container}>
            <View style={styles.headerRow}>
                <Text style={styles.sectionTitle}>Meus Protegidos</Text>
            </View>

            {/* Profiles Carousel */}
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.carouselContent}
                style={styles.carousel}
            >
                {profiles.map((profile, index) => (
                    <TouchableOpacity
                        key={index}
                        style={styles.profileCard}
                        onPress={() => navigation.navigate('PerfilWizard')} // Or specific profile detail
                        activeOpacity={0.7}
                    >
                        <View style={[styles.avatarContainer, { backgroundColor: getProfileColor(profile.tipo) + '20' }]}>
                            <Ionicons name={getProfileIcon(profile.tipo)} size={24} color={getProfileColor(profile.tipo)} />
                        </View>
                        <Text style={styles.profileName} numberOfLines={1}>{profile.nome}</Text>
                        {/* Removed 'Humano' label as requested. Only showing Pet if applicable or nothing */}
                        {profile.tipo === 'pet' && <Text style={styles.profileType}>Pet</Text>}
                    </TouchableOpacity>
                ))}

                {/* Add New Card (at the end) */}
                <TouchableOpacity
                    style={[styles.profileCard, styles.addCard]}
                    onPress={() => navigation.navigate('AddPerfil')}
                    activeOpacity={0.7}
                >
                    <View style={styles.addIconContainer}>
                        <Ionicons name="add" size={24} color={Colors.textSecondary} />
                    </View>
                    <Text style={styles.addCardText}>Novo</Text>
                </TouchableOpacity>
            </ScrollView>

            {/* Emergency Buttons (Global Actions) */}
            <View style={styles.actionContainer}>
                <Text style={styles.actionTitle}>Ações Rápidas</Text>
                <View style={styles.buttonRow}>
                    <TouchableOpacity
                        style={[styles.emergencyButton, { backgroundColor: '#EF4444' }]}
                        onPress={() => navigation.navigate('EmergenciasMenu')}
                        activeOpacity={0.8}
                    >
                        <Ionicons name="medical" size={32} color="#FFF" />
                        <Text style={styles.buttonLabel}>SOS Pessoas</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.emergencyButton, { backgroundColor: '#F97316' }]}
                        onPress={() => navigation.navigate('EmergenciaPet')}
                        activeOpacity={0.8}
                    >
                        <Ionicons name="paw" size={32} color="#FFF" />
                        <Text style={styles.buttonLabel}>SOS Pets</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: Spacing.lg,
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.sm,
        paddingHorizontal: 4,
    },
    sectionTitle: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.primary,
    },
    addButtonText: {
        fontSize: Typography.sizes.sm,
        color: Colors.primary,
        fontWeight: 'bold',
    },
    carousel: {
        marginBottom: Spacing.md,
    },
    carouselContent: {
        paddingRight: Spacing.md,
        gap: Spacing.md,
    },
    profileCard: {
        width: 100,
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.lg,
        padding: Spacing.md,
        alignItems: 'center',
        ...Shadows.sm,
        borderWidth: 1,
        borderColor: Colors.surfaceVariant,
    },
    avatarContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
    },
    profileName: {
        fontSize: Typography.sizes.sm,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
        marginBottom: 2,
        textAlign: 'center',
    },
    profileType: {
        fontSize: 10,
        color: Colors.textSecondary,
        textTransform: 'uppercase',
    },
    addCard: {
        backgroundColor: 'transparent',
        borderStyle: 'dashed',
        borderColor: Colors.textSecondary,
    },
    addIconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: Colors.background,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
    },
    addCardText: {
        fontSize: Typography.sizes.sm,
        color: Colors.textSecondary,
        fontWeight: 'bold',
    },
    actionContainer: {
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.xl,
        padding: Spacing.md,
        ...Shadows.sm,
    },
    actionTitle: {
        fontSize: Typography.sizes.xs,
        color: Colors.textSecondary,
        marginBottom: Spacing.md,
        fontWeight: 'bold',
        textTransform: 'uppercase',
    },
    buttonRow: {
        flexDirection: 'row',
        gap: Spacing.md,
    },
    emergencyButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 12,
        borderRadius: BorderRadius.lg,
        gap: 8,
        ...Shadows.md,
    },
    buttonLabel: {
        color: '#FFF',
        fontFamily: Typography.fontFamily.bold,
        fontSize: Typography.sizes.md,
    },
});
