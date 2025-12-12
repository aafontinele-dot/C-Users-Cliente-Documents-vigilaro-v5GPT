import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Dimensions,
    StatusBar,
    SafeAreaView
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { ESTATISTICAS_ACIDENTES, ALERTAS_CATEGORIA, ALERTAS_SAZONAIS } from '../data/estatisticasAcidentes';

const { width } = Dimensions.get('window');

// Cores para categorias
const CORES_CATEGORIA = {
    afogamento: '#3498db',
    queda: '#e74c3c',
    atropelamento: '#9b59b6',
    queimadura: '#e67e22',
    esmagamento: '#1abc9c',
    choque: '#f1c40f',
    corte: '#95a5a6',
    animal: '#2ecc71',
    outro: '#7f8c8d'
};

// Ícones para categorias
const ICONES_CATEGORIA = {
    afogamento: 'water',
    queda: 'trending-down',
    atropelamento: 'car',
    queimadura: 'flame',
    esmagamento: 'hand-left',
    choque: 'flash',
    corte: 'cut',
    animal: 'paw',
    outro: 'alert-circle'
};

// Labels amigáveis
const LABELS = {
    afogamento: 'Afogamento',
    queda: 'Quedas',
    atropelamento: 'Atropelamento',
    queimadura: 'Queimaduras',
    esmagamento: 'Esmagamento',
    choque: 'Choque Elétrico',
    corte: 'Cortes',
    animal: 'Animais',
    bebe: 'Bebês (0-1)',
    crianca: 'Crianças (2-11)',
    adolescente: 'Adolescentes',
    adulto: 'Adultos',
    idoso: 'Idosos (60+)',
    fatal: 'Fatal',
    grave: 'Grave',
    moderado: 'Moderado',
    leve: 'Leve',
    nao_especificado: 'Não especificado'
};

