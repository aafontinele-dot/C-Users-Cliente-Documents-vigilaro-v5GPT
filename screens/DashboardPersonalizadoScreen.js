/**
 * DashboardPersonalizadoScreen.js
 * Dashboard personalizado baseado nos perfis familiares
 * CORRIGIDO: Navegação para rotas corretas
 * Vigilaro Care V5
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Platform,
  ActivityIndicator,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function DashboardPersonalizadoScreen({ navigation }) {
  const [loading, setLoading] = useState(true);
  const [perfilPrincipal, setPerfilPrincipal] = useState(null);
  const [alertasPrioritarios, setAlertasPrioritarios] = useState([]);
  const [acoes, setAcoes] = useState([]);
  const [progresso, setProgresso] = useState({
    checklists: 0,
    dispositivos: 0,
    educacao: 0,
  });

  useEffect(() => {
    carregarDados();
  }, []);

  const carregarDados = async () => {
    try {
      // Carregar perfis
      const perfisJSON = await AsyncStorage.getItem('perfis_familiares');
      const perfis = perfisJSON ? JSON.parse(perfisJSON) : [];

      console.log('🔍 Dashboard - Perfis carregados:', perfis.length);

      if (perfis.length === 0) {
        // Sem perfis, vai para o Wizard
        console.log('⚠️ Dashboard - Nenhum perfil encontrado, indo para Wizard');
        navigation.replace('PerfilWizard');
        return;
      }

      // Pega o primeiro perfil (ou o principal)
      const perfil = perfis[0];
      setPerfilPrincipal(perfil);

      // Analisa o perfil e gera conteúdo personalizado
      const alertas = gerarAlertasPrioritarios(perfil);
      const acoesRapidas = gerarAcoesRapidas(perfil);
      const prog = calcularProgresso();

      setAlertasPrioritarios(alertas);
      setAcoes(acoesRapidas);
      setProgresso(prog);
      setLoading(false);
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
      setLoading(false);
    }
  };

  const gerarAlertasPrioritarios = (perfil) => {
    const alertas = [];
    const idade = calcularIdade(perfil.dataNascimento);

    // Alertas baseados na idade
    if (idade < 2) {
      // Bebê
      alertas.push({
        icon: '🧪',
        text: 'Produtos de limpeza ao alcance',
        categoria: 'Produtos Perigosos',
        prioridade: 'alta',
        rota: 'ProdutosPerigosos',
      });
      alertas.push({
        icon: '🔌',
        text: 'Tomadas sem proteção',
        categoria: 'Dispositivos de Segurança',
        prioridade: 'alta',
        rota: 'DispositivosSeguranca',
      });
      alertas.push({
        icon: '🪜',
        text: 'Escadas sem portão de segurança',
        categoria: 'Dispositivos de Segurança',
        prioridade: 'media',
        rota: 'DispositivosSeguranca',
      });
    } else if (idade >= 2 && idade < 12) {
      // Criança
      alertas.push({
        icon: '🏊',
        text: 'Piscina sem cercado de proteção',
        categoria: 'Áreas Externas',
        prioridade: 'alta',
        rota: 'HomeCompleta',
      });
      alertas.push({
        icon: '🔥',
        text: 'Produtos inflamáveis acessíveis',
        categoria: 'Produtos Perigosos',
        prioridade: 'alta',
        rota: 'ProdutosPerigosos',
      });
      alertas.push({
        icon: '📚',
        text: 'Educação em segurança recomendada',
        categoria: 'Educação',
        prioridade: 'media',
        rota: 'EducacaoSeguranca',
      });
    } else if (idade >= 60) {
      // Idoso
      alertas.push({
        icon: '🚿',
        text: 'Banheiro sem barras de apoio',
        categoria: 'Dispositivos de Segurança',
        prioridade: 'alta',
        rota: 'DispositivosSeguranca',
      });
      alertas.push({
        icon: '💡',
        text: 'Iluminação insuficiente em corredores',
        categoria: 'Prevenção de Quedas',
        prioridade: 'alta',
        rota: 'HomeCompleta',
      });
      alertas.push({
        icon: '📞',
        text: 'Contatos de emergência não configurados',
        categoria: 'Emergência',
        prioridade: 'media',
        rota: 'Emergencia',
      });
    } else {
      // Adulto
      alertas.push({
        icon: '🔥',
        text: 'Extintor de incêndio vencido',
        categoria: 'Dispositivos de Segurança',
        prioridade: 'alta',
        rota: 'DispositivosSeguranca',
      });
      alertas.push({
        icon: '🏥',
        text: 'Kit de primeiros socorros incompleto',
        categoria: 'Primeiros Socorros',
        prioridade: 'media',
        rota: 'PrimeirosSocorrosCompletos',
      });
      alertas.push({
        icon: '📋',
        text: 'Checklists de segurança pendentes',
        categoria: 'Checklists',
        prioridade: 'media',
        rota: 'HomeCompleta',
      });
    }

    return alertas.slice(0, 3); // Retorna apenas os 3 primeiros
  };

  const gerarAcoesRapidas = (perfil) => {
    const idade = calcularIdade(perfil.dataNascimento);
    
    if (idade < 2) {
      // Bebê
      return [
        { icon: '📷', title: 'Scanner\nProdutos', cor: '#EF4444', rota: 'Scanner' },
        { icon: '✅', title: 'Checklist\nQuarto Bebê', cor: '#3B82F6', rota: 'HomeCompleta' },
        { icon: '🏥', title: 'Primeiros\nSocorros', cor: '#10B981', rota: 'PrimeirosSocorrosCompletos' },
        { icon: '🚨', title: 'Emergência', cor: '#F59E0B', rota: 'Emergencia' },
      ];
    } else if (idade >= 2 && idade < 12) {
      // Criança
      return [
        { icon: '📚', title: 'Educação\nSegurança', cor: '#8B5CF6', rota: 'EducacaoSeguranca' },
        { icon: '🗺️', title: 'Mapeamento\nRiscos', cor: '#EC4899', rota: 'MapeamentoRiscos' },
        { icon: '⚠️', title: 'Animais\nPerigosos', cor: '#F59E0B', rota: 'AnimaisPeconhentos' },
        { icon: '🚨', title: 'Emergência', cor: '#EF4444', rota: 'Emergencia' },
      ];
    } else if (idade >= 60) {
      // Idoso
      return [
        { icon: '🚿', title: 'Checklist\nBanheiro', cor: '#06B6D4', rota: 'HomeCompleta' },
        { icon: '📞', title: 'Contatos\nEmergência', cor: '#EF4444', rota: 'Emergencia' },
        { icon: '🔧', title: 'Dispositivos\nSegurança', cor: '#6B7280', rota: 'DispositivosSeguranca' },
        { icon: '🏥', title: 'Primeiros\nSocorros', cor: '#10B981', rota: 'PrimeirosSocorrosCompletos' },
      ];
    } else {
      // Adulto
      return [
        { icon: '📷', title: 'Scanner', cor: '#EF4444', rota: 'Scanner' },
        { icon: '🗺️', title: 'Mapeamento', cor: '#EC4899', rota: 'MapeamentoRiscos' },
        { icon: '📋', title: 'Checklists', cor: '#3B82F6', rota: 'HomeCompleta' },
        { icon: '⚠️', title: 'Relatórios', cor: '#F59E0B', rota: 'Relatorios' },
      ];
    }
  };

  const calcularProgresso = () => {
    // Aqui você pode buscar dados reais do AsyncStorage
    // Por enquanto, valores simulados
    return {
      checklists: 45,
      dispositivos: 3,
      dispositivosTotal: 8,
      educacao: 2,
      educacaoTotal: 10,
    };
  };

  const calcularIdade = (dataNascimento) => {
    if (!dataNascimento) return 30; // Padrão adulto
    
    const hoje = new Date();
    const nascimento = new Date(dataNascimento);
    let idade = hoje.getFullYear() - nascimento.getFullYear();
    const mes = hoje.getMonth() - nascimento.getMonth();
    
    if (mes < 0 || (mes === 0 && hoje.getDate() < nascimento.getDate())) {
      idade--;
    }
    
    return idade;
  };

  const getPrioridadeCor = (prioridade) => {
    switch (prioridade) {
      case 'alta':
        return '#EF4444';
      case 'media':
        return '#F59E0B';
      default:
        return '#6B7280';
    }
  };

  const getDescricaoPerfil = (perfil) => {
    const idade = calcularIdade(perfil.dataNascimento);
    
    if (idade < 2) return 'Família com bebê';
    if (idade >= 2 && idade < 12) return 'Família com criança';
    if (idade >= 60) return 'Família com idoso';
    return 'Família';
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#3B82F6" />
        <Text style={styles.loadingText}>Carregando seu perfil...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F3F4F6" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.greeting}>Olá, {perfilPrincipal?.nome || 'Usuário'}! 👋</Text>
          <Text style={styles.profileType}>
            {perfilPrincipal ? getDescricaoPerfil(perfilPrincipal) : 'Vigilaro Care'}
          </Text>
        </View>
        <View style={styles.headerButtons}>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => navigation.navigate('Sobre')}
          >
            <Text style={styles.headerButtonIcon}>ℹ️</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => navigation.navigate('PerfilWizard')}
          >
            <Text style={styles.headerButtonIcon}>👤</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Alertas Prioritários */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>⚠️ Alertas Prioritários</Text>
          {alertasPrioritarios.map((alerta, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.alertaItem, { borderLeftColor: getPrioridadeCor(alerta.prioridade) }]}
              onPress={() => navigation.navigate(alerta.rota)}
            >
              <View style={styles.alertaContent}>
                <Text style={styles.alertaIcon}>{alerta.icon}</Text>
                <View style={styles.alertaTexto}>
                  <Text style={styles.alertaTitulo}>{alerta.text}</Text>
                  <Text style={styles.alertaCategoria}>{alerta.categoria}</Text>
                </View>
              </View>
              <Text style={styles.alertaSeta}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Progresso */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📊 Seu Progresso</Text>
          <View style={styles.progressoCard}>
            <View style={styles.progressoItem}>
              <View style={styles.progressoHeader}>
                <Text style={styles.progressoLabel}>Checklists Completos</Text>
                <Text style={styles.progressoValor}>{progresso.checklists}%</Text>
              </View>
              <View style={styles.progressoBarraContainer}>
                <View
                  style={[
                    styles.progressoBarra,
                    { width: `${progresso.checklists}%`, backgroundColor: '#3B82F6' }
                  ]}
                />
              </View>
            </View>

            <View style={styles.progressoItem}>
              <View style={styles.progressoHeader}>
                <Text style={styles.progressoLabel}>Dispositivos Instalados</Text>
                <Text style={styles.progressoValor}>
                  {progresso.dispositivos}/{progresso.dispositivosTotal}
                </Text>
              </View>
              <View style={styles.progressoBarraContainer}>
                <View
                  style={[
                    styles.progressoBarra,
                    {
                      width: `${(progresso.dispositivos / progresso.dispositivosTotal) * 100}%`,
                      backgroundColor: '#10B981'
                    }
                  ]}
                />
              </View>
            </View>

            <View style={styles.progressoItem}>
              <View style={styles.progressoHeader}>
                <Text style={styles.progressoLabel}>Módulos de Educação</Text>
                <Text style={styles.progressoValor}>
                  {progresso.educacao}/{progresso.educacaoTotal}
                </Text>
              </View>
              <View style={styles.progressoBarraContainer}>
                <View
                  style={[
                    styles.progressoBarra,
                    {
                      width: `${(progresso.educacao / progresso.educacaoTotal) * 100}%`,
                      backgroundColor: '#F59E0B'
                    }
                  ]}
                />
              </View>
            </View>
          </View>
        </View>

        {/* Ações Rápidas */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>⚡ Ações Rápidas</Text>
          <View style={styles.acoesGrid}>
            {acoes.map((acao, index) => (
              <TouchableOpacity
                key={index}
                style={[styles.acaoCard, { borderLeftColor: acao.cor }]}
                onPress={() => navigation.navigate(acao.rota)}
              >
                <Text style={styles.acaoIcon}>{acao.icon}</Text>
                <Text style={styles.acaoTitle}>{acao.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Botão Menu Completo */}
        <TouchableOpacity
          style={styles.menuCompletoButton}
          onPress={() => navigation.navigate('HomeCompleta')}
        >
          <View style={styles.menuCompletoContent}>
            <Text style={styles.menuCompletoIcon}>📋</Text>
            <View style={styles.menuCompletoTexto}>
              <Text style={styles.menuCompletoTitulo}>Explorar Todas as Funcionalidades</Text>
              <Text style={styles.menuCompletoSubtitulo}>40+ recursos disponíveis</Text>
            </View>
          </View>
          <Text style={styles.menuCompletoSeta}>→</Text>
        </TouchableOpacity>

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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#6B7280',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingVertical: 20,
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 20 : 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerContent: {
    flex: 1,
  },
  greeting: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 4,
  },
  profileType: {
    fontSize: 14,
    color: '#6B7280',
  },
  headerButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  headerButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  headerButtonIcon: {
    fontSize: 26,
  },
  scrollView: {
    flex: 1,
  },
  section: {
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 12,
  },
  alertaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  alertaContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  alertaIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  alertaTexto: {
    flex: 1,
  },
  alertaTitulo: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 2,
  },
  alertaCategoria: {
    fontSize: 12,
    color: '#6B7280',
  },
  alertaSeta: {
    fontSize: 24,
    color: '#9CA3AF',
    marginLeft: 8,
  },
  progressoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  progressoItem: {
    marginBottom: 16,
  },
  progressoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  progressoLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
  },
  progressoValor: {
    fontSize: 14,
    fontWeight: '700',
    color: '#3B82F6',
  },
  progressoBarraContainer: {
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressoBarra: {
    height: '100%',
    borderRadius: 4,
  },
  acoesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  acaoCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  acaoIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  acaoTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1F2937',
    textAlign: 'center',
    lineHeight: 16,
  },
  menuCompletoButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginHorizontal: 16,
    marginTop: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#3B82F6',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  menuCompletoContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuCompletoIcon: {
    fontSize: 28,
    marginRight: 16,
  },
  menuCompletoTexto: {
    flex: 1,
  },
  menuCompletoTitulo: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 4,
  },
  menuCompletoSubtitulo: {
    fontSize: 12,
    color: '#6B7280',
  },
  menuCompletoSeta: {
    fontSize: 24,
    color: '#3B82F6',
    fontWeight: '700',
  },
  bottomSpace: {
    height: 100,
  },
});
