import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking, StatusBar, Modal, TextInput, Alert, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';

export default function SOSEmergencyModeScreen({ navigation }) {
    const [activeTab, setActiveTab] = useState('HUMAN'); // 'HUMAN' or 'PET'
    const [customContacts, setCustomContacts] = useState([]);
    const [contactsModalVisible, setContactsModalVisible] = useState(false);
    const [addContactModalVisible, setAddContactModalVisible] = useState(false);
    const [newContactName, setNewContactName] = useState('');
    const [newContactPhone, setNewContactPhone] = useState('');

    useEffect(() => {
        loadContacts();
    }, []);

    const loadContacts = async () => {
        try {
            const json = await AsyncStorage.getItem('@emergency_contacts');
            if (json) setCustomContacts(JSON.parse(json));
        } catch (e) {
            console.error('Erro ao carregar contatos', e);
        }
    };

    const saveContacts = async (contacts) => {
        try {
            await AsyncStorage.setItem('@emergency_contacts', JSON.stringify(contacts));
            setCustomContacts(contacts);
        } catch (e) {
            console.error('Erro ao salvar contatos', e);
        }
    };

    const addContact = () => {
        if (!newContactName || !newContactPhone) {
            Alert.alert('Erro', 'Preencha nome e telefone.');
            return;
        }

        const newContact = {
            id: Date.now().toString(),
            name: newContactName,
            phone: newContactPhone,
        };

        const updated = [...customContacts, newContact];
        saveContacts(updated);
        setAddContactModalVisible(false);
        setNewContactName('');
        setNewContactPhone('');
    };

    const removeContact = (id) => {
        Alert.alert('Remover Contato', 'Tem certeza?', [
            { text: 'Cancelar' },
            {
                text: 'Remover',
                style: 'destructive',
                onPress: () => {
                    const updated = customContacts.filter(c => c.id !== id);
                    saveContacts(updated);
                }
            }
        ]);
    };

    const handleCall = (number) => {
        Linking.openURL(`tel:${number}`);
    };

    const handleSearchVet = () => {
        Linking.openURL('geo:0,0?q=veterinario 24h');
    };

    const handleExit = () => {
        navigation.goBack();
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#7F1D1D" />

            <LinearGradient
                colors={['#991B1B', '#B91C1C']}
                style={styles.header}
            >
                <View style={styles.headerTop}>
                    <Ionicons name="warning" size={28} color="#FFF" />
                    <Text style={styles.headerTitle}>MODO DE EMERGÊNCIA</Text>
                </View>

                {/* Toggle Tabs */}
                <View style={styles.tabContainer}>
                    <TouchableOpacity
                        style={[styles.tabButton, activeTab === 'HUMAN' && styles.activeTab]}
                        onPress={() => setActiveTab('HUMAN')}
                    >
                        <Ionicons name="person" size={18} color={activeTab === 'HUMAN' ? '#991B1B' : '#FCA5A5'} />
                        <Text style={[styles.tabText, activeTab === 'HUMAN' && styles.activeTabText]}>Pessoas</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.tabButton, activeTab === 'PET' && styles.activeTab]}
                        onPress={() => setActiveTab('PET')}
                    >
                        <Ionicons name="paw" size={18} color={activeTab === 'PET' ? '#991B1B' : '#FCA5A5'} />
                        <Text style={[styles.tabText, activeTab === 'PET' && styles.activeTabText]}>Pets</Text>
                    </TouchableOpacity>
                </View>

                {/* Contatos - apenas um botão */}
                <TouchableOpacity
                    style={styles.contactsButton}
                    onPress={() => setContactsModalVisible(true)}
                >
                    <Ionicons name="call" size={18} color="#B91C1C" />
                    <Text style={styles.contactsButtonText}>MEUS CONTATOS ({customContacts.length})</Text>
                </TouchableOpacity>
            </LinearGradient>

            <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
                {activeTab === 'HUMAN' ? (
                    <>
                        {/* Grid 2x2 de botões de emergência */}
                        <View style={styles.emergencyGrid}>
                            <TouchableOpacity
                                style={[styles.gridButton, { backgroundColor: '#EF4444' }]}
                                onPress={() => handleCall('192')}
                                activeOpacity={0.8}
                            >
                                <Ionicons name="medical" size={32} color="#FFF" />
                                <Text style={styles.gridNumber}>192</Text>
                                <Text style={styles.gridLabel}>SAMU</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={[styles.gridButton, { backgroundColor: '#F59E0B' }]}
                                onPress={() => handleCall('193')}
                                activeOpacity={0.8}
                            >
                                <Ionicons name="flame" size={32} color="#FFF" />
                                <Text style={styles.gridNumber}>193</Text>
                                <Text style={styles.gridLabel}>Bombeiros</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={[styles.gridButton, { backgroundColor: '#3B82F6' }]}
                                onPress={() => handleCall('190')}
                                activeOpacity={0.8}
                            >
                                <Ionicons name="shield" size={32} color="#FFF" />
                                <Text style={styles.gridNumber}>190</Text>
                                <Text style={styles.gridLabel}>Polícia</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={[styles.gridButton, { backgroundColor: '#10B981' }]}
                                onPress={() => handleCall('08007226001')}
                                activeOpacity={0.8}
                            >
                                <Ionicons name="flask" size={32} color="#FFF" />
                                <Text style={styles.gridNumber}>CIATOX</Text>
                                <Text style={styles.gridLabel}>Intoxicação</Text>
                            </TouchableOpacity>
                        </View>

                        {/* Primeiros Socorros */}
                        <TouchableOpacity
                            style={styles.firstAidButton}
                            onPress={() => navigation.navigate('PrimeirosSocorrosEmergencia')}
                            activeOpacity={0.8}
                        >
                            <Ionicons name="medkit" size={24} color="#FFF" />
                            <Text style={styles.firstAidText}>🆘 PRIMEIROS SOCORROS</Text>
                            <Ionicons name="chevron-forward" size={20} color="#FFF" />
                        </TouchableOpacity>
                    </>
                ) : (
                    <>
                        {/* Pet Options */}
                        <TouchableOpacity
                            style={[styles.sosButton, { backgroundColor: '#10B981' }]}
                            onPress={handleSearchVet}
                            activeOpacity={0.8}
                        >
                            <View style={styles.buttonContent}>
                                <Ionicons name="location" size={40} color="#FFF" />
                                <View>
                                    <Text style={styles.sosNumber}>BUSCAR</Text>
                                    <Text style={styles.sosLabel}>Veterinário 24h</Text>
                                </View>
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.sosButton, { backgroundColor: '#F59E0B' }]}
                            onPress={() => handleCall('193')}
                            activeOpacity={0.8}
                        >
                            <View style={styles.buttonContent}>
                                <Ionicons name="flame" size={40} color="#FFF" />
                                <View>
                                    <Text style={styles.sosNumber}>193</Text>
                                    <Text style={styles.sosLabel}>Bombeiros (Resgate)</Text>
                                </View>
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.sosButton, { backgroundColor: '#8B5CF6' }]}
                            onPress={() => navigation.navigate('ProdutosPerigosos')} // Or specific poison guide
                            activeOpacity={0.8}
                        >
                            <View style={styles.buttonContent}>
                                <Ionicons name="flask" size={40} color="#FFF" />
                                <View>
                                    <Text style={styles.sosNumber}>GUIA</Text>
                                    <Text style={styles.sosLabel}>Intoxicação</Text>
                                </View>
                            </View>
                        </TouchableOpacity>
                    </>
                )}
            </ScrollView>

            {/* Contacts Modal */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={contactsModalVisible}
                onRequestClose={() => setContactsModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>Meus Contatos de Emergência</Text>
                            <TouchableOpacity onPress={() => setContactsModalVisible(false)}>
                                <Ionicons name="close" size={24} color={Colors.textPrimary} />
                            </TouchableOpacity>
                        </View>

                        <ScrollView style={{ maxHeight: 300 }}>
                            {customContacts.map(contact => (
                                <TouchableOpacity
                                    key={contact.id}
                                    style={styles.contactRow}
                                    onPress={() => {
                                        handleCall(contact.phone);
                                        setContactsModalVisible(false);
                                    }}
                                    onLongPress={() => removeContact(contact.id)}
                                >
                                    <View style={styles.contactIcon}>
                                        <Ionicons name="person" size={20} color={Colors.primary} />
                                    </View>
                                    <View style={{ flex: 1 }}>
                                        <Text style={styles.contactName}>{contact.name}</Text>
                                        <Text style={styles.contactPhone}>{contact.phone}</Text>
                                    </View>
                                    <Ionicons name="call" size={20} color={Colors.primary} />
                                </TouchableOpacity>
                            ))}
                            {customContacts.length === 0 && (
                                <Text style={styles.emptyText}>Nenhum contato salvo. Adicione pediatra, vizinho ou parente.</Text>
                            )}
                        </ScrollView>

                        <TouchableOpacity
                            style={styles.addContactBtn}
                            onPress={() => {
                                setContactsModalVisible(false);
                                setAddContactModalVisible(true);
                            }}
                        >
                            <Ionicons name="add-circle" size={20} color="#FFF" />
                            <Text style={styles.addContactText}>Adicionar Novo Contato</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>

            {/* Add Contact Modal */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={addContactModalVisible}
                onRequestClose={() => setAddContactModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>Novo Contato de Emergência</Text>

                        <TextInput
                            style={styles.input}
                            placeholder="Nome (ex: Pediatra)"
                            value={newContactName}
                            onChangeText={setNewContactName}
                        />
                        <TextInput
                            style={styles.input}
                            placeholder="Telefone (apenas números)"
                            value={newContactPhone}
                            onChangeText={setNewContactPhone}
                            keyboardType="phone-pad"
                        />

                        <View style={styles.modalButtons}>
                            <TouchableOpacity style={styles.cancelButton} onPress={() => setAddContactModalVisible(false)}>
                                <Text style={styles.cancelText}>Cancelar</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.saveButton} onPress={addContact}>
                                <Text style={styles.saveText}>Salvar</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>

            <View style={styles.footer}>
                <TouchableOpacity style={styles.exitButton} onPress={handleExit}>
                    <Text style={styles.exitButtonText}>ENCERRAR MODO DE EMERGÊNCIA</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView >
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FEF2F2', // Very light red
    },
    header: {
        backgroundColor: '#991B1B', // Dark Red
        paddingHorizontal: Spacing.lg,
        paddingTop: Spacing.md,
        paddingBottom: Spacing.lg,
        alignItems: 'center',
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
        ...Shadows.md,
    },
    headerTop: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.sm,
        marginBottom: Spacing.md,
    },
    headerTitle: {
        fontSize: 18,
        fontFamily: Typography.fontFamily.bold,
        color: '#FFF',
        letterSpacing: 1,
    },
    tabContainer: {
        flexDirection: 'row',
        backgroundColor: 'rgba(0,0,0,0.2)',
        borderRadius: 100, // Pill shape
        padding: 4,
        width: '100%',
        maxWidth: 300,
        marginBottom: Spacing.md,
    },
    tabButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 10,
        borderRadius: 100, // Pill shape
        gap: 8,
    },
    activeTab: {
        backgroundColor: '#FFF',
        ...Shadows.sm,
    },
    tabText: {
        color: '#FCA5A5',
        fontWeight: 'bold',
        fontSize: 14,
    },
    activeTabText: {
        color: '#991B1B',
    },
    iceButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFF',
        paddingVertical: 10,
        paddingHorizontal: 24,
        borderRadius: 100,
        gap: 8,
        ...Shadows.sm,
    },
    iceButtonText: {
        color: '#B91C1C',
        fontWeight: '900',
        fontSize: 14,
        letterSpacing: 0.5,
    },
    scrollView: {
        flex: 1,
    },
    content: {
        padding: Spacing.lg,
        justifyContent: 'center',
        gap: Spacing.md,
        flexGrow: 1,
    },
    emergencyGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: Spacing.md,
        justifyContent: 'center',
    },
    gridButton: {
        width: '47%',
        height: 120,
        borderRadius: BorderRadius.xl,
        justifyContent: 'center',
        alignItems: 'center',
        padding: Spacing.md,
        marginBottom: Spacing.md,
        ...Shadows.md,
        elevation: 5,
    },
    gridNumber: {
        fontSize: 24,
        fontFamily: Typography.fontFamily.bold,
        color: '#FFF',
        marginTop: Spacing.sm,
    },
    gridLabel: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.9)',
        fontWeight: '600',
    },
    contactsButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFF',
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 100,
        gap: 8,
        alignSelf: 'center',
        ...Shadows.sm,
    },
    contactsButtonText: {
        color: '#B91C1C',
        fontWeight: '900',
        fontSize: 14,
    },
    firstAidButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#C62828',
        paddingVertical: Spacing.md,
        paddingHorizontal: Spacing.lg,
        borderRadius: BorderRadius.lg,
        gap: Spacing.sm,
        marginTop: Spacing.sm,
        ...Shadows.md,
    },
    firstAidText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 16,
        flex: 1,
        textAlign: 'center',
    },
    sosButton: {
        padding: Spacing.lg,
        borderRadius: BorderRadius.xl,
        ...Shadows.md,
        elevation: 5,
    },
    buttonContent: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.lg,
    },
    sosNumber: {
        fontSize: 28,
        fontFamily: Typography.fontFamily.bold,
        color: '#FFF',
    },
    sosLabel: {
        fontSize: Typography.sizes.md,
        color: 'rgba(255,255,255,0.9)',
        fontWeight: '600',
    },
    footer: {
        padding: Spacing.lg,
        paddingBottom: Spacing.xl,
    },
    exitButton: {
        backgroundColor: '#FFF',
        padding: Spacing.md,
        borderRadius: BorderRadius.lg,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#991B1B',
    },
    exitButtonText: {
        color: '#991B1B',
        fontFamily: Typography.fontFamily.bold,
        fontSize: Typography.sizes.md,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        padding: Spacing.lg,
    },
    modalContent: {
        backgroundColor: '#FFF',
        borderRadius: BorderRadius.lg,
        padding: Spacing.lg,
        ...Shadows.lg,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.md,
    },
    modalTitle: {
        fontSize: Typography.sizes.lg,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
    },
    contactRow: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: Spacing.md,
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.md,
        marginBottom: Spacing.sm,
        ...Shadows.sm,
    },
    contactIcon: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: Colors.primary + '15',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.md,
    },
    contactName: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
    },
    contactPhone: {
        fontSize: Typography.sizes.sm,
        color: Colors.textSecondary,
    },
    emptyText: {
        color: Colors.textTertiary,
        fontStyle: 'italic',
        fontSize: Typography.sizes.sm,
        textAlign: 'center',
        padding: Spacing.lg,
    },
    addContactBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: Colors.primary,
        padding: Spacing.md,
        borderRadius: BorderRadius.md,
        marginTop: Spacing.md,
        gap: Spacing.sm,
    },
    addContactText: {
        color: '#FFF',
        fontFamily: Typography.fontFamily.bold,
        fontSize: Typography.sizes.md,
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
        gap: 12,
        marginTop: Spacing.md,
    },
    cancelButton: {
        flex: 1,
        padding: Spacing.md,
        alignItems: 'center',
        backgroundColor: Colors.surfaceVariant,
        borderRadius: BorderRadius.md,
    },
    saveButton: {
        flex: 1,
        padding: Spacing.md,
        alignItems: 'center',
        backgroundColor: Colors.primary,
        borderRadius: BorderRadius.md,
    },
    cancelText: {
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textSecondary,
    },
    saveText: {
        fontFamily: Typography.fontFamily.bold,
        color: '#FFF',
    },
});


