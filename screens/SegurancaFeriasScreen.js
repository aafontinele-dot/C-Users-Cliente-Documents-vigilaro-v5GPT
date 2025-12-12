import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';

export default function SegurancaFeriasScreen({ navigation }) {
    const locaisFerias = [
        {
            id: 1,
            local: '🚗 Na Estrada (Carro)',
            cor: '#EF5350',
            corBorda: '#C62828',
            riscosPrincipais: [
                'Acidentes de trânsito',
                'Falhas mecânicas',
                'Enjoos em crianças',
                'Desidratação',
            ],
            prevencao: [
                'Revisão completa do veículo antes de sair',
                'Cadeirinhas adequadas para idade/peso (OBRIGATÓRIO)',
                'Pausas a cada 2-3 horas para esticar',
                'Nunca deixe crianças sozinhas no carro (risco fatal de calor)',
                'Trava de segurança nas portas traseiras',
                'Leve água e lanches leves',
                'Entretenimento offline para crianças',
            ],
            emergencias: [
                'Acidente: Ligue 193 (Bombeiros) ou 191 (PRF)',
                'Pane: Sinalize com triângulo, vá para local seguro',
                'Mal súbito: Pare imediatamente em local seguro',
            ],
            dicasExtras: [
                'Baixe mapas offline',
                'Tenha carregador veicular',
                'Kit de primeiros socorros no porta-luvas',
                'Lanterna e ferramentas básicas',
            ],
        },
        {
            id: 2,
            local: '🏨 Hotel e Airbnb',
            cor: '#AB47BC',
            corBorda: '#7B1FA2',
            riscosPrincipais: [
                'Sacadas e janelas sem rede',
                'Móveis instáveis',
                'Acesso a áreas perigosas (piscina, rua)',
                'Tomadas desprotegidas',
            ],
            prevencao: [
                'Verifique travas de janelas e sacadas IMEDIATAMENTE',
                'Solicite berço seguro (sem kit berço)',
                'Afaste móveis de janelas (efeito escada)',
                'Mantenha porta do quarto sempre trancada',
                'Esconda fios e proteja tomadas (leve fita crepe)',
                'Verifique temperatura da água do banho',
                'Identifique rotas de fuga de incêndio',
            ],
            emergencias: [
                'Incêndio: Use escadas, NUNCA elevador',
                'Acidente no quarto: Contate recepção e SAMU 192',
                'Intoxicação: Tenha número do CIATOX (0800 722 6001)',
            ],
            dicasExtras: [
                'Leve protetores de quina e tomada na mala',
                'Use "Trava-Porta" de borracha',
                'Limpe o chão do quarto (objetos esquecidos)',
            ],
        },
        {
            id: 3,
            local: '✈️ Aeroporto e Avião',
            cor: '#42A5F5',
            corBorda: '#1565C0',
            riscosPrincipais: [
                'Perder-se na multidão',
                'Desconforto no ouvido (pressão)',
                'Germes e vírus',
                'Bagagem extraviada',
            ],
            prevencao: [
                'Pulseira de identificação nas crianças',
                'Foto da criança no dia da viagem',
                'Amamentar/chupeta na decolagem e pouso (alivia ouvido)',
                'Leve casaco (ar condicionado forte)',
                'Higienize mãos e mesinha do avião',
                'Mala de mão com trocas de roupa e remédios essenciais',
            ],
            emergencias: [
                'Criança perdida: Avise segurança/polícia federal IMEDIATAMENTE',
                'Mal estar a bordo: Avise comissários',
            ],
            dicasExtras: [
                'Chegue com antecedência extra',
                'Carrinho de bebê pode ir até a porta do avião',
                'Leve documentos originais (RG/Certidão)',
            ],
        },
        {
            id: 4,
            local: '🧳 Documentos e Bagagem',
            cor: '#8D6E63',
            corBorda: '#5D4037',
            riscosPrincipais: [
                'Esquecer remédios controlados',
                'Falta de documentos para embarque',
                'Extravio de crianças (sem autorização)',
            ],
            prevencao: [
                'Checklist de documentos (RG, Certidão, Carteira Vacina)',
                'Autorização de viagem (se apenas 1 pai)',
                'Seguro viagem (essencial para internacional)',
                'Farmacinha completa (antitérmico, antialérgico, curativos)',
                'Identifique todas as malas',
            ],
            emergencias: [
                'Perda de documento: B.O. na polícia local',
                'Doença no exterior: Acionar seguro viagem',
            ],
            dicasExtras: [
                'Tenha fotos dos documentos no celular e nuvem',
                'Leve receitas médicas (em inglês se internacional)',
            ],
        },
    ];

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                >
                    <Ionicons name="arrow-back" size={24} color="#FFF" />
                </TouchableOpacity>
                <View style={styles.headerContent}>
                    <Text style={styles.headerTitle}>Viagem Segura</Text>
                    <Text style={styles.headerSubtitle}>
                        Carro, Hotel, Avião e Documentos
                    </Text>
                </View>
            </View>

            <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
                {locaisFerias.map((local) => (
                    <View key={local.id} style={styles.card}>
                        <View style={[styles.cardHeader, { backgroundColor: local.cor }]}>
                            <Text style={styles.cardTitle}>{local.local}</Text>
                        </View>

                        <View style={styles.cardContent}>
                            {/* Riscos Principais */}
                            <View style={styles.section}>
                                <Text style={styles.sectionTitle}>⚠️ Riscos Principais</Text>
                                {local.riscosPrincipais.map((risco, index) => (
                                    <Text key={index} style={styles.listItem}>• {risco}</Text>
                                ))}
                            </View>

                            {/* Prevenção */}
                            <View style={styles.section}>
                                <Text style={styles.sectionTitle}>✅ Como Prevenir</Text>
                                {local.prevencao.map((prev, index) => (
                                    <Text key={index} style={styles.listItem}>• {prev}</Text>
                                ))}
                            </View>

                            {/* Emergências */}
                            <View style={styles.section}>
                                <Text style={styles.sectionTitle}>🚨 Em Caso de Emergência</Text>
                                {local.emergencias.map((emerg, index) => (
                                    <Text key={index} style={styles.emergencyItem}>• {emerg}</Text>
                                ))}
                            </View>

                            {/* Dicas Extras */}
                            <View style={styles.section}>
                                <Text style={styles.sectionTitle}>💡 Dicas Extras</Text>
                                {local.dicasExtras.map((dica, index) => (
                                    <Text key={index} style={styles.tipItem}>• {dica}</Text>
                                ))}
                            </View>
                        </View>
                    </View>
                ))}

                <View style={styles.bottomSpace} />
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F3F4F6',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.primary,
        paddingTop: 16,
        paddingBottom: 20,
        paddingHorizontal: 16,
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    headerContent: {
        flex: 1,
    },
    headerTitle: {
        fontSize: 22,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    headerSubtitle: {
        fontSize: 14,
        color: 'rgba(255, 255, 255, 0.9)',
        marginTop: 4,
    },
    scrollView: {
        flex: 1,
    },
    card: {
        backgroundColor: '#FFFFFF',
        marginHorizontal: 16,
        marginTop: 16,
        borderRadius: 12,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    cardHeader: {
        padding: 16,
    },
    cardTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    cardContent: {
        padding: 16,
    },
    section: {
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#1F2937',
        marginBottom: 8,
    },
    listItem: {
        fontSize: 14,
        color: '#4B5563',
        lineHeight: 20,
        marginBottom: 4,
        paddingLeft: 8,
    },
    emergencyItem: {
        fontSize: 14,
        color: '#DC2626',
        lineHeight: 20,
        marginBottom: 4,
        paddingLeft: 8,
        fontWeight: '500',
    },
    tipItem: {
        fontSize: 14,
        color: '#059669',
        lineHeight: 20,
        marginBottom: 4,
        paddingLeft: 8,
    },
    bottomSpace: {
        height: 100,
    },
});


