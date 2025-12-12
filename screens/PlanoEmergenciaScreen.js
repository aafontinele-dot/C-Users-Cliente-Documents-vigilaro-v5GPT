import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Linking,
} from 'react-native';
import { useTheme } from '../utils/ThemeContext';
import CustomIcon from '../components/CustomIcon';

const NUMEROS_EMERGENCIA = [
  { nome: 'SAMU', numero: '192', emoji: '??', cor: '#F44336' },
  { nome: 'Bombeiros', numero: '193', emoji: '??', cor: '#FF9800' },
  { nome: 'Polícia', numero: '190', emoji: '??', cor: '#2196F3' },
  { nome: 'Defesa Civil', numero: '199', emoji: '???', cor: '#4CAF50' },
  { nome: 'Centro de Intoxicação', numero: '0800 722 6001', emoji: '??', cor: '#9C27B0' },
];

const PROCEDIMENTOS = [
  {
    id: 1,
    emoji: '??',
    titulo: 'Incêndio',
    cor: '#F44336',
    passos: [
      'Mantenha a calma',
      'Acione o alarme de incêndio',
      'Ligue 193 (Bombeiros)',
      'Evacue imediatamente pela rota planejada',
      'Feche portas ao sair (não tranque)',
      'Não use elevadores',
      'Vá para o ponto de encontro',
      'Não retorne ao local',
    ],
  },
  {
    id: 2,
    emoji: '??',
    titulo: 'Vazamento de Gás',
    cor: '#FF9800',
    passos: [
      'NÃO acenda luzes ou fósforos',
      'Abra portas e janelas',
      'Feche o registro do gás',
      'Evacue a residência',
      'Ligue 193 de local seguro',
      'Não retorne até autorização',
    ],
  },
  {
    id: 3,
    emoji: '??',
    titulo: 'Enchente',
    cor: '#2196F3',
    passos: [
      'Desligue energia elétrica',
      'Vá para local alto',
      'Leve kit de emergência',
      'Ligue 199 (Defesa Civil)',
      'Não atravesse água corrente',
      'Aguarde resgate se necessário',
    ],
  },
  {
    id: 4,
    emoji: '?',
    titulo: 'Falta de Energia',
    cor: '#FFC107',
    passos: [
      'Use lanternas (não velas)',
      'Desligue aparelhos da tomada',
      'Verifique se é geral',
      'Ligue para companhia elétrica',
      'Mantenha geladeira fechada',
      'Tenha água potável reserva',
    ],
  },
];

