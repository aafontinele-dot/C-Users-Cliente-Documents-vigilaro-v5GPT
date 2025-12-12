/**
 * KnowledgeHubScreen.js
 * Central de Aprendizado - Biblioteca de Guias e Manuais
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
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';

const CATEGORIAS = [
    {
        id: 'primeiros_socorros',
        titulo: 'Primeiros Socorros',
        descricao: 'Emergencias e procedimentos basicos',
        icone: 'medkit',
        cor: '#F44336',
        bg: '#FFEBEE',
        route: 'PrimeirosSocorros',
    },
    {
        id: 'prevencao_acidentes',
        titulo: 'Prevencao de Acidentes',
        descricao: 'Como evitar acidentes domesticos',
        icone: 'shield-checkmark',
        cor: '#4CAF50',
        bg: '#E8F5E9',
        route: 'PrevencaoAcidentes',
    },
    {
        id: 'seguranca_idade',
        titulo: 'Seguranca por Idade',
        descricao: 'Cuidados especificos para cada faixa etaria',
        icone: 'people',
        cor: '#2196F3',
        bg: '#E3F2FD',
        route: 'FasesVidaMenu',
    },
    {
        id: 'seguranca_ambiente',
        titulo: 'Seguranca por Ambiente',
        descricao: 'Protecao em cada comodo da casa',
        icone: 'home',
        cor: '#FF9800',
        bg: '#FFF3E0',
        route: 'OndeProteger',
    },
    {
        id: 'pets',
        titulo: 'Seguranca para Pets',
        descricao: 'Proteja seus animais de estimacao',
        icone: 'paw',
        cor: '#9C27B0',
        bg: '#F3E5F5',
        route: 'PetsMenu',
    },
    {
        id: 'emergencias',
        titulo: 'Planos de Emergencia',
        descricao: 'Rotas de fuga e planos familiares',
        icone: 'flame',
        cor: '#E91E63',
        bg: '#FCE4EC',
        route: 'PlanoIncendio',
    },
    {
        id: 'kit_emergencia',
        titulo: 'Kit de Emergencia',
        descricao: 'O que ter sempre preparado',
        icone: 'briefcase',
        cor: '#00BCD4',
        bg: '#E0F7FA',
        route: 'KitsHub',
    },
    {
        id: 'intro_safety',
        titulo: 'Conceitos Fundamentais',
        descricao: 'Prevenção 3D e bases da segurança',
        icone: 'bulb',
        cor: '#673AB7',
        bg: '#EDE7F6',
        route: 'IntroSafetyMenu',
    },
];

export default function KnowledgeHubScreen({ navigation }) {
    const renderCard = (categoria) => (
        <TouchableOpacity
            key={categoria.id}
            style={[styles.card, { backgroundColor: categoria.bg }]}
            onPress={() => navigation.navigate(categoria.route)}
            activeOpacity={0.8}
        >
            <View style={[styles.iconContainer, { backgroundColor: categoria.cor }]}>
                <Ionicons name={categoria.icone} size={24} color="#FFF" />
            </View>
            <View style={styles.textContainer}>
                <Text style={styles.cardTitle}>{categoria.titulo}</Text>
                <Text style={styles.cardSubtitle}>{categoria.descricao}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={categoria.cor} />
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" />

            {/* Header */}
            <LinearGradient
                colors={['#6366F1', '#8B5CF6']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.header}
            >
                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                    style={styles.backButton}
                >
                    <Ionicons name="arrow-back" size={24} color="#FFF" />
                </TouchableOpacity>
                <View style={styles.headerContent}>
                    <Text style={styles.headerTitle}>Central de Aprendizado</Text>
                    <Text style={styles.headerSubtitle}>
                        Conhecimento que salva vidas
                    </Text>
                </View>
                <View style={styles.headerIconContainer}>
                    <Ionicons name="library" size={28} color="#FFF" />
                </View>
            </LinearGradient>

            <ScrollView
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                {/* Featured Card */}
                <TouchableOpacity
                    style={styles.featuredCard}
                    onPress={() => navigation.navigate('GuiaSeguranca')}
                    activeOpacity={0.9}
                >
                    <LinearGradient
                        colors={['#11998e', '#38ef7d']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.featuredGradient}
                    >
                        <View style={styles.featuredContent}>
                            <Ionicons name="book" size={32} color="#FFF" />
                            <Text style={styles.featuredTitle}>
                                Guia Completo de Seguranca
                            </Text>
                            <Text style={styles.featuredSubtitle}>
                                Tudo sobre protecao e prevencao
                            </Text>
                        </View>
                        <View style={styles.featuredIconBg}>
                            <Ionicons name="arrow-forward" size={24} color="rgba(255,255,255,0.8)" />
                        </View>
                    </LinearGradient>
                </TouchableOpacity>

                {/* Categorias */}
                <Text style={styles.sectionTitle}>Categorias</Text>
                <View style={styles.grid}>
                    {CATEGORIAS.map(renderCard)}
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
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.xl,
        paddingTop: 10,
        flexDirection: 'row',
        alignItems: 'center',
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerContent: {
        flex: 1,
        marginLeft: Spacing.sm,
    },
    headerTitle: {
        fontSize: Typography.sizes.xl,
        fontFamily: Typography.fontFamily.bold,
        color: '#FFF',
    },
    headerSubtitle: {
        fontSize: Typography.sizes.sm,
        color: 'rgba(255,255,255,0.8)',
        marginTop: 4,
    },
    headerIconContainer: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        padding: Spacing.lg,
    },
    featuredCard: {
        borderRadius: BorderRadius.xl,
        overflow: 'hidden',
        marginBottom: Spacing.xl,
        ...Shadows.md,
    },
    featuredGradient: {
        padding: Spacing.lg,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    featuredContent: {
        flex: 1,
    },
    featuredTitle: {
        fontSize: Typography.sizes.lg,
        fontFamily: Typography.fontFamily.bold,
        color: '#FFF',
        marginTop: Spacing.sm,
        marginBottom: 4,
    },
    featuredSubtitle: {
        fontSize: Typography.sizes.sm,
        color: 'rgba(255,255,255,0.9)',
    },
    featuredIconBg: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    sectionTitle: {
        fontSize: Typography.sizes.lg,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
        marginBottom: Spacing.md,
    },
    grid: {
        gap: 12,
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderRadius: BorderRadius.lg,
        ...Shadows.sm,
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    textContainer: {
        flex: 1,
    },
    cardTitle: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
        marginBottom: 2,
    },
    cardSubtitle: {
        fontSize: Typography.sizes.sm,
        color: Colors.textSecondary,
    },
});
