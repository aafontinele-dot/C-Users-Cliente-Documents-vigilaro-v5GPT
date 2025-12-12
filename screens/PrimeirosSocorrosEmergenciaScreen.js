/**
 * PrimeirosSocorrosEmergenciaScreen.js
 * Tela de Primeiros Socorros para EMERGÊNCIA REAL
 * Foco em ação imediata, não aprendizado
 * Ordenado por frequência de ocorrência no Brasil
 * Vigilaro Care V5
 */

import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    StatusBar,
    Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';

// Emergências ordenadas por frequência de ocorrência no Brasil (dados SAMU 2023)
const EMERGENCIAS = [
    {
        id: 'queda',
        titulo: 'Queda',
        descricao: 'Tropeço, escorregão, queda do mesmo nível',
        icon: 'body',
        cor: '#F44336',
        corFundo: '#FFEBEE',
        frequencia: '1º mais comum',
        passos: [
            { titulo: 'NÃO MOVA a vítima', descricao: 'Se suspeitar de lesão na coluna ou pescoço, mantenha-a imóvel', critico: true },
            { titulo: 'Verifique a consciência', descricao: 'Chame pelo nome, pergunte se está bem' },
            { titulo: 'Observe se há sangramento', descricao: 'Aplique pressão com pano limpo se houver' },
            { titulo: 'Verifique dor intensa', descricao: 'Pergunte onde dói, observe deformidades' },
            { titulo: 'Ligue 192 (SAMU)', descricao: 'Se houver confusão mental, dor intensa ou não conseguir levantar', critico: true },
        ],
        alertas: ['Se idoso: risco de fratura de fêmur', 'Se bateu a cabeça: observe vômitos e sonolência'],
    },
    {
        id: 'engasgo',
        titulo: 'Engasgo',
        descricao: 'Não consegue respirar, tossir ou falar',
        icon: 'hand-left',
        cor: '#D32F2F',
        corFundo: '#FFCDD2',
        frequencia: '2º mais comum',
        passos: [
            { titulo: 'Se TOSSE: incentive a tossir', descricao: 'A tosse é a melhor forma de expelir o objeto' },
            { titulo: 'Se NÃO tosse: Manobra de Heimlich', descricao: 'Posicione-se atrás, punho fechado acima do umbigo, empurre para cima', critico: true },
            { titulo: 'Repita até 5 vezes', descricao: 'Compressões rápidas e firmes para dentro e para cima' },
            { titulo: 'Se bebê: 5 tapas nas costas', descricao: 'Coloque de bruços no antebraço, cabeça mais baixa, tapas firmes entre as escápulas', critico: true },
            { titulo: 'Se desmaiou: Ligue 192', descricao: 'Inicie RCP se não respirar', critico: true },
        ],
        alertas: ['NÃO coloque os dedos na garganta', 'NÃO dê tapas nas costas em adulto consciente'],
    },
    {
        id: 'quedaAltura',
        titulo: 'Queda de Altura',
        descricao: 'Escada, degraus, cama, janela',
        icon: 'trending-down',
        cor: '#E53935',
        corFundo: '#FFEBEE',
        frequencia: '3º mais comum',
        passos: [
            { titulo: 'NÃO MOVA a vítima', descricao: 'Risco de lesão na coluna vertebral', critico: true },
            { titulo: 'Ligue 192 (SAMU) imediatamente', descricao: 'Quedas de altura são emergências graves', critico: true },
            { titulo: 'Mantenha vias aéreas livres', descricao: 'Se vomitar, vire a cabeça de lado COM CUIDADO' },
            { titulo: 'Observe sinais de choque', descricao: 'Pele fria, suor, confusão mental' },
            { titulo: 'Aqueça a vítima', descricao: 'Cubra com cobertor, mantenha aquecida' },
        ],
        alertas: ['Nunca tente colocar a pessoa de pé', 'Crianças: observe mudanças de comportamento nas próximas horas'],
    },
    {
        id: 'aspiracao',
        titulo: 'Vômito/Aspiração',
        descricao: 'Pessoa vomitando ou engasgou com vômito',
        icon: 'water',
        cor: '#FF5722',
        corFundo: '#FBE9E7',
        frequencia: '4º mais comum',
        passos: [
            { titulo: 'Vire a pessoa de lado', descricao: 'Posição lateral de segurança para evitar aspiração', critico: true },
            { titulo: 'Incline a cabeça para baixo', descricao: 'Permite que o vômito escorra para fora' },
            { titulo: 'Limpe a boca', descricao: 'Use os dedos enrolados em pano para remover resíduos' },
            { titulo: 'Mantenha vias aéreas livres', descricao: 'Verifique se está respirando' },
            { titulo: 'Ligue 192 se inconsciente', descricao: 'Ou se tiver dificuldade para respirar', critico: true },
        ],
        alertas: ['Comum em idosos e bebês', 'Se engasgou com vômito, trate como engasgo'],
    },
    {
        id: 'choqueEletrico',
        titulo: 'Choque Elétrico',
        descricao: 'Contato com eletricidade',
        icon: 'flash',
        cor: '#FFC107',
        corFundo: '#FFF8E1',
        frequencia: '5º mais comum',
        passos: [
            { titulo: 'DESLIGUE A ENERGIA', descricao: 'Disjuntor geral ou tomada. NUNCA toque na vítima se ainda em contato', critico: true },
            { titulo: 'Afaste com material SECO', descricao: 'Use cabo de vassoura, cadeira de madeira, borracha - NUNCA metal ou molhado', critico: true },
            { titulo: 'Ligue 192 imediatamente', descricao: 'Choque elétrico pode causar parada cardíaca', critico: true },
            { titulo: 'Inicie RCP se necessário', descricao: 'Se não respira ou não tem pulso' },
            { titulo: 'Observe queimaduras', descricao: 'Entrada e saída da corrente elétrica' },
        ],
        alertas: ['Queimaduras internas são graves', 'Arritmias podem ocorrer horas depois'],
    },
    {
        id: 'afogamento',
        titulo: 'Afogamento',
        descricao: 'Piscina, banheira, balde',
        icon: 'water',
        cor: '#2196F3',
        corFundo: '#E3F2FD',
        frequencia: '6º mais comum',
        passos: [
            { titulo: 'Retire da água com segurança', descricao: 'Use objeto flutuante, não entre sozinho', critico: true },
            { titulo: 'Ligue 192 (SAMU)', descricao: 'Mesmo se parecer bem, pode piorar depois', critico: true },
            { titulo: 'Se INCONSCIENTE: RCP', descricao: '30 compressões + 2 respirações', critico: true },
            { titulo: 'Posição lateral se respira', descricao: 'Permite que água escorra' },
            { titulo: 'Aqueça a vítima', descricao: 'Remova roupas molhadas, cubra com cobertor' },
        ],
        alertas: ['Crianças se afogam em silêncio', 'Baldes e banheiras são perigosos para bebês'],
    },
    {
        id: 'queimadura',
        titulo: 'Queimadura',
        descricao: 'Água quente, fogo, óleo, químicos',
        icon: 'flame',
        cor: '#FF9800',
        corFundo: '#FFF3E0',
        frequencia: '7º mais comum',
        passos: [
            { titulo: 'ÁGUA CORRENTE FRIA', descricao: 'Por pelo menos 20 minutos - é o mais importante!', critico: true },
            { titulo: 'Remova anéis e roupas', descricao: 'Antes que inche - corte se necessário' },
            { titulo: 'Cubra com pano limpo', descricao: 'Não use algodão, não estoure bolhas' },
            { titulo: 'NÃO aplique nada', descricao: 'Pasta de dente, manteiga, ovo = PROIBIDO!', critico: true },
            { titulo: 'Ligue 192 se grave', descricao: 'Grande extensão, rosto, mãos, genitais, crianças', critico: true },
        ],
        alertas: ['Queimadura química: lave por 30+ minutos', 'Roupas em chamas: pare, deite, role'],
    },
    {
        id: 'incendio',
        titulo: 'Incêndio / Fumaça',
        descricao: 'Fogo em casa, inalação de fumaça',
        icon: 'bonfire',
        cor: '#E65100',
        corFundo: '#FFF3E0',
        frequencia: '8º mais comum',
        passos: [
            { titulo: 'SAIA IMEDIATAMENTE', descricao: 'Vidas primeiro, objetos depois!', critico: true },
            { titulo: 'Abaixe-se', descricao: 'Fumaça sobe - rasteje se necessário' },
            { titulo: 'Teste portas antes de abrir', descricao: 'Se quente, não abra - busque outra saída' },
            { titulo: 'Ligue 193 (Bombeiros)', descricao: 'Após sair em segurança', critico: true },
            { titulo: 'Ponto de encontro', descricao: 'Reúna todos em local seguro, conte as pessoas' },
        ],
        alertas: ['NUNCA volte para buscar objetos', 'Se preso: molhe toalhas e coloque nas frestas'],
    },
    {
        id: 'desmaio',
        titulo: 'Desmaio',
        descricao: 'Pessoa caiu inconsciente',
        icon: 'person',
        cor: '#9C27B0',
        corFundo: '#F3E5F5',
        passos: [
            { titulo: 'Deite a pessoa de costas', descricao: 'Em superfície plana e segura' },
            { titulo: 'Eleve as pernas', descricao: 'Cerca de 30cm para aumentar fluxo ao cérebro' },
            { titulo: 'Afrouxe roupas', descricao: 'Cinto, gravata, botões do pescoço' },
            { titulo: 'Verifique a respiração', descricao: 'Se não respira: inicie RCP e ligue 192', critico: true },
            { titulo: 'Ao acordar: mantenha deitada', descricao: 'Por alguns minutos, ofereça água' },
        ],
        alertas: ['Se demorar mais de 1 minuto: Ligue 192', 'Observe se há convulsões'],
    },
    {
        id: 'convulsao',
        titulo: 'Convulsão',
        descricao: 'Tremores, movimentos involuntários',
        icon: 'pulse',
        cor: '#673AB7',
        corFundo: '#EDE7F6',
        passos: [
            { titulo: 'Proteja a cabeça', descricao: 'Coloque algo macio embaixo (almofada, casaco)' },
            { titulo: 'Afaste objetos perigosos', descricao: 'Móveis, objetos cortantes' },
            { titulo: 'NÃO segure a pessoa', descricao: 'Deixe a convulsão acontecer, apenas proteja', critico: true },
            { titulo: 'NÃO coloque nada na boca', descricao: 'Mito antigo - pode machucar', critico: true },
            { titulo: 'Após: posição lateral', descricao: 'Vire de lado, verifique respiração' },
        ],
        alertas: ['Cronometre a duração', 'Se > 5 minutos: Ligue 192'],
    },
    {
        id: 'envenenamento',
        titulo: 'Envenenamento',
        descricao: 'Ingeriu produto tóxico ou medicamento',
        icon: 'skull',
        cor: '#4CAF50',
        corFundo: '#E8F5E9',
        passos: [
            { titulo: 'CIATOX: 0800-722-6001', descricao: 'Ligue IMEDIATAMENTE - disponível 24h', critico: true },
            { titulo: 'NÃO induza vômito', descricao: 'Pode piorar queimaduras ou aspiração', critico: true },
            { titulo: 'Identifique o produto', descricao: 'Guarde a embalagem para mostrar ao médico' },
            { titulo: 'Lave boca com água', descricao: 'Se substância corrosiva, lave sem engolir' },
            { titulo: 'Se inconsciente: 192', descricao: 'Posição lateral, verifique respiração' },
        ],
        alertas: ['Não dê leite - mito perigoso', 'Crianças: remédios parecem doces'],
    },
    {
        id: 'sangramento',
        titulo: 'Sangramento Intenso',
        descricao: 'Corte profundo, hemorragia',
        icon: 'water',
        cor: '#C62828',
        corFundo: '#FFCDD2',
        passos: [
            { titulo: 'PRESSIONE o ferimento', descricao: 'Com pano limpo, mantenha pressão constante', critico: true },
            { titulo: 'Eleve o membro', descricao: 'Acima do nível do coração se possível' },
            { titulo: 'NÃO remova o pano', descricao: 'Se encharcar, coloque outro por cima' },
            { titulo: 'Torniquete só se grave', descricao: 'Apenas em amputação ou hemorragia incontrolável', critico: true },
            { titulo: 'Ligue 192', descricao: 'Se não parar em 10 minutos ou for profundo' },
        ],
        alertas: ['Sangue arterial: jorra em jatos', 'Se objeto encravado: NÃO remova'],
    },
];

