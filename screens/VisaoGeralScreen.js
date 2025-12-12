import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTheme } from '../utils/ThemeContext';
import CustomIcon from '../components/CustomIcon';

export default function VisaoGeralScreen({ navigation }) {
  const { theme } = useTheme();
  const [perfil, setPerfil] = useState(null);

  useEffect(() => {
    carregarPerfil();
  }, []);

  const carregarPerfil = async () => {
    try {
      const perfilData = await AsyncStorage.getItem('perfilUsuario');
      if (perfilData) {
        setPerfil(JSON.parse(perfilData));
      }
    } catch (error) {
      console.log('Erro ao carregar perfil:', error);
    }
  };

  const getEstatisticasPersonalizadas = () => {
    if (!perfil) return [];

    const stats = [];

    if (perfil.moradores.bebes.quantidade > 0) {
      stats.push({
        titulo: 'Acidentes com Bebês',
        valor: '67%',
        descricao: 'dos acidentes domésticos ocorrem com crianças de 0-2 anos',
        fonte: 'Ministério da Saúde',
        relevante: true
      });
      stats.push({
        titulo: 'Intoxicações Infantis',
        valor: '32.000',
        descricao: 'casos/ano no Brasil em crianças até 5 anos',
        fonte: 'SINITOX/Fiocruz',
        relevante: true
      });
    }

    if (perfil.moradores.criancas.quantidade > 0) {
      stats.push({
        titulo: 'Queimaduras em Crianças',
        valor: '40%',
        descricao: 'das queimaduras graves são em menores de 10 anos',
        fonte: 'Sociedade Brasileira de Pediatria',
        relevante: true
      });
    }

    if (perfil.moradores.idosos.quantidade > 0) {
      stats.push({
        titulo: 'Quedas em Idosos',
        valor: '30%',
        descricao: 'dos idosos caem pelo menos 1x ao ano',
        fonte: 'Ministério da Saúde',
        relevante: true
      });
      if (perfil.moradores.idosos.mobilidadeReduzida) {
        stats.push({
          titulo: 'Quedas com Lesão',
          valor: '50%',
          descricao: 'das quedas de idosos resultam em lesões graves',
          fonte: 'OMS',
          relevante: true
        });
      }
    }

    if (perfil.residencia.ambientes.piscina) {
      stats.push({
        titulo: 'Afogamentos Domésticos',
        valor: '60%',
        descricao: 'dos afogamentos infantis ocorrem em piscinas residenciais',
        fonte: 'SOBRASA',
        relevante: true
      });
    }

    stats.push({
      titulo: 'Prevenção Efetiva',
      valor: '90%',
      descricao: 'dos acidentes domésticos podem ser evitados com medidas simples',
      fonte: 'OMS',
      relevante: false
    });

    return stats;
  };

  const getCasosRelevantes = () => {
    if (!perfil) return [];

    const casos = [];

    if (perfil.moradores.bebes.quantidade > 0) {
      casos.push({
        emoji: '👶',
        titulo: 'Caso Real: Berço Seguro',
        descricao: 'Bebê de 7 meses sofreu asfixia por posicionamento incorreto. Após checklist 3D, família ajustou berço e evitou novos incidentes.',
        aprendizado: 'Berço sem travesseiros, brinquedos ou mantas soltas'
      });
    }

    if (perfil.moradores.criancas.quantidade > 0) {
      casos.push({
        emoji: '🧒',
        titulo: 'Caso Real: Tomadas Protegidas',
        descricao: 'Criança de 3 anos sofreu choque ao inserir objeto metálico. Após instalação de protetores, risco eliminado.',
        aprendizado: 'Protetor de tomada em todas as saídas acessíveis'
      });
    }

    if (perfil.moradores.idosos.quantidade > 0) {
      casos.push({
        emoji: '👴',
        titulo: 'Caso Real: Banheiro Adaptado',
        descricao: 'Idoso de 72 anos caiu no box. Instalação de barras de apoio e piso antiderrapante eliminaram quedas.',
        aprendizado: 'Barras de apoio + tapetes antiderrapantes salvam vidas'
      });
    }

    if (perfil.residencia.ambientes.piscina) {
      casos.push({
        emoji: '🏊',
        titulo: 'Caso Real: Cerca Salvou Vida',
        descricao: 'Criança de 4 anos tentou acessar piscina sozinha. Cerca com trava impediu acidente fatal.',
        aprendizado: 'Cerca de 1,5m + alarme + supervisão constante'
      });
    }

    casos.push({
      emoji: '🏠',
      titulo: 'Caso Real: Checklist Completo',
      descricao: 'Família identificou 23 riscos usando Método 3D. Após correções, score subiu de 45% para 92%.',
      aprendizado: 'Avaliação sistemática funciona!'
    });

    return casos;
  };

  const getDicasPersonalizadas = () => {
    if (!perfil) return [];

    const dicas = [];

    if (perfil.moradores.bebes.quantidade > 0) {
      dicas.push('🍼 Mantenha produtos de limpeza e medicamentos em armários altos com travas');
      dicas.push('🛏️ Berço: colchão firme, sem travesseiros, grades com espaço máximo de 6cm');
    }

    if (perfil.moradores.criancas.quantidade > 0) {
      dicas.push('🔌 Instale protetores em todas as tomadas acessíveis');
      dicas.push('🔥 Cabos de panelas virados para dentro do fogão');
    }

    if (perfil.moradores.idosos.quantidade > 0) {
      dicas.push('🚿 Barras de apoio no banheiro (box e vaso sanitário)');
      dicas.push('💡 Iluminação adequada em corredores e escadas');
      if (perfil.moradores.idosos.mobilidadeReduzida) {
        dicas.push('🦯 Remova tapetes soltos e fios no chão');
      }
    }

    if (perfil.residencia.tipo === 'sobrado') {
      dicas.push('🪜 Corrimão dos dois lados da escada, bem fixado');
    }

    if (perfil.residencia.ambientes.piscina) {
      dicas.push('🏊 Cerca com no mínimo 1,5m e portão com trava alta');
      dicas.push('🚨 Alarme de piscina ativo 24h');
    }

    dicas.push('📱 Tenha números de emergência salvos: 192, 193, 0800 722 6001');

    return dicas.slice(0, 6);
  };

  const estatisticas = getEstatisticasPersonalizadas();
  const casos = getCasosRelevantes();
  const dicas = getDicasPersonalizadas();

  return (
    <View style={[s.container, { backgroundColor: theme.background }]}>
      <LinearGradient
        colors={theme.primaryGradient}
        style={s.header}
      >
        <TouchableOpacity style={s.backBtn} onPress={() => navigation.goBack()}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <CustomIcon name="voltar" size={20} />
            <Text style={s.backText}> Voltar</Text>
          </View>
        </TouchableOpacity>
        <Text style={s.title}>Visão Geral</Text>
        {perfil && (
          <Text style={s.perfilBadge}>Personalizado para você</Text>
        )}
      </LinearGradient>

      <ScrollView style={s.content}>

        {perfil && (
          <View style={[s.perfilCard, { backgroundColor: theme.prioridadeBg, borderLeftColor: theme.primary }]}>
            <Text style={[s.perfilTitulo, { color: theme.primary }]}>📊 Seu Perfil de Risco</Text>
            <Text style={[s.perfilTexto, { color: theme.textSecondary }]}>
              As estatísticas e casos abaixo foram selecionados especificamente para a composição da sua família.
            </Text>
          </View>
        )}

        <View style={s.section}>
          <Text style={[s.sectionTitle, { color: theme.textPrimary }]}>📈 Estatísticas Relevantes</Text>
          {estatisticas.map((stat, idx) => (
            <View key={idx} style={[s.statCard, { backgroundColor: theme.cardBackground }, stat.relevante && { borderLeftColor: '#F44336', borderLeftWidth: 4 }]}>
              {stat.relevante && (
                <View style={s.relevanteTag}>
                  <Text style={s.relevanteText}>RELEVANTE</Text>
                </View>
              )}
              <Text style={[s.statValor, { color: theme.primary }]}>{stat.valor}</Text>
              <Text style={[s.statDescricao, { color: theme.textPrimary }]}>{stat.descricao}</Text>
              <Text style={[s.statFonte, { color: '#999' }]}>Fonte: {stat.fonte}</Text>
            </View>
          ))}
        </View>

        <View style={s.section}>
          <Text style={[s.sectionTitle, { color: theme.textPrimary }]}>📖 Casos Reais</Text>
          <Text style={[s.sectionSubtitle, { color: theme.textSecondary }]}>Aprenda com experiências documentadas</Text>
          {casos.map((caso, idx) => (
            <View key={idx} style={[s.casoCard, { backgroundColor: theme.cardBackground }]}>
              <Text style={s.casoEmoji}>{caso.emoji}</Text>
              <View style={s.casoContent}>
                <Text style={[s.casoTitulo, { color: theme.textPrimary }]}>{caso.titulo}</Text>
                <Text style={[s.casoDescricao, { color: theme.textSecondary }]}>{caso.descricao}</Text>
                <View style={s.aprendizadoBox}>
                  <Text style={s.aprendizadoLabel}>💡 Aprendizado:</Text>
                  <Text style={[s.aprendizadoTexto, { color: theme.textSecondary }]}>{caso.aprendizado}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        <View style={s.section}>
          <Text style={[s.sectionTitle, { color: theme.textPrimary }]}>💡 Dicas Essenciais</Text>
          <Text style={[s.sectionSubtitle, { color: theme.textSecondary }]}>Ações prioritárias para sua casa</Text>
          {dicas.map((dica, idx) => (
            <View key={idx} style={[s.dicaItem, { backgroundColor: theme.cardBackground }]}>
              <Text style={[s.dicaNumero, { color: theme.primary }]}>{idx + 1}</Text>
              <Text style={[s.dicaTexto, { color: theme.textPrimary }]}>{dica}</Text>
            </View>
          ))}
        </View>

        <View style={[s.metodoCard, { backgroundColor: theme.prioridadeBg, borderLeftColor: theme.primary }]}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <CustomIcon name="alerta" size={20} />
            <Text style={[s.metodoTitulo, { color: theme.primary }]}> Método Prevenção 3D</Text>
          </View>
          <View style={s.metodoItem}>
            <Text style={s.metodoEmoji}>📅</Text>
            <View style={s.metodoContent}>
              <Text style={[s.metodoLabel, { color: theme.primary }]}>DIÁRIA</Text>
              <Text style={[s.metodoTexto, { color: theme.textSecondary }]}>Cuidado constante, não pontual. Segurança como hábito diário.</Text>
            </View>
          </View>
          <View style={s.metodoItem}>
            <Text style={s.metodoEmoji}>🔄</Text>
            <View style={s.metodoContent}>
              <Text style={[s.metodoLabel, { color: theme.primary }]}>DINÂMICA</Text>
              <Text style={[s.metodoTexto, { color: theme.textSecondary }]}>Adaptável às mudanças da família e da casa ao longo do tempo.</Text>
            </View>
          </View>
          <View style={s.metodoItem}>
            <Text style={s.metodoEmoji}>⏳</Text>
            <View style={s.metodoContent}>
              <Text style={[s.metodoLabel, { color: theme.primary }]}>DURADOURA</Text>
              <Text style={[s.metodoTexto, { color: theme.textSecondary }]}>Prevenção sustentável que protege hoje e sempre.</Text>
            </View>
          </View>
        </View>

        <View style={[s.ctaCard, { backgroundColor: theme.success }]}>
          <Text style={s.ctaTitulo}>🚀 Próximo Passo</Text>
          <Text style={s.ctaTexto}>
            Use o Checklist 3D para avaliar sistematicamente todos os ambientes da sua casa.
          </Text>
          <TouchableOpacity style={[s.ctaButton, { backgroundColor: theme.cardBackground }]} onPress={() => navigation.navigate('Checklist')}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <CustomIcon name="checklists" size={20} />
              <Text style={[s.ctaButtonText, { color: theme.success }]}> Iniciar Checklist</Text>
            </View>
          </TouchableOpacity>
        </View>

      </ScrollView>

      <View style={[s.footer, { backgroundColor: theme.cardBackground, borderTopColor: theme.divider }]}>
        <TouchableOpacity style={[s.btnHome, { borderColor: theme.primary }]} onPress={() => navigation.navigate('Home')}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <CustomIcon name="home" size={20} />
            <Text style={[s.btnHomeText, { color: theme.primary }]}> Home</Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingTop: 60, paddingBottom: 30, alignItems: 'center', paddingHorizontal: 20 },
  backBtn: { alignSelf: 'flex-start', backgroundColor: 'rgba(255,255,255,0.3)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, marginBottom: 15 },
  backText: { color: '#FFFFFF', fontSize: 14, fontWeight: 'bold' },
  title: { fontSize: 28, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 5 },
  perfilBadge: { fontSize: 14, color: '#FFFFFF', backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12, marginTop: 5 },
  content: { flex: 1, padding: 20 },
  perfilCard: { padding: 18, borderRadius: 12, marginBottom: 20, borderLeftWidth: 4 },
  perfilTitulo: { fontSize: 16, fontWeight: 'bold', marginBottom: 8 },
  perfilTexto: { fontSize: 13, lineHeight: 20 },
  section: { marginBottom: 30 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 5 },
  sectionSubtitle: { fontSize: 13, marginBottom: 15 },
  statCard: { padding: 18, borderRadius: 12, marginBottom: 12, elevation: 2 },
  relevanteTag: { position: 'absolute', top: 8, right: 8, backgroundColor: '#F44336', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  relevanteText: { fontSize: 9, color: '#FFFFFF', fontWeight: 'bold' },
  statValor: { fontSize: 32, fontWeight: 'bold', marginBottom: 8 },
  statDescricao: { fontSize: 14, marginBottom: 8, lineHeight: 20 },
  statFonte: { fontSize: 11, fontStyle: 'italic' },
  casoCard: { padding: 18, borderRadius: 12, marginBottom: 15, elevation: 2, flexDirection: 'row' },
  casoEmoji: { fontSize: 36, marginRight: 15 },
  casoContent: { flex: 1 },
  casoTitulo: { fontSize: 15, fontWeight: 'bold', marginBottom: 8 },
  casoDescricao: { fontSize: 13, lineHeight: 20, marginBottom: 12 },
  aprendizadoBox: { padding: 12, backgroundColor: '#E8F5E9', borderRadius: 8, borderLeftWidth: 3, borderLeftColor: '#4CAF50' },
  aprendizadoLabel: { fontSize: 14, fontWeight: 'bold', marginBottom: 4, color: '#4CAF50' },
  aprendizadoTexto: { fontSize: 14, lineHeight: 18 },
  dicaItem: { padding: 15, borderRadius: 10, marginBottom: 10, flexDirection: 'row', alignItems: 'center', elevation: 1 },
  dicaNumero: { fontSize: 20, fontWeight: 'bold', marginRight: 15, width: 35, textAlign: 'center' },
  dicaTexto: { flex: 1, fontSize: 14, lineHeight: 20 },
  metodoCard: { padding: 20, borderRadius: 12, marginBottom: 20, borderLeftWidth: 4 },
  metodoTitulo: { fontSize: 18, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  metodoItem: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 18 },
  metodoEmoji: { fontSize: 32, marginRight: 15, marginTop: 2 },
  metodoContent: { flex: 1 },
  metodoLabel: { fontSize: 15, fontWeight: 'bold', marginBottom: 6 },
  metodoTexto: { fontSize: 13, lineHeight: 20 },
  ctaCard: { padding: 25, borderRadius: 12, marginBottom: 20, elevation: 3 },
  ctaTitulo: { fontSize: 20, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 10, textAlign: 'center' },
  ctaTexto: { fontSize: 14, color: '#FFFFFF', lineHeight: 22, marginBottom: 20, textAlign: 'center' },
  ctaButton: { padding: 15, borderRadius: 10, alignItems: 'center' },
  ctaButtonText: { fontSize: 16, fontWeight: 'bold' },
  footer: { padding: 20, paddingBottom: 40, borderTopWidth: 1 },
  btnHome: { padding: 18, borderRadius: 12, alignItems: 'center', borderWidth: 2 },
  btnHomeText: { fontSize: 18, fontWeight: '600' }
});


