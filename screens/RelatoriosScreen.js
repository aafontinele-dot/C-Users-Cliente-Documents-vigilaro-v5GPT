import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTheme } from '../utils/ThemeContext';
import CustomIcon from '../components/CustomIcon';

export default function RelatoriosScreen({ navigation }) {
  const { theme } = useTheme();
  const [stats, setStats] = useState({
    checklists: { total: 0, concluidos: 0, progresso: 0 },
    perfis: 0,
    contatos: 0,
    kitEmergencia: { total: 40, preparados: 0, progresso: 0 },
  });

  useEffect(() => {
    carregarDados();
    const unsubscribe = navigation.addListener('focus', () => {
      carregarDados();
    });
    return unsubscribe;
  }, [navigation]);

  const carregarDados = async () => {
    try {
      const checklistsData = await carregarChecklistsData();
      
      const perfisData = await AsyncStorage.getItem('perfis_familiares');
      const perfis = perfisData ? JSON.parse(perfisData) : [];

      const contatosData = await AsyncStorage.getItem('contatos_emergencia');
      const contatos = contatosData ? JSON.parse(contatosData) : [];

      const kitData = await AsyncStorage.getItem('kit_emergencia');
      const kit = kitData ? JSON.parse(kitData) : {};
      const preparados = Object.values(kit).filter(Boolean).length;

      setStats({
        checklists: checklistsData,
        perfis: perfis.length,
        contatos: contatos.length,
        kitEmergencia: {
          total: 40,
          preparados,
          progresso: Math.round((preparados / 40) * 100),
        },
      });
    } catch (error) {
      console.log('Erro ao carregar dados:', error);
    }
  };

  const carregarChecklistsData = async () => {
    const comodos = [
      { id: 1, nome: 'Cozinha', totalItens: 14 },
      { id: 2, nome: 'Sala', totalItens: 12 },
      { id: 3, nome: 'Quarto', totalItens: 13 },
      { id: 4, nome: 'Banheiro', totalItens: 12 },
      { id: 5, nome: 'Área Externa', totalItens: 13 },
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

  const getNivelSeguranca = () => {
    const media = (stats.checklists.progresso + stats.kitEmergencia.progresso) / 2;
    
    if (media >= 80) return { nivel: 'Excelente', emoji: '??', cor: '#4CAF50' };
    if (media >= 60) return { nivel: 'Bom', emoji: '??', cor: '#8BC34A' };
    if (media >= 40) return { nivel: 'Regular', emoji: '??', cor: '#FF9800' };
    return { nivel: 'Crítico', emoji: '??', cor: '#F44336' };
  };

  const nivelSeguranca = getNivelSeguranca();
  const styles = getStyles(theme);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>?? Relatórios Avançados</Text>
          <Text style={styles.headerSubtitle}>
            Visão completa da segurança da sua casa
          </Text>
        </View>

        {/* Nível de Segurança Geral */}
        <View style={[styles.nivelCard, { borderColor: nivelSeguranca.cor }]}>
          <Text style={styles.nivelEmoji}>{nivelSeguranca.emoji}</Text>
          <View style={styles.nivelInfo}>
            <Text style={styles.nivelLabel}>Nível de Segurança Geral</Text>
            <Text style={[styles.nivelTexto, { color: nivelSeguranca.cor }]}>
              {nivelSeguranca.nivel}
            </Text>
          </View>
        </View>

        {/* Cards de Estatísticas */}
        <View style={styles.statsGrid}>
          {/* Checklists */}
          <TouchableOpacity
            style={styles.statCard}
            onPress={() => navigation.navigate('Checklist')}
            activeOpacity={0.7}
          >
            <View style={styles.statHeader}>
              <CustomIcon name="check" size={48} color="Colors.success" />
              <Text style={styles.statTitulo}>Checklists</Text>
            </View>
            <View style={styles.statContent}>
              <Text style={styles.statNumero}>{stats.checklists.progresso}%</Text>
              <Text style={styles.statDescricao}>
                {stats.checklists.concluidos} de {stats.checklists.total} itens
              </Text>
            </View>
            <View style={styles.progressBarMini}>
              <View
                style={[
                  styles.progressFillMini,
                  {
                    width: `${stats.checklists.progresso}%`,
                    backgroundColor:
                      stats.checklists.progresso >= 70 ? '#4CAF50' : '#FF9800',
                  },
                ]}
              />
            </View>
          </TouchableOpacity>

          {/* Kit de Emergência */}
          <TouchableOpacity
            style={styles.statCard}
            onPress={() => navigation.navigate('KitEmergencia')}
            activeOpacity={0.7}
          >
            <View style={styles.statHeader}>
              <Text style={styles.statEmoji}>??</Text>
              <Text style={styles.statTitulo}>Kit Emergência</Text>
            </View>
            <View style={styles.statContent}>
              <Text style={styles.statNumero}>{stats.kitEmergencia.progresso}%</Text>
              <Text style={styles.statDescricao}>
                {stats.kitEmergencia.preparados} de {stats.kitEmergencia.total} itens
              </Text>
            </View>
            <View style={styles.progressBarMini}>
              <View
                style={[
                  styles.progressFillMini,
                  {
                    width: `${stats.kitEmergencia.progresso}%`,
                    backgroundColor:
                      stats.kitEmergencia.progresso >= 70 ? '#4CAF50' : '#FF9800',
                  },
                ]}
              />
            </View>
          </TouchableOpacity>

          {/* Perfis Familiares */}
          <TouchableOpacity
            style={styles.statCard}
            onPress={() => navigation.navigate('Perfis')}
            activeOpacity={0.7}
          >
            <View style={styles.statHeader}>
              <Text style={styles.statEmoji}>??</Text>
              <Text style={styles.statTitulo}>Perfis</Text>
            </View>
            <View style={styles.statContent}>
              <Text style={styles.statNumero}>{stats.perfis}</Text>
              <Text style={styles.statDescricao}>
                {stats.perfis === 0
                  ? 'Nenhum cadastrado'
                  : `${stats.perfis} ${stats.perfis === 1 ? 'membro' : 'membros'}`}
              </Text>
            </View>
          </TouchableOpacity>

          {/* Contatos de Emergência */}
          <TouchableOpacity
            style={styles.statCard}
            onPress={() => navigation.navigate('UrgentContacts')}
            activeOpacity={0.7}
          >
            <View style={styles.statHeader}>
              <CustomIcon name="telefone-emergencia" size={48} color="#E91E63" />
              <Text style={styles.statTitulo}>Contatos</Text>
            </View>
            <View style={styles.statContent}>
              <Text style={styles.statNumero}>{stats.contatos}</Text>
              <Text style={styles.statDescricao}>
                {stats.contatos === 0
                  ? 'Nenhum cadastrado'
                  : `${stats.contatos} ${stats.contatos === 1 ? 'contato' : 'contatos'}`}
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Recomendações */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>?? Recomendações</Text>
          
          {stats.checklists.progresso < 100 && (
            <TouchableOpacity
              style={styles.recomendacaoCard}
              onPress={() => navigation.navigate('Checklist')}
            >
              <CustomIcon name="alerta" size={48} color="#FF9800" />
              <View style={styles.recomendacaoInfo}>
                <Text style={styles.recomendacaoTitulo}>
                  Complete os Checklists
                </Text>
                <Text style={styles.recomendacaoTexto}>
                  Você ainda tem {stats.checklists.total - stats.checklists.concluidos} itens para verificar
                </Text>
              </View>
              <Text style={styles.recomendacaoSeta}>›</Text>
            </TouchableOpacity>
          )}

          {stats.kitEmergencia.progresso < 100 && (
            <TouchableOpacity
              style={styles.recomendacaoCard}
              onPress={() => navigation.navigate('KitEmergencia')}
            >
              <Text style={styles.recomendacaoEmoji}>??</Text>
              <View style={styles.recomendacaoInfo}>
                <Text style={styles.recomendacaoTitulo}>
                  Complete o Kit de Emergência
                </Text>
                <Text style={styles.recomendacaoTexto}>
                  Faltam {stats.kitEmergencia.total - stats.kitEmergencia.preparados} itens essenciais
                </Text>
              </View>
              <Text style={styles.recomendacaoSeta}>›</Text>
            </TouchableOpacity>
          )}

          {stats.perfis === 0 && (
            <TouchableOpacity
              style={styles.recomendacaoCard}
              onPress={() => navigation.navigate('Perfis')}
            >
              <Text style={styles.recomendacaoEmoji}>??</Text>
              <View style={styles.recomendacaoInfo}>
                <Text style={styles.recomendacaoTitulo}>
                  Cadastre Perfis Familiares
                </Text>
                <Text style={styles.recomendacaoTexto}>
                  Receba recomendações personalizadas para cada membro
                </Text>
              </View>
              <Text style={styles.recomendacaoSeta}>›</Text>
            </TouchableOpacity>
          )}

          {stats.contatos === 0 && (
            <TouchableOpacity
              style={styles.recomendacaoCard}
              onPress={() => navigation.navigate('UrgentContacts')}
            >
              <CustomIcon name="telefone-emergencia" size={48} color="#E91E63" />
              <View style={styles.recomendacaoInfo}>
                <Text style={styles.recomendacaoTitulo}>
                  Adicione Contatos de Emergência
                </Text>
                <Text style={styles.recomendacaoTexto}>
                  Tenha acesso rápido a pessoas importantes
                </Text>
              </View>
              <Text style={styles.recomendacaoSeta}>›</Text>
            </TouchableOpacity>
          )}

          {stats.checklists.progresso === 100 &&
            stats.kitEmergencia.progresso === 100 &&
            stats.perfis > 0 &&
            stats.contatos > 0 && (
              <View style={styles.parabenCard}>
                <Text style={styles.parabenEmoji}>??</Text>
                <View style={styles.parabenInfo}>
                  <Text style={styles.parabenTitulo}>Parabéns!</Text>
                  <Text style={styles.parabenTexto}>
                    Sua casa está com excelente nível de segurança! Continue 
                    revisando os checklists mensalmente.
                  </Text>
                </View>
              </View>
            )}
        </View>

        {/* Informações Adicionais */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>?? Sobre os Relatórios</Text>
          <Text style={styles.infoText}>
            • O nível de segurança é calculado com base nos checklists e kit de emergência{'\n'}
            • Revise seus dados mensalmente{'\n'}
            • Atualize quando houver mudanças na casa{'\n'}
            • Compartilhe o plano com toda família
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
      backgroundColor: '#673AB7',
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
    nivelCard: {
      margin: 16,
      padding: 20,
      backgroundColor: theme.card,
      borderRadius: 12,
      borderWidth: 3,
      flexDirection: 'row',
      alignItems: 'center',
      elevation: 4,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.2,
      shadowRadius: 4,
    },
    nivelEmoji: {
      fontSize: 48,
      marginRight: 16,
    },
    nivelInfo: {
      flex: 1,
    },
    nivelLabel: {
      fontSize: 14,
      color: theme.subText,
      marginBottom: 4,
    },
    nivelTexto: {
      fontSize: 28,
      fontWeight: 'bold',
    },
    statsGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      padding: 8,
      gap: 8,
    },
    statCard: {
      width: '48%',
      backgroundColor: theme.card,
      borderRadius: 12,
      padding: 16,
      marginBottom: 8,
      elevation: 2,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    statHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 12,
    },
    statEmoji: {
      fontSize: 24,
      marginRight: 8,
    },
    statTitulo: {
      fontSize: 14,
      fontWeight: 'bold',
      color: theme.text,
      flex: 1,
    },
    statContent: {
      marginBottom: 8,
    },
    statNumero: {
      fontSize: 32,
      fontWeight: 'bold',
      color: theme.text,
      marginBottom: 4,
    },
    statDescricao: {
      fontSize: 12,
      color: theme.subText,
    },
    progressBarMini: {
      height: 6,
      backgroundColor: theme.border,
      borderRadius: 3,
      overflow: 'hidden',
    },
    progressFillMini: {
      height: '100%',
      borderRadius: 3,
    },
    section: {
      padding: 16,
    },
    sectionTitle: {
      fontSize: 20,
      fontWeight: 'bold',
      color: theme.text,
      marginBottom: 16,
    },
    recomendacaoCard: {
      backgroundColor: theme.card,
      borderRadius: 12,
      padding: 16,
      marginBottom: 12,
      flexDirection: 'row',
      alignItems: 'center',
      borderLeftWidth: 4,
      borderLeftColor: '#FF9800',
      elevation: 2,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    recomendacaoEmoji: {
      fontSize: 32,
      marginRight: 12,
    },
    recomendacaoInfo: {
      flex: 1,
    },
    recomendacaoTitulo: {
      fontSize: 16,
      fontWeight: 'bold',
      color: theme.text,
      marginBottom: 4,
    },
    recomendacaoTexto: {
      fontSize: 14,
      color: theme.subText,
      lineHeight: 20,
    },
    recomendacaoSeta: {
      fontSize: 28,
      color: theme.subText,
    },
    parabenCard: {
      backgroundColor: '#E8F5E9',
      borderRadius: 12,
      padding: 20,
      flexDirection: 'row',
      alignItems: 'center',
      borderLeftWidth: 4,
      borderLeftColor: '#4CAF50',
    },
    parabenEmoji: {
      fontSize: 48,
      marginRight: 16,
    },
    parabenInfo: {
      flex: 1,
    },
    parabenTitulo: {
      fontSize: 20,
      fontWeight: 'bold',
      color: '#2E7D32',
      marginBottom: 8,
    },
    parabenTexto: {
      fontSize: 15,
      color: '#1B5E20',
      lineHeight: 22,
    },
    infoCard: {
      margin: 16,
      marginTop: 0,
      padding: 16,
      backgroundColor: '#E3F2FD',
      borderRadius: 12,
      borderLeftWidth: 4,
      borderLeftColor: '#2196F3',
    },
    infoTitle: {
      fontSize: 16,
      fontWeight: 'bold',
      color: '#1565C0',
      marginBottom: 8,
    },
    infoText: {
      fontSize: 14,
      color: '#0D47A1',
      lineHeight: 22,
    },
  });


