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
    Image
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';

const CATEGORIES = ['Família', 'Pets', 'Serviços'];

export default function ContactsScreen({ navigation }) {
    const [contacts, setContacts] = useState([]);
    const [activeTab, setActiveTab] = useState('Família');
    const [modalVisible, setModalVisible] = useState(false);

    // Form State
    const [newName, setNewName] = useState('');
    const [newRole, setNewRole] = useState('');
    const [newPhone, setNewPhone] = useState('');
    const [newCategory, setNewCategory] = useState('Família');

    useEffect(() => {
        loadContacts();
    }, []);

    const loadContacts = async () => {
        try {
            const saved = await AsyncStorage.getItem('@vital_contacts');
            if (saved) {
                setContacts(JSON.parse(saved));
            }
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
            category: newCategory
        };

        const updatedContacts = [...contacts, newContact];
        setContacts(updatedContacts);
        await AsyncStorage.setItem('@vital_contacts', JSON.stringify(updatedContacts));

        setModalVisible(false);
        resetForm();
    };

    const deleteContact = async (id) => {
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
                        await AsyncStorage.setItem('@vital_contacts', JSON.stringify(updated));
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
                <Text style={styles.headerTitle}>Agenda Vital</Text>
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
                <View style={styles.grid}>
                    {filteredContacts.map((item) => (
                        <View key={item.id} style={styles.card}>
                            <TouchableOpacity
                                style={styles.deleteButton}
                                onPress={() => deleteContact(item.id)}
                            >
                                <Ionicons name="close-circle" size={20} color={Colors.textTertiary} />
                            </TouchableOpacity>

                            <View style={styles.avatarContainer}>
                                <Text style={styles.avatarText}>{item.name[0].toUpperCase()}</Text>
                            </View>

                            <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
                            <Text style={styles.role} numberOfLines={1}>{item.role}</Text>

                            <View style={styles.actions}>
                                <TouchableOpacity
                                    style={[styles.actionBtn, { backgroundColor: Colors.success }]}
                                    onPress={() => handleCall(item.phone)}
                                >
                                    <Ionicons name="call" size={20} color="#FFF" />
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={[styles.actionBtn, { backgroundColor: '#25D366' }]}
                                    onPress={() => handleWhatsApp(item.phone)}
                                >
                                    <Ionicons name="logo-whatsapp" size={20} color="#FFF" />
                                </TouchableOpacity>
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
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>Novo Contato</Text>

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
                        <TextInput
                            style={styles.input}
                            placeholder="Função (ex: Pediatra)"
                            value={newRole}
                            onChangeText={setNewRole}
                        />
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
    tabContainer: {
        flexDirection: 'row',
        padding: Spacing.sm,
        backgroundColor: Colors.surface,
        marginBottom: Spacing.sm,
    },
    tab: {
        flex: 1,
        paddingVertical: 12,
        alignItems: 'center',
        borderBottomWidth: 2,
        borderBottomColor: 'transparent',
    },
    activeTab: {
        borderBottomColor: Colors.primary,
    },
    tabText: {
        fontSize: Typography.sizes.md,
        color: Colors.textSecondary,
        fontWeight: '600',
    },
    activeTabText: {
        color: Colors.primary,
        fontWeight: 'bold',
    },
    gridContent: {
        padding: Spacing.md,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    card: {
        width: '48%',
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.lg,
        padding: Spacing.md,
        marginBottom: Spacing.md,
        alignItems: 'center',
        ...Shadows.sm,
        position: 'relative',
    },
    deleteButton: {
        position: 'absolute',
        top: 8,
        right: 8,
        zIndex: 1,
    },
    avatarContainer: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#E3F2FD',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
        borderWidth: 2,
        borderColor: '#BBDEFB',
    },
    avatarText: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#1565C0',
    },
    name: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
        marginBottom: 4,
        textAlign: 'center',
    },
    role: {
        fontSize: Typography.sizes.sm,
        color: Colors.textSecondary,
        marginBottom: 12,
        textAlign: 'center',
    },
    actions: {
        flexDirection: 'row',
        gap: 12,
        width: '100%',
        justifyContent: 'center',
    },
    actionBtn: {
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
        ...Shadows.sm,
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