export default function EstatisticasAcidentesScreen({ navigation }) {
    const [selectedTab, setSelectedTab] = useState('categoria');
    const stats = ESTATISTICAS_ACIDENTES;

    const renderBarChart = (data, maxValue) => {
        return Object.entries(data)
            .filter(([key]) => key !== 'nao_especificado')
            .map(([key, value]) => {
                const percentage = (value / maxValue) * 100;
                const cor = CORES_CATEGORIA[key] || '#3498db';
                const icone = ICONES_CATEGORIA[key] || 'ellipse';

                return (
                    <View key={key} style={styles.barRow}>
                        <View style={styles.barLabel}>
                            <Ionicons name={icone} size={16} color={cor} />
                            <Text style={styles.barLabelText}>{LABELS[key] || key}</Text>
                        </View>
                        <View style={styles.barContainer}>
                            <LinearGradient
                                colors={[cor, cor + '99']}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                                style={[styles.bar, { width: `${percentage}%` }]}
                            />
                            <Text style={styles.barValue}>{value}</Text>
                        </View>
                    </View>
                );
            });
    };

    const renderFaixaEtaria = () => {
        const data = stats.porFaixaEtaria;
        const total = Object.values(data).reduce((a, b) => a + b, 0);

        return (
            <View style={styles.pieSection}>
                {Object.entries(data)
                    .filter(([key]) => key !== 'nao_especificado')
                    .map(([key, value]) => {
                        const percentage = ((value / total) * 100).toFixed(0);
                        const cores = {
                            bebe: '#ff6b6b',
                            crianca: '#4ecdc4',
                            adolescente: '#45b7d1',
                            adulto: '#96ceb4',
                            idoso: '#dda0dd'
                        };

                        return (
                            <View key={key} style={styles.faixaCard}>
                                <View style={[styles.faixaIcon, { backgroundColor: cores[key] || '#666' }]}>
                                    <Ionicons
                                        name={key === 'bebe' ? 'happy' : key === 'crianca' ? 'school' : key === 'idoso' ? 'accessibility' : 'person'}
                                        size={24}
                                        color="#fff"
                                    />
                                </View>
                                <Text style={styles.faixaLabel}>{LABELS[key]}</Text>
                                <Text style={styles.faixaValue}>{value}</Text>
                                <Text style={styles.faixaPercentage}>{percentage}%</Text>
                            </View>
                        );
                    })}
            </View>
        );
    };

    const renderGravidade = () => {
        const data = stats.porGravidade;
        const cores = {
            fatal: '#e74c3c',
            grave: '#e67e22',
            moderado: '#f1c40f',
            leve: '#2ecc71'
        };

        return (
            <View style={styles.gravidadeSection}>
                {Object.entries(data)
                    .filter(([key]) => key !== 'nao_especificado')
                    .map(([key, value]) => (
                        <View key={key} style={[styles.gravidadeCard, { borderLeftColor: cores[key] }]}>
                            <Text style={[styles.gravidadeValue, { color: cores[key] }]}>{value}</Text>
                            <Text style={styles.gravidadeLabel}>{LABELS[key]}</Text>
                        </View>
                    ))}
            </View>
        );
    };

    const getCurrentMonthAlert = () => {
        const month = new Date().getMonth() + 1;
        return ALERTAS_SAZONAIS[month] || null;
    };

    const getTopCategory = () => {
        const entries = Object.entries(stats.porCategoria);
        if (entries.length === 0) return null;
        return entries.reduce((a, b) => a[1] > b[1] ? a : b);
    };

    const topCategory = getTopCategory();
    const monthAlert = getCurrentMonthAlert();

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" />

            {/* Header */}
            <LinearGradient
                colors={['#667eea', '#764ba2']}
                style={styles.header}
            >
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                >
                    <Ionicons name="arrow-back" size={24} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Estatísticas de Acidentes</Text>
                <View style={{ width: 40 }} />
            </LinearGradient>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>

                {/* Card Principal */}
                <View style={styles.mainCard}>
                    <LinearGradient
                        colors={['#ff6b6b', '#ee5a5a']}
                        style={styles.mainCardGradient}
                    >
                        <Text style={styles.mainCardTitle}>Total de Casos Analisados</Text>
                        <Text style={styles.mainCardValue}>{stats.total}</Text>
                        <Text style={styles.mainCardSubtitle}>Acidentes domésticos em 2024-2025</Text>
                    </LinearGradient>
                </View>

                {/* Alerta Sazonal */}
                {monthAlert && (
                    <View style={styles.alertCard}>
                        <Ionicons name="warning" size={24} color="#e67e22" />
                        <Text style={styles.alertText}>{monthAlert}</Text>
                    </View>
                )}

                {/* Destaque Principal */}
                {topCategory && (
                    <View style={styles.highlightCard}>
                        <View style={styles.highlightHeader}>
                            <Ionicons
                                name={ICONES_CATEGORIA[topCategory[0]] || 'alert'}
                                size={32}
                                color={CORES_CATEGORIA[topCategory[0]]}
                            />
                            <View style={styles.highlightText}>
                                <Text style={styles.highlightLabel}>Tipo Mais Comum</Text>
                                <Text style={styles.highlightValue}>{LABELS[topCategory[0]] || topCategory[0]}</Text>
                            </View>
                            <Text style={styles.highlightNumber}>{topCategory[1]}</Text>
                        </View>
                        <Text style={styles.highlightTip}>
                            {ALERTAS_CATEGORIA[topCategory[0]]}
                        </Text>
                    </View>
                )}

                {/* Tabs */}
                <View style={styles.tabs}>
                    <TouchableOpacity
                        style={[styles.tab, selectedTab === 'categoria' && styles.tabActive]}
                        onPress={() => setSelectedTab('categoria')}
                    >
                        <Text style={[styles.tabText, selectedTab === 'categoria' && styles.tabTextActive]}>
                            Por Tipo
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.tab, selectedTab === 'faixa' && styles.tabActive]}
                        onPress={() => setSelectedTab('faixa')}
                    >
                        <Text style={[styles.tabText, selectedTab === 'faixa' && styles.tabTextActive]}>
                            Por Idade
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.tab, selectedTab === 'gravidade' && styles.tabActive]}
                        onPress={() => setSelectedTab('gravidade')}
                    >
                        <Text style={[styles.tabText, selectedTab === 'gravidade' && styles.tabTextActive]}>
                            Gravidade
                        </Text>
                    </TouchableOpacity>
                </View>

                {/* Conteúdo das Tabs */}
                <View style={styles.tabContent}>
                    {selectedTab === 'categoria' && (
                        <View>
                            <Text style={styles.sectionTitle}>Tipos de Acidentes</Text>
                            {renderBarChart(stats.porCategoria, Math.max(...Object.values(stats.porCategoria)))}
                        </View>
                    )}

                    {selectedTab === 'faixa' && (
                        <View>
                            <Text style={styles.sectionTitle}>Faixa Etária das Vítimas</Text>
                            {renderFaixaEtaria()}
                        </View>
                    )}

                    {selectedTab === 'gravidade' && (
                        <View>
                            <Text style={styles.sectionTitle}>Gravidade dos Acidentes</Text>
                            {renderGravidade()}
                        </View>
                    )}
                </View>

                {/* Rodapé */}
                <View style={styles.footer}>
                    <Text style={styles.footerText}>
                        Dados coletados de notícias brasileiras via Google Alerts
                    </Text>
                    <Text style={styles.footerDate}>
                        Última atualização: Dezembro 2025
                    </Text>
                </View>

            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa'
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 16,
        paddingTop: 50
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignItems: 'center',
        justifyContent: 'center'
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#fff'
    },
    content: {
        flex: 1,
        padding: 16
    },
    mainCard: {
        borderRadius: 16,
        overflow: 'hidden',
        marginBottom: 16,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4
    },
    mainCardGradient: {
        padding: 24,
        alignItems: 'center'
    },
    mainCardTitle: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.8)',
        marginBottom: 8
    },
    mainCardValue: {
        fontSize: 48,
        fontWeight: 'bold',
        color: '#fff'
    },
    mainCardSubtitle: {
        fontSize: 12,
        color: 'rgba(255,255,255,0.7)',
        marginTop: 8
    },
    alertCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fef9e7',
        borderRadius: 12,
        padding: 16,
        marginBottom: 16,
        borderLeftWidth: 4,
        borderLeftColor: '#e67e22'
    },
    alertText: {
        flex: 1,
        marginLeft: 12,
        fontSize: 14,
        color: '#7d6608'
    },
    highlightCard: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2
    },
    highlightHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12
    },
    highlightText: {
        flex: 1,
        marginLeft: 12
    },
    highlightLabel: {
        fontSize: 12,
        color: '#666'
    },
    highlightValue: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333'
    },
    highlightNumber: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#667eea'
    },
    highlightTip: {
        fontSize: 13,
        color: '#666',
        lineHeight: 20,
        backgroundColor: '#f8f9fa',
        padding: 12,
        borderRadius: 8
    },
    tabs: {
        flexDirection: 'row',
        backgroundColor: '#e9ecef',
        borderRadius: 12,
        padding: 4,
        marginBottom: 16
    },
    tab: {
        flex: 1,
        paddingVertical: 10,
        alignItems: 'center',
        borderRadius: 8
    },
    tabActive: {
        backgroundColor: '#fff'
    },
    tabText: {
        fontSize: 13,
        color: '#666',
        fontWeight: '500'
    },
    tabTextActive: {
        color: '#667eea',
        fontWeight: 'bold'
    },
    tabContent: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 16,
        marginBottom: 16
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 16
    },
    barRow: {
        marginBottom: 12
    },
    barLabel: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4
    },
    barLabelText: {
        marginLeft: 8,
        fontSize: 13,
        color: '#333'
    },
    barContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f1f3f4',
        borderRadius: 8,
        height: 24,
        overflow: 'hidden'
    },
    bar: {
        height: '100%',
        borderRadius: 8
    },
    barValue: {
        position: 'absolute',
        right: 8,
        fontSize: 12,
        fontWeight: 'bold',
        color: '#333'
    },
    pieSection: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between'
    },
    faixaCard: {
        width: '48%',
        backgroundColor: '#f8f9fa',
        borderRadius: 12,
        padding: 16,
        alignItems: 'center',
        marginBottom: 12
    },
    faixaIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 8
    },
    faixaLabel: {
        fontSize: 12,
        color: '#666',
        marginBottom: 4
    },
    faixaValue: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333'
    },
    faixaPercentage: {
        fontSize: 12,
        color: '#999'
    },
    gravidadeSection: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between'
    },
    gravidadeCard: {
        width: '48%',
        backgroundColor: '#f8f9fa',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        borderLeftWidth: 4
    },
    gravidadeValue: {
        fontSize: 28,
        fontWeight: 'bold'
    },
    gravidadeLabel: {
        fontSize: 13,
        color: '#666',
        marginTop: 4
    },
    footer: {
        alignItems: 'center',
        paddingVertical: 24
    },
    footerText: {
        fontSize: 12,
        color: '#999',
        textAlign: 'center'
    },
    footerDate: {
        fontSize: 11,
        color: '#bbb',
        marginTop: 4
    }
});
