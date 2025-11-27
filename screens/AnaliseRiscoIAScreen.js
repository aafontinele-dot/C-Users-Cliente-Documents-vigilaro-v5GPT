/**
 * AnaliseRiscoIAScreen.js
 * Exibe resultados da análise IA de riscos ambientais
 * Vigilaro Care V5
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Linking,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getTelefoneCiatox } from '../data/telefones_ciatox';

export default function AnaliseRiscoIAScreen({ route, navigation }) {
  const { foto, resultado } = route.params;
  const telefoneCiatox = getTelefoneCiatox('PR');

  const getNivelCor = (nivel) => {
    switch (nivel) {
      case 'alto':
        return '#EF4444';
      case 'medio':
        return '#F59E0B';
      case 'baixo':
        return '#10B981';
      default:
        return '#6B7280';
    }
  };

  const getNivelTexto = (nivel) => {
    switch (nivel) {
      case 'alto':
        return 'ALTO RISCO';
      case 'medio':
        return 'RISCO MÉDIO';
      case 'baixo':
        return 'BAIXO RISCO';
      default:
        return 'SEM RISCO';
    }
  };

  const callCIATOX = () => {
    Alert.alert(
      '📞 Ligar para CIATOX',
      `${telefoneCiatox}\n\nDeseja ligar para o Centro de Intoxicação?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Ligar Agora',
          onPress: () => Linking.openURL(`tel:${telefoneCiatox.replace(/\D/g, '')}`),
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>← Voltar</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Análise Concluída</Text>
        <View style={{ width: 60 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Foto Analisada */}
        <View style={styles.fotoContainer}>
          <Image source={{ uri: foto }} style={styles.foto} />
          <View style={styles.fotoOverlay}>
            <Text style={styles.fotoLabel}>🤖 Analisado por IA</Text>
          </View>
        </View>

        {/* Nível Geral de Risco */}
        <View
          style={[
            styles.nivelGeralCard,
            { backgroundColor: getNivelCor(resultado.nivelGeralRisco) + '20' },
          ]}
        >
          <View
            style={[
              styles.nivelGeralBadge,
              { backgroundColor: getNivelCor(resultado.nivelGeralRisco) },
            ]}
          >
            <Text style={styles.nivelGeralIcon}>⚠️</Text>
            <Text style={styles.nivelGeralTexto}>
              {getNivelTexto(resultado.nivelGeralRisco)}
            </Text>
          </View>
          <Text style={styles.nivelGeralDescricao}>
            {resultado.riscosDetectados.length} risco(s) detectado(s) no ambiente
          </Text>
        </View>

        {/* Riscos Detectados */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>⚠️ Riscos Detectados</Text>
          {resultado.riscosDetectados.map((risco, index) => (
            <View
              key={index}
              style={[
                styles.riscoCard,
                { borderLeftColor: getNivelCor(risco.nivel) },
              ]}
            >
              <View style={styles.riscoHeader}>
                <Text style={styles.riscoIcon}>{risco.icone}</Text>
                <View style={styles.riscoInfo}>
                  <Text style={styles.riscoTipo}>{risco.tipo}</Text>
                  <Text style={styles.riscoDescricao}>{risco.descricao}</Text>
                  <Text style={styles.riscoLocalizacao}>
                    📍 {risco.localizacao}
                  </Text>
                </View>
              </View>
              <View
                style={[
                  styles.riscoNivelBadge,
                  { backgroundColor: getNivelCor(risco.nivel) },
                ]}
              >
                <Text style={styles.riscoNivelTexto}>
                  {getNivelTexto(risco.nivel)}
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* Objetos Detectados */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🔍 Objetos Identificados</Text>
          <View style={styles.objetosContainer}>
            {resultado.objetosDetectados.map((objeto, index) => (
              <View key={index} style={styles.objetoChip}>
                <Text style={styles.objetoTexto}>{objeto}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Recomendações */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>💡 Recomendações de Segurança</Text>
          {resultado.recomendacoes.map((rec, index) => (
            <View key={index} style={styles.recomendacaoItem}>
              <Text style={styles.recomendacaoNumero}>{index + 1}</Text>
              <Text style={styles.recomendacaoTexto}>{rec}</Text>
            </View>
          ))}
        </View>

        {/* Alerta Importante */}
        {resultado.nivelGeralRisco === 'alto' && (
          <View style={styles.alertaCard}>
            <Text style={styles.alertaIcon}>🚨</Text>
            <Text style={styles.alertaTitulo}>ATENÇÃO</Text>
            <Text style={styles.alertaTexto}>
              Foram detectados riscos de alta prioridade. Recomendamos ação
              imediata para garantir a segurança do ambiente.
            </Text>
          </View>
        )}

        {/* Botões de Ação */}
        <View style={styles.acoesContainer}>
          <TouchableOpacity
            style={styles.acaoButton}
            onPress={() => navigation.navigate('DispositivosSeguranca')}
          >
            <Text style={styles.acaoIcon}>🛒</Text>
            <Text style={styles.acaoTexto}>Ver Dispositivos de Segurança</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.acaoButton}
            onPress={() => navigation.navigate('HomeCompleta')}
          >
            <Text style={styles.acaoIcon}>✅</Text>
            <Text style={styles.acaoTexto}>Criar Checklist</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.acaoButton, styles.acaoButtonEmergencia]}
            onPress={callCIATOX}
          >
            <Text style={styles.acaoIcon}>📞</Text>
            <Text style={[styles.acaoTexto, { color: '#fff' }]}>
              Ligar para CIATOX
            </Text>
          </TouchableOpacity>
        </View>

        {/* Nota Técnica */}
        <View style={styles.notaCard}>
          <Text style={styles.notaIcon}>ℹ️</Text>
          <Text style={styles.notaTitulo}>Sobre a Análise</Text>
          <Text style={styles.notaTexto}>
            Esta análise foi realizada por inteligência artificial treinada para
            identificar riscos domésticos comuns. Sempre consulte um especialista
            em segurança para avaliações mais detalhadas.
          </Text>
        </View>

        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  backButton: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: '600',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  fotoContainer: {
    position: 'relative',
    height: 250,
    backgroundColor: '#000',
  },
  foto: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  fotoOverlay: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  fotoLabel: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  nivelGeralCard: {
    margin: 16,
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
  },
  nivelGeralBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    marginBottom: 12,
    gap: 8,
  },
  nivelGeralIcon: {
    fontSize: 20,
  },
  nivelGeralTexto: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  nivelGeralDescricao: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  section: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  riscoCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    elevation: 2,
  },
  riscoHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  riscoIcon: {
    fontSize: 32,
    marginRight: 12,
  },
  riscoInfo: {
    flex: 1,
  },
  riscoTipo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  riscoDescricao: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  riscoLocalizacao: {
    fontSize: 13,
    color: '#999',
  },
  riscoNivelBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  riscoNivelTexto: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  objetosContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  objetoChip: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  objetoTexto: {
    fontSize: 14,
    color: '#333',
  },
  recomendacaoItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  recomendacaoNumero: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#007AFF',
    color: '#fff',
    textAlign: 'center',
    lineHeight: 28,
    fontWeight: 'bold',
    marginRight: 12,
  },
  recomendacaoTexto: {
    flex: 1,
    fontSize: 15,
    color: '#333',
    lineHeight: 22,
  },
  alertaCard: {
    backgroundColor: '#FFF3CD',
    margin: 16,
    marginTop: 0,
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#FFC107',
    alignItems: 'center',
  },
  alertaIcon: {
    fontSize: 40,
    marginBottom: 8,
  },
  alertaTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#F57F17',
    marginBottom: 8,
  },
  alertaTexto: {
    fontSize: 14,
    color: '#F57F17',
    textAlign: 'center',
    lineHeight: 20,
  },
  acoesContainer: {
    paddingHorizontal: 16,
    gap: 12,
  },
  acaoButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    elevation: 2,
  },
  acaoButtonEmergencia: {
    backgroundColor: '#EF4444',
  },
  acaoIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  acaoTexto: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  notaCard: {
    backgroundColor: '#E3F2FD',
    margin: 16,
    marginTop: 0,
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
  },
  notaIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  notaTitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1565C0',
    marginBottom: 8,
  },
  notaTexto: {
    fontSize: 13,
    color: '#01579B',
    lineHeight: 20,
  },
});
