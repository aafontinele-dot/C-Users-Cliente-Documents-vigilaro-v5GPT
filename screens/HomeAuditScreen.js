/**
 * @deprecated This file is marked for future removal.
 * 
 * REASON: Redundant with ChecklistsMenu.js and ChecklistScreen.js
 * The 4-level hierarchy (Area > Zone > SubZone > Execution) is overly complex
 * for current use cases. Use ChecklistsMenu (Mapeamento Doméstico) or
 * ChecklistScreen (Checklists de Prevenção) instead.
 * 
 * MIGRATION PATH:
 * - For environment-based audits -> ChecklistsMenu.js
 * - For prevention checklists -> ChecklistScreen.js
 * 
 * DO NOT USE THIS SCREEN FOR NEW FEATURES.
 * Scheduled for removal in Session 7.4 (after testing period).
 */

import React, { useState, useMemo, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    StatusBar,
    ActivityIndicator,
    Alert
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';
import checklistData from '../data/checklist_full';
import { QUARTOS_CHECKLIST } from '../data/quartos_checklist';

const QUARTO_TYPES = [
    { id: 'quarto_bebe', title: 'Quarto de Bebê', icon: 'happy' },
    { id: 'quarto_crianca', title: 'Quarto de Criança', icon: 'bicycle' },
    { id: 'quarto_adolescente', title: 'Quarto de Adolescente', icon: 'headset' },
    { id: 'quarto_adulto', title: 'Quarto de Adulto', icon: 'bed' },
    { id: 'quarto_idoso', title: 'Quarto de Idoso', icon: 'accessibility' },
    { id: 'quarto_pcd', title: 'Quarto de PCD', icon: 'body' },
];

const EXTERNAL_ZONES = [
    { id: 'quintal', title: 'Quintal', icon: 'leaf' },
    { id: 'piscina', title: 'Piscina', icon: 'water' },
    { id: 'varanda', title: 'Varanda/Sacada', icon: 'sunny' },
    { id: 'garagem', title: 'Garagem', icon: 'car' },
    { id: 'jardim', title: 'Jardim', icon: 'flower' },
    { id: 'portao', title: 'Portão', icon: 'key' },
];

export default function HomeAuditScreen({ route, navigation }) {
    const { filter: initialFilter } = route.params || {};

    const [currentLevel, setCurrentLevel] = useState(initialFilter ? 1 : 0); // 0=Area, 1=Zone, 2=SubZone, 3=Execution
    const [selectedArea, setSelectedArea] = useState(initialFilter || null); // 'internal' | 'external'
    const [selectedZone, setSelectedZone] = useState(null);
    const [selectedSubZone, setSelectedSubZone] = useState(null);

    const [loading, setLoading] = useState(true);
    const [auditZones, setAuditZones] = useState([]);
    const [answers, setAnswers] = useState({});
    const [showReport, setShowReport] = useState(false);

    useEffect(() => {
        loadAuditContent();
    }, []);

    const loadAuditContent = async () => {
        try {
            const profileJson = await AsyncStorage.getItem('@user_security_profile');
            let userProfile = { propertyType: 'sobrado', activeGroups: ['geral'] };
            if (profileJson) userProfile = JSON.parse(profileJson);

            const allItems = checklistData.checklist.filter(item => {
                if (item.bloco === 'perfil_familia' || item.bloco === 'perfil_rotina') return false;
                return true;
            });

            const zonesMap = {};

            allItems.forEach(item => {
                let zoneName = item.ambiente;

                if (zoneName.toLowerCase().includes('quintal')) zoneName = 'Quintal';
                if (zoneName.toLowerCase().includes('jardim')) zoneName = 'Jardim';
                if (zoneName.toLowerCase().includes('sala')) zoneName = 'Sala'; // Merge Sala de Estar/Jantar
                if (zoneName.toLowerCase().includes('banheiro')) zoneName = 'Banheiro';
                if (zoneName.toLowerCase().includes('cozinha')) zoneName = 'Cozinha';
                if (zoneName.toLowerCase().includes('primeiros socorros')) zoneName = 'Kit de Primeiros Socorros';

                if (!zonesMap[zoneName]) {
                    zonesMap[zoneName] = {
                        id: zoneName,
                        title: zoneName,
                        icon: getIconForZone(zoneName),
                        items: [],
                        isExternal: ['quintal', 'jardim', 'piscina', 'garagem', 'varanda', 'externa', 'portão'].some(k => zoneName.toLowerCase().includes(k))
                    };
                }
                zonesMap[zoneName].items.push({
                    id: item.id,
                    text: item.pergunta,
                    tags: item.tags || []
                });
            });

            EXTERNAL_ZONES.forEach(ext => {
                const existingKey = Object.keys(zonesMap).find(k => k.toLowerCase() === ext.title.toLowerCase());

                if (!existingKey) {
                    zonesMap[ext.title] = {
                        id: ext.id,
                        title: ext.title,
                        icon: ext.icon,
                        items: [], // Will be populated or remain empty (user can add custom)
                        isExternal: true
                    };
                } else {
                    zonesMap[existingKey].isExternal = true;
                    zonesMap[existingKey].icon = ext.icon; // Update icon to match preferred
                }
            });

            if (!zonesMap['Área de Serviço']) {
                zonesMap['Área de Serviço'] = {
                    id: 'area_servico',
                    title: 'Área de Serviço',
                    icon: 'water',
                    items: [],
                    isExternal: false
                };
            }

            setAuditZones(Object.values(zonesMap));

        } catch (error) {
            console.error('Error loading audit:', error);
            Alert.alert('Erro', 'Falha ao carregar itens.');
        } finally {
            setLoading(false);
        }
    };

    const getIconForZone = (zoneTitle) => {
        const title = zoneTitle.toLowerCase();
        if (title.includes('cozinha')) return 'restaurant';
        if (title.includes('banheiro')) return 'water';
        if (title.includes('sala')) return 'tv';
        if (title.includes('quarto')) return 'bed';
        if (title.includes('quintal') || title.includes('jardim')) return 'leaf';
        if (title.includes('piscina')) return 'water';
        if (title.includes('garagem')) return 'car';
        return 'shield-checkmark';
    };

    const handleAreaSelect = (area) => {
        setSelectedArea(area);
        setCurrentLevel(1);
    };

    const handleZoneSelect = (zone) => {
        setSelectedZone(zone);
        if (zone.title.toLowerCase().includes('quarto')) {
            setCurrentLevel(2); // Go to Sub-zone selection
        } else {
            setCurrentLevel(3); // Go directly to Execution
        }
    };

    const handleSubZoneSelect = (subZone) => {
        setSelectedSubZone(subZone);
        setCurrentLevel(3);
    };

    const handleBack = () => {
        if (currentLevel === 3) {
            if (selectedZone.title.toLowerCase().includes('quarto')) {
                setCurrentLevel(2);
                setSelectedSubZone(null);
            } else {
                setCurrentLevel(1);
                setSelectedZone(null);
            }
        } else if (currentLevel === 2) {
            setCurrentLevel(1);
            setSelectedZone(null);
        } else if (currentLevel === 1) {
            setCurrentLevel(0);
            setSelectedArea(null);
        } else {
            navigation.goBack();
        }
    };

    const handleAnswer = (itemId, status) => {
        setAnswers(prev => ({ ...prev, [itemId]: status }));
    };


    const renderLevel0_AreaSelection = () => (
        <ScrollView contentContainerStyle={styles.gridContent}>
            <Text style={styles.headerTitle}>Mapeamento de Riscos</Text>
            <Text style={styles.zoneDescription}>Selecione a área para iniciar a inspeção</Text>

            <TouchableOpacity style={styles.areaCardBig} onPress={() => handleAreaSelect('internal')}>
                <View style={[styles.areaIconBig, { backgroundColor: '#E3F2FD' }]}>
                    <Ionicons name="home" size={40} color="#007AFF" />
                </View>
                <View>
                    <Text style={styles.areaTitleBig}>Área Interna</Text>
                    <Text style={styles.areaSubtitleBig}>Sala, Cozinha, Quartos, Banheiros</Text>
                </View>
                <Ionicons name="chevron-forward" size={24} color="#BDBDBD" style={{ marginLeft: 'auto' }} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.areaCardBig} onPress={() => handleAreaSelect('external')}>
                <View style={[styles.areaIconBig, { backgroundColor: '#E8F5E9' }]}>
                    <Ionicons name="leaf" size={40} color="Colors.success" />
                </View>
                <View>
                    <Text style={styles.areaTitleBig}>Área Externa</Text>
                    <Text style={styles.areaSubtitleBig}>Jardim, Garagem, Piscina, Entrada</Text>
                </View>
                <Ionicons name="chevron-forward" size={24} color="#BDBDBD" style={{ marginLeft: 'auto' }} />
            </TouchableOpacity>
        </ScrollView>
    );

    const renderLevel1_ZoneSelection = () => {
        const filteredZones = auditZones.filter(z =>
            selectedArea === 'internal' ? !z.isExternal : z.isExternal
        );

        return (
            <ScrollView contentContainerStyle={styles.gridContent}>
                <View style={styles.navHeader}>
                    <TouchableOpacity onPress={handleBack} style={styles.backButton}>
                        <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>
                        {selectedArea === 'internal' ? 'Ambientes Internos' : 'Ambientes Externos'}
                    </Text>
                </View>

                <View style={styles.gridContainer}>
                    {filteredZones.map((zone) => (
                        <TouchableOpacity
                            key={zone.id}
                            style={styles.zoneCard}
                            onPress={() => handleZoneSelect(zone)}
                        >
                            <View style={styles.zoneIcon}>
                                <Ionicons name={zone.icon} size={32} color={Colors.primary} />
                            </View>
                            <Text style={styles.zoneTitle}>{zone.title}</Text>
                            <Text style={styles.zoneSubtitle}>
                                {zone.title.toLowerCase().includes('quarto') ? 'Vários tipos' : `${zone.items.length} itens`}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </ScrollView>
        );
    };

    const renderLevel2_SubZoneSelection = () => (
        <ScrollView contentContainerStyle={styles.gridContent}>
            <View style={styles.navHeader}>
                <TouchableOpacity onPress={handleBack} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Tipos de Quarto</Text>
            </View>
            <Text style={styles.zoneDescription}>Selecione o tipo de quarto para inspecionar</Text>

            <View style={styles.gridContainer}>
                {QUARTO_TYPES.map((sub) => (
                    <TouchableOpacity
                        key={sub.id}
                        style={styles.zoneCard}
                        onPress={() => handleSubZoneSelect(sub)}
                    >
                        <View style={[styles.zoneIcon, { backgroundColor: '#FFF3E0' }]}>
                            <Ionicons name={sub.icon} size={32} color="#FF9800" />
                        </View>
                        <Text style={styles.zoneTitle}>{sub.title}</Text>
                    </TouchableOpacity>
                ))}
            </View>
        </ScrollView>
    );

    const renderLevel3_Execution = () => {
        let title = selectedZone.title;
        let items = selectedZone.items;

        if (selectedSubZone) {
            title = selectedSubZone.title;
            const subZoneKey = selectedSubZone.id; // e.g., 'quarto_bebe'
            if (QUARTOS_CHECKLIST[subZoneKey]) {
                items = QUARTOS_CHECKLIST[subZoneKey];
            }
        }

        return (
            <View style={{ flex: 1 }}>
                <View style={styles.zoneHeader}>
                    <TouchableOpacity onPress={handleBack} style={styles.backButton}>
                        <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
                    </TouchableOpacity>
                    <Text style={styles.zoneHeaderTitle}>{title}</Text>
                    <View style={{ width: 24 }} />
                </View>

                <ScrollView contentContainerStyle={styles.content}>
                    {items.map(item => {
                        const status = answers[item.id];
                        return (
                            <View key={item.id} style={styles.auditItemCard}>
                                <Text style={styles.auditItemText}>{item.text}</Text>
                                <View style={styles.auditActions}>
                                    <TouchableOpacity
                                        style={[styles.actionBtn, status === 'conforme' && styles.btnConforme]}
                                        onPress={() => handleAnswer(item.id, 'conforme')}
                                    >
                                        <Ionicons name="checkmark-circle" size={24} color={status === 'conforme' ? '#FFF' : Colors.success} />
                                        <Text style={[styles.btnText, status === 'conforme' && styles.btnTextActive]}>Conforme</Text>
                                    </TouchableOpacity>

                                    <TouchableOpacity
                                        style={[styles.actionBtn, status === 'nao_conforme' && styles.btnNaoConforme]}
                                        onPress={() => handleAnswer(item.id, 'nao_conforme')}
                                    >
                                        <Ionicons name="alert-circle" size={24} color={status === 'nao_conforme' ? '#FFF' : Colors.error} />
                                        <Text style={[styles.btnText, status === 'nao_conforme' && styles.btnTextActive]}>Risco</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        );
                    })}
                </ScrollView>
            </View>
        );
    };

    if (loading) return <ActivityIndicator size="large" style={{ flex: 1 }} />;

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
            {currentLevel === 0 && renderLevel0_AreaSelection()}
            {currentLevel === 1 && renderLevel1_ZoneSelection()}
            {currentLevel === 2 && renderLevel2_SubZoneSelection()}
            {currentLevel === 3 && renderLevel3_Execution()}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    gridContent: {
        padding: Spacing.md,
        paddingBottom: 40,
    },
    navHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    headerTitle: {
        fontSize: 24,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
        marginLeft: 8,
    },
    zoneDescription: {
        fontSize: 16,
        color: Colors.textSecondary,
        marginBottom: 24,
        marginLeft: 8,
    },
    areaCardBig: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFF',
        padding: 20,
        borderRadius: 20,
        marginBottom: 16,
        ...Shadows.md,
    },
    areaIconBig: {
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    areaTitleBig: {
        fontSize: 18,
        fontWeight: 'bold',
        color: Colors.textPrimary,
    },
    areaSubtitleBig: {
        fontSize: 14,
        color: Colors.textSecondary,
        marginTop: 4,
    },
    gridContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    zoneCard: {
        width: '48%',
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.lg,
        padding: 16,
        marginBottom: 16,
        alignItems: 'center',
        ...Shadows.sm,
    },
    zoneIcon: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: '#E3F2FD',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
    },
    zoneTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: Colors.textPrimary,
        marginBottom: 4,
        textAlign: 'center',
    },
    zoneSubtitle: {
        fontSize: 12,
        color: Colors.textSecondary,
        marginBottom: 12,
    },
    zoneHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 16,
        backgroundColor: Colors.surface,
        borderBottomWidth: 1,
        borderBottomColor: Colors.surfaceVariant,
    },
    zoneHeaderTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: Colors.textPrimary,
    },
    backButton: {
        padding: 8,
    },
    content: {
        padding: 16,
    },
    auditItemCard: {
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.lg,
        padding: 16,
        marginBottom: 16,
        ...Shadows.sm,
    },
    auditItemText: {
        fontSize: 16,
        color: Colors.textPrimary,
        marginBottom: 16,
        lineHeight: 22,
    },
    auditActions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 8,
    },
    actionBtn: {
        flex: 1,
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 12,
        borderRadius: BorderRadius.md,
        borderWidth: 1,
        borderColor: Colors.surfaceVariant,
        backgroundColor: Colors.background,
    },
    btnConforme: {
        backgroundColor: Colors.success,
        borderColor: Colors.success,
    },
    btnNaoConforme: {
        backgroundColor: Colors.error,
        borderColor: Colors.error,
    },
    btnText: {
        fontSize: 12,
        marginTop: 4,
        color: Colors.textSecondary,
    },
    btnTextActive: {
        color: '#FFF',
        fontWeight: 'bold',
    },
});


