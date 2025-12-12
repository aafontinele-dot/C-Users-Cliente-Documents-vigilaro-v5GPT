/**
 * OndeProtegerScreen.js
 * Hub de Ambientes - Minha Casa
 * Vigilaro Care V5 - Nova Arquitetura
 */

import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';

const MAPPING_KEY = '@home_mapping';
const PERFIL_KEY = '@perfil_principal';

// Todos os ambientes disponíveis
const AMBIENTES_DISPONIVEIS = [
    { id: 'kitchen', label: 'Cozinha', icon: 'restaurant', color: '#FF9800', riscos: ['Incêndio', 'Cortes', 'Queimaduras'] },
    { id: 'bathroom', label: 'Banheiro', icon: 'water', color: '#2196F3', riscos: ['Quedas', 'Afogamento', 'Choques'] },
    { id: 'living_room', label: 'Sala de Estar', icon: 'tv', color: '#9C27B0', riscos: ['Quedas', 'Sufocamento'] },
    { id: 'bedroom', label: 'Quartos', icon: 'bed', color: '#673AB7', riscos: ['Quedas', 'Sufocamento'] },
    { id: 'baby_room', label: 'Quarto do Bebê', icon: 'happy', color: '#E91E63', riscos: ['Engasgos', 'Quedas', 'Sufocamento'] },
    { id: 'laundry', label: 'Área de Serviço', icon: 'water-outline', color: '#00BCD4', riscos: ['Intoxicação', 'Quedas'] },
    { id: 'garage', label: 'Garagem', icon: 'car', color: '#607D8B', riscos: ['Intoxicação', 'Cortes'] },
    { id: 'garden', label: 'Jardim/Quintal', icon: 'leaf', color: '#4CAF50', riscos: ['Plantas tóxicas', 'Animais'] },
    { id: 'pool', label: 'Piscina', icon: 'water', color: '#03A9F4', riscos: ['Afogamento'] },
    { id: 'stairs', label: 'Escadas', icon: 'trending-up', color: '#F44336', riscos: ['Quedas'] },
    { id: 'balcony', label: 'Varanda/Sacada', icon: 'sunny', color: '#FFC107', riscos: ['Quedas de altura'] },
];

// Checklist de itens verificados por ambiente
const CHECKLIST_KEY = '@checklist_state';

