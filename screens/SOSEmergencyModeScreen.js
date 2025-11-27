import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';

export default function SOSEmergencyModeScreen({ navigation }) {
    const [activeTab, setActiveTab] = useState('HUMAN'); // 'HUMAN' or 'PET'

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

            <View style={styles.header}>
                <View style={styles.headerIcon}>
                    <Ionicons name="warning" size={32} color="#FFF" />
                </View>
                <Text style={styles.headerTitle}>MODO DE EMERGÊNCIA</Text>
                <Text style={styles.headerSubtitle}>Mantenha a calma. Selecione o serviço.</Text>

                {/* Toggle Tabs */}
                <View style={styles.tabContainer}>
                    <TouchableOpacity
                        style={[styles.tabButton, activeTab === 'HUMAN' && styles.activeTab]}
                        onPress={() => setActiveTab('HUMAN')}
                    >
                        <Ionicons name="person" size={20} color={activeTab === 'HUMAN' ? '#991B1B' : '#FCA5A5'} />
                        <Text style={[styles.tabText, activeTab === 'HUMAN' && styles.activeTabText]}>Pessoas</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.tabButton, activeTab === 'PET' && styles.activeTab]}
                        onPress={() => setActiveTab('PET')}
                    >
                        <Ionicons name="paw" size={20} color={activeTab === 'PET' ? '#991B1B' : '#FCA5A5'} />
                        <Text style={[styles.tabText, activeTab === 'PET' && styles.activeTabText]}>Pets</Text>
                    </TouchableOpacity>
                </View>
            </View>

            <View style={styles.content}>
                {activeTab === 'HUMAN' ? (
                    <>
                        <TouchableOpacity
                            style={[styles.sosButton, { backgroundColor: '#EF4444' }]}
                            onPress={() => handleCall('192')}
                            activeOpacity={0.8}
                        >
                            <View style={styles.buttonContent}>
                                <Ionicons name="medical" size={40} color="#FFF" />
                                <View>
                                    <Text style={styles.sosNumber}>192</Text>
                                    <Text style={styles.sosLabel}>SAMU (Ambulância)</Text>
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
                                    <Text style={styles.sosLabel}>Bombeiros</Text>
                                </View>
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.sosButton, { backgroundColor: '#3B82F6' }]}
                            onPress={() => handleCall('190')}
                            activeOpacity={0.8}
                        >
                            <View style={styles.buttonContent}>
                                <Ionicons name="shield" size={40} color="#FFF" />
                                <View>
                                    <Text style={styles.sosNumber}>190</Text>
                                    <Text style={styles.sosLabel}>Polícia</Text>
                                </View>
                            </View>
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
            </View>

            <View style={styles.footer}>
                <TouchableOpacity style={styles.exitButton} onPress={handleExit}>
                    <Text style={styles.exitButtonText}>ENCERRAR MODO DE EMERGÊNCIA</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FEF2F2', // Very light red
    },
    header: {
        backgroundColor: '#991B1B', // Dark Red
        padding: Spacing.lg,
        alignItems: 'center',
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
        ...Shadows.md,
    },
    headerIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: Spacing.sm,
    },
    headerTitle: {
        fontSize: Typography.sizes.lg,
        fontFamily: Typography.fontFamily.bold,
        color: '#FFF',
        letterSpacing: 1,
    },
    headerSubtitle: {
        fontSize: Typography.sizes.sm,
        color: 'rgba(255,255,255,0.9)',
        marginTop: 2,
        marginBottom: Spacing.md,
    },
    tabContainer: {
        flexDirection: 'row',
        backgroundColor: 'rgba(0,0,0,0.2)',
        borderRadius: BorderRadius.full,
        padding: 4,
        width: '100%',
        maxWidth: 300,
    },
    tabButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 8,
        borderRadius: BorderRadius.full,
        gap: 8,
    },
    activeTab: {
        backgroundColor: '#FFF',
    },
    tabText: {
        color: '#FCA5A5',
        fontWeight: 'bold',
        fontSize: 14,
    },
    activeTabText: {
        color: '#991B1B',
    },
    content: {
        flex: 1,
        padding: Spacing.lg,
        justifyContent: 'center',
        gap: Spacing.md,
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
});
