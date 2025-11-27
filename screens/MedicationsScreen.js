import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    TextInput,
    Modal,
    Alert,
    StatusBar,
    ScrollView,
    SectionList
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';

const PERIODS = [
    { id: 'morning', label: 'Manhã', icon: 'sunny', color: '#FFB74D' },
    { id: 'afternoon', label: 'Tarde', icon: 'partly-sunny', color: '#4FC3F7' },
    { id: 'night', label: 'Noite', icon: 'moon', color: '#7986CB' }
];

export default function MedicationsScreen({ navigation }) {
    const [medications, setMedications] = useState([]);
    const [modalVisible, setModalVisible] = useState(false);

    // Form State
    const [name, setName] = useState('');
    const [dosage, setDosage] = useState('');
    const [time, setTime] = useState('');
    const [period, setPeriod] = useState('morning'); // morning, afternoon, night

    useEffect(() => {
        loadMedications();
    }, []);

    const loadMedications = async () => {
        try {
            const saved = await AsyncStorage.getItem('@medications_timeline');
            if (saved) {
                setMedications(JSON.parse(saved));
            }
        } catch (error) {
            console.error('Error loading medications:', error);
        }
    };

    const saveMedication = async () => {
        if (!name.trim() || !time.trim()) {
            Alert.alert("Erro", "Nome e Horário são obrigatórios.");
            return;
        }

        const newMed = {
            id: Date.now().toString(),
            name,
            dosage,
            time,
            period,
            taken: false
        };

        const updated = [...medications, newMed];
        setMedications(updated);
        await AsyncStorage.setItem('@medications_timeline', JSON.stringify(updated));

        setModalVisible(false);
        resetForm();
    };

    const toggleTaken = async (id) => {
        const updated = medications.map(m =>
            m.id === id ? { ...m, taken: !m.taken } : m
        );
        setMedications(updated);
        await AsyncStorage.setItem('@medications_timeline', JSON.stringify(updated));
    };

    const deleteMedication = async (id) => {
        Alert.alert("Excluir", "Remover este medicamento?", [
            { text: "Não" },
            {
                text: "Sim",
                onPress: async () => {
                    const updated = medications.filter(m => m.id !== id);
                    setMedications(updated);
                    await AsyncStorage.setItem('@medications_timeline', JSON.stringify(updated));
                }
            }
        ]);
    };

    const resetForm = () => {
        setName('');
        setDosage('');
        setTime('');
        setPeriod('morning');
    };

    const getSections = () => {
        return PERIODS.map(p => ({
            title: p.label,
            periodId: p.id,
            icon: p.icon,
            color: p.color,
            data: medications.filter(m => m.period === p.id).sort((a, b) => a.time.localeCompare(b.time))
        })).filter(section => section.data.length > 0 || true); // Keep sections even if empty? Let's keep for structure
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Saúde & Rotina</Text>
                <TouchableOpacity onPress={() => setModalVisible(true)} style={styles.addButton}>
                    <Ionicons name="add" size={24} color="#FFF" />
                </TouchableOpacity>
            </View>

            <SectionList
                sections={getSections()}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                renderSectionHeader={({ section: { title, icon, color } }) => (
                    <View style={styles.sectionHeader}>
                        <View style={[styles.sectionIcon, { backgroundColor: color }]}>
                            <Ionicons name={icon} size={16} color="#FFF" />
                        </View>
                        <Text style={styles.sectionTitle}>{title}</Text>
                    </View>
                )}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={[styles.card, item.taken && styles.cardTaken]}
                        onLongPress={() => deleteMedication(item.id)}
                        onPress={() => toggleTaken(item.id)}
                        activeOpacity={0.8}
                    >
                        <View style={styles.timeColumn}>
                            <Text style={styles.timeText}>{item.time}</Text>
                        </View>

                        <View style={styles.infoColumn}>
                            <Text style={[styles.medName, item.taken && styles.textTaken]}>{item.name}</Text>
                            {item.dosage ? <Text style={styles.medDosage}>{item.dosage}</Text> : null}
                        </View>

                        <View style={[styles.checkCircle, item.taken && styles.checkCircleActive]}>
                            {item.taken && <Ionicons name="checkmark" size={16} color="#FFF" />}
                        </View>
                    </TouchableOpacity>
                )}
                ListEmptyComponent={
                    <View style={styles.emptyState}>
                        <Text style={styles.emptyText}>Nenhuma rotina cadastrada.</Text>
                    </View>
                }
            />

            {/* Add Modal */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>Nova Rotina</Text>

                        {/* Period Selector */}
                        <View style={styles.periodSelector}>
                            {PERIODS.map(p => (
                                <TouchableOpacity
                                    key={p.id}
                                    style={[
                                        styles.periodOption,
                                        period === p.id && { backgroundColor: p.color, borderColor: p.color }
                                    ]}
                                    onPress={() => setPeriod(p.id)}
                                >
                                    <Ionicons
                                        name={p.icon}
                                        size={20}
                                        color={period === p.id ? '#FFF' : Colors.textSecondary}
                                    />
                                    <Text style={[
                                        styles.periodText,
                                        period === p.id && { color: '#FFF', fontWeight: 'bold' }
                                    ]}>
                                        {p.label}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>

                        <TextInput
                            style={styles.input}
                            placeholder="O que fazer? (ex: Vitamina C)"
                            value={name}
                            onChangeText={setName}
                        />
                        <View style={styles.row}>
                            <TextInput
                                style={[styles.input, { flex: 1, marginRight: 8 }]}
                                placeholder="Dose (ex: 1 cp)"
                                value={dosage}
                                onChangeText={setDosage}
                            />
                            <TextInput
                                style={[styles.input, { flex: 1 }]}
                                placeholder="Horário (ex: 08:00)"
                                value={time}
                                onChangeText={setTime}
                                keyboardType="numbers-and-punctuation"
                            />
                        </View>

                        <View style={styles.modalButtons}>
                            <TouchableOpacity
                                style={[styles.modalButton, styles.cancelButton]}
                                onPress={() => setModalVisible(false)}
                            >
                                <Text style={styles.cancelButtonText}>Cancelar</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.modalButton, styles.saveButton]}
                                onPress={saveMedication}
                            >
                                <Text style={styles.saveButtonText}>Salvar</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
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
    headerTitle: {
        fontSize: Typography.sizes.lg,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
    },
    addButton: {
        backgroundColor: Colors.primary,
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    listContent: {
        padding: Spacing.md,
        paddingBottom: 80,
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: Spacing.md,
        marginBottom: Spacing.sm,
    },
    sectionIcon: {
        width: 24,
        height: 24,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 8,
    },
    sectionTitle: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textSecondary,
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.md,
        padding: Spacing.md,
        marginBottom: 8,
        ...Shadows.sm,
        borderLeftWidth: 4,
        borderLeftColor: Colors.primary,
    },
    cardTaken: {
        backgroundColor: '#F5F5F5',
        borderLeftColor: Colors.success,
        opacity: 0.8,
    },
    timeColumn: {
        marginRight: 16,
        alignItems: 'center',
        justifyContent: 'center',
    },
    timeText: {
        fontSize: Typography.sizes.md,
        fontWeight: 'bold',
        color: Colors.textPrimary,
    },
    infoColumn: {
        flex: 1,
    },
    medName: {
        fontSize: Typography.sizes.md,
        fontWeight: '600',
        color: Colors.textPrimary,
    },
    textTaken: {
        textDecorationLine: 'line-through',
        color: Colors.textTertiary,
    },
    medDosage: {
        fontSize: Typography.sizes.sm,
        color: Colors.textSecondary,
    },
    checkCircle: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: Colors.surfaceVariant,
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkCircleActive: {
        backgroundColor: Colors.success,
        borderColor: Colors.success,
    },
    emptyState: {
        alignItems: 'center',
        marginTop: 40,
    },
    emptyText: {
        color: Colors.textTertiary,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        padding: Spacing.lg,
    },
    modalContent: {
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.lg,
        padding: Spacing.lg,
        ...Shadows.md,
    },
    modalTitle: {
        fontSize: Typography.sizes.lg,
        fontFamily: Typography.fontFamily.bold,
        marginBottom: Spacing.lg,
        textAlign: 'center',
    },
    periodSelector: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: Spacing.lg,
        gap: 8,
    },
    periodOption: {
        flex: 1,
        alignItems: 'center',
        padding: 8,
        borderRadius: BorderRadius.md,
        borderWidth: 1,
        borderColor: Colors.surfaceVariant,
        backgroundColor: Colors.background,
    },
    periodText: {
        fontSize: 12,
        marginTop: 4,
        color: Colors.textSecondary,
    },
    input: {
        borderWidth: 1,
        borderColor: Colors.surfaceVariant,
        borderRadius: BorderRadius.md,
        padding: Spacing.md,
        marginBottom: Spacing.md,
        fontSize: Typography.sizes.md,
    },
    row: {
        flexDirection: 'row',
    },
    modalButtons: {
        flexDirection: 'row',
        gap: Spacing.md,
        marginTop: Spacing.md,
    },
    modalButton: {
        flex: 1,
        padding: Spacing.md,
        borderRadius: BorderRadius.md,
        alignItems: 'center',
    },
    cancelButton: {
        backgroundColor: Colors.surfaceVariant,
    },
    saveButton: {
        backgroundColor: Colors.primary,
    },
    cancelButtonText: {
        color: Colors.textPrimary,
        fontWeight: 'bold',
    },
    saveButtonText: {
        color: '#FFF',
        fontWeight: 'bold',
    },
});
