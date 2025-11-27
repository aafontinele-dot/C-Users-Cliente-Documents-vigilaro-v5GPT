import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../utils/ThemeContext';
import CustomIcon from '../components/CustomIcon';

export default function PlanoIncendioScreen({ navigation }) {
  const { theme } = useTheme();
  const [secaoSelecionada, setSecaoSelecionada] = useState(null);

  const secoes = [
    {
      id: 1,
      nome: 'Como Criar seu Plano',
      emoji: '🗺️',
      cor: '#2196F3',
      itens: [
        'Desenhe a planta da sua casa em papel',
        'Marque TODAS as portas e janelas',
        'Identifique 2 saídas para cada cômodo',
        'Trace rotas de fuga com setas',
        'Marque onde ficam extintores e detectores',
        'Defina um ponto de encontro FORA da casa',
        'Coloque o desenho na geladeira (visível)',
        'Ensine o plano para TODOS da família',
        'Inclua crianças, idosos e pets',
        'Atualize o plano se mudar móveis'
      ]
    },
    {
      id: 2,
      nome: 'Rotas de Fuga',
      emoji: '🚪',
      cor: '#FF9800',
      itens: [
        'SEMPRE tenha 2 saídas por cômodo',
        'Saída principal: porta da frente/fundos',
        'Saída alternativa: janela segura',
        'Mantenha corredores livres (sem obstáculos)',
        'Portas devem abrir facilmente',
        'Janelas sem grades ou com grade que abre',
        'Escadas: corrimão dos dois lados',
        'Iluminação de emergência (lanterna)',
        'NUNCA use elevador em incêndio',
        'Se fumaça: ande agachado (ar puro embaixo)'
      ]
    },
    {
      id: 3,
      nome: 'Ponto de Encontro',
      emoji: '📍',
      cor: '#4CAF50',
      itens: [
        'Defina um local FORA de casa',
        'Deve ser longe e seguro',
        'Exemplos: árvore, poste, casa vizinho',
        'TODOS devem saber onde é',
        'Combine: "Saiu? Vai direto pro ponto!"',
        'NUNCA volte para buscar ninguém',
        'Conte as pessoas no ponto de encontro',
        'Se faltar alguém: avise bombeiros',
        'Mantenha celular sempre carregado',
        'Tenha número dos vizinhos anotado'
      ]
    },
    {
      id: 4,
      nome: 'Durante o Incêndio',
      emoji: '🔥',
      cor: '#F44336',
      itens: [
        'SAIA IMEDIATAMENTE - não pegue nada',
        'Alerte todos aos gritos',
        'Toque porte antes de abrir (quente = não abra)',
        'Se fumaça: abaixe e rasteje',
        'Feche portas atrás de si (retarda fogo)',
        'NUNCA se esconda (armário, cama)',
        'Se roupa pegar fogo: PARE, DEITE, ROLE',
        'Se preso: sinalize na janela (pano, lanterna)',
        'PETS: se conseguir pegar rápido, leve',
        'Ligue 193 (Bombeiros) de FORA da casa',
        'NUNCA volte para buscar objetos',
        'Aguarde bombeiros no ponto de encontro'
      ]
    },
    {
      id: 5,
      nome: 'Equipamentos Essenciais',
      emoji: '🧯',
      cor: '#9C27B0',
      itens: [
        'Detector de fumaça (1 por andar mínimo)',
        'Trocar bateria do detector 2x/ano',
        'Testar detector mensalmente',
        'Extintor de incêndio ABC (cozinha)',
        'Extintor dentro da validade',
        'Aprender a usar o extintor ANTES',
        'Manta corta-fogo (cozinha)',
        'Escada de corda (se casa com 2 andares)',
        'Lanterna em cada quarto',
        'Kit primeiros socorros para queimaduras',
        'Números de emergência visíveis'
      ]
    },
    {
      id: 6,
      nome: 'Treino Familiar',
      emoji: '👨‍👩‍👧‍👦',
      cor: '#00BCD4',
      itens: [
        'Faça simulação 2x por ano (mínimo)',
        'Escolha dia/horário aleatório',
        'Cronometre: meta de 2-3 minutos',
        'Pratique sair por rotas diferentes',
        'Simule situações: "E se a porta está bloqueada?"',
        'Ensine crianças desde pequenas',
        'Mostre como abrir janelas',
        'Treine o "parar, deitar, rolar"',
        'Explique: NUNCA se esconder',
        'Pratique encontro no ponto definido',
        'Após simulação: discuta o que melhorar',
        'Anote o tempo e problemas encontrados'
      ]
    }
  ];

  if (!secaoSelecionada) {
    return (
      <View style={[s.container, {backgroundColor: theme.background}]}>
        <LinearGradient colors={['#F44336', '#EF5350']} style={s.header}>
          <TouchableOpacity style={s.backBtn} onPress={() => navigation.goBack()}>
            <Text style={s.backText}>Voltar</Text>
          </TouchableOpacity>
          <Text style={s.headerEmoji}>🔥</Text>
          <Text style={s.title}>Plano de Incêndio</Text>
          <Text style={s.subtitle}>Preparação salva vidas</Text>
        </LinearGradient>

        <ScrollView style={s.content}>
          
          <View style={[s.alertCard, {backgroundColor: theme.danger}]}>
            <CustomIcon name="alerta" size={48} color="#FF9800" />
            <Text style={s.alertText}>
              <Text style={{fontWeight: 'bold'}}>CRÍTICO:</Text> Você tem menos de 3 minutos para sair em um incêndio. Ter um plano pode salvar sua família!
            </Text>
          </View>

          <View style={[s.statsCard, {backgroundColor: theme.cardBackground}]}>
            <View style={s.statItem}>
              <Text style={s.statNumber}>3min</Text>
              <Text style={[s.statLabel, {color: theme.textSecondary}]}>Tempo para evacuar</Text>
            </View>
            <View style={[s.statDivider, {backgroundColor: theme.divider}]} />
            <View style={s.statItem}>
              <Text style={s.statNumber}>2x</Text>
              <Text style={[s.statLabel, {color: theme.textSecondary}]}>Treinar por ano</Text>
            </View>
          </View>

          <Text style={[s.sectionTitle, {color: theme.textPrimary}]}>Monte seu Plano:</Text>

          {secoes.map(secao => (
            <TouchableOpacity
              key={secao.id}
              style={[s.secaoCard, {backgroundColor: theme.cardBackground}]}
              onPress={() => setSecaoSelecionada(secao)}
            >
              <View style={[s.secaoIconBox, {backgroundColor: secao.cor + '20'}]}>
                <Text style={s.secaoEmoji}>{secao.emoji}</Text>
              </View>
              <View style={s.secaoInfo}>
                <Text style={[s.secaoNome, {color: theme.textPrimary}]}>{secao.nome}</Text>
                <Text style={[s.secaoItens, {color: theme.textSecondary}]}>
                  {secao.itens.length} passos essenciais
                </Text>
              </View>
              <CustomIcon name="avancar" size={24} />
            </TouchableOpacity>
          ))}

          <View style={[s.infoBox, {backgroundColor: theme.prioridadeBg, borderLeftColor: theme.primary}]}>
            <Text style={s.infoIcon}>💡</Text>
            <View style={s.infoContent}>
              <Text style={[s.infoTitle, {color: theme.primary}]}>Prevenção 3D Aplicada</Text>
              <Text style={[s.infoText, {color: theme.textSecondary}]}>
                • DIÁRIA: Verificar extintores e detectores{'\n'}
                • DINÂMICA: Atualizar plano conforme mudanças{'\n'}
                • DURADOURA: Treinar regularmente
              </Text>
            </View>
          </View>

          <View style={[s.emergenciaBox, {backgroundColor: theme.danger}]}>
            <CustomIcon name="emergencia" size={48} color="#F44336" />
            <Text style={s.emergenciaTitle}>Em Caso de Incêndio</Text>
            <Text style={s.emergenciaTexto}>
              🚒 Bombeiros: 193{'\n'}
              🚑 SAMU: 192{'\n'}
              {'\n'}
              SAIA PRIMEIRO, LIGUE DEPOIS!
            </Text>
          </View>

        </ScrollView>
      </View>
    );
  }

  return (
    <View style={[s.container, {backgroundColor: theme.background}]}>
      <LinearGradient colors={[secaoSelecionada.cor, secaoSelecionada.cor + 'DD']} style={s.header}>
        <TouchableOpacity style={s.backBtn} onPress={() => setSecaoSelecionada(null)}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <CustomIcon name="voltar" size={20} />
            <Text style={s.backText}> Voltar</Text>
          </View>
        </TouchableOpacity>
        <Text style={s.headerEmoji}>{secaoSelecionada.emoji}</Text>
        <Text style={s.title}>{secaoSelecionada.nome}</Text>
        <Text style={s.subtitle}>{secaoSelecionada.itens.length} passos essenciais</Text>
      </LinearGradient>

      <ScrollView style={s.content}>
        {secaoSelecionada.itens.map((item, idx) => (
          <View key={idx} style={[s.itemCard, {backgroundColor: theme.cardBackground}]}>
            <View style={[s.itemNumero, {backgroundColor: secaoSelecionada.cor}]}>
              <Text style={s.itemNumeroTexto}>{idx + 1}</Text>
            </View>
            <Text style={[s.itemTexto, {color: theme.textPrimary}]}>{item}</Text>
          </View>
        ))}

        <View style={[s.lembreteBox, {backgroundColor: theme.lembreteBg, borderColor: theme.lembreteBorder}]}>
          <CustomIcon name="riscos-fisicos" size={48} color="#F44336" />
          <View style={s.lembreteContent}>
            <Text style={[s.lembreteTitle, {color: theme.badgeWarningText}]}>Lembre-se</Text>
            <Text style={[s.lembreteTexto, {color: theme.textSecondary}]}>
              A vida vem primeiro! Objetos podem ser substituídos. NUNCA volte para uma casa em chamas.
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  container: {flex: 1},
  header: {paddingTop: 60, paddingBottom: 30, alignItems: 'center', paddingHorizontal: 20},
  backBtn: {alignSelf: 'flex-start', backgroundColor: 'rgba(255,255,255,0.3)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, marginBottom: 15},
  backText: {color: '#fff', fontSize: 14, fontWeight: 'bold'},
  headerEmoji: {fontSize: 64, marginBottom: 15},
  title: {fontSize: 28, fontWeight: 'bold', color: '#fff', marginBottom: 5, textAlign: 'center'},
  subtitle: {fontSize: 14, color: '#fff', opacity: 0.9},
  
  content: {flex: 1, padding: 20},
  
  alertCard: {padding: 20, borderRadius: 12, marginBottom: 20, flexDirection: 'row', alignItems: 'center', elevation: 4},
  alertIcon: {fontSize: 32, marginRight: 15, color: '#fff'},
  alertText: {flex: 1, fontSize: 14, color: '#fff', lineHeight: 22},
  
  statsCard: {flexDirection: 'row', padding: 20, borderRadius: 12, marginBottom: 20, elevation: 2, alignItems: 'center'},
  statItem: {flex: 1, alignItems: 'center'},
  statNumber: {fontSize: 32, fontWeight: 'bold', color: '#F44336', marginBottom: 8},
  statLabel: {fontSize: 13, textAlign: 'center'},
  statDivider: {width: 1, height: 50, marginHorizontal: 20},
  
  sectionTitle: {fontSize: 18, fontWeight: 'bold', marginBottom: 15},
  
  secaoCard: {flexDirection: 'row', padding: 18, borderRadius: 12, marginBottom: 12, elevation: 2, alignItems: 'center'},
  secaoIconBox: {width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', marginRight: 15},
  secaoEmoji: {fontSize: 32},
  secaoInfo: {flex: 1},
  secaoNome: {fontSize: 16, fontWeight: 'bold', marginBottom: 4},
  secaoItens: {fontSize: 13},
  secaoSeta: {fontSize: 24, fontWeight: 'bold'},
  
  itemCard: {flexDirection: 'row', padding: 16, borderRadius: 12, marginBottom: 12, elevation: 2, alignItems: 'flex-start'},
  itemNumero: {width: 32, height: 32, borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginRight: 12, marginTop: 2},
  itemNumeroTexto: {color: '#fff', fontSize: 16, fontWeight: 'bold'},
  itemTexto: {flex: 1, fontSize: 14, lineHeight: 22},
  
  infoBox: {flexDirection: 'row', padding: 18, borderRadius: 12, marginTop: 20, marginBottom: 20, borderLeftWidth: 4},
  infoIcon: {fontSize: 28, marginRight: 12},
  infoContent: {flex: 1},
  infoTitle: {fontSize: 15, fontWeight: 'bold', marginBottom: 10},
  infoText: {fontSize: 13, lineHeight: 22},
  
  emergenciaBox: {padding: 25, borderRadius: 16, marginBottom: 30, elevation: 4, alignItems: 'center'},
  emergenciaIcon: {fontSize: 48, marginBottom: 15, color: '#fff'},
  emergenciaTitle: {fontSize: 20, fontWeight: 'bold', color: '#fff', marginBottom: 15},
  emergenciaTexto: {fontSize: 15, color: '#fff', lineHeight: 26, textAlign: 'center'},
  
  lembreteBox: {padding: 18, borderRadius: 12, marginTop: 20, marginBottom: 30, borderWidth: 2, flexDirection: 'row'},
  lembreteIcon: {fontSize: 28, marginRight: 12},
  lembreteContent: {flex: 1},
  lembreteTitle: {fontSize: 15, fontWeight: 'bold', marginBottom: 8},
  lembreteTexto: {fontSize: 13, lineHeight: 20}
});