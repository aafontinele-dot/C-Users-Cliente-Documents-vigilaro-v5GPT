import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Animated,
} from 'react-native';
import * as Speech from 'expo-speech';
import { useTheme } from '../utils/ThemeContext';
import CustomIcon from '../components/CustomIcon';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function AssistenteVozScreen({ navigation }) {
  const { theme } = useTheme();
  const [commandText, setCommandText] = useState('');
  const [response, setResponse] = useState('Olá! Sou o Vigilaro, seu assistente de segurança. Como posso ajudar você hoje?');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [pulseAnim] = useState(new Animated.Value(1));

  useEffect(() => {
    falarBemVindo();
  }, []);

  useEffect(() => {
    if (isSpeaking) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.15,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
          }),
        ])
      ).start();
    } else {
      pulseAnim.setValue(1);
    }
  }, [isSpeaking]);

  const falarBemVindo = () => {
    setTimeout(() => {
      falar('Olá! Sou o Vigilaro, seu assistente de segurança. Como posso ajudar você hoje?');
    }, 500);
  };

 const falar = async (texto, velocidade = 0.90) => {
    try {
      setIsSpeaking(true);
      
      const textoComPausas = texto
        .replace(/\./g, '. ')
        .replace(/,/g, ', ')
        .replace(/!/g, '! ')
        .replace(/\?/g, '? ');
      
      await Speech.speak(textoComPausas, {
        language: 'pt-BR',
        pitch: 0.95,
        rate: velocidade,
        voice: 'pt-br-x-ptd-network', // Voz feminina mais natural
        onDone: () => setIsSpeaking(false),
        onStopped: () => setIsSpeaking(false),
        onError: () => setIsSpeaking(false),
      });
      setResponse(texto);
    } catch (error) {
      console.error('Erro ao falar:', error);
      setIsSpeaking(false);
    }
  };

  const pararFala = () => {
    Speech.stop();
    setIsSpeaking(false);
  };

  const executarComando = (comando, textoComando) => {
    setCommandText(textoComando);
    pararFala();
    processarComando(comando);
  };

  const processarComando = async (comando) => {
    const cmd = comando.toLowerCase();

    if (cmd.includes('checklist')) {
      falar('Perfeito! Vou abrir os checklists de segurança para você verificar cada ambiente da sua casa.', 0.9);
      setTimeout(() => navigation.navigate('Checklist'), 2000);
      return;
    }

    if (cmd.includes('emergência')) {
      falar('Abrindo informações de emergência. Aqui você encontra todos os números importantes.', 0.9);
      setTimeout(() => navigation.navigate('Emergencia'), 2000);
      return;
    }

    if (cmd.includes('perfis')) {
      falar('Vou mostrar os perfis familiares cadastrados.', 0.9);
      setTimeout(() => navigation.navigate('Perfis'), 2000);
      return;
    }

    if (cmd.includes('relatório')) {
      falar('Preparando seus relatórios avançados de segurança.', 0.9);
      setTimeout(() => navigation.navigate('Relatorios'), 2000);
      return;
    }

    if (cmd.includes('plano de emergência')) {
      falar('Abrindo seu plano de emergência familiar. É importante revisar isso regularmente.', 0.9);
      setTimeout(() => navigation.navigate('PlanoEmergencia'), 2000);
      return;
    }

    if (cmd.includes('kit')) {
      falar('Vou mostrar o checklist do kit de emergência. Vamos ver o que você já tem preparado.', 0.9);
      setTimeout(() => navigation.navigate('KitEmergencia'), 2000);
      return;
    }

    if (cmd.includes('animais')) {
      falar('Abrindo o catálogo de animais peçonhentos. Muito importante saber identificá-los.', 0.9);
      setTimeout(() => navigation.navigate('AnimaisPeconhentos'), 2000);
      return;
    }

    if (cmd.includes('plantas')) {
      falar('Mostrando plantas tóxicas. Cuidado especial se você tem crianças ou pets.', 0.9);
      setTimeout(() => navigation.navigate('PlantasToxicas'), 2000);
      return;
    }

    if (cmd.includes('produtos')) {
      falar('Aqui está o catálogo de produtos perigosos e como armazená-los com segurança.', 0.9);
      setTimeout(() => navigation.navigate('ProdutosPerigosos'), 2000);
      return;
    }

    if (cmd.includes('dispositivos')) {
      falar('Vou mostrar os dispositivos de segurança recomendados para sua casa.', 0.9);
      setTimeout(() => navigation.navigate('DispositivosSeguranca'), 2000);
      return;
    }

    if (cmd.includes('segurança') || cmd.includes('status')) {
      await consultarStatus();
      return;
    }

    if (cmd.includes('perfis cadastrados')) {
      await consultarPerfis();
      return;
    }

    if (cmd.includes('progresso')) {
      await consultarProgresso();
      return;
    }

    if (cmd.includes('ajuda') || cmd.includes('comandos')) {
      falar('Posso ajudar você a navegar pelo app, consultar o status de segurança da sua casa, abrir checklists, gerenciar perfis familiares, e muito mais. Experimente os botões abaixo com os comandos disponíveis!', 0.85);
      return;
    }

    if (cmd.includes('olá') || cmd.includes('oi')) {
      falar('Olá! É um prazer ajudar a manter sua casa segura. O que você gostaria de fazer?', 0.9);
      return;
    }

    if (cmd.includes('obrigado') || cmd.includes('valeu')) {
      falar('Por nada! Estou sempre aqui para ajudar a manter você e sua família seguros.', 0.9);
      return;
    }
  };

  const consultarStatus = async () => {
    try {
      const checklistsData = await carregarChecklistsData();
      const kitData = await AsyncStorage.getItem('kit_emergencia');
      const kit = kitData ? JSON.parse(kitData) : {};
      const preparados = Object.values(kit).filter(Boolean).length;
      const progressoKit = Math.round((preparados / 40) * 100);

      const media = Math.round((checklistsData.progresso + progressoKit) / 2);

      let nivelTexto = '';
      if (media >= 80) nivelTexto = 'excelente! Parabéns pela dedicação';
      else if (media >= 60) nivelTexto = 'bom, mas ainda há espaço para melhorias';
      else if (media >= 40) nivelTexto = 'regular. Recomendo priorizar as melhorias de segurança';
      else nivelTexto = 'crítico. É muito importante tomar ações imediatas';

      falar(
        `O nível de segurança da sua casa está ${nivelTexto}. Você tem ${media} por cento de conclusão geral. Os checklists de segurança estão ${checklistsData.progresso} por cento completos, e o kit de emergência está ${progressoKit} por cento preparado.`,
        0.85
      );
    } catch (error) {
      falar('Desculpe, não consegui consultar o status no momento. Tente novamente.', 0.9);
    }
  };

  const consultarPerfis = async () => {
    try {
      const perfisData = await AsyncStorage.getItem('perfis_familiares');
      const perfis = perfisData ? JSON.parse(perfisData) : [];
      
      if (perfis.length === 0) {
        falar('Você ainda não cadastrou nenhum perfil familiar. Gostaria que eu abrisse a tela de perfis para você adicionar?', 0.85);
      } else if (perfis.length === 1) {
        falar(`Você tem um perfil cadastrado: ${perfis[0].nome}. Posso mostrar recomendações personalizadas baseadas neste perfil.`, 0.85);
      } else {
        const nomes = perfis.slice(0, 3).map(p => p.nome).join(', ');
        const resto = perfis.length > 3 ? ` e mais ${perfis.length - 3}` : '';
        falar(`Você tem ${perfis.length} perfis cadastrados: ${nomes}${resto}. Cada um com recomendações personalizadas de segurança.`, 0.85);
      }
    } catch (error) {
      falar('Não consegui consultar os perfis no momento.', 0.9);
    }
  };

  const consultarProgresso = async () => {
    try {
      const checklistsData = await carregarChecklistsData();
      falar(
        `Seu progresso nos checklists de segurança está em ${checklistsData.progresso} por cento. Você completou ${checklistsData.concluidos} de ${checklistsData.total} itens. ${checklistsData.progresso < 100 ? 'Continue assim! Cada item verificado aumenta a segurança da sua casa.' : 'Excelente trabalho! Sua casa está muito bem protegida.'}`,
        0.85
      );
    } catch (error) {
      falar('Não consegui consultar o progresso no momento.', 0.9);
    }
  };

  const carregarChecklistsData = async () => {
    const comodos = [
      { id: 1, totalItens: 14 },
      { id: 2, totalItens: 12 },
      { id: 3, totalItens: 13 },
      { id: 4, totalItens: 12 },
      { id: 5, totalItens: 13 },
    ];

    let totalItens = 0;
    let totalConcluidos = 0;

    for (const comodo of comodos) {
      const key = `checklist_${comodo.id}`;
      const dados = await AsyncStorage.getItem(key);
      
      if (dados) {
        const parsed = JSON.parse(dados);
        const concluidos = parsed.itens.filter((i) => i.ok).length;
        totalConcluidos += concluidos;
      }
      totalItens += comodo.totalItens;
    }

    return {
      total: totalItens,
      concluidos: totalConcluidos,
      progresso: Math.round((totalConcluidos / totalItens) * 100),
    };
  };

  const styles = getStyles(theme);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>🎤 Assistente Vigilaro</Text>
          <Text style={styles.headerSubtitle}>
            Seu assistente inteligente de segurança
          </Text>
        </View>

        <View style={styles.content}>
          {/* Avatar do Assistente */}
          <View style={styles.avatarContainer}>
            <Animated.View style={[styles.avatar, { transform: [{ scale: pulseAnim }] }]}>
              <Text style={styles.avatarEmoji}>🤖</Text>
            </Animated.View>
            {isSpeaking && (
              <View style={styles.speakingIndicator}>
                <Text style={styles.speakingText}>Falando...</Text>
              </View>
            )}
          </View>

          {/* Comando Atual */}
          {commandText !== '' && (
            <View style={styles.commandCard}>
              <Text style={styles.commandLabel}>Comando:</Text>
              <Text style={styles.commandText}>{commandText}</Text>
            </View>
          )}

          {/* Resposta do Assistente */}
          <View style={styles.responseCard}>
            <Text style={styles.responseText}>{response}</Text>
          </View>

          {/* Botão Parar */}
          {isSpeaking && (
            <TouchableOpacity style={styles.stopButton} onPress={pararFala}>
              <Text style={styles.stopButtonText}>⏸️ Parar</Text>
            </TouchableOpacity>
          )}

          {/* Comandos Rápidos */}
          <View style={styles.commandsSection}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <CustomIcon name="riscos-fisicos" size={20} />
              <Text style={styles.commandsTitle}> Comandos Rápidos:</Text>
            </View>
            
            <View style={styles.commandsGrid}>
              <TouchableOpacity
                style={[styles.commandButton, { backgroundColor: '#4CAF50' }]}
                onPress={() => executarComando('abrir checklists', 'Abrir Checklists')}
                disabled={isSpeaking}
              >
                <CustomIcon name="check" size={48} color="Colors.success" />
                <Text style={styles.commandButtonText}>Checklists</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.commandButton, { backgroundColor: '#F44336' }]}
                onPress={() => executarComando('mostrar emergência', 'Emergência')}
                disabled={isSpeaking}
              >
                <CustomIcon name="emergencia" size={48} color="#F44336" />
                <Text style={styles.commandButtonText}>Emergência</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.commandButton, { backgroundColor: '#673AB7' }]}
                onPress={() => executarComando('abrir relatórios', 'Relatórios')}
                disabled={isSpeaking}
              >
                <Text style={styles.commandButtonEmoji}>📊</Text>
                <Text style={styles.commandButtonText}>Relatórios</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.commandButton, { backgroundColor: '#2196F3' }]}
                onPress={() => executarComando('mostrar perfis', 'Perfis')}
                disabled={isSpeaking}
              >
                <Text style={styles.commandButtonEmoji}>👥</Text>
                <Text style={styles.commandButtonText}>Perfis</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.commandButton, { backgroundColor: '#FF9800' }]}
                onPress={() => executarComando('abrir kit de emergência', 'Kit Emergência')}
                disabled={isSpeaking}
              >
                <Text style={styles.commandButtonEmoji}>🎒</Text>
                <Text style={styles.commandButtonText}>Kit</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.commandButton, { backgroundColor: '#9C27B0' }]}
                onPress={() => executarComando('mostrar dispositivos', 'Dispositivos')}
                disabled={isSpeaking}
              >
                <CustomIcon name="itens-protecao" size={48} color="#00BCD4" />
                <Text style={styles.commandButtonText}>Dispositivos</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Consultas */}
          <View style={styles.commandsSection}>
            <Text style={styles.commandsTitle}>💬 Perguntas:</Text>
            
            <TouchableOpacity
              style={styles.queryButton}
              onPress={() => executarComando('como está a segurança', 'Status de Segurança')}
              disabled={isSpeaking}
            >
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <CustomIcon name="home" size={20} />
                <Text style={styles.queryText}> Como está a segurança da minha casa?</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.queryButton}
              onPress={() => executarComando('quantos perfis cadastrados', 'Perfis Cadastrados')}
              disabled={isSpeaking}
            >
              <Text style={styles.queryText}>👥 Quantos perfis tenho cadastrados?</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.queryButton}
              onPress={() => executarComando('qual o progresso', 'Progresso')}
              disabled={isSpeaking}
            >
              <Text style={styles.queryText}>📈 Qual o progresso dos checklists?</Text>
            </TouchableOpacity>
          </View>

          {/* Info */}
          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>💡 Sobre o Assistente</Text>
            <Text style={styles.infoText}>
              • Toque nos botões para executar comandos{'\n'}
              • O assistente responde com voz natural{'\n'}
              • Navegação inteligente pelo app{'\n'}
              • Consultas sobre sua segurança{'\n'}
              • Sempre educado e prestativo
            </Text>
          </View>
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
      backgroundColor: '#FF6B00',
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
    content: {
      padding: 16,
    },
    avatarContainer: {
      alignItems: 'center',
      marginVertical: 24,
    },
    avatar: {
      width: 120,
      height: 120,
      borderRadius: 60,
      backgroundColor: '#FF6B00',
      justifyContent: 'center',
      alignItems: 'center',
      elevation: 8,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
    },
    avatarEmoji: {
      fontSize: 64,
    },
    speakingIndicator: {
      marginTop: 12,
      paddingHorizontal: 16,
      paddingVertical: 6,
      backgroundColor: '#FF6B00',
      borderRadius: 16,
    },
    speakingText: {
      color: '#FFFFFF',
      fontSize: 14,
      fontWeight: 'bold',
    },
    commandCard: {
      backgroundColor: '#E3F2FD',
      padding: 12,
      borderRadius: 12,
      marginBottom: 12,
      borderLeftWidth: 4,
      borderLeftColor: '#2196F3',
    },
    commandLabel: {
      fontSize: 12,
      color: '#1565C0',
      fontWeight: 'bold',
      marginBottom: 4,
    },
    commandText: {
      fontSize: 15,
      color: '#0D47A1',
      fontWeight: '600',
    },
    responseCard: {
      backgroundColor: theme.card,
      padding: 20,
      borderRadius: 12,
      marginBottom: 16,
      elevation: 2,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      minHeight: 100,
    },
    responseText: {
      fontSize: 16,
      color: theme.text,
      lineHeight: 24,
    },
    stopButton: {
      backgroundColor: '#F44336',
      padding: 14,
      borderRadius: 12,
      alignItems: 'center',
      marginBottom: 24,
    },
    stopButtonText: {
      color: '#FFFFFF',
      fontSize: 16,
      fontWeight: 'bold',
    },
    commandsSection: {
      marginBottom: 24,
    },
    commandsTitle: {
      fontSize: 18,
      fontWeight: 'bold',
      color: theme.text,
      marginBottom: 12,
    },
    commandsGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 12,
    },
    commandButton: {
      width: '47%',
      padding: 16,
      borderRadius: 12,
      alignItems: 'center',
      elevation: 2,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    commandButtonEmoji: {
      fontSize: 32,
      marginBottom: 8,
    },
    commandButtonText: {
      color: '#FFFFFF',
      fontSize: 14,
      fontWeight: 'bold',
    },
    queryButton: {
      backgroundColor: theme.card,
      padding: 16,
      borderRadius: 12,
      marginBottom: 8,
      borderLeftWidth: 4,
      borderLeftColor: '#FF6B00',
      elevation: 1,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
    },
    queryText: {
      fontSize: 15,
      color: theme.text,
      fontWeight: '600',
    },
    infoCard: {
      backgroundColor: '#FFF3E0',
      padding: 16,
      borderRadius: 12,
      borderLeftWidth: 4,
      borderLeftColor: '#FF9800',
    },
    infoTitle: {
      fontSize: 16,
      fontWeight: 'bold',
      color: '#E65100',
      marginBottom: 8,
    },
    infoText: {
      fontSize: 14,
      color: '#E65100',
      lineHeight: 22,
    },
  });

