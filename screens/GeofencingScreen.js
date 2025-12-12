import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, Alert, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Shadows } from '../utils/Theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import GeofencingService from '../services/GeofencingService';

export default function GeofencingScreen({ navigation }) {
    const insets = useSafeAreaInsets();
    const [status, setStatus] = useState({
        isActive: false,
        isSafe: true,
        distance: 0,
        homeLocation: null,
        currentLocation: null
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadInitialState();

        GeofencingService.setListener((newStatus) => {
            setStatus(prev => ({ ...prev, ...newStatus }));
        });

        return () => GeofencingService.setListener(null);
    }, []);

    const loadInitialState = async () => {
        await GeofencingService.init();
        setStatus({
            isActive: GeofencingService.isActive,
            homeLocation: GeofencingService.homeLocation,
            isSafe: true,
            distance: 0
        });
        setLoading(false);
    };

    const handleSetHome = async () => {
        setLoading(true);
        await GeofencingService.setHomeLocation();
        setLoading(false);
    };

    const handleToggle = async () => {
        await GeofencingService.toggleMonitoring(!status.isActive);
    };

    return (
        <View style={[styles.container, { paddingTop: insets.top }]}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                    <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Detector de Ambiente</Text>
            </View>

            <ScrollView contentContainerStyle={styles.content}>

                {/* Status Card */}
                <View style={[styles.statusCard, status.isActive ? (status.isSafe ? styles.safe : styles.travel) : styles.inactive]}>
                    <Ionicons
                        name={status.isActive ? (status.isSafe ? "home" : "map") : "eye-off"}
                        size={64}
                        color="#FFF"
                    />
                    <Text style={styles.statusTitle}>
                        {status.isActive
                            ? (status.isSafe ? "Modo Casa" : "Em Deslocamento")
                            : "Detector Desativado"}
                    </Text>
                    <Text style={styles.statusSubtitle}>
                        {status.isActive
                            ? (status.isSafe ? "Monitorando riscos domésticos habituais." : `Distância de casa: ${status.distance}m.\nVerifique riscos do novo ambiente (Rural/Urbano).`)
                            : "Ative para detectar mudanças de ambiente."}
                    </Text>
                </View>

                {/* Controls */}
                <View style={styles.controlsContainer}>
                    <View style={styles.infoRow}>
                        <View>
                            <Text style={styles.label}>Localização de Casa</Text>
                            <Text style={styles.value}>
                                {status.homeLocation
                                    ? "Definida ✅"
                                    : "Não definida ❌"}
                            </Text>
                        </View>
                        <TouchableOpacity
                            style={styles.setHomeBtn}
                            onPress={handleSetHome}
                            disabled={loading}
                        >
                            <Ionicons name="location" size={20} color="#FFF" />
                            <Text style={styles.btnText}>Definir Atual</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.infoRow}>
                        <View>
                            <Text style={styles.label}>Monitoramento</Text>
                            <Text style={styles.value}>
                                {status.isActive ? "Ativo" : "Inativo"}
                            </Text>
                        </View>
                        <TouchableOpacity
                            style={[styles.toggleBtn, status.isActive ? styles.btnStop : styles.btnStart]}
                            onPress={handleToggle}
                            disabled={loading}
                        >
                            <Ionicons name={status.isActive ? "stop" : "play"} size={20} color="#FFF" />
                            <Text style={styles.btnText}>{status.isActive ? "Parar" : "Iniciar"}</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Info Text */}
                <View style={styles.infoBox}>
                    <Ionicons name="information-circle" size={24} color="Colors.primary" />
                    <Text style={styles.infoText}>
                        O Detector de Ambiente identifica quando você sai de casa e sugere a verificação de novos riscos (ex: área rural, casa de praia, visitas).
                    </Text>
                </View>

                {loading && (
                    <View style={styles.loadingOverlay}>
                        <ActivityIndicator size="large" color={Colors.primary} />
                    </View>
                )}

            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F7',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingBottom: 16,
        backgroundColor: '#FFF',
        borderBottomWidth: 1,
        borderBottomColor: '#E5E5EA',
    },
    backBtn: {
        marginRight: 16,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: Colors.textPrimary,
    },
    content: {
        padding: 20,
    },
    statusCard: {
        borderRadius: 20,
        padding: 32,
        alignItems: 'center',
        marginBottom: 24,
        ...Shadows.md,
    },
    safe: {
        backgroundColor: '#4CAF50',
    },
    travel: {
        backgroundColor: '#FF9800', // Orange for "Attention/Change"
    },
    inactive: {
        backgroundColor: '#9E9E9E',
    },
    statusTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#FFF',
        marginTop: 16,
        textAlign: 'center',
    },
    statusSubtitle: {
        fontSize: 16,
        color: 'rgba(255,255,255,0.9)',
        marginTop: 8,
        textAlign: 'center',
    },
    controlsContainer: {
        backgroundColor: '#FFF',
        borderRadius: 16,
        padding: 20,
        ...Shadows.sm,
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 8,
    },
    label: {
        fontSize: 14,
        color: '#888',
        marginBottom: 4,
    },
    value: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
    },
    setHomeBtn: {
        backgroundColor: '#2196F3',
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 8,
    },
    toggleBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 8,
    },
    btnStart: {
        backgroundColor: '#4CAF50',
    },
    btnStop: {
        backgroundColor: '#F44336',
    },
    btnText: {
        color: '#FFF',
        fontWeight: 'bold',
        marginLeft: 8,
    },
    divider: {
        height: 1,
        backgroundColor: '#EEE',
        marginVertical: 16,
    },
    infoBox: {
        flexDirection: 'row',
        backgroundColor: '#E3F2FD',
        padding: 16,
        borderRadius: 12,
        marginTop: 24,
        alignItems: 'center',
    },
    infoText: {
        flex: 1,
        marginLeft: 12,
        color: '#0D47A1',
        lineHeight: 20,
    },
    loadingOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(255,255,255,0.7)',
        justifyContent: 'center',
        alignItems: 'center',
    },
});


