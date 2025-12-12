import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { useTheme } from '../utils/ThemeContext';
import CustomIcon from '../components/CustomIcon';

export default function PerfilDashboardScreen({ route, navigation }) {
  const { perfil } = route.params;
  const { theme } = useTheme();

  const getRiscosEspecificos = () => {
    const faixa = perfil.faixaEtaria;
    
    if (faixa === 'Bebê (0-2 anos)') {
      return [
        { emoji: '😴', titulo: 'Sufocação', descricao: 'Mantenha berço sem travesseiros, cobertores soltos ou brinquedos' },
        { emoji: '🍼', titulo: 'Intoxicação', descricao: 'Guarde medicamentos e produtos de limpeza em locais altos e trancados' },
        { emoji: '🔥', titulo: 'Queimaduras', descricao: 'Teste temperatura da água do banho e alimentos' },
        { emoji: '💧', titulo: 'Afogamento', descricao: 'Nunca deixe sozinho no banho, nem por segundos' },
      ];
    }
    
    if (faixa === 'Criança (3-11 anos)') {
      return [
        { emoji: '🪟', titulo: 'Quedas', descricao: 'Instale telas de proteção em janelas e sacadas' },
        { emoji: '🔌', titulo: 'Choque elétrico', descricao: 'Use protetores de tomada e mantenha fios organizados' },
        { emoji: '🧴', titulo: 'Intoxicação', descricao: 'Produtos químicos devem estar inacessíveis' },
        { emoji: '🏊', titulo: 'Afogamento', descricao: 'Piscinas devem ter cerca de proteção e supervisão constante' },
      ];
    }
    
    if (faixa === 'Adolescente (12-17 anos)') {
      return [
        { emoji: '🚗', titulo: 'Acidentes de trânsito', descricao: 'Conscientize sobre segurança no trânsito' },
        { emoji: '💊', titulo: 'Medicamentos', descricao: 'Oriente sobre uso correto e riscos da automedicação' },
        { emoji: '🔥', titulo: 'Queimaduras', descricao: 'Cuidado ao cozinhar e usar chapinha/secador' },
        { emoji: '⚡', titulo: 'Eletricidade', descricao: 'Alerte sobre uso de aparelhos próximos à água' },
      ];
    }
    
    if (faixa === 'Idoso (60+ anos)') {
      return [
        { emoji: '🚶', titulo: 'Quedas', descricao: 'Instale barras de apoio e mantenha ambiente bem iluminado' },
        { emoji: '💊', titulo: 'Medicamentos', descricao: 'Organize medicamentos e crie lembretes de horários' },
        { emoji: '🚿', titulo: 'Acidentes no banheiro', descricao: 'Use tapetes antiderrapantes e barras de apoio' },
        { emoji: '🔥', titulo: 'Queimaduras', descricao: 'Cuidado com fogão e líquidos quentes' },
      ];
    }
    
    return [
      { emoji: '🔪', titulo: 'Cortes', descricao: 'Atenção ao manusear facas e objetos cortantes' },
      { emoji: '🔥', titulo: 'Queimaduras', descricao: 'Cuidado na cozinha e com produtos quentes' },
      { emoji: '⚡', titulo: 'Choque elétrico', descricao: 'Mantenha instalações elétricas em ordem' },
      { emoji: '🧴', titulo: 'Intoxicação', descricao: 'Use EPI ao manusear produtos químicos' },
    ];
  };

  const getRecomendacoes = () => {
    const recomendacoes = [];
    
    const faixa = perfil.faixaEtaria;
    
    if (faixa === 'Bebê (0-2 anos)') {
      recomendacoes.push(
        { icone: '🛏️', texto: 'Revise Segurança por Idade: Bebês (0-6 meses)', tela: 'SegurancaPorIdade' },
        { icone: '🛏️', texto: 'Revise Segurança por Idade: Bebês (7-12 meses)', tela: 'SegurancaPorIdade' },
        { icone: '✅', texto: 'Faça checklist do Quarto', tela: 'Checklist' },
        { icone: '✅', texto: 'Faça checklist do Banheiro', tela: 'Checklist' },
      );
    } else if (faixa === 'Criança (3-11 anos)') {
      recomendacoes.push(
        { icone: '🛏️', texto: 'Revise Segurança por Idade: Crianças (1-5 anos)', tela: 'SegurancaPorIdade' },
        { icone: '🛏️', texto: 'Revise Segurança por Idade: Crianças (6-14 anos)', tela: 'SegurancaPorIdade' },
        { icone: '🧸', texto: 'Veja Brinquedos Perigosos', tela: 'BrinquedosPerigosos' },
        { icone: '✅', texto: 'Faça todos os checklists', tela: 'Checklist' },
      );
    } else if (faixa === 'Idoso (60+ anos)') {
      recomendacoes.push(
        { icone: '🛏️', texto: 'Revise Segurança por Idade: Idosos', tela: 'SegurancaPorIdade' },
        { icone: '🛡️', texto: 'Veja Dispositivos de Segurança', tela: 'DispositivosSeguranca' },
        { icone: '✅', texto: 'Faça checklist do Banheiro', tela: 'Checklist' },
        { icone: '🔥', texto: 'Revise Plano de Incêndio', tela: 'PlanoIncendio' },
      );
    } else {
      recomendacoes.push(
        { icone: '🛏️', texto: 'Revise Segurança por Idade', tela: 'SegurancaPorIdade' },
        { icone: '✅', texto: 'Faça os checklists de segurança', tela: 'Checklist' },
        { icone: '🛡️', texto: 'Conheça Dispositivos de Segurança', tela: 'DispositivosSeguranca' },
      );
    }
    
    if (perfil.necessidadesEspeciais) {
      recomendacoes.push(
        { icone: '♿', texto: 'Revise Segurança: Necessidades Especiais', tela: 'SegurancaPorIdade' }
      );
    }
    
    if (perfil.alergias) {
      recomendacoes.push(
        { icone: '🧴', texto: 'Revise Produtos Perigosos', tela: 'ProdutosPerigosos' }
      );
    }
    
    return recomendacoes;
  };

  const getFaixaEtariaColor = (faixa) => {
    switch (faixa) {
      case 'Bebê (0-2 anos)':
        return '#FF6B9D';
      case 'Criança (3-11 anos)':
        return '#4ECDC4';
      case 'Adolescente (12-17 anos)':
        return '#95E1D3';
      case 'Adulto (18-59 anos)':
        return '#2196F3';
      case 'Idoso (60+ anos)':
        return '#9C27B0';
      default:
        return '#757575';
    }
  };

  const riscos = getRiscosEspecificos();
  const recomendacoes = getRecomendacoes();
  const styles = getStyles(theme);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={[styles.header, { backgroundColor: getFaixaEtariaColor(perfil.faixaEtaria) }]}>
          <Text style={styles.emoji}>{perfil.emoji || '👤'}</Text>
          <Text style={styles.headerTitle}>{perfil.nome}</Text>
          <Text style={styles.headerSubtitle}>
            {perfil.idade} anos • {perfil.faixaEtaria}
          </Text>
        </View>

        <View style={styles.content}>
          {/* Informações Gerais */}
          <View style={styles.section}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <CustomIcon name="info" size={20} />
              <Text style={styles.sectionTitle}> Informações</Text>
            </View>
            
            {perfil.necessidadesEspeciais && (
              <View style={styles.infoCard}>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                  <CustomIcon name="alerta" size={20} />
                  <Text style={styles.infoLabel}> Necessidades Especiais</Text>
                </View>
                <Text style={styles.infoValue}>Sim</Text>
              </View>
            )}
            
            {perfil.alergias && (
              <View style={styles.infoCard}>
                <Text style={styles.infoLabel}>🤧 Alergias</Text>
                <Text style={styles.infoValue}>{perfil.alergias}</Text>
              </View>
            )}
            
            {perfil.condicoesMedicas && (
              <View style={styles.infoCard}>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                  <CustomIcon name="hospital" size={20} />
                  <Text style={styles.infoLabel}> Condições Médicas</Text>
                </View>
                <Text style={styles.infoValue}>{perfil.condicoesMedicas}</Text>
              </View>
            )}
            
            {perfil.medicamentos && (
              <View style={styles.infoCard}>
                <Text style={styles.infoLabel}>💊 Medicamentos</Text>
                <Text style={styles.infoValue}>{perfil.medicamentos}</Text>
              </View>
            )}
          </View>

          {/* Riscos Específicos */}
          <View style={styles.section}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <CustomIcon name="alerta" size={20} />
              <Text style={styles.sectionTitle}> Riscos Específicos</Text>
            </View>
            <Text style={styles.sectionSubtitle}>
              Principais riscos para esta faixa etária:
            </Text>
            {riscos.map((risco, index) => (
              <View key={index} style={styles.riscoCard}>
                <Text style={styles.riscoEmoji}>{risco.emoji}</Text>
                <View style={styles.riscoInfo}>
                  <Text style={styles.riscoTitulo}>{risco.titulo}</Text>
                  <Text style={styles.riscoDescricao}>{risco.descricao}</Text>
                </View>
              </View>
            ))}
          </View>

          {/* Recomendações */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>💡 Recomendações</Text>
            <Text style={styles.sectionSubtitle}>
              Conteúdos relevantes para {perfil.nome}:
            </Text>
            {recomendacoes.map((rec, index) => (
              <TouchableOpacity
                key={index}
                style={styles.recomendacaoCard}
                onPress={() => navigation.navigate(rec.tela)}
                activeOpacity={0.7}
              >
                <Text style={styles.recomendacaoIcone}>{rec.icone}</Text>
                <Text style={styles.recomendacaoTexto}>{rec.texto}</Text>
                <Text style={styles.recomendacaoSeta}>›</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => navigation.navigate('PerfilForm', { perfil })}
        >
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <CustomIcon name="editar" size={20} />
            <Text style={styles.editButtonText}> Editar Perfil</Text>
          </View>
        </TouchableOpacity>
      </View>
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
      padding: 24,
      alignItems: 'center',
    },
    emoji: {
      fontSize: 72,
      marginBottom: 12,
    },
    headerTitle: {
      fontSize: 32,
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
      paddingBottom: 100,
    },
    section: {
      marginBottom: 32,
    },
    sectionTitle: {
      fontSize: 22,
      fontWeight: 'bold',
      color: theme.text,
      marginBottom: 8,
    },
    sectionSubtitle: {
      fontSize: 14,
      color: theme.subText,
      marginBottom: 16,
    },
    infoCard: {
      backgroundColor: theme.card,
      padding: 16,
      borderRadius: 12,
      marginBottom: 12,
      borderLeftWidth: 4,
      borderLeftColor: '#2196F3',
    },
    infoLabel: {
      fontSize: 14,
      fontWeight: 'bold',
      color: theme.text,
      marginBottom: 4,
    },
    infoValue: {
      fontSize: 15,
      color: theme.text,
      lineHeight: 22,
    },
    riscoCard: {
      backgroundColor: theme.card,
      padding: 16,
      borderRadius: 12,
      marginBottom: 12,
      flexDirection: 'row',
      alignItems: 'flex-start',
      borderLeftWidth: 4,
      borderLeftColor: '#F44336',
    },
    riscoEmoji: {
      fontSize: 32,
      marginRight: 12,
    },
    riscoInfo: {
      flex: 1,
    },
    riscoTitulo: {
      fontSize: 16,
      fontWeight: 'bold',
      color: theme.text,
      marginBottom: 4,
    },
    riscoDescricao: {
      fontSize: 14,
      color: theme.subText,
      lineHeight: 20,
    },
    recomendacaoCard: {
      backgroundColor: theme.card,
      padding: 16,
      borderRadius: 12,
      marginBottom: 12,
      flexDirection: 'row',
      alignItems: 'center',
      borderLeftWidth: 4,
      borderLeftColor: '#4CAF50',
    },
    recomendacaoIcone: {
      fontSize: 24,
      marginRight: 12,
    },
    recomendacaoTexto: {
      flex: 1,
      fontSize: 15,
      color: theme.text,
    },
    recomendacaoSeta: {
      fontSize: 24,
      color: theme.subText,
    },
    footer: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: theme.background,
      padding: 16,
      borderTopWidth: 1,
      borderTopColor: theme.border,
    },
    editButton: {
      backgroundColor: '#2196F3',
      padding: 16,
      borderRadius: 12,
      alignItems: 'center',
    },
    editButtonText: {
      color: '#FFFFFF',
      fontSize: 16,
      fontWeight: 'bold',
    },
  });

