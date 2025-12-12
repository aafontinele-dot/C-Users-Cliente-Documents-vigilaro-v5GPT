

import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    FlatList,
    StatusBar,
    Alert,
    ActivityIndicator,
    Modal,
    Image
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';
import { VisionService } from '../services/VisionService';
import GamificationService from '../services/GamificationService';

export default function VaccinationCardScreen({ route, navigation }) {
    const { profile } = route.params;
    const isPet = profile.tipo === 'pet';
    const [vaccines, setVaccines] = useState([]);
    const [loading, setLoading] = useState(false);
    const [scanning, setScanning] = useState(false);

    useEffect(() => {
        loadVaccines();
    }, []);

    const loadVaccines = async () => {
        try {
            const stored = await AsyncStorage.getItem(`@vaccines_${profile.id}`);
            if (stored) {
                setVaccines(JSON.parse(stored));
            } else {
                const defaults = isPet ? getDefaultPetVaccines() : getDefaultHumanVaccines(profile);
                setVaccines(defaults);
            }
        } catch (error) {
            console.log('Error loading vaccines:', error);
        }
    };

    const saveVaccines = async (newVaccines) => {
        try {
            await AsyncStorage.setItem(`@vaccines_${profile.id}`, JSON.stringify(newVaccines));
            setVaccines(newVaccines);
        } catch (error) {
            console.log('Error saving vaccines:', error);
        }
    };

    const getDefaultPetVaccines = () => [
        { id: '1', name: 'V8/V10 (Múltipla)', date: '2024-01-15', status: 'ok', nextDue: '2025-01-15' },
        { id: '2', name: 'Antirrábica', date: '2024-02-20', status: 'ok', nextDue: '2025-02-20' },
        { id: '3', name: 'Giárdia', date: null, status: 'pending', nextDue: '2024-12-01' },
    ];

    const getDefaultHumanVaccines = (p) => [
        { id: '1', name: 'Influenza (Gripe)', date: '2024-04-10', status: 'ok', nextDue: '2025-04-10' },
        { id: '2', name: 'Tétano', date: '2020-05-20', status: 'ok', nextDue: '2030-05-20' },
        { id: '3', name: 'Covid-19 (Reforço)', date: null, status: 'late', nextDue: '2024-10-01' },
    ];

    const handleScan = async () => {
        Alert.alert(
            "Scan & Go (IA)",
            "Tire uma foto do cartão de vacina ou escolha da galeria para preenchimento automático.",
            [
                { text: "Cancelar", style: "cancel" },
                { text: "Câmera", onPress: () => pickImage(true) },
                { text: "Galeria", onPress: () => pickImage(false) },
            ]
        );
    };

    const pickImage = async (useCamera) => {
        try {
            let result;
            if (useCamera) {
                await ImagePicker.requestCameraPermissionsAsync();
                result = await ImagePicker.launchCameraAsync({
                    mediaTypes: ImagePicker.MediaTypeOptions.Images,
                    base64: true,
                    quality: 0.7,
                });
            } else {
                await ImagePicker.requestMediaLibraryPermissionsAsync();
                result = await ImagePicker.launchImageLibraryAsync({
                    mediaTypes: ImagePicker.MediaTypeOptions.Images,
                    base64: true,
                    quality: 0.7,
                });
            }

            if (!result.canceled && result.assets[0].base64) {
                analyzeImage(result.assets[0].base64);
            }
        } catch (error) {
            Alert.alert("Erro", "Não foi possível capturar a imagem.");
        }
    };

    const analyzeImage = async (base64) => {
        setScanning(true);
        try {
            const result = await VisionService.analyzeVaccineCard(base64);

            if (result && result.vaccines) {
                const newVaccines = [...vaccines, ...result.vaccines.map(v => ({
                    ...v,
                    id: Date.now().toString() + Math.random(),
                    status: 'ok' // Assume scanned ones are taken
                }))];

                await saveVaccines(newVaccines);

                await GamificationService.addPoints('VACCINE_SCAN');
                Alert.alert("Sucesso!", `IA identificou ${result.vaccines.length} vacinas.\n\n+50 XP`);
            } else {
                Alert.alert("IA", "Não foi possível identificar vacinas legíveis. Tente novamente com mais luz.");
            }
        } catch (error) {
            Alert.alert("Erro", "Falha na análise da IA.");
        } finally {
            setScanning(false);
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'ok': return Colors.success;
            case 'late': return Colors.error;
            case 'pending': return Colors.warning;
            default: return Colors.textSecondary;
        }
    };

    const getStatusLabel = (status) => {
        switch (status) {
            case 'ok': return 'Em dia';
            case 'late': return 'Atrasada';
            case 'pending': return 'Pendente';
            default: return 'Desconhecido';
        }
    };

    const renderItem = ({ item }) => (
        <View style={styles.card}>
            <View style={[styles.statusStrip, { backgroundColor: getStatusColor(item.status) }]} />
            <View style={styles.cardContent}>
                <View style={styles.cardHeader}>
                    <Text style={styles.vaccineName}>{item.name}</Text>
                    <View style={[styles.badge, { backgroundColor: getStatusColor(item.status) + '20' }]}>
                        <Text style={[styles.badgeText, { color: getStatusColor(item.status) }]}>
                            {getStatusLabel(item.status)}
                        </Text>
                    </View>
                </View>

                <View style={styles.cardDetails}>
                    <View style={styles.detailRow}>
                        <Ionicons name="calendar-outline" size={16} color={Colors.textSecondary} />
                        <Text style={styles.detailText}>
                            Aplicada: {item.date ? item.date.split('-').reverse().join('/') : '--/--/----'}
                        </Text>
                    </View>
                    <View style={styles.detailRow}>
                        <Ionicons name="time-outline" size={16} color={Colors.textSecondary} />
                        <Text style={styles.detailText}>
                            Próxima: {item.nextDue ? item.nextDue.split('-').reverse().join('/') : '--/--/----'}
                        </Text>
                    </View>
                </View>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
                <View>
                    <Text style={styles.headerTitle}>Carteira de Vacinação</Text>
                    <Text style={styles.headerSubtitle}>{profile.nome} ({isPet ? 'Pet' : 'Familiar'})</Text>
                </View>
                <TouchableOpacity onPress={handleScan} style={styles.scanButton}>
                    <Ionicons name="scan" size={24} color={Colors.primary} />
                </TouchableOpacity>
            </View>

            {/* Content */}
            <FlatList
                data={vaccines}
                keyExtractor={item => item.id}
                renderItem={renderItem}
                contentContainerStyle={styles.listContent}
                ListEmptyComponent={
                    <View style={styles.emptyState}>
                        <Ionicons name="medkit-outline" size={64} color={Colors.textTertiary} />
                        <Text style={styles.emptyText}>Nenhuma vacina registrada.</Text>
                        <TouchableOpacity style={styles.emptyButton} onPress={handleScan}>
                            <Text style={styles.emptyButtonText}>Escanear Cartão</Text>
                        </TouchableOpacity>
                    </View>
                }
            />

            {/* Loading Modal */}
            {scanning && (
                <View style={styles.loadingOverlay}>
                    <View style={styles.loadingBox}>
                        <ActivityIndicator size="large" color={Colors.primary} />
                        <Text style={styles.loadingText}>IA analisando carteira...</Text>
                        <Text style={styles.loadingSubText}>Identificando datas e doses</Text>
                    </View>
                </View>
            )}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: Spacing.md,
        backgroundColor: Colors.surface,
        borderBottomWidth: 1,
        borderBottomColor: Colors.surfaceVariant,
    },
    backButton: {
        padding: Spacing.sm,
    },
    headerTitle: {
        fontSize: Typography.sizes.lg,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
    },
    headerSubtitle: {
        fontSize: Typography.sizes.sm,
        color: Colors.textSecondary,
    },
    scanButton: {
        padding: Spacing.sm,
        backgroundColor: Colors.primary + '10',
        borderRadius: BorderRadius.full,
    },
    listContent: {
        padding: Spacing.md,
    },
    card: {
        flexDirection: 'row',
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.md,
        marginBottom: Spacing.md,
        overflow: 'hidden',
        ...Shadows.sm,
    },
    statusStrip: {
        width: 6,
        height: '100%',
    },
    cardContent: {
        flex: 1,
        padding: Spacing.md,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.sm,
    },
    vaccineName: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
        flex: 1,
    },
    badge: {
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 12,
    },
    badgeText: {
        fontSize: Typography.sizes.xs,
        fontFamily: Typography.fontFamily.bold,
    },
    cardDetails: {
        gap: 4,
    },
    detailRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    detailText: {
        fontSize: Typography.sizes.sm,
        color: Colors.textSecondary,
    },
    emptyState: {
        alignItems: 'center',
        justifyContent: 'center',
        padding: Spacing.xl,
        marginTop: Spacing.xl,
    },
    emptyText: {
        fontSize: Typography.sizes.md,
        color: Colors.textSecondary,
        marginTop: Spacing.md,
        marginBottom: Spacing.lg,
    },
    emptyButton: {
        backgroundColor: Colors.primary,
        paddingHorizontal: Spacing.xl,
        paddingVertical: Spacing.md,
        borderRadius: BorderRadius.md,
    },
    emptyButtonText: {
        color: '#FFF',
        fontFamily: Typography.fontFamily.bold,
    },
    loadingOverlay: {
        position: 'absolute',
        top: 0, left: 0, right: 0, bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.7)',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000,
    },
    loadingBox: {
        backgroundColor: Colors.surface,
        padding: Spacing.xl,
        borderRadius: BorderRadius.lg,
        alignItems: 'center',
        width: '80%',
    },
    loadingText: {
        marginTop: Spacing.lg,
        fontSize: Typography.sizes.lg,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
    },
    loadingSubText: {
        marginTop: Spacing.xs,
        fontSize: Typography.sizes.sm,
        color: Colors.textSecondary,
    },
});


