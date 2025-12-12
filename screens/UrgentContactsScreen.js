import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    TextInput,
    Modal,
    Linking,
    Alert,
    StatusBar,
    ScrollView,
    Image,
    KeyboardAvoidingView,
    Platform
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';

const CATEGORIES = ['Cuidadores', 'Médicos', 'Farmácias', 'Familiares'];

export default function ContactsScreen({ navigation }) {
    const [contacts, setContacts] = useState([]);
    const [activeTab, setActiveTab] = useState('Cuidadores');
    const [modalVisible, setModalVisible] = useState(false);

    const [newName, setNewName] = useState('');
    const [newRole, setNewRole] = useState('');
    const [newPhone, setNewPhone] = useState('');
    const [newCategory, setNewCategory] = useState('Cuidadores');

    const [specialty, setSpecialty] = useState(''); // Médicos
    const [openingHours, setOpeningHours] = useState(''); // Farmácias
    const [relationship, setRelationship] = useState(''); // Familiares
    const [assistanceType, setAssistanceType] = useState(''); // Familiares

    useEffect(() => {
        loadContacts();
    }, []);

    const loadContacts = async () => {
        try {
            const saved = await AsyncStorage.getItem('@vital_contacts');
            let manualContacts = saved ? JSON.parse(saved) : [];

            const profileJson = await AsyncStorage.getItem('@user_security_profile');
            let profileContacts = [];

            if (profileJson) {
                const profile = JSON.parse(profileJson);
                if (profile.emergencyContacts) {
                    profileContacts = profile.emergencyContacts.map((c, i) => ({
                        id: `profile_${i}`,
                        name: c.name,
                        role: c.relation || 'Emergência',
                        phone: c.phone,
                        category: 'Familiares', // Default to Familiares
                        relationship: c.relation,
                        isProfile: true // Flag to prevent deletion
                    }));
                }
            }

            setContacts([...profileContacts, ...manualContacts]);

        } catch (error) {
            console.error('Error loading contacts:', error);
        }
    };

    const saveContact = async () => {
        if (!newName.trim() || !newPhone.trim()) {
            Alert.alert("Erro", "Nome e Telefone são obrigatórios.");
            return;
        }

        const newContact = {
            id: Date.now().toString(),
            name: newName,
            role: newRole || 'Contato',
            phone: newPhone,
            category: newCategory,
            specialty,
            openingHours,
            relationship,
            assistanceType,
            isProfile: false
        };

        const updatedContacts = [...contacts, newContact];
        setContacts(updatedContacts);

        const manualOnly = updatedContacts.filter(c => !c.isProfile);
        await AsyncStorage.setItem('@vital_contacts', JSON.stringify(manualOnly));

        setModalVisible(false);
        resetForm();
    };

    const deleteContact = async (id) => {
        const contactToDelete = contacts.find(c => c.id === id);
        if (contactToDelete?.isProfile) {
            Alert.alert("Aviso", "Este contato vem do seu Perfil de Segurança e não pode ser excluído aqui.");
            return;
        }

        Alert.alert(
            "Excluir Contato",
            "Tem certeza?",
            [
                { text: "Cancelar", style: "cancel" },
                {
                    text: "Excluir",
                    style: "destructive",
                    onPress: async () => {
                        const updated = contacts.filter(c => c.id !== id);
                        setContacts(updated);

                        const manualOnly = updated.filter(c => !c.isProfile);
                        await AsyncStorage.setItem('@vital_contacts', JSON.stringify(manualOnly));
                    }
                }
            ]
        );
    };

    const resetForm = () => {
        setNewName('');
        setNewRole('');
        setNewPhone('');
        setNewCategory(activeTab); // Default to current tab
        setSpecialty('');
        setOpeningHours('');
        setRelationship('');
        setAssistanceType('');
    };

    const handleCall = (phone) => {
        Linking.openURL(`tel:${phone}`);
    };

    const handleWhatsApp = (phone) => {
        const cleanPhone = phone.replace(/\D/g, '');
        Linking.openURL(`whatsapp://send?phone=${cleanPhone}`);
    };

    const filteredContacts = contacts.filter(c => c.category === activeTab);

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Contatos de Urgência</Text>
                <TouchableOpacity
                    onPress={() => {
                        setNewCategory(activeTab);
                        setModalVisible(true);
                    }}
                    style={styles.addButton}
                >
                    <Ionicons name="add" size={24} color="#FFF" />
                </TouchableOpacity>
            </View>

            {/* Tabs */}
            <View style={styles.tabContainer}>
                {CATEGORIES.map(cat => (
                    <TouchableOpacity
                        key={cat}
                        style={[styles.tab, activeTab === cat && styles.activeTab]}
                        onPress={() => setActiveTab(cat)}
                    >
                        <Text style={[styles.tabText, activeTab === cat && styles.activeTabText]}>
                            {cat}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            {/* Grid Content */}
            <ScrollView contentContainerStyle={styles.gridContent}>

                {/* Hero Banner */}
                <View style={styles.heroCard}>
                    <Ionicons name="people" size={64} color="#FFF" />
                    <Text style={styles.heroTitle}>Rede de Apoio</Text>
                    <Text style={styles.heroDesc}>
                        Seus contatos vitais sempre à mão.
                    </Text>
                </View>

                <View style={styles.gridContainer}>
                    {filteredContacts.map((item) => (
                        <View key={item.id} style={styles.gridCard}>
                            <TouchableOpacity
                                style={styles.deleteButton}
                                onPress={() => deleteContact(item.id)}
                            >
                                <Ionicons name="close-circle" size={22} color={Colors.textTertiary} />
                            </TouchableOpacity>

                            <View style={styles.avatarContainer}>
                                <Text style={styles.avatarText}>{item.name[0].toUpperCase()}</Text>
                            </View>

                            <Text style={styles.cardName} numberOfLines={1}>{item.name}</Text>

                            {/* Custom Fields Display */}
                            {item.category === 'Médicos' && item.specialty ? (
                                <Text style={styles.cardDetail} numberOfLines={1}>{item.specialty}</Text>
                            ) : item.category === 'Farmácias' && item.openingHours ? (
                                <Text style={styles.cardDetail} numberOfLines={1}>🕒 {item.openingHours}</Text>
                            ) : item.category === 'Familiares' ? (
                                <View>
                                    {item.relationship ? <Text style={styles.cardDetail}>{item.relationship}</Text> : null}
                                    {item.assistanceType ? <Text style={styles.cardDetailSmall}>({item.assistanceType})</Text> : null}
                                </View>
                            ) : (
                                <Text style={styles.cardRole} numberOfLines={1}>{item.role}</Text>
                            )}

                            <Text style={styles.cardPhone} numberOfLines={1}>{item.phone}</Text>

                            <View style={styles.cardActions}>
                                <TouchableOpacity
                                    style={[styles.actionBtn, { backgroundColor: '#D32F2F' }]}
                                    onPress={() => handleCall(item.phone)}
                                >
                                    <Ionicons name="call" size={18} color="#FFF" />
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={[styles.actionBtn, { backgroundColor: '#25D366' }]}
                                    onPress={() => handleWhatsApp(item.phone)}
                                >
                                    <Ionicons name="logo-whatsapp" size={18} color="#FFF" />
                                </TouchableOpacity>
                                {item.category === 'Farmácias' && (
                                    <TouchableOpacity
                                        style={[styles.actionBtn, { backgroundColor: '#4285F4' }]}
                                        onPress={() => Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.name)}`)}
                                    >
                                        <Ionicons name="map" size={18} color="#FFF" />
                                    </TouchableOpacity>
                                )}
                            </View>
                        </View>
                    ))}

                    {filteredContacts.length === 0 && (
                        <View style={styles.emptyState}>
                            <Ionicons name="people-outline" size={48} color={Colors.textTertiary} />
                            <Text style={styles.emptyText}>Nenhum contato em {activeTab}</Text>
                        </View>
                    )}
                </View>
            </ScrollView>

            {/* Add Contact Modal */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <KeyboardAvoidingView
                        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                        style={{ width: '100%' }}
                    >
                        <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }} keyboardShouldPersistTaps="handled">
                            <View style={styles.modalContent}>
                                <Text style={styles.modalTitle}>Novo Contato de Urgência</Text>

                                {/* Category Selector in Modal */}
                                <View style={styles.categorySelector}>
                                    {CATEGORIES.map(cat => (
                                        <TouchableOpacity
                                            key={cat}
                                            style={[styles.catOption, newCategory === cat && styles.catOptionActive]}
                                            onPress={() => setNewCategory(cat)}
                                        >
                                            <Text style={[styles.catText, newCategory === cat && styles.catTextActive]}>
                                                {cat}
                                            </Text>
                                        </TouchableOpacity>
                                    ))}
                                </View>

                                <TextInput
                                    style={styles.input}
                                    placeholder="Nome (ex: Dr. Silva)"
                                    value={newName}
                                    onChangeText={setNewName}
                                />

                                {/* Conditional Fields */}
                                {newCategory === 'Médicos' && (
                                    <TextInput
                                        style={styles.input}
                                        placeholder="Especialidade (ex: Cardiologista)"
                                        value={specialty}
                                        onChangeText={setSpecialty}
                                    />
                                )}

                                {newCategory === 'Farmácias' && (
                                    <TextInput
                                        style={styles.input}
                                        placeholder="Horário (ex: 24h ou 08h-22h)"
                                        value={openingHours}
                                        onChangeText={setOpeningHours}
                                    />
                                )}

                                {newCategory === 'Familiares' && (
                                    <>
                                        <TextInput
                                            style={styles.input}
                                            placeholder="Grau de Parentesco (ex: Tio)"
                                            value={relationship}
                                            onChangeText={setRelationship}
                                        />
                                        <TextInput
                                            style={styles.input}
                                            placeholder="Tipo de Assistência (ex: Financeira, Transporte)"
                                            value={assistanceType}
                                            onChangeText={setAssistanceType}
                                        />
                                    </>
                                )}

                                { }
                                { }
                                {newCategory === 'Cuidadores' && (
                                    <TextInput
                                        style={styles.input}
                                        placeholder="Função (ex: Enfermeiro)"
                                        value={newRole}
                                        onChangeText={setNewRole}
                                    />
                                )}

                                <TextInput
                                    style={styles.input}
                                    placeholder="Telefone"
                                    value={newPhone}
                                    onChangeText={setNewPhone}
                                    keyboardType="phone-pad"
                                />

                                <View style={styles.modalButtons}>
                                    <TouchableOpacity
                                        style={[styles.modalButton, styles.cancelButton]}
                                        onPress={() => setModalVisible(false)}
                                    >
                                        <Text style={styles.cancelButtonText}>Cancelar</Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity
                                        style={[styles.modalButton, styles.saveButton]}
                                        onPress={saveContact}
                                    >
                                        <Text style={styles.saveButtonText}>Salvar</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        </ScrollView>
                    </KeyboardAvoidingView>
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
        color: '#D32F2F', // Red Title
    },
    addButton: {
        backgroundColor: '#D32F2F', // Red Button
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    tabContainer: {
        flexDirection: 'row',
        padding: Spacing.md,
        backgroundColor: Colors.background,
        gap: 8,
    },
    tab: {
        flex: 1,
        paddingVertical: 10,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.md,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        elevation: 0, // Ensure no shadow
    },
    activeTab: {
        backgroundColor: '#D32F2F', // Red Active
        borderColor: '#D32F2F',
    },
    tabText: {
        fontSize: 12,
        color: Colors.textSecondary,
        fontWeight: '600',
    },
    activeTabText: {
        color: '#FFF', // White Text on Red
        fontWeight: 'bold',
    },
    gridContent: {
        padding: Spacing.md,
    },
    heroCard: {
        backgroundColor: '#D32F2F', // Red for Humans
        borderRadius: BorderRadius.xl,
        padding: Spacing.xl,
        alignItems: 'center',
        marginBottom: Spacing.xl,
        ...Shadows.md,
    },
    heroTitle: {
        fontSize: Typography.sizes.xl,
        fontFamily: Typography.fontFamily.bold,
        color: '#FFF',
        marginTop: Spacing.md,
        marginBottom: Spacing.xs,
    },
    heroDesc: {
        fontSize: Typography.sizes.md,
        color: 'rgba(255,255,255,0.9)',
        textAlign: 'center',
    },
    gridContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    gridCard: {
        width: '48%', // 2 columns with gap
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.md,
        padding: Spacing.md,
        marginBottom: Spacing.md,
        alignItems: 'center',
        ...Shadows.sm,
        borderWidth: 1,
        borderColor: '#E0E0E0',
    },
    deleteButton: {
        position: 'absolute',
        top: 8,
        right: 8,
        zIndex: 1,
    },
    avatarContainer: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#E3F2FD',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
        marginTop: 8,
    },
    avatarText: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#1565C0',
    },
    cardName: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
        marginBottom: 4,
        textAlign: 'center',
    },
    cardRole: {
        fontSize: Typography.sizes.sm,
        color: Colors.textSecondary,
        marginBottom: 4,
        textAlign: 'center',
    },
    cardDetail: {
        fontSize: Typography.sizes.sm,
        color: Colors.textSecondary,
        marginBottom: 2,
        textAlign: 'center',
        fontWeight: '500',
    },
    cardDetailSmall: {
        fontSize: 12,
        color: Colors.textTertiary,
        marginBottom: 4,
        textAlign: 'center',
    },
    cardPhone: {
        fontSize: Typography.sizes.xs,
        color: '#1565C0',
        fontWeight: '600',
        marginBottom: 12,
    },
    cardActions: {
        flexDirection: 'row',
        gap: 12,
    },
    actionBtn: {
        width: 36,
        height: 36,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyState: {
        width: '100%',
        alignItems: 'center',
        marginTop: 40,
    },
    emptyText: {
        marginTop: 12,
        color: Colors.textSecondary,
        fontSize: Typography.sizes.md,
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
    categorySelector: {
        flexDirection: 'row',
        marginBottom: Spacing.lg,
        backgroundColor: Colors.background,
        padding: 4,
        borderRadius: BorderRadius.md,
    },
    catOption: {
        flex: 1,
        paddingVertical: 8,
        alignItems: 'center',
        borderRadius: BorderRadius.sm,
    },
    catOptionActive: {
        backgroundColor: Colors.surface,
        ...Shadows.sm,
    },
    catText: {
        fontSize: 12,
        color: Colors.textSecondary,
        fontWeight: '600',
    },
    catTextActive: {
        color: Colors.primary,
        fontWeight: 'bold',
    },
    input: {
        borderWidth: 1,
        borderColor: Colors.surfaceVariant,
        borderRadius: BorderRadius.md,
        padding: Spacing.md,
        marginBottom: Spacing.md,
        fontSize: Typography.sizes.md,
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
        backgroundColor: '#D32F2F', // Red Save Button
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


