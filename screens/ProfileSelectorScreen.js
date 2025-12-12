/**
 * ProfileSelectorScreen.js
 * Tela Premium de Seleção de Perfis
 * 
 * Quando o usuário seleciona um perfil, todo o app se personaliza para ele.
 * Design premium com cards animados e experiência WOW.
 */

import React, { useState, useEffect, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    Image,
    Dimensions,
    Animated,
    StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';
import { useProfiles } from '../contexts/ProfileContext';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 60) / 2;

// Configurações de cores por tipo de perfil
const PROFILE_THEMES = {
    home: {
        gradient: ['#2196F3', '#1976D2'],
        icon: 'home',
        label: 'Visão Geral',
    },
    baby: {
        gradient: ['#E91E63', '#AD1457'],
        icon: 'happy-outline',
        label: 'Bebê',
    },
    child: {
        gradient: ['#FF9800', '#F57C00'],
        icon: 'game-controller-outline',
        label: 'Criança',
    },
    teen: {
        gradient: ['#9C27B0', '#7B1FA2'],
        icon: 'phone-portrait-outline',
        label: 'Adolescente',
    },
    adult: {
        gradient: ['#00BCD4', '#0097A7'],
        icon: 'person',
        label: 'Adulto',
    },
    elderly: {
        gradient: ['#607D8B', '#455A64'],
        icon: 'accessibility',
        label: 'Idoso',
    },
    pet: {
        gradient: ['#4CAF50', '#388E3C'],
        icon: 'paw',
        label: 'Pet',
    },
};

// Determinar tema baseado no perfil
const getProfileTheme = (profile) => {
    if (!profile) return PROFILE_THEMES.home;
    if (profile.tipo === 'pet') return PROFILE_THEMES.pet;

    const idade = parseInt(profile.idade) || 30;
    if (idade <= 2) return PROFILE_THEMES.baby;
    if (idade <= 12) return PROFILE_THEMES.child;
    if (idade <= 17) return PROFILE_THEMES.teen;
    if (idade >= 60) return PROFILE_THEMES.elderly;
    return PROFILE_THEMES.adult;
};

