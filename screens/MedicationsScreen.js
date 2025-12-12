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
    const [manageMode, setManageMode] = useState(null); // 'add', 'edit', 'delete', null
    const [editingId, setEditingId] = useState(null);

    const [name, setName] = useState('');
    const [dosage, setDosage] = useState('');
    const [time, setTime] = useState('');
    const [period, setPeriod] = useState('morning');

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

        let updated;
        if (manageMode === 'edit' && editingId) {
            updated = medications.map(m => m.id === editingId ? { ...m, name, dosage, time, period } : m);
        } else {
            const newMed = {
                id: Date.now().toString(),
                name,
                dosage,
                time,
                period,
                taken: false
            };
            updated = [...medications, newMed];
        }

        setMedications(updated);
        await AsyncStorage.setItem('@medications_timeline', JSON.stringify(updated));

        setModalVisible(false);
        resetForm();
        setManageMode(null);
    };

    const toggleTaken = async (id) => {
        if (manageMode === 'delete') {
            deleteMedication(id);
            return;
        }
        if (manageMode === 'edit') {
            const med = medications.find(m => m.id === id);
            if (med) {
                setName(med.name);
                setDosage(med.dosage);
                setTime(med.time);
                setPeriod(med.period);
                setEditingId(med.id);
                setModalVisible(true);
            }
            return;
        }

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
        setEditingId(null);
    };

    const getSections = () => {
        return PERIODS.map(p => ({
            title: p.label,
            periodId: p.id,
            icon: p.icon,
            color: p.color,
            data: medications.filter(m => m.period === p.id).sort((a, b) => a.time.localeCompare(b.time))
        })).filter(section => section.data.length > 0 || true);
    };

    const handleManageAction = (action) => {
        if (action === 'add') {
            setManageMode('add');
            resetForm();
            setModalVisible(true);
        } else if (action === 'edit') {
            setManageMode(manageMode === 'edit' ? null : 'edit');
        } else if (action === 'delete') {
            setManageMode(manageMode === 'delete' ? null : 'delete');
        }
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Hora do Remédio</Text>
                <View style={{ width: 24 }} />
            </View>

            <View style={styles.content}>
                {/* CARD 1: Meus Remédios */}
                <View style={styles.mainCard}>
                    <Text style={styles.cardTitle}>Meus Remédios</Text>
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
                                style={[
                                    styles.itemCard,
                                    item.taken && styles.itemCardTaken,
                                    manageMode === 'delete' && styles.itemCardDelete,
                                    manageMode === 'edit' && styles.itemCardEdit
                                ]}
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
                                    {manageMode === 'delete' ? (
                                        <Ionicons name="trash" size={16} color={Colors.error} />
                                    ) : manageMode === 'edit' ? (
                                        <Ionicons name="pencil" size={16} color={Colors.primary} />
                                    ) : (
                                        item.taken && <Ionicons name="checkmark" size={16} color="#FFF" />
                                    )}
                                </View>
                            </TouchableOpacity>
                        )}
                        ListEmptyComponent={
                            <View style={styles.emptyState}>
                                <Text style={styles.emptyText}>Nenhum medicamento cadastrado.</Text>
                            </View>
                        }
                    />
                </View>

                {/* CARD 2: Gerenciar */}
                <View style={styles.manageCard}>
                    <Text style={styles.cardTitle}>Gerenciar</Text>
                    <View style={styles.manageButtonsRow}>
                        <TouchableOpacity style={styles.manageBtn} onPress={() => handleManageAction('add')}>
                            <View style={[styles.manageIcon, { backgroundColor: '#E8F5E9' }]}>
                                <Ionicons name="add" size={24} color="Colors.success" />
                            </View>
                            <Text style={styles.manageLabel}>Incluir</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.manageBtn, manageMode === 'edit' && styles.manageBtnActive]}
                            onPress={() => handleManageAction('edit')}
                        >
                            <View style={[styles.manageIcon, { backgroundColor: '#E3F2FD' }]}>
                                <Ionicons name="create" size={24} color="Colors.primary" />
                            </View>
                            <Text style={styles.manageLabel}>Alterar</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.manageBtn, manageMode === 'delete' && styles.manageBtnActive]}
                            onPress={() => handleManageAction('delete')}
                        >
                            <View style={[styles.manageIcon, { backgroundColor: '#FFEBEE' }]}>
                                <Ionicons name="trash" size={24} color="#F44336" />
                            </View>
                            <Text style={styles.manageLabel}>Excluir</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>

            {/* Add/Edit Modal */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>{manageMode === 'edit' ? 'Editar Medicamento' : 'Novo Medicamento'}</Text>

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
                            placeholder="Nome do Medicamento"
                            value={name}
                            onChangeText={setName}
                        />
                        <View style={styles.row}>
                            <TextInput
                                style={[styles.input, { flex: 1, marginRight: 8 }]}
                                placeholder="Dose"
                                value={dosage}
                                onChangeText={setDosage}
                            />
                            <TextInput
                                style={[styles.input, { flex: 1 }]}
                                placeholder="Horário (00:00)"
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
    content: {
        flex: 1,
        padding: Spacing.md,
    },
    mainCard: {
        flex: 1,
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.lg,
        padding: Spacing.md,
        marginBottom: Spacing.md,
        ...Shadows.sm,
    },
    manageCard: {
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.lg,
        padding: Spacing.md,
        ...Shadows.sm,
    },
    cardTitle: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
        marginBottom: Spacing.md,
    },
    listContent: {
        paddingBottom: 20,
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: Spacing.sm,
        marginBottom: Spacing.xs,
    },
    sectionIcon: {
        width: 20,
        height: 20,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 8,
    },
    sectionTitle: {
        fontSize: Typography.sizes.sm,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textSecondary,
    },
    itemCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.background,
        borderRadius: BorderRadius.md,
        padding: 12,
        marginBottom: 8,
        borderWidth: 1,
        borderColor: Colors.surfaceVariant,
    },
    itemCardTaken: {
        opacity: 0.6,
        backgroundColor: '#F5F5F5',
    },
    itemCardDelete: {
        borderColor: Colors.error,
        backgroundColor: '#FFEBEE',
    },
    itemCardEdit: {
        borderColor: Colors.primary,
        backgroundColor: '#E3F2FD',
    },
    timeColumn: {
        marginRight: 12,
        width: 50,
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
    manageButtonsRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
    manageBtn: {
        alignItems: 'center',
        padding: 8,
        borderRadius: 8,
    },
    manageBtnActive: {
        backgroundColor: '#F0F0F0',
    },
    manageIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 4,
    },
    manageLabel: {
        fontSize: Typography.sizes.sm,
        color: Colors.textPrimary,
        fontWeight: '500',
    },
    emptyState: {
        alignItems: 'center',
        marginTop: 20,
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
        gap: 8,
        marginBottom: Spacing.lg,
    },
    periodOption: {
        flex: 1,
        alignItems: 'center',
        padding: 8,
        borderRadius: BorderRadius.md,
        borderWidth: 1,
        borderColor: Colors.surfaceVariant,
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
        padding: 12,
        marginBottom: 12,
        fontSize: Typography.sizes.md,
    },
    row: {
        flexDirection: 'row',
    },
    modalButtons: {
        flexDirection: 'row',
        gap: 12,
        marginTop: 12,
    },
    modalButton: {
        flex: 1,
        padding: 12,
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
        fontWeight: 'bold',
    },
    saveButtonText: {
        color: '#FFF',
        fontWeight: 'bold',
    },
    textTaken: {
        textDecorationLine: 'line-through',
        color: Colors.textTertiary,
    }
});