export default function PrimeirosSocorrosEmergenciaScreen({ navigation }) {
    const [emergenciaSelecionada, setEmergenciaSelecionada] = useState(null);

    const ligarSAMU = () => {
        Linking.openURL('tel:192');
    };

    const ligarBombeiros = () => {
        Linking.openURL('tel:193');
    };

    const ligarCIATOX = () => {
        Linking.openURL('tel:08007226001');
    };

    // Tela de seleção de emergência
    if (!emergenciaSelecionada) {
        return (
            <SafeAreaView style={styles.container} edges={['top']}>
                <StatusBar barStyle="light-content" backgroundColor="#C62828" />

                {/* Header de Emergência */}
                <LinearGradient
                    colors={['#C62828', '#E53935']}
                    style={styles.header}
                >
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                        <Ionicons name="arrow-back" size={24} color="#FFF" />
                    </TouchableOpacity>
                    <View style={styles.headerContent}>
                        <Text style={styles.headerTitle}>🆘 EMERGÊNCIA</Text>
                        <Text style={styles.headerSubtitle}>O que está acontecendo AGORA?</Text>
                    </View>
                </LinearGradient>

                {/* Botões de Ligação Rápida */}
                <View style={styles.quickCallRow}>
                    <TouchableOpacity style={styles.quickCallBtn} onPress={ligarSAMU}>
                        <Ionicons name="medkit" size={20} color="#FFF" />
                        <Text style={styles.quickCallText}>192 SAMU</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.quickCallBtn, { backgroundColor: '#FF5722' }]} onPress={ligarBombeiros}>
                        <Ionicons name="flame" size={20} color="#FFF" />
                        <Text style={styles.quickCallText}>193 Bombeiros</Text>
                    </TouchableOpacity>
                </View>

                {/* Lista de Emergências */}
                <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                    <Text style={styles.sectionTitle}>Selecione a situação:</Text>

                    {EMERGENCIAS.map((emergencia) => (
                        <TouchableOpacity
                            key={emergencia.id}
                            style={[styles.emergenciaCard, { backgroundColor: emergencia.corFundo }]}
                            onPress={() => setEmergenciaSelecionada(emergencia)}
                            activeOpacity={0.7}
                        >
                            <View style={[styles.emergenciaIcon, { backgroundColor: emergencia.cor }]}>
                                <Ionicons name={emergencia.icon} size={24} color="#FFF" />
                            </View>
                            <View style={styles.emergenciaInfo}>
                                <Text style={[styles.emergenciaTitulo, { color: emergencia.cor }]}>
                                    {emergencia.titulo}
                                </Text>
                                <Text style={styles.emergenciaDesc}>{emergencia.descricao}</Text>
                            </View>
                            <Ionicons name="chevron-forward" size={24} color={emergencia.cor} />
                        </TouchableOpacity>
                    ))}

                    <View style={{ height: 100 }} />
                </ScrollView>
            </SafeAreaView>
        );
    }

    // Tela de instruções da emergência selecionada
    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <StatusBar barStyle="light-content" backgroundColor={emergenciaSelecionada.cor} />

            {/* Header com título da emergência */}
            <LinearGradient
                colors={[emergenciaSelecionada.cor, emergenciaSelecionada.cor + 'DD']}
                style={styles.header}
            >
                <TouchableOpacity onPress={() => setEmergenciaSelecionada(null)} style={styles.backBtn}>
                    <Ionicons name="arrow-back" size={24} color="#FFF" />
                </TouchableOpacity>
                <View style={styles.headerContent}>
                    <Text style={styles.headerTitle}>{emergenciaSelecionada.titulo}</Text>
                    <Text style={styles.headerSubtitle}>Siga os passos abaixo</Text>
                </View>
            </LinearGradient>

            {/* Botão SAMU sempre visível */}
            <TouchableOpacity style={styles.samuFloating} onPress={ligarSAMU}>
                <Ionicons name="call" size={24} color="#FFF" />
                <Text style={styles.samuFloatingText}>LIGAR 192</Text>
            </TouchableOpacity>

            {/* Passos de ação */}
            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {emergenciaSelecionada.passos.map((passo, index) => (
                    <View
                        key={index}
                        style={[
                            styles.passoCard,
                            passo.critico && styles.passoCritico
                        ]}
                    >
                        <View style={[
                            styles.passoNumero,
                            { backgroundColor: passo.critico ? '#C62828' : emergenciaSelecionada.cor }
                        ]}>
                            <Text style={styles.passoNumeroText}>{index + 1}</Text>
                        </View>
                        <View style={styles.passoInfo}>
                            <Text style={[
                                styles.passoTitulo,
                                passo.critico && { color: '#C62828' }
                            ]}>
                                {passo.titulo}
                            </Text>
                            <Text style={styles.passoDesc}>{passo.descricao}</Text>
                        </View>
                        {passo.critico && (
                            <Ionicons name="alert-circle" size={24} color="#C62828" />
                        )}
                    </View>
                ))}

                {/* Alertas */}
                {emergenciaSelecionada.alertas && (
                    <View style={styles.alertasContainer}>
                        <Text style={styles.alertasTitulo}>⚠️ ATENÇÃO</Text>
                        {emergenciaSelecionada.alertas.map((alerta, index) => (
                            <Text key={index} style={styles.alertaItem}>• {alerta}</Text>
                        ))}
                    </View>
                )}

                {/* Botões de ação */}
                <View style={styles.acoesContainer}>
                    {emergenciaSelecionada.id === 'envenenamento' ? (
                        <TouchableOpacity style={[styles.acaoBtn, { backgroundColor: '#4CAF50' }]} onPress={ligarCIATOX}>
                            <Ionicons name="call" size={24} color="#FFF" />
                            <Text style={styles.acaoBtnText}>CIATOX 0800-722-6001</Text>
                        </TouchableOpacity>
                    ) : emergenciaSelecionada.id === 'incendio' ? (
                        <TouchableOpacity style={[styles.acaoBtn, { backgroundColor: '#FF5722' }]} onPress={ligarBombeiros}>
                            <Ionicons name="call" size={24} color="#FFF" />
                            <Text style={styles.acaoBtnText}>LIGAR 193 BOMBEIROS</Text>
                        </TouchableOpacity>
                    ) : (
                        <TouchableOpacity style={styles.acaoBtn} onPress={ligarSAMU}>
                            <Ionicons name="call" size={24} color="#FFF" />
                            <Text style={styles.acaoBtnText}>LIGAR 192 SAMU</Text>
                        </TouchableOpacity>
                    )}
                </View>

                <View style={{ height: 100 }} />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFF',
    },
    header: {
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.xl,
        paddingTop: Spacing.lg,
    },
    backBtn: {
        marginBottom: Spacing.sm,
    },
    headerContent: {},
    headerTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#FFF',
    },
    headerSubtitle: {
        fontSize: 16,
        color: 'rgba(255,255,255,0.9)',
        marginTop: 4,
    },
    quickCallRow: {
        flexDirection: 'row',
        padding: Spacing.md,
        gap: Spacing.sm,
    },
    quickCallBtn: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#C62828',
        paddingVertical: Spacing.md,
        borderRadius: BorderRadius.md,
        gap: Spacing.sm,
    },
    quickCallText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 14,
    },
    content: {
        flex: 1,
        padding: Spacing.lg,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: Colors.textPrimary,
        marginBottom: Spacing.md,
    },
    emergenciaCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: Spacing.md,
        borderRadius: BorderRadius.lg,
        marginBottom: Spacing.sm,
    },
    emergenciaIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.md,
    },
    emergenciaInfo: {
        flex: 1,
    },
    emergenciaTitulo: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    emergenciaDesc: {
        fontSize: 13,
        color: Colors.textSecondary,
        marginTop: 2,
    },
    samuFloating: {
        position: 'absolute',
        right: Spacing.lg,
        top: 100,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#C62828',
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.sm,
        borderRadius: BorderRadius.round,
        gap: Spacing.xs,
        zIndex: 100,
        ...Shadows.lg,
    },
    samuFloatingText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 14,
    },
    passoCard: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        backgroundColor: '#F5F5F5',
        padding: Spacing.md,
        borderRadius: BorderRadius.md,
        marginBottom: Spacing.sm,
    },
    passoCritico: {
        backgroundColor: '#FFEBEE',
        borderWidth: 2,
        borderColor: '#FFCDD2',
    },
    passoNumero: {
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.md,
    },
    passoNumeroText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 16,
    },
    passoInfo: {
        flex: 1,
    },
    passoTitulo: {
        fontSize: 16,
        fontWeight: 'bold',
        color: Colors.textPrimary,
        marginBottom: 4,
    },
    passoDesc: {
        fontSize: 14,
        color: Colors.textSecondary,
        lineHeight: 20,
    },
    alertasContainer: {
        backgroundColor: '#FFF3E0',
        padding: Spacing.md,
        borderRadius: BorderRadius.md,
        marginTop: Spacing.md,
        borderWidth: 1,
        borderColor: '#FFE0B2',
    },
    alertasTitulo: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#E65100',
        marginBottom: Spacing.sm,
    },
    alertaItem: {
        fontSize: 14,
        color: '#E65100',
        lineHeight: 22,
    },
    acoesContainer: {
        marginTop: Spacing.xl,
    },
    acaoBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#C62828',
        paddingVertical: Spacing.lg,
        borderRadius: BorderRadius.lg,
        gap: Spacing.sm,
        ...Shadows.md,
    },
    acaoBtnText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 18,
    },
});
