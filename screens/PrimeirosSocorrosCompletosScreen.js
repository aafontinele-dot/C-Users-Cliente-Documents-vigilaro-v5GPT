import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { useTheme } from '../utils/ThemeContext';
import CustomIcon from '../components/CustomIcon';

export default function PrimeirosOcorrosScreen({ route }) {
  const { theme } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedItem, setExpandedItem] = useState(null);

  // Recebe ID do protocolo via navegação (se houver)
  const { protocoloId } = route.params || {};

  React.useEffect(() => {
    if (protocoloId) {
      // Encontra o protocolo correspondente
      const protocolo = primeirosOcorros.find(p =>
        p.id === protocoloId ||
        p.title.toLowerCase().includes(protocoloId.toLowerCase()) // Fallback para busca por texto
      );

      if (protocolo) {
        setExpandedItem(protocolo.id);
        // Opcional: Scrollar até o item (requer ref do ScrollView)
      }
    }
  }, [protocoloId]);

  const primeirosOcorros = [
    {
      id: 'queimadura',
      title: 'Queimaduras',
      icon: '🔥',
      urgency: 'Alto',
      color: '#F44336',
      steps: [
        'Resfrie o local com água corrente por 10-15 minutos',
        'NÃO use gelo, manteiga ou pasta de dente',
        'Cubra com pano limpo e úmido',
        'NÃO estoure bolhas',
        'Procure atendimento médico se for grave'
      ],
      warning: 'Em queimaduras graves (3º grau), ligue 192 imediatamente'
    },
    {
      id: 'engasgo',
      title: 'Engasgamento',
      icon: '😮',
      urgency: 'Muito Alto',
      color: '#D32F2F',
      steps: [
        'Se a pessoa consegue tossir, deixe-a tossir',
        'Se não consegue respirar, aplique Manobra de Heimlich',
        'Fique atrás da pessoa e abrace seu abdômen',
        'Faça compressões rápidas para cima',
        'Continue até desengasgar ou ajuda chegar'
      ],
      warning: 'Ligue 192 imediatamente em casos graves'
    },
    {
      id: 3,
      title: 'Intoxicação',
      icon: '☣️',
      urgency: 'Muito Alto',
      color: '#D32F2F',
      steps: [
        'Ligue para 0800 722 6001 (Centro de Intoxicação)',
        'Identifique o produto ingerido',
        'NÃO provoque vômito sem orientação',
        'Mantenha a embalagem do produto',
        'Leve ao hospital se orientado'
      ],
      warning: 'Nunca dê água, leite ou induza vômito sem orientação médica'
    },
    {
      id: 'corte',
      title: 'Cortes e Sangramentos',
      icon: '🩹',
      urgency: 'Médio',
      color: '#FF9800',
      steps: [
        'Lave as mãos antes de atender',
        'Lave o ferimento com água corrente',
        'Faça pressão no local com pano limpo',
        'Eleve o membro ferido',
        'Se sangramento persistir, procure ajuda médica'
      ],
      warning: 'Em sangramentos intensos, mantenha pressão e ligue 192'
    },
    {
      id: 'picada',
      title: 'Picadas de Insetos',
      icon: '🐝',
      urgency: 'Médio',
      color: '#FF9800',
      steps: [
        'Retire o ferrão com cuidado (se houver)',
        'Lave o local com água e sabão',
        'Aplique gelo por 10 minutos',
        'Observe sinais de reação alérgica',
        'Se houver reação grave, procure atendimento'
      ],
      warning: 'Procure ajuda imediata se houver dificuldade para respirar'
    },
    {
      id: 'desmaio',
      title: 'Desmaio',
      icon: '😵',
      urgency: 'Alto',
      color: '#F44336',
      steps: [
        'Deite a pessoa de costas',
        'Eleve as pernas cerca de 30cm',
        'Afrouxe roupas apertadas',
        'Mantenha as vias aéreas desobstruídas',
        'Se não recuperar em 1 minuto, ligue 192'
      ],
      warning: 'NÃO jogue água no rosto ou dê algo para cheirar'
    },
    {
      id: 'convulsao',
      title: 'Convulsões',
      icon: '⚡',
      urgency: 'Muito Alto',
      color: '#D32F2F',
      steps: [
        'Proteja a cabeça com algo macio',
        'Afaste objetos próximos',
        'NÃO segure a pessoa ou tente conter',
        'NÃO coloque nada na boca',
        'Após cessar, vire de lado e ligue 192'
      ],
      warning: 'Nunca tente segurar a língua ou colocar objetos na boca'
    },
    {
      id: 'queda',
      title: 'Quedas e Fraturas',
      icon: '🦴',
      urgency: 'Alto',
      color: '#F44336',
      steps: [
        'NÃO mova a pessoa se suspeitar de fratura',
        'Imobilize o local afetado',
        'Aplique gelo envolto em pano',
        'Mantenha a pessoa confortável',
        'Ligue 192 para orientação'
      ],
      warning: 'Em caso de fratura exposta, NÃO tente recolocar o osso'
    },
    {
      id: 'choque',
      title: 'Choque Elétrico',
      icon: '⚡',
      urgency: 'Muito Alto',
      color: '#D32F2F',
      steps: [
        'NÃO toque na vítima diretamente',
        'Desligue a energia primeiro',
        'Use material isolante para afastar a pessoa',
        'Verifique respiração e pulso',
        'Ligue 192 imediatamente'
      ],
      warning: 'Não se aproxime se houver risco de choque para você'
    },
    {
      id: 'afogamento',
      title: 'Afogamento',
      icon: '🌊',
      urgency: 'Muito Alto',
      color: '#D32F2F',
      steps: [
        'Retire a pessoa da água com segurança',
        'Verifique se está respirando',
        'Se não respira, inicie respiração boca a boca',
        'Se necessário, faça massagem cardíaca',
        'Ligue 192 imediatamente'
      ],
      warning: 'Nunca entre na água se não souber nadar bem'
    }
  ];

  const filteredItems = primeirosOcorros.filter(item =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleExpand = (id) => {
    setExpandedItem(expandedItem === id ? null : id);
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Header de Aviso */}
      <View style={styles.warningHeader}>
        <Text style={styles.warningIcon}>⚕️</Text>
        <Text style={styles.warningTitle}>PRIMEIROS SOCORROS</Text>
        <Text style={styles.warningText}>
          Orientações básicas para emergências. Em casos graves, ligue 192 (SAMU)
        </Text>
      </View>

      {/* Campo de Busca */}
      <View style={styles.searchContainer}>
        <CustomIcon name="buscar" size={48} color="#757575" />
        <TextInput
          style={[styles.searchInput, {
            backgroundColor: theme.cardBackground,
            color: theme.text
          }]}
          placeholder="Buscar por tipo de emergência..."
          placeholderTextColor={theme.textSecondary}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Aviso Importante */}
      <View style={styles.alertBox}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <CustomIcon name="alerta" size={20} />
          <Text style={styles.alertTitle}> Importante</Text>
        </View>
        <Text style={styles.alertText}>
          • Estas são orientações básicas, não substituem atendimento médico
        </Text>
        <Text style={styles.alertText}>
          • Em dúvida, sempre ligue para o SAMU (192)
        </Text>
        <Text style={styles.alertText}>
          • Mantenha a calma e aja com segurança
        </Text>
      </View>

      {/* Lista de Primeiros Socorros */}
      <View style={styles.section}>
        {filteredItems.map((item) => (
          <View key={item.id}>
            <TouchableOpacity
              style={[styles.card, { backgroundColor: theme.cardBackground }]}
              onPress={() => toggleExpand(item.id)}
              activeOpacity={0.7}
            >
              <View style={styles.cardHeader}>
                <Text style={styles.cardIcon}>{item.icon}</Text>
                <View style={styles.cardInfo}>
                  <Text style={[styles.cardTitle, { color: theme.text }]}>
                    {item.title}
                  </Text>
                  <View style={[styles.urgencyBadge, { backgroundColor: item.color }]}>
                    <Text style={styles.urgencyText}>{item.urgency}</Text>
                  </View>
                </View>
                <Text style={styles.expandIcon}>
                  {expandedItem === item.id ? '▼' : '▶'}
                </Text>
              </View>
            </TouchableOpacity>

            {expandedItem === item.id && (
              <View style={[styles.expandedContent, { backgroundColor: theme.cardBackground }]}>
                {/* Passos */}
                <View style={styles.stepsContainer}>
                  <Text style={[styles.stepsTitle, { color: theme.text }]}>
                    📋 Passos a seguir:
                  </Text>
                  {item.steps.map((step, index) => (
                    <View key={index} style={styles.stepItem}>
                      <Text style={styles.stepNumber}>{index + 1}</Text>
                      <Text style={[styles.stepText, { color: theme.text }]}>
                        {step}
                      </Text>
                    </View>
                  ))}
                </View>

                {/* Aviso Específico */}
                <View style={styles.specificWarning}>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <CustomIcon name="alerta" size={20} />
                    <Text style={styles.specificWarningTitle}> Atenção:</Text>
                  </View>
                  <Text style={styles.specificWarningText}>{item.warning}</Text>
                </View>
              </View>
            )}
          </View>
        ))}
      </View>

      {/* Rodapé com Lembrete */}
      <View style={styles.footerReminder}>
        <CustomIcon name="emergencia" size={48} color="#F44336" />
        <Text style={styles.footerTitle}>EMERGÊNCIA?</Text>
        <Text style={styles.footerText}>
          Ligue imediatamente para 192 (SAMU)
        </Text>
      </View>

      <View style={styles.footer} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  warningHeader: {
    backgroundColor: '#2196F3', // Azul
    padding: 20,
    alignItems: 'center',
  },
  warningIcon: {
    fontSize: 48,
    marginBottom: 8,
  },
  warningTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff', // Branco em fundo azul - CONTRASTE CORRETO
    marginBottom: 8,
  },
  warningText: {
    fontSize: 14,
    color: '#fff', // Branco em fundo azul - CONTRASTE CORRETO
    textAlign: 'center',
    lineHeight: 20,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 16,
    marginBottom: 8,
  },
  searchIcon: {
    fontSize: 24,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
  },
  alertBox: {
    backgroundColor: '#FFF3E0', // Laranja claro
    margin: 16,
    marginTop: 8,
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#FF9800',
  },
  alertTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#E65100', // Laranja escuro - CONTRASTE CORRETO
    marginBottom: 8,
  },
  alertText: {
    fontSize: 14,
    color: '#4E342E', // Marrom escuro - CONTRASTE CORRETO
    marginBottom: 4,
    lineHeight: 20,
  },
  section: {
    padding: 16,
    paddingTop: 0,
  },
  card: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardIcon: {
    fontSize: 32,
    marginRight: 12,
  },
  cardInfo: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  urgencyBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  urgencyText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#fff', // Branco em badges coloridos - CONTRASTE CORRETO
  },
  expandIcon: {
    fontSize: 18,
    color: '#999',
    marginLeft: 8,
  },
  expandedContent: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    marginTop: -8,
  },
  stepsContainer: {
    marginBottom: 16,
  },
  stepsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  stepItem: {
    flexDirection: 'row',
    marginBottom: 12,
    alignItems: 'flex-start',
  },
  stepNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#4CAF50',
    color: '#fff', // Branco em fundo verde - CONTRASTE CORRETO
    textAlign: 'center',
    lineHeight: 28,
    fontWeight: 'bold',
    marginRight: 12,
  },
  stepText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
  },
  specificWarning: {
    backgroundColor: '#FFEBEE', // Vermelho claro
    padding: 12,
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#F44336',
  },
  specificWarningTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#C62828', // Vermelho escuro - CONTRASTE CORRETO
    marginBottom: 4,
  },
  specificWarningText: {
    fontSize: 13,
    color: '#B71C1C', // Vermelho muito escuro - CONTRASTE CORRETO
    lineHeight: 18,
  },
  footerReminder: {
    backgroundColor: '#F44336', // Vermelho
    padding: 20,
    margin: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  footerIcon: {
    fontSize: 40,
    marginBottom: 8,
  },
  footerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff', // Branco em fundo vermelho - CONTRASTE CORRETO
    marginBottom: 4,
  },
  footerText: {
    fontSize: 14,
    color: '#fff', // Branco em fundo vermelho - CONTRASTE CORRETO
    textAlign: 'center',
  },
  footer: {
    height: 32,
  },
});