// Componente do Card de Perfil
function ProfileCard({ profile, isActive, onSelect, index }) {
    const theme = getProfileTheme(profile);
    const scaleAnim = useRef(new Animated.Value(1)).current;

    const handlePressIn = () => {
        Animated.spring(scaleAnim, {
            toValue: 0.95,
            useNativeDriver: true,
        }).start();
    };

    const handlePressOut = () => {
        Animated.spring(scaleAnim, {
            toValue: 1,
            friction: 3,
            useNativeDriver: true,
        }).start();
    };

    return (
        <Animated.View style={[styles.cardContainer, { transform: [{ scale: scaleAnim }] }]}>
            <TouchableOpacity
                onPress={() => onSelect(profile)}
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
                activeOpacity={0.9}
            >
                <LinearGradient
                    colors={theme.gradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={[styles.card, isActive && styles.cardActive]}
                >
                    {/* Indicador de Ativo */}
                    {isActive && (
                        <View style={styles.activeBadge}>
                            <Ionicons name="checkmark-circle" size={20} color="#FFF" />
                            <Text style={styles.activeBadgeText}>ATIVO</Text>
                        </View>
                    )}

                    {/* Avatar */}
                    <View style={styles.avatarContainer}>
                        {profile?.foto ? (
                            <Image source={{ uri: profile.foto }} style={styles.avatarImage} />
                        ) : (
                            <View style={styles.avatarIcon}>
                                <Ionicons name={theme.icon} size={40} color="#FFF" />
                            </View>
                        )}
                    </View>

                    {/* Nome */}
                    <Text style={styles.profileName} numberOfLines={1}>
                        {profile ? profile.nome : 'Casa'}
                    </Text>

                    {/* Subtítulo */}
                    <Text style={styles.profileSub} numberOfLines={1}>
                        {profile
                            ? (profile.tipo === 'pet' ? profile.especie : `${profile.idade} anos`)
                            : 'Visão Geral'
                        }
                    </Text>

                    {/* Decoração */}
                    <View style={styles.cardDecoration} />
                </LinearGradient>
            </TouchableOpacity>
        </Animated.View>
    );
}

export default function ProfileSelectorScreen({ navigation }) {
    // Usar o contexto global de perfis
    const { profiles, primaryProfile, setPrimaryProfile, loading } = useProfiles();
    const fadeAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true,
        }).start();
    }, []);

    const selectProfile = async (profile) => {
        // Usar a função do contexto para persistir e notificar todo o app
        await setPrimaryProfile(profile);

        // Animação de feedback
        setTimeout(() => {
            navigation.navigate('MainTabs');
        }, 300);
    };

    const pessoas = profiles.filter(p => p.tipo !== 'pet');
    const pets = profiles.filter(p => p.tipo === 'pet');

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" />

            {/* Header Premium */}
            <LinearGradient
                colors={[Colors.primary, '#1565C0']}
                style={styles.header}
            >
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                >
                    <Ionicons name="arrow-back" size={24} color="#FFF" />
                </TouchableOpacity>

                <View style={styles.headerContent}>
                    <Text style={styles.headerTitle}>Quem vamos proteger?</Text>
                    <Text style={styles.headerSubtitle}>
                        Selecione um perfil para personalizar sua experiência
                    </Text>
                </View>
            </LinearGradient>

            <Animated.ScrollView
                style={[styles.scrollView, { opacity: fadeAnim }]}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Visão Geral da Casa */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>🏠 Residência</Text>
                    <ProfileCard
                        profile={null}
                        isActive={!primaryProfile}
                        onSelect={() => selectProfile(null)}
                        index={0}
                    />
                </View>

                {/* Pessoas */}
                {pessoas.length > 0 && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>👨‍👩‍👧‍👦 Família</Text>
                        <View style={styles.grid}>
                            {pessoas.map((profile, index) => (
                                <ProfileCard
                                    key={profile.id}
                                    profile={profile}
                                    isActive={primaryProfile?.id === profile.id}
                                    onSelect={selectProfile}
                                    index={index}
                                />
                            ))}
                        </View>
                    </View>
                )}

                {/* Pets */}
                {pets.length > 0 && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>🐾 Pets</Text>
                        <View style={styles.grid}>
                            {pets.map((profile, index) => (
                                <ProfileCard
                                    key={profile.id}
                                    profile={profile}
                                    isActive={primaryProfile?.id === profile.id}
                                    onSelect={selectProfile}
                                    index={index}
                                />
                            ))}
                        </View>
                    </View>
                )}

                {/* Botão Adicionar Perfil */}
                <TouchableOpacity
                    style={styles.addButton}
                    onPress={() => navigation.navigate('BriefingWizard')}
                >
                    <View style={styles.addButtonIcon}>
                        <Ionicons name="add" size={28} color={Colors.primary} />
                    </View>
                    <View style={styles.addButtonContent}>
                        <Text style={styles.addButtonTitle}>Adicionar Perfil</Text>
                        <Text style={styles.addButtonSub}>Cadastre mais pessoas ou pets</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={24} color={Colors.textSecondary} />
                </TouchableOpacity>

                {/* Info Card */}
                <View style={styles.infoCard}>
                    <MaterialCommunityIcons name="shield-star" size={24} color={Colors.primary} />
                    <Text style={styles.infoText}>
                        Ao selecionar um perfil, o app mostrará alertas e recomendações específicas
                        para proteger essa pessoa ou pet.
                    </Text>
                </View>

                <View style={{ height: 40 }} />
            </Animated.ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F7FA',
    },
    header: {
        paddingHorizontal: 20,
        paddingTop: 16,
        paddingBottom: 30,
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
        ...Shadows.lg,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    headerContent: {
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#FFF',
        textAlign: 'center',
        marginBottom: 8,
    },
    headerSubtitle: {
        fontSize: 15,
        color: 'rgba(255,255,255,0.9)',
        textAlign: 'center',
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        padding: 20,
    },
    section: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#333',
        marginBottom: 16,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 16,
    },
    cardContainer: {
        width: CARD_WIDTH,
    },
    card: {
        height: 160,
        borderRadius: 20,
        padding: 16,
        justifyContent: 'flex-end',
        overflow: 'hidden',
        ...Shadows.md,
    },
    cardActive: {
        borderWidth: 3,
        borderColor: '#FFF',
    },
    activeBadge: {
        position: 'absolute',
        top: 12,
        right: 12,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.3)',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
        gap: 4,
    },
    activeBadgeText: {
        color: '#FFF',
        fontSize: 10,
        fontWeight: 'bold',
    },
    avatarContainer: {
        marginBottom: 12,
    },
    avatarImage: {
        width: 56,
        height: 56,
        borderRadius: 28,
        borderWidth: 3,
        borderColor: 'rgba(255,255,255,0.5)',
    },
    avatarIcon: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: 'rgba(255,255,255,0.25)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    profileName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#FFF',
        marginBottom: 2,
    },
    profileSub: {
        fontSize: 13,
        color: 'rgba(255,255,255,0.85)',
    },
    cardDecoration: {
        position: 'absolute',
        top: -30,
        right: -30,
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: 'rgba(255,255,255,0.1)',
    },
    addButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFF',
        padding: 16,
        borderRadius: 16,
        marginTop: 8,
        ...Shadows.sm,
    },
    addButtonIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: Colors.primary + '15',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    addButtonContent: {
        flex: 1,
    },
    addButtonTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
        marginBottom: 2,
    },
    addButtonSub: {
        fontSize: 13,
        color: Colors.textSecondary,
    },
    infoCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.primary + '10',
        padding: 16,
        borderRadius: 16,
        marginTop: 20,
        gap: 12,
    },
    infoText: {
        flex: 1,
        fontSize: 13,
        color: Colors.textSecondary,
        lineHeight: 20,
    },
});
