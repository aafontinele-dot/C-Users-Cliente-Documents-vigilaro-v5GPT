import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Linking, Image } from 'react-native';
import { useTheme } from '../utils/ThemeContext';
import CustomIcon from '../components/CustomIcon';
import { Ionicons } from '@expo/vector-icons'; // Added Ionicons as fallback for CustomIcon if needed

export default function AnimaisDetailScreen({ route, navigation }) {
  const { theme } = useTheme();
  const { animal } = route.params;

  const callEmergency = () => {
    Linking.openURL('tel:08007226001'); // Centro de Intoxicação
  };

  const callSAMU = () => {
    Linking.openURL('tel:192');
  };

  const getNivelPerigo = (nivel) => {
    const niveis = {
      'Muito Alto': { cor: '#D32F2F', emoji: '🔴', texto: 'MUITO PERIGOSO' },
      'Alto': { cor: '#F44336', emoji: '🔴', texto: 'PERIGOSO' },
      'Médio': { cor: '#FF9800', emoji: '🟡', texto: 'CUIDADO' },
      'Baixo': { cor: '#4CAF50', emoji: '🟢', texto: 'BAIXO RISCO' },
    };
    return niveis[nivel] || niveis['Alto'];
  };

  const nivelInfo = getNivelPerigo(animal.nivelPerigo);

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Header com Imagem e Nome */}
      <View style={[styles.header, { backgroundColor: nivelInfo.cor }]}>
        {animal.imagem ? (
          <Image
            source={animal.imagem}
            style={styles.animalImage}
            resizeMode="cover"
          />
        ) : (
          <Text style={styles.animalEmoji}>{animal.emoji}</Text>
        )}
        <Text style={styles.animalNome}>{animal.nome}</Text>


        <View style={styles.nivelBadge}>
          <Text style={styles.nivelEmoji}>{nivelInfo.emoji}</Text>
          <Text style={styles.nivelTexto}>{nivelInfo.texto}</Text>
        </View>
      </View>

      {/* Alertas de Emergência */}
      <View style={styles.emergencyContainer}>
        <TouchableOpacity
          style={[styles.emergencyButton, { backgroundColor: '#F44336' }]}
          onPress={callEmergency}
        >
          <Text style={styles.emergencyIcon}>☎️</Text>
          <View style={styles.emergencyTextContainer}>
            <Text style={styles.emergencyTitle}>INTOXICAÇÃO</Text>
            <Text style={styles.emergencySubtitle}>0800 722 6001</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.emergencyButton, { backgroundColor: '#D32F2F' }]}
          onPress={callSAMU}
        >
          <Ionicons name="medical" size={28} color="#FFF" style={{ marginBottom: 4 }} />
          <View style={styles.emergencyTextContainer}>
            <Text style={styles.emergencyTitle}>SAMU</Text>
            <Text style={styles.emergencySubtitle}>192</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Descrição */}
      <View style={[styles.section, { backgroundColor: theme.cardBackground }]}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          📋 Sobre o Animal
        </Text>
        <Text style={[styles.descriptionText, { color: theme.text }]}>
          {animal.descricao}
        </Text>
      </View>

      {/* Habitat e Comportamento */}
      <View style={[styles.section, { backgroundColor: theme.cardBackground }]}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          🌍 Habitat e Comportamento
        </Text>
        <View style={styles.infoItem}>
          <Text style={styles.infoIcon}>📍</Text>
          <View style={styles.infoContent}>
            <Text style={[styles.infoLabel, { color: theme.textSecondary }]}>Onde encontrar:</Text>
            <Text style={[styles.infoText, { color: theme.text }]}>{animal.habitat}</Text>
          </View>
        </View>
        <View style={styles.infoItem}>
          <Ionicons name="alert-circle" size={24} color="#FF9800" style={{ marginRight: 12 }} />
          <View style={styles.infoContent}>
            <Text style={[styles.infoLabel, { color: theme.textSecondary }]}>Comportamento:</Text>
            <Text style={[styles.infoText, { color: theme.text }]}>{animal.comportamento}</Text>
          </View>
        </View>
      </View>

      {/* Tipo de Veneno */}
      <View style={styles.venenoSection}>
        <Text style={styles.venenoTitle}>
          ☠️ Tipo de Veneno
        </Text>
        <View style={styles.venenoCard}>
          <Text style={styles.venenoNome}>{animal.tipoVeneno}</Text>
          <Text style={styles.venenoDescricao}>{animal.efeito}</Text>
        </View>
      </View>

      {/* Sintomas */}
      <View style={styles.sintomasSection}>
        <Text style={styles.sintomasTitle}>
          🏥 Sintomas de Envenenamento
        </Text>

        {animal.sintomas.imediatos && (
          <>
            <Text style={styles.sintomasSubtitle}>⚡ Sintomas Imediatos (0-2 horas):</Text>
            {animal.sintomas.imediatos.map((sintoma, index) => (
              <View key={index} style={styles.sintomaItem}>
                <Text style={styles.sintomaIcon}>•</Text>
                <Text style={styles.sintomaText}>{sintoma}</Text>
              </View>
            ))}
          </>
        )}

        {animal.sintomas.tardios && (
          <>
            <Text style={[styles.sintomasSubtitle, { marginTop: 12 }]}>
              ⏱️ Sintomas Tardios (2-24 horas):
            </Text>
            {animal.sintomas.tardios.map((sintoma, index) => (
              <View key={index} style={styles.sintomaItem}>
                <Text style={styles.sintomaIcon}>•</Text>
                <Text style={styles.sintomaText}>{sintoma}</Text>
              </View>
            ))}
          </>
        )}

        {animal.sintomas.graves && (
          <>
            <Text style={[styles.sintomasSubtitle, { marginTop: 12, color: '#D32F2F' }]}>
              🚨 Sintomas Graves (requer atendimento imediato):
            </Text>
            {animal.sintomas.graves.map((sintoma, index) => (
              <View key={index} style={styles.sintomaItem}>
                <Text style={[styles.sintomaIcon, { color: '#D32F2F' }]}>••</Text>
                <Text style={[styles.sintomaText, { fontWeight: 'bold', color: '#D32F2F' }]}>
                  {sintoma}
                </Text>
              </View>
            ))}
          </>
        )}
      </View>

      {/* Primeiros Socorros */}
      <View style={[styles.section, { backgroundColor: theme.cardBackground }]}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          🩹 Primeiros Socorros
        </Text>

        <View style={styles.primeirosSocorrosContainer}>
          <View style={styles.emergencyWarning}>
            <Ionicons name="medical" size={32} color="#F44336" style={{ marginRight: 8 }} />
            <Text style={styles.emergencyWarningText}>
              ATENÇÃO: Todo acidente com animal peçonhento é considerado URGÊNCIA MÉDICA.
              Procure atendimento imediatamente!
            </Text>
          </View>

          <Text style={styles.doTitle}>✅ O QUE FAZER IMEDIATAMENTE:</Text>
          {animal.primeirosSocorros.fazer.map((item, index) => (
            <View key={index} style={styles.actionItem}>
              <Text style={styles.actionNumber}>{index + 1}</Text>
              <Text style={[styles.actionText, { color: theme.text }]}>{item}</Text>
            </View>
          ))}

          <Text style={styles.dontTitle}>❌ O QUE NÃO FAZER:</Text>
          {animal.primeirosSocorros.naoFazer.map((item, index) => (
            <View key={index} style={styles.actionItem}>
              <Text style={styles.actionIcon}>✖</Text>
              <Text style={[styles.actionText, { color: theme.text }]}>{item}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Características de Identificação */}
      <View style={[styles.section, { backgroundColor: theme.cardBackground }]}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          🔍 Como Identificar
        </Text>
        {animal.caracteristicas.map((caracteristica, index) => (
          <View key={index} style={styles.caracteristicaItem}>
            <Text style={styles.caracteristicaIcon}>▪</Text>
            <Text style={[styles.caracteristicaText, { color: theme.text }]}>
              {caracteristica}
            </Text>
          </View>
        ))}
      </View>

      {/* Quando é Mais Ativo */}
      {animal.periodoAtivo && (
        <View style={styles.periodoSection}>
          <Text style={styles.periodoTitle}>
            🕐 Período de Maior Atividade
          </Text>
          <Text style={styles.periodoText}>{animal.periodoAtivo}</Text>
        </View>
      )}

      {/* Prevenção */}
      <View style={styles.prevencaoSection}>
        <Text style={styles.prevencaoTitle}>
          🛡️ Como Prevenir Acidentes
        </Text>
        {animal.prevencao.map((medida, index) => (
          <View key={index} style={styles.prevencaoItem}>
            <Text style={styles.prevencaoIcon}>✓</Text>
            <Text style={styles.prevencaoText}>{medida}</Text>
          </View>
        ))}
      </View>

      {/* Tratamento Hospitalar */}
      {animal.tratamento && (
        <View style={styles.tratamentoSection}>
          <Text style={styles.tratamentoTitle}>
            💉 Tratamento Hospitalar
          </Text>
          <Text style={styles.tratamentoText}>{animal.tratamento}</Text>
          <View style={styles.soroInfo}>
            <Text style={styles.soroIcon}>💊</Text>
            <Text style={styles.soroText}>
              Soro antiveneno disponível no SUS em hospitais de referência
            </Text>
          </View>
        </View>
      )}

      {/* Gravidade e Mortalidade */}
      {animal.gravidade && (
        <View style={styles.gravidadeSection}>
          <Text style={styles.gravidadeTitle}>
            ⚠️ Gravidade e Mortalidade
          </Text>
          <Text style={[styles.gravidadeText, { color: theme.text }]}>
            {animal.gravidade}
          </Text>
        </View>
      )}

      {/* Dica Final */}
      <View style={styles.dicaFinalSection}>
        <Text style={styles.dicaFinalIcon}>💡</Text>
        <Text style={styles.dicaFinalTitle}>IMPORTANTE</Text>
        <Text style={styles.dicaFinalText}>
          • Sempre fotografe o animal se possível (de longe e com segurança)
        </Text>
        <Text style={styles.dicaFinalText}>
          • Tente descrever detalhadamente o animal aos profissionais de saúde
        </Text>
        <Text style={styles.dicaFinalText}>
          • Não perca tempo tentando capturar o animal - vá direto ao hospital
        </Text>
        <Text style={styles.dicaFinalText}>
          • Mantenha os números de emergência salvos no celular
        </Text>
      </View>

      {/* Botões Finais de Emergência */}
      <View style={styles.finalButtonsContainer}>
        <TouchableOpacity
          style={styles.finalButton}
          onPress={callEmergency}
        >
          <Ionicons name="call" size={32} color="#FFF" style={{ marginBottom: 8 }} />
          <Text style={styles.finalButtonText}>CENTRO DE INTOXICAÇÃO</Text>
          <Text style={styles.finalButtonSubtext}>0800 722 6001</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.finalButton, { backgroundColor: '#D32F2F' }]}
          onPress={callSAMU}
        >
          <Ionicons name="medical" size={32} color="#FFF" style={{ marginBottom: 8 }} />
          <Text style={styles.finalButtonText}>SAMU - EMERGÊNCIA</Text>
          <Text style={styles.finalButtonSubtext}>192</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 24,
    alignItems: 'center',
  },
  animalEmoji: {
    fontSize: 80,
    marginBottom: 16,
  },
  animalImage: {
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 4,
    borderColor: '#FFF',
    marginBottom: 16,
  },
  animalNome: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 8,
  },
  animalNomeCientifico: {
    fontSize: 16,
    color: '#FFFFFF',
    fontStyle: 'italic',
    marginBottom: 16,
  },
  nivelBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.3)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  nivelEmoji: {
    fontSize: 20,
    marginRight: 8,
  },
  nivelTexto: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  emergencyContainer: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  emergencyButton: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 4,
  },
  emergencyIcon: {
    fontSize: 28,
    marginBottom: 4,
  },
  emergencyTextContainer: {
    alignItems: 'center',
  },
  emergencyTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 2,
  },
  emergencySubtitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  section: {
    margin: 16,
    marginTop: 0,
    padding: 16,
    borderRadius: 12,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  descriptionText: {
    fontSize: 16,
    lineHeight: 24,
  },
  infoItem: {
    flexDirection: 'row',
    marginBottom: 12,
    alignItems: 'flex-start',
  },
  infoIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  infoText: {
    fontSize: 15,
    lineHeight: 22,
  },
  venenoSection: {
    backgroundColor: '#FFEBEE',
    margin: 16,
    marginTop: 0,
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#D32F2F',
  },
  venenoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#B71C1C',
    marginBottom: 12,
  },
  venenoCard: {
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 8,
  },
  venenoNome: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#D32F2F',
    marginBottom: 6,
  },
  venenoDescricao: {
    fontSize: 14,
    color: '#4E342E',
    lineHeight: 20,
  },
  sintomasSection: {
    backgroundColor: '#FFF3E0',
    margin: 16,
    marginTop: 0,
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#FF9800',
  },
  sintomasTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#E65100',
    marginBottom: 12,
  },
  sintomasSubtitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#EF6C00',
    marginBottom: 8,
    marginTop: 4,
  },
  sintomaItem: {
    flexDirection: 'row',
    marginBottom: 6,
    alignItems: 'flex-start',
  },
  sintomaIcon: {
    fontSize: 16,
    marginRight: 8,
    color: '#EF6C00',
    marginTop: 2,
  },
  sintomaText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    color: '#4E342E',
  },
  primeirosSocorrosContainer: {
    gap: 12,
  },
  emergencyWarning: {
    backgroundColor: '#FFEBEE',
    padding: 12,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#F44336',
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  emergencyWarningIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  emergencyWarningText: {
    flex: 1,
    fontSize: 13,
    fontWeight: 'bold',
    color: '#C62828',
    lineHeight: 18,
  },
  doTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginTop: 8,
    marginBottom: 8,
  },
  dontTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#F44336',
    marginTop: 16,
    marginBottom: 8,
  },
  actionItem: {
    flexDirection: 'row',
    marginBottom: 8,
    alignItems: 'flex-start',
  },
  actionNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#4CAF50',
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: 24,
    fontWeight: 'bold',
    marginRight: 8,
    fontSize: 14,
  },
  actionIcon: {
    fontSize: 18,
    marginRight: 8,
    color: '#F44336',
    marginTop: 2,
  },
  actionText: {
    flex: 1,
    fontSize: 15,
    lineHeight: 22,
  },
  caracteristicaItem: {
    flexDirection: 'row',
    marginBottom: 8,
    alignItems: 'flex-start',
  },
  caracteristicaIcon: {
    fontSize: 16,
    marginRight: 8,
    color: '#2196F3',
    marginTop: 2,
  },
  caracteristicaText: {
    flex: 1,
    fontSize: 15,
    lineHeight: 22,
  },
  periodoSection: {
    backgroundColor: '#E8EAF6',
    margin: 16,
    marginTop: 0,
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#3F51B5',
  },
  periodoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#283593',
    marginBottom: 8,
  },
  periodoText: {
    fontSize: 15,
    color: '#3F51B5',
    lineHeight: 22,
  },
  prevencaoSection: {
    backgroundColor: '#E8F5E9',
    margin: 16,
    marginTop: 0,
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
  },
  prevencaoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 12,
  },
  prevencaoItem: {
    flexDirection: 'row',
    marginBottom: 8,
    alignItems: 'flex-start',
  },
  prevencaoIcon: {
    fontSize: 18,
    marginRight: 8,
    color: '#4CAF50',
    marginTop: 2,
  },
  prevencaoText: {
    flex: 1,
    fontSize: 15,
    lineHeight: 22,
    color: '#1B5E20',
  },
  tratamentoSection: {
    backgroundColor: '#E1F5FE',
    margin: 16,
    marginTop: 0,
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#0288D1',
  },
  tratamentoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#01579B',
    marginBottom: 12,
  },
  tratamentoText: {
    fontSize: 15,
    color: '#0277BD',
    lineHeight: 22,
    marginBottom: 12,
  },
  soroInfo: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  soroIcon: {
    fontSize: 24,
    marginRight: 10,
  },
  soroText: {
    flex: 1,
    fontSize: 14,
    color: '#01579B',
    fontWeight: '500',
  },
  gravidadeSection: {
    backgroundColor: '#FCE4EC',
    margin: 16,
    marginTop: 0,
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#C2185B',
  },
  gravidadeTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#880E4F',
    marginBottom: 12,
  },
  gravidadeText: {
    fontSize: 15,
    lineHeight: 22,
  },
  dicaFinalSection: {
    backgroundColor: '#FFF8E1',
    margin: 16,
    marginTop: 0,
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#FFC107',
  },
  dicaFinalIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  dicaFinalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#F57F17',
    marginBottom: 12,
  },
  dicaFinalText: {
    fontSize: 14,
    color: '#F57F17',
    marginBottom: 6,
    lineHeight: 20,
  },
  finalButtonsContainer: {
    padding: 16,
    paddingTop: 0,
    gap: 12,
  },
  finalButton: {
    backgroundColor: '#F44336',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 4,
  },
  finalButtonIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  finalButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  finalButtonSubtext: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  footer: {
    height: 32,
  },
});

