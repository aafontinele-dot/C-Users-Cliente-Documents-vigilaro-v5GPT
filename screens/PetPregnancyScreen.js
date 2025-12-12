import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    TextInput,
    Alert,
    StatusBar,
    Modal
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';

export default function PetPregnancyScreen({ navigation, route }) {
    const pet = route.params?.pet;
    const [matingDate, setMatingDate] = useState(''); // DD/MM/YYYY
    const [dueDate, setDueDate] = useState(null);
    const [weeksPregnant, setWeeksPregnant] = useState(0);
    const [litterSize, setLitterSize] = useState('');
    const [isPregnant, setIsPregnant] = useState(false);

    // Validacao: se nao tiver pet, voltar
    useEffect(() => {
        if (!pet) {
            Alert.alert('Erro', 'Nenhum pet selecionado.', [
                { text: 'OK', onPress: () => navigation.goBack() }
            ]);
            return;
        }
        if (pet.pregnancy) {
            setMatingDate(pet.pregnancy.matingDate);
            calculatePregnancy(pet.pregnancy.matingDate);
            setIsPregnant(true);
        }
    }, []);

    const calculatePregnancy = (dateStr) => {
        const parts = dateStr.split('/');
        if (parts.length !== 3) return;

        const day = parseInt(parts[0]);
        const month = parseInt(parts[1]) - 1;
        const year = parseInt(parts[2]);

        const mating = new Date(year, month, day);
        if (isNaN(mating.getTime())) return;

        const gestationDays = pet.especie === 'Gato' ? 65 : 63;

        const due = new Date(mating);
        due.setDate(due.getDate() + gestationDays);

        setDueDate(due);

        const today = new Date();
        const diffTime = Math.abs(today - mating);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        setWeeksPregnant(Math.floor(diffDays / 7));
    };

    const handleSave = async () => {
        if (!matingDate || !dueDate) {
            Alert.alert("Erro", "Informe a data do cruzamento corretamente (DD/MM/AAAA).");
            return;
        }

        const updatedPet = {
            ...pet,
            pregnancy: {
                matingDate,
                dueDate: dueDate.toISOString(),
                active: true
            }
        };

        await updatePetInStorage(updatedPet);
        setIsPregnant(true);
        Alert.alert("Sucesso", "Gestão de prenhêz iniciada!");
    };

    const handleBirth = async () => {
        if (!litterSize) {
            Alert.alert("Erro", "Informe a quantidade de filhotes.");
            return;
        }

        const updatedPet = {
            ...pet,
            pregnancy: null, // Clear pregnancy
            lastLitter: {
                date: new Date().toISOString(),
                size: litterSize
            }
        };

        await updatePetInStorage(updatedPet);
        setIsPregnant(false);
        setMatingDate('');
        setDueDate(null);
        setLitterSize('');
        Alert.alert("Parabéns!", `Nascimento de ${litterSize} filhotes registrado!`);
        navigation.goBack();
    };

    const updatePetInStorage = async (updatedPet) => {
        try {
            const stored = await AsyncStorage.getItem('@perfis');
            const profiles = stored ? JSON.parse(stored) : [];
            const newProfiles = profiles.map(p => p.id === updatedPet.id ? updatedPet : p);
            await AsyncStorage.setItem('@perfis', JSON.stringify(newProfiles));
        } catch (e) {
            console.error("Error updating pet:", e);
        }
    };

    const formatDate = (date) => {
        if (!date) return '';
        return `${date.getDate().toString().padStart(2, '0')}/${(date.getMonth() + 1).toString().padStart(2, '0')}/${date.getFullYear()}`;
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#E91E63" />

            <LinearGradient
                colors={['#E91E63', '#F48FB1']}
                style={styles.header}
            >
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#FFF" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Gestão de Prenhêz</Text>
                <View style={{ width: 40 }} />
            </LinearGradient>

            <ScrollView contentContainerStyle={styles.content}>

                {/* Pet Info */}
                <View style={styles.petCard}>
                    <View style={styles.avatarContainer}>
                        <Ionicons name="paw" size={32} color="#E91E63" />
                    </View>
                    <View>
                        <Text style={styles.petName}>{pet.nome}</Text>
                        <Text style={styles.petDetail}>{pet.especie} • {pet.raca || 'Raça não inf.'}</Text>
                    </View>
                </View>

                {!isPregnant ? (
                    <View style={styles.setupCard}>
                        <Text style={styles.cardTitle}>Iniciar Acompanhamento</Text>
                        <Text style={styles.label}>Data do Cruzamento (DD/MM/AAAA)</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Ex: 01/12/2025"
                            value={matingDate}
                            onChangeText={(t) => {
                                setMatingDate(t);
                                if (t.length === 10) calculatePregnancy(t);
                            }}
                            keyboardType="numbers-and-punctuation"
                            maxLength={10}
                        />

                        {dueDate && (
                            <View style={styles.predictionBox}>
                                <Text style={styles.predictionLabel}>Previsão do Parto:</Text>
                                <Text style={styles.predictionValue}>{formatDate(dueDate)}</Text>
                                <Text style={styles.predictionSub}>
                                    (~{pet.especie === 'Gato' ? 65 : 63} dias de gestação)
                                </Text>
                            </View>
                        )}

                        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                            <Text style={styles.saveButtonText}>Confirmar Prenhêz</Text>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <>
                        {/* Status Card */}
                        <View style={styles.statusCard}>
                            <View style={styles.statusHeader}>
                                <Text style={styles.statusTitle}>Gestação em Andamento</Text>
                                <View style={styles.weekBadge}>
                                    <Text style={styles.weekText}>{weeksPregnant}ª Semana</Text>
                                </View>
                            </View>

                            <View style={styles.timelineContainer}>
                                <View style={styles.timelineBar}>
                                    <View style={[styles.timelineProgress, { width: `${(weeksPregnant / 9) * 100}%` }]} />
                                </View>
                                <View style={styles.timelineLabels}>
                                    <Text style={styles.timelineLabel}>Início</Text>
                                    <Text style={styles.timelineLabel}>Parto</Text>
                                </View>
                            </View>

                            <View style={styles.infoRow}>
                                <View style={styles.infoItem}>
                                    <Text style={styles.infoLabel}>Cruzamento</Text>
                                    <Text style={styles.infoValue}>{matingDate}</Text>
                                </View>
                                <View style={styles.infoItem}>
                                    <Text style={styles.infoLabel}>Previsão</Text>
                                    <Text style={styles.infoValue}>{formatDate(dueDate)}</Text>
                                </View>
                            </View>
                        </View>

                        {/* Weekly Tips */}
                        <View style={styles.tipsCard}>
                            <Text style={styles.cardTitle}>Dicas da Semana</Text>
                            <Text style={styles.tipText}>
                                {weeksPregnant < 3
                                    ? "Nas primeiras semanas, a alimentação pode continuar normal. Evite estresse excessivo."
                                    : weeksPregnant < 6
                                        ? "O apetite pode aumentar. Consulte o veterinário sobre ração para filhotes (mais rica em nutrientes)."
                                        : "Prepare o 'ninho' em um local calmo. A barriga já deve estar bem visível."}
                            </Text>
                        </View>

                        {/* Register Birth */}
                        <View style={styles.birthCard}>
                            <Text style={styles.cardTitle}>Registrar Nascimento</Text>
                            <Text style={styles.label}>Quantidade de Filhotes</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="Ex: 5"
                                value={litterSize}
                                onChangeText={setLitterSize}
                                keyboardType="numeric"
                            />
                            <TouchableOpacity style={styles.birthButton} onPress={handleBirth}>
                                <Ionicons name="gift-outline" size={24} color="#FFF" />
                                <Text style={styles.birthButtonText}>Finalizar Gestação</Text>
                            </TouchableOpacity>
                        </View>
                    </>
                )}

            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FCE4EC', // Light Pink
    },
    header: {
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.xl,
        paddingTop: 60,
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
        ...Shadows.md,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#FFF',
    },
    content: {
        padding: Spacing.lg,
        gap: Spacing.md,
    },
    petCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFF',
        padding: Spacing.md,
        borderRadius: BorderRadius.lg,
        ...Shadows.sm,
    },
    avatarContainer: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: '#FCE4EC',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.md,
    },
    petName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: Colors.textPrimary,
    },
    petDetail: {
        color: Colors.textSecondary,
    },
    setupCard: {
        backgroundColor: '#FFF',
        padding: Spacing.lg,
        borderRadius: BorderRadius.lg,
        ...Shadows.sm,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: Colors.textPrimary,
        marginBottom: Spacing.md,
    },
    label: {
        fontSize: 14,
        fontWeight: 'bold',
        color: Colors.textSecondary,
        marginBottom: 8,
    },
    input: {
        backgroundColor: '#F5F5F5',
        padding: 12,
        borderRadius: BorderRadius.md,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        fontSize: 16,
        marginBottom: Spacing.md,
    },
    predictionBox: {
        backgroundColor: '#E3F2FD',
        padding: Spacing.md,
        borderRadius: BorderRadius.md,
        alignItems: 'center',
        marginBottom: Spacing.lg,
    },
    predictionLabel: {
        color: '#2196F3',
        fontWeight: 'bold',
    },
    predictionValue: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#1565C0',
        marginVertical: 4,
    },
    predictionSub: {
        fontSize: 12,
        color: '#2196F3',
    },
    saveButton: {
        backgroundColor: '#E91E63',
        padding: 16,
        borderRadius: BorderRadius.md,
        alignItems: 'center',
    },
    saveButtonText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 16,
    },
    statusCard: {
        backgroundColor: '#FFF',
        padding: Spacing.lg,
        borderRadius: BorderRadius.lg,
        ...Shadows.sm,
    },
    statusHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.lg,
    },
    statusTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#E91E63',
    },
    weekBadge: {
        backgroundColor: '#FCE4EC',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
    },
    weekText: {
        color: '#C2185B',
        fontWeight: 'bold',
        fontSize: 12,
    },
    timelineContainer: {
        marginBottom: Spacing.lg,
    },
    timelineBar: {
        height: 8,
        backgroundColor: '#F5F5F5',
        borderRadius: 4,
        marginBottom: 8,
        overflow: 'hidden',
    },
    timelineProgress: {
        height: '100%',
        backgroundColor: '#E91E63',
        borderRadius: 4,
    },
    timelineLabels: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    timelineLabel: {
        fontSize: 12,
        color: Colors.textTertiary,
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        borderTopWidth: 1,
        borderTopColor: '#F5F5F5',
        paddingTop: Spacing.md,
    },
    infoItem: {
        alignItems: 'center',
        flex: 1,
    },
    infoLabel: {
        fontSize: 12,
        color: Colors.textSecondary,
        marginBottom: 4,
    },
    infoValue: {
        fontSize: 16,
        fontWeight: 'bold',
        color: Colors.textPrimary,
    },
    tipsCard: {
        backgroundColor: '#FFF',
        padding: Spacing.lg,
        borderRadius: BorderRadius.lg,
        ...Shadows.sm,
    },
    tipText: {
        fontSize: 14,
        color: Colors.textSecondary,
        lineHeight: 22,
    },
    birthCard: {
        backgroundColor: '#FFF',
        padding: Spacing.lg,
        borderRadius: BorderRadius.lg,
        ...Shadows.sm,
        marginBottom: 40,
    },
    birthButton: {
        backgroundColor: '#4CAF50',
        padding: 16,
        borderRadius: BorderRadius.md,
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 8,
    },
    birthButtonText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 16,
    },
});