export default function PlanoEmergenciaScreen({ navigation }) {
  const { theme } = useTheme();
  const styles = getStyles(theme);

  const ligarNumero = (numero) => {
    Linking.openURL(`tel:${numero}`);
  };

  const renderNumeroEmergencia = (item) => (
    <TouchableOpacity
      key={item.numero}
      style={[styles.numeroCard, { borderLeftColor: item.cor }]}
      onPress={() => ligarNumero(item.numero)}
      activeOpacity={0.7}
    >
      <Text style={styles.numeroEmoji}>{item.emoji}</Text>
      <View style={styles.numeroInfo}>
        <Text style={styles.numeroNome}>{item.nome}</Text>
        <Text style={styles.numeroTelefone}>{item.numero}</Text>
      </View>
      <CustomIcon name="telefone-emergencia" size={48} color="#E91E63" />
    </TouchableOpacity>
  );

  const renderProcedimento = (proc) => (
    <TouchableOpacity
      key={proc.id}
      style={[styles.procedimentoCard, { borderLeftColor: proc.cor }]}
      activeOpacity={0.9}
    >
      <View style={styles.procedimentoHeader}>
        <Text style={styles.procedimentoEmoji}>{proc.emoji}</Text>
        <Text style={styles.procedimentoTitulo}>{proc.titulo}</Text>
      </View>
      <View style={styles.procedimentoPassos}>
        {proc.passos.map((passo, index) => (
          <View key={index} style={styles.passoContainer}>
            <View style={[styles.passoBullet, { backgroundColor: proc.cor }]}>
              <Text style={styles.passoNumero}>{index + 1}</Text>
            </View>
            <Text style={styles.passoTexto}>{passo}</Text>
          </View>
        ))}
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>?? Plano de Emergência</Text>
          <Text style={styles.headerSubtitle}>
            Esteja preparado para situações de emergência
          </Text>
        </View>

        <View style={styles.alertCard}>
          <CustomIcon name="alerta" size={48} color="#FF9800" />
          <Text style={styles.alertText}>
            Em caso de emergência médica grave, ligue imediatamente para o SAMU (192).
            Em situações de perigo iminente, acione os Bombeiros (193) ou Polícia (190).
          </Text>
        </View>

        <View style={styles.section}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <CustomIcon name="telefone-emergencia" size={20} />
            <Text style={styles.sectionTitle}> Números de Emergência</Text>
          </View>
          <Text style={styles.sectionSubtitle}>Toque para ligar</Text>
          {NUMEROS_EMERGENCIA.map(renderNumeroEmergencia)}
        </View>

        <View style={styles.section}>
          <TouchableOpacity
            style={styles.menuButton}
            onPress={() => navigation.navigate('UrgentContacts')}
          >
            <Text style={styles.menuButtonEmoji}>??</Text>
            <View style={styles.menuButtonInfo}>
              <Text style={styles.menuButtonTitle}>Contatos Personalizados</Text>
              <Text style={styles.menuButtonSubtitle}>
                Adicione médicos, familiares e vizinhos
              </Text>
            </View>
            <Text style={styles.menuButtonArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuButton}
            onPress={() => navigation.navigate('KitEmergencia')}
          >
            <Text style={styles.menuButtonEmoji}>??</Text>
            <View style={styles.menuButtonInfo}>
              <Text style={styles.menuButtonTitle}>Kit de Emergência</Text>
              <Text style={styles.menuButtonSubtitle}>
                Checklist de itens essenciais
              </Text>
            </View>
            <Text style={styles.menuButtonArrow}>›</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <CustomIcon name="emergencia" size={20} />
            <Text style={styles.sectionTitle}> Procedimentos de Emergência</Text>
          </View>
          <Text style={styles.sectionSubtitle}>
            O que fazer em cada situação
          </Text>
          {PROCEDIMENTOS.map(renderProcedimento)}
        </View>

        <View style={styles.tipCard}>
          <Text style={styles.tipTitle}>?? Dica Importante</Text>
          <Text style={styles.tipText}>
            • Revise este plano com toda a família{'\n'}
            • Faça simulações periódicas{'\n'}
            • Mantenha contatos atualizados{'\n'}
            • Tenha kit de emergência preparado{'\n'}
            • Defina ponto de encontro externo
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const getStyles = (theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
    },
    scrollView: {
      flex: 1,
    },
    header: {
      backgroundColor: '#F44336',
      padding: 20,
      paddingTop: 10,
    },
    headerTitle: {
      fontSize: 28,
      fontWeight: 'bold',
      color: '#FFFFFF',
      marginBottom: 8,
    },
    headerSubtitle: {
      fontSize: 16,
      color: '#FFFFFF',
      opacity: 0.9,
    },
    alertCard: {
      margin: 16,
      padding: 16,
      backgroundColor: '#FFEBEE',
      borderRadius: 12,
      borderLeftWidth: 4,
      borderLeftColor: '#F44336',
      flexDirection: 'row',
      alignItems: 'center',
    },
    alertEmoji: {
      fontSize: 32,
      marginRight: 12,
    },
    alertText: {
      flex: 1,
      fontSize: 14,
      color: '#C62828',
      lineHeight: 20,
      fontWeight: '600',
    },
    section: {
      padding: 16,
    },
    sectionTitle: {
      fontSize: 20,
      fontWeight: 'bold',
      color: theme.text,
      marginBottom: 4,
    },
    sectionSubtitle: {
      fontSize: 14,
      color: theme.subText,
      marginBottom: 16,
    },
    numeroCard: {
      backgroundColor: theme.card,
      borderRadius: 12,
      padding: 16,
      marginBottom: 12,
      flexDirection: 'row',
      alignItems: 'center',
      borderLeftWidth: 4,
      elevation: 2,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    numeroEmoji: {
      fontSize: 40,
      marginRight: 16,
    },
    numeroInfo: {
      flex: 1,
    },
    numeroNome: {
      fontSize: 16,
      fontWeight: 'bold',
      color: theme.text,
      marginBottom: 4,
    },
    numeroTelefone: {
      fontSize: 18,
      color: '#2196F3',
      fontWeight: '600',
    },
    numeroIcone: {
      fontSize: 24,
    },
    menuButton: {
      backgroundColor: theme.card,
      borderRadius: 12,
      padding: 16,
      marginBottom: 12,
      flexDirection: 'row',
      alignItems: 'center',
      borderLeftWidth: 4,
      borderLeftColor: '#2196F3',
      elevation: 2,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    menuButtonEmoji: {
      fontSize: 40,
      marginRight: 16,
    },
    menuButtonInfo: {
      flex: 1,
    },
    menuButtonTitle: {
      fontSize: 16,
      fontWeight: 'bold',
      color: theme.text,
      marginBottom: 4,
    },
    menuButtonSubtitle: {
      fontSize: 14,
      color: theme.subText,
    },
    menuButtonArrow: {
      fontSize: 28,
      color: theme.subText,
    },
    procedimentoCard: {
      backgroundColor: theme.card,
      borderRadius: 12,
      padding: 16,
      marginBottom: 16,
      borderLeftWidth: 4,
    },
    procedimentoHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 16,
    },
    procedimentoEmoji: {
      fontSize: 32,
      marginRight: 12,
    },
    procedimentoTitulo: {
      fontSize: 18,
      fontWeight: 'bold',
      color: theme.text,
    },
    procedimentoPassos: {
      gap: 12,
    },
    passoContainer: {
      flexDirection: 'row',
      alignItems: 'flex-start',
    },
    passoBullet: {
      width: 24,
      height: 24,
      borderRadius: 12,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 12,
      marginTop: 2,
    },
    passoNumero: {
      color: '#FFFFFF',
      fontSize: 14,
      fontWeight: 'bold',
    },
    passoTexto: {
      flex: 1,
      fontSize: 15,
      color: theme.text,
      lineHeight: 22,
    },
    tipCard: {
      margin: 16,
      marginTop: 0,
      padding: 16,
      backgroundColor: '#E3F2FD',
      borderRadius: 12,
      borderLeftWidth: 4,
      borderLeftColor: '#2196F3',
    },
    tipTitle: {
      fontSize: 16,
      fontWeight: 'bold',
      color: '#1565C0',
      marginBottom: 8,
    },
    tipText: {
      fontSize: 14,
      color: '#0D47A1',
      lineHeight: 22,
    },
  });