export default function OndeProtegerScreen({ navigation }) {
    const [ambientesMapeados, setAmbientesMapeados] = useState([]);
    const [checklistState, setChecklistState] = useState({});
    const [perfilData, setPerfilData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const mapping = await AsyncStorage.getItem(MAPPING_KEY);
            if (mapping) {
                setAmbientesMapeados(JSON.parse(mapping));
            }

            const checklist = await AsyncStorage.getItem(CHECKLIST_KEY);
            if (checklist) {
                setChecklistState(JSON.parse(checklist));
            }

            const perfil = await AsyncStorage.getItem(PERFIL_KEY);
            if (perfil) {
                setPerfilData(JSON.parse(perfil));
            }
        } catch (error) {
            console.error('Error loading data:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const getAmbienteProgress = (ambienteId) => {
        const state = checklistState[ambienteId] || {};
        const checked = Object.values(state).filter(Boolean).length;
        const total = Object.keys(state).length || 5; // Default 5 items
        return Math.round((checked / total) * 100);
    };

    const getRiscosPrioritarios = () => {
        const riscos = [];
        const caracteristicas = perfilData?.ambiente?.caracteristicas || [];

        // Verificar características da moradia
        if (caracteristicas.includes('escadas')) {
            riscos.push({
                titulo: 'Escadas sem portão',
                ambiente: 'Escadas',
                prioridade: 'ALTA',
                icon: 'alert-circle',
                color: '#F44336',
            });
        }

        if (caracteristicas.includes('piscina')) {
            riscos.push({
                titulo: 'Verificar grade/cerca',
                ambiente: 'Piscina',
                prioridade: 'ALTA',
                icon: 'water',
                color: '#2196F3',
            });
        }

        // Adicionar mais riscos baseados no mapeamento
        if (ambientesMapeados.includes('kitchen')) {
            riscos.push({
                titulo: 'Produtos químicos acessíveis',
                ambiente: 'Cozinha',
                prioridade: 'MÉDIA',
                icon: 'flask',
                color: '#FF9800',
            });
        }

        return riscos.slice(0, 3);
    };

    const ambientesDoUsuario = AMBIENTES_DISPONIVEIS.filter(
        a => ambientesMapeados.includes(a.id) ||
            perfilData?.ambiente?.caracteristicas?.includes(a.id)
    );

    // Adicionar alguns padrão se vazio
    const ambientesExibir = ambientesDoUsuario.length > 0
        ? ambientesDoUsuario
        : AMBIENTES_DISPONIVEIS; // Mostrar todos os ambientes disponíveis

    const riscosAtivos = getRiscosPrioritarios();

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
                <View style={{ flex: 1 }}>
                    <Text style={styles.headerTitle}>🏠 Onde Proteger</Text>
                    <Text style={styles.headerSubtitle}>Sua casa, ambiente por ambiente</Text>
                </View>
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                {/* Card de Mapeamento */}
                <TouchableOpacity
                    style={styles.mappingCard}
                    onPress={() => navigation.navigate('HomeMapping')}
                >
                    <LinearGradient
                        colors={['#11998e', '#38ef7d']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.mappingGradient}
                    >
                        <Ionicons name="map" size={32} color="#FFF" />
                        <View style={styles.mappingInfo}>
                            <Text style={styles.mappingTitle}>
                                {ambientesMapeados.length > 0
                                    ? `${ambientesMapeados.length} ambientes mapeados`
                                    : 'Iniciar Mapeamento'
                                }
                            </Text>
                            <Text style={styles.mappingSubtitle}>
                                Personalize riscos para sua casa
                            </Text>
                        </View>
                        <Ionicons name="chevron-forward" size={24} color="rgba(255,255,255,0.7)" />
                    </LinearGradient>
                </TouchableOpacity>

                {/* Riscos Ativos */}
                {riscosAtivos.length > 0 && (
                    <>
                        <Text style={styles.sectionTitle}>⚠️ Riscos Ativos</Text>
                        {riscosAtivos.map((risco, index) => (
                            <TouchableOpacity
                                key={index}
                                style={[styles.riskCard, { borderLeftColor: risco.color }]}
                                onPress={() => navigation.navigate('MapeamentoRiscos')}
                            >
                                <View style={[styles.riskIcon, { backgroundColor: risco.color }]}>
                                    <Ionicons name={risco.icon} size={20} color="#FFF" />
                                </View>
                                <View style={styles.riskInfo}>
                                    <Text style={styles.riskTitle}>{risco.titulo}</Text>
                                    <Text style={styles.riskAmbiente}>{risco.ambiente}</Text>
                                </View>
                                <View style={[styles.prioridadeBadge, {
                                    backgroundColor: risco.prioridade === 'ALTA' ? '#FFEBEE' : '#FFF3E0'
                                }]}>
                                    <Text style={[styles.prioridadeText, {
                                        color: risco.prioridade === 'ALTA' ? '#D32F2F' : '#F57C00'
                                    }]}>
                                        {risco.prioridade}
                                    </Text>
                                </View>
                            </TouchableOpacity>
                        ))}
                    </>
                )}

                {/* Meus Ambientes */}
                <Text style={styles.sectionTitle}>Meus Ambientes</Text>
                <View style={styles.ambientesGrid}>
                    {ambientesExibir.map((ambiente) => (
                        <TouchableOpacity
                            key={ambiente.id}
                            style={styles.ambienteCard}
                            onPress={() => navigation.navigate('AreasInternas', { ambiente: ambiente.id })}
                        >
                            <View style={[styles.ambienteIcon, { backgroundColor: ambiente.color }]}>
                                <Ionicons name={ambiente.icon} size={24} color="#FFF" />
                            </View>
                            <Text style={styles.ambienteLabel}>{ambiente.label}</Text>
                            <Text style={styles.ambienteRiscos}>
                                {ambiente.riscos.length} riscos
                            </Text>

                            {/* Progress bar */}
                            <View style={styles.progressBarBg}>
                                <View style={[
                                    styles.progressBarFill,
                                    {
                                        width: `${getAmbienteProgress(ambiente.id)}%`,
                                        backgroundColor: ambiente.color
                                    }
                                ]} />
                            </View>
                            <Text style={styles.progressText}>
                                {getAmbienteProgress(ambiente.id)}% verificado
                            </Text>
                        </TouchableOpacity>
                    ))}

                    {/* Card Adicionar */}
                    <TouchableOpacity
                        style={styles.addAmbienteCard}
                        onPress={() => navigation.navigate('HomeMapping')}
                    >
                        <Ionicons name="add-circle-outline" size={32} color={Colors.primary} />
                        <Text style={styles.addText}>Adicionar{'\n'}Ambiente</Text>
                    </TouchableOpacity>
                </View>

                {/* Ações Recomendadas */}
                <Text style={styles.sectionTitle}>Ações Recomendadas</Text>
                <View style={styles.actionsContainer}>
                    <TouchableOpacity
                        style={styles.actionCard}
                        onPress={() => navigation.navigate('ChecklistsMenu')}
                    >
                        <Ionicons name="checkbox-outline" size={24} color={Colors.primary} />
                        <Text style={styles.actionText}>Fazer Auditoria Completa</Text>
                        <Ionicons name="chevron-forward" size={20} color={Colors.textTertiary} />
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.actionCard}
                        onPress={() => navigation.navigate('Scanner')}
                    >
                        <Ionicons name="scan" size={24} color="#4CAF50" />
                        <Text style={styles.actionText}>Escanear Ambiente com IA</Text>
                        <Ionicons name="chevron-forward" size={20} color={Colors.textTertiary} />
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.actionCard}
                        onPress={() => navigation.navigate('PlanoIncendio')}
                    >
                        <Ionicons name="flame" size={24} color="#F44336" />
                        <Text style={styles.actionText}>Criar Rota de Fuga</Text>
                        <Ionicons name="chevron-forward" size={20} color={Colors.textTertiary} />
                    </TouchableOpacity>
                </View>

                <View style={{ height: 40 }} />
            </ScrollView>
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
        padding: Spacing.lg,
        backgroundColor: Colors.surface,
        borderBottomWidth: 1,
        borderBottomColor: Colors.surfaceVariant,
        gap: Spacing.md,
    },
    backButton: {
        padding: 4,
    },
    headerTitle: {
        fontSize: Typography.sizes.xl,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
    },
    headerSubtitle: {
        fontSize: Typography.sizes.sm,
        color: Colors.textSecondary,
    },
    content: {
        padding: Spacing.lg,
    },
    sectionTitle: {
        fontSize: Typography.sizes.lg,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
        marginBottom: Spacing.md,
        marginTop: Spacing.lg,
    },
    mappingCard: {
        borderRadius: BorderRadius.xl,
        overflow: 'hidden',
        ...Shadows.md,
    },
    mappingGradient: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: Spacing.lg,
    },
    mappingInfo: {
        flex: 1,
        marginLeft: Spacing.md,
    },
    mappingTitle: {
        fontSize: Typography.sizes.lg,
        fontFamily: Typography.fontFamily.bold,
        color: '#FFF',
    },
    mappingSubtitle: {
        fontSize: Typography.sizes.sm,
        color: 'rgba(255,255,255,0.8)',
    },
    riskCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.surface,
        padding: Spacing.md,
        borderRadius: BorderRadius.md,
        borderLeftWidth: 4,
        marginBottom: Spacing.sm,
        ...Shadows.sm,
    },
    riskIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    riskInfo: {
        flex: 1,
        marginLeft: Spacing.md,
    },
    riskTitle: {
        fontSize: Typography.sizes.sm,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
    },
    riskAmbiente: {
        fontSize: Typography.sizes.xs,
        color: Colors.textSecondary,
    },
    prioridadeBadge: {
        paddingHorizontal: Spacing.sm,
        paddingVertical: 4,
        borderRadius: BorderRadius.round,
    },
    prioridadeText: {
        fontSize: 12,
        fontWeight: 'bold',
    },
    ambientesGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: Spacing.md,
    },
    ambienteCard: {
        width: '47%',
        padding: Spacing.md,
        borderRadius: BorderRadius.lg,
        backgroundColor: Colors.surface,
        ...Shadows.sm,
    },
    ambienteIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: Spacing.sm,
    },
    ambienteLabel: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
    },
    ambienteRiscos: {
        fontSize: Typography.sizes.xs,
        color: Colors.textSecondary,
        marginBottom: Spacing.sm,
    },
    progressBarBg: {
        height: 4,
        backgroundColor: Colors.surfaceVariant,
        borderRadius: 2,
        marginBottom: 4,
    },
    progressBarFill: {
        height: '100%',
        borderRadius: 2,
    },
    progressText: {
        fontSize: 12,
        color: Colors.textTertiary,
    },
    addAmbienteCard: {
        width: '47%',
        padding: Spacing.lg,
        borderRadius: BorderRadius.lg,
        backgroundColor: Colors.surface,
        borderWidth: 2,
        borderStyle: 'dashed',
        borderColor: Colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
    },
    addText: {
        fontSize: Typography.sizes.sm,
        color: Colors.primary,
        textAlign: 'center',
        marginTop: Spacing.sm,
    },
    actionsContainer: {
        gap: Spacing.sm,
    },
    actionCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.surface,
        padding: Spacing.md,
        borderRadius: BorderRadius.md,
        ...Shadows.sm,
    },
    actionText: {
        flex: 1,
        fontSize: Typography.sizes.md,
        color: Colors.textPrimary,
        marginLeft: Spacing.md,
    },
});

