/**
 * CentralSegurancaScreen.js
 * Tela com os 4 Hubs principais
 * Vigilaro Care V5
 */

import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';

const HUBS = [
    {
        id: 'quem',
        titulo: 'QUEM',
        subtitulo: 'Proteger',
        descricao: 'Perfis da família e pets',
        icon: 'people',
        colors: ['#667eea', '#764ba2'],
        route: 'QuemProteger',
    },
    {
        id: 'onde',
        titulo: 'ONDE',
        subtitulo: 'Proteger',
        descricao: 'Sua casa e ambientes',
        icon: 'home',
        colors: ['#11998e', '#38ef7d'],
        route: 'OndeProteger',
    },
    {
        id: 'oque',
        titulo: 'O QUÊ',
        subtitulo: 'Prevenir',
        descricao: 'Riscos e perigos',
        icon: 'warning',
        colors: ['#F2994A', '#F2C94C'],
        route: 'RiscosMenu',
    },
    {
        id: 'como',
        titulo: 'COMO',
        subtitulo: 'Preparar',
        descricao: 'Kits e equipamentos',
        icon: 'construct',
        colors: ['#56ab2f', '#a8e063'],
        route: 'KitsHub',
    },
];

export default function CentralSegurancaScreen({ navigation }) {
    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <StatusBar barStyle="light-content" backgroundColor="#5E35B1" />

            {/* Header */}
            <LinearGradient
                colors={['#5E35B1', '#7E57C2']}
                style={styles.header}
            >
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                    <Ionicons name="arrow-back" size={24} color="#FFF" />
                </TouchableOpacity>
                <View style={styles.headerContent}>
                    <Text style={styles.headerTitle}>Central de Segurança</Text>
                    <Text style={styles.headerSubtitle}>Proteja quem você ama</Text>
                </View>
            </LinearGradient>

            {/* Hubs Grid */}
            <View style={styles.content}>
                <Text style={styles.sectionTitle}>Escolha uma área:</Text>

                <View style={styles.hubsGrid}>
                    {HUBS.map((hub) => (
                        <TouchableOpacity
                            key={hub.id}
                            style={styles.hubCard}
                            onPress={() => navigation.navigate(hub.route)}
                            activeOpacity={0.8}
                        >
                            <LinearGradient
                                colors={hub.colors}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 1 }}
                                style={styles.hubGradient}
                            >
                                <View style={styles.hubIcon}>
                                    <Ionicons name={hub.icon} size={32} color="#FFF" />
                                </View>
                                <Text style={styles.hubTitulo}>{hub.titulo}</Text>
                                <Text style={styles.hubSubtitulo}>{hub.subtitulo}</Text>
                                <Text style={styles.hubDescricao}>{hub.descricao}</Text>
                            </LinearGradient>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>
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
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
        ...Shadows.md,
    },
    backBtn: {
        marginBottom: Spacing.md,
    },
    headerContent: {},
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
    content: {
        flex: 1,
        padding: Spacing.lg,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: Colors.textPrimary,
        marginBottom: Spacing.lg,
    },
    hubsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    hubCard: {
        width: '48%',
        marginBottom: Spacing.md,
        borderRadius: BorderRadius.lg,
        overflow: 'hidden',
        ...Shadows.md,
    },
    hubGradient: {
        padding: Spacing.lg,
        alignItems: 'center',
        minHeight: 160,
        justifyContent: 'center',
    },
    hubIcon: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: Spacing.sm,
    },
    hubTitulo: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#FFF',
        letterSpacing: 1,
    },
    hubSubtitulo: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.9)',
        marginBottom: 4,
    },
    hubDescricao: {
        fontSize: 11,
        color: 'rgba(255,255,255,0.7)',
        textAlign: 'center',
    },
});
