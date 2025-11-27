/**
 * TermosCondicoesScreen.js
 * Tela de Termos de Uso e Política de Privacidade
 * Vigilaro Care V5
 * 
 * FEATURES:
 * - Exibição de termos completos e resumidos
 * - Checkbox obrigatório de aceite
 * - Salvamento de aceite no AsyncStorage
 * - Alerta de emergência destacado
 * - Interface responsiva e acessível
 * - Conformidade com LGPD
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { 
  TERMOS_USO, 
  TERMOS_RESUMO, 
  TERMOS_METADATA 
} from '../utils/disclaimers';

const { width } = Dimensions.get('window');

export default function TermosCondicoesScreen({ navigation, route }) {
  const [aceiteTermos, setAceiteTermos] = useState(false);
  const [mostrarCompleto, setMostrarCompleto] = useState(false);
  const [jaAceitou, setJaAceitou] = useState(false);
  const { onAccept, obrigatorio = false } = route.params || {};

  useEffect(() => {
    verificarAceiteAnterior();
  }, []);

  const verificarAceiteAnterior = async () => {
    try {
      const aceite = await AsyncStorage.getItem('@vigilaro_termos_aceite');
      if (aceite) {
        const dados = JSON.parse(aceite);
        setJaAceitou(true);
        console.log('Termos já aceitos em:', dados.data);
      }
    } catch (error) {
      console.error('Erro ao verificar aceite:', error);
    }
  };

  const handleAceitar = async () => {
    if (!aceiteTermos) {
      Alert.alert(
        '⚠️ Atenção',
        'Por favor, marque a caixa indicando que leu e aceita os Termos de Uso e Política de Privacidade.',
        [{ text: 'OK' }]
      );
      return;
    }

    try {
      // Salvar aceite com timestamp
      const aceiteData = {
        aceito: true,
        data: new Date().toISOString(),
        versao: TERMOS_METADATA.versao,
        dispositivo: {
          width: Dimensions.get('window').width,
          height: Dimensions.get('window').height,
        },
      };
      
      await AsyncStorage.setItem(
        '@vigilaro_termos_aceite',
        JSON.stringify(aceiteData)
      );

      console.log('✅ Termos aceitos e salvos:', aceiteData);

      Alert.alert(
        '✅ Termos Aceitos',
        'Obrigado por aceitar os Termos de Uso.\n\nVocê pode consultá-los a qualquer momento em Configurações > Termos de Uso.',
        [
          {
            text: 'OK',
            onPress: () => {
              if (onAccept) {
                onAccept();
              }
              if (navigation.canGoBack()) {
                navigation.goBack();
              } else {
                navigation.replace('Home');
              }
            },
          },
        ]
      );
    } catch (error) {
      console.error('Erro ao salvar aceite:', error);
      Alert.alert(
        '❌ Erro',
        'Não foi possível salvar o aceite dos termos. Por favor, tente novamente.',
        [{ text: 'OK' }]
      );
    }
  };

  const handleVoltar = () => {
    if (obrigatorio && !jaAceitou) {
      Alert.alert(
        '⚠️ Atenção',
        'Você precisa aceitar os Termos de Uso para utilizar o aplicativo.',
        [{ text: 'OK' }]
      );
      return;
    }
    navigation.goBack();
  };

  const toggleMostrarCompleto = () => {
    setMostrarCompleto(!mostrarCompleto);
  };

  const compartilharTermos = () => {
    Alert.alert(
      '📧 Compartilhar Termos',
      'Deseja receber uma cópia dos Termos por e-mail?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Enviar',
          onPress: () => {
            // Aqui você pode implementar envio por e-mail
            Alert.alert(
              'ℹ️ Informação',
              'Para receber uma cópia dos Termos, entre em contato:\ncontato@vigilaro.care'
            );
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={handleVoltar}
        >
          <Text style={styles.backButtonText}>← Voltar</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Termos de Uso</Text>
        <TouchableOpacity
          style={styles.shareButton}
          onPress={compartilharTermos}
        >
          <Text style={styles.shareButtonText}>📧</Text>
        </TouchableOpacity>
      </View>

      {/* Badge de status */}
      {jaAceitou && (
        <View style={styles.statusBadge}>
          <Text style={styles.statusText}>
            ✅ Você já aceitou os Termos em {new Date().toLocaleDateString('pt-BR')}
          </Text>
        </View>
      )}

      {/* Conteúdo */}
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={true}
      >
        {/* Versão e data */}
        <View style={styles.versionInfo}>
          <Text style={styles.versionText}>
            📄 Versão {TERMOS_METADATA.versao} • Atualizado em {new Date(TERMOS_METADATA.dataVigencia).toLocaleDateString('pt-BR')}
          </Text>
        </View>

        {/* Alerta de emergência */}
        <View style={styles.emergencyAlert}>
          <Text style={styles.emergencyIcon}>🚨</Text>
          <View style={styles.emergencyContent}>
            <Text style={styles.emergencyTitle}>IMPORTANTE - LEIA COM ATENÇÃO</Text>
            <Text style={styles.emergencyText}>
              Este aplicativo NÃO substitui serviços de emergência.{'\n\n'}
              Em caso de emergência, ligue IMEDIATAMENTE:{'\n'}
              • SAMU: 192{'\n'}
              • Bombeiros: 193{'\n'}
              • CEATOX: 0800 722 6001
            </Text>
          </View>
        </View>

        {/* Botão para alternar versão */}
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.toggleButton, mostrarCompleto && styles.toggleButtonActive]}
            onPress={toggleMostrarCompleto}
          >
            <Text style={[
              styles.toggleButtonText,
              mostrarCompleto && styles.toggleButtonTextActive
            ]}>
              {mostrarCompleto ? '📜 Ver Resumo' : '📄 Ver Termos Completos'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Conteúdo dos termos */}
        <View style={styles.termosContainer}>
          <ScrollView
            style={styles.termosScroll}
            nestedScrollEnabled={true}
            showsVerticalScrollIndicator={true}
          >
            <Text style={styles.termosText}>
              {mostrarCompleto ? TERMOS_USO : TERMOS_RESUMO}
            </Text>
          </ScrollView>
        </View>

        {/* Destaques importantes */}
        <View style={styles.highlightsContainer}>
          <Text style={styles.highlightsTitle}>📌 Pontos Principais:</Text>
          <View style={styles.highlightItem}>
            <Text style={styles.highlightBullet}>•</Text>
            <Text style={styles.highlightText}>
              Aplicativo educativo e informativo
            </Text>
          </View>
          <View style={styles.highlightItem}>
            <Text style={styles.highlightBullet}>•</Text>
            <Text style={styles.highlightText}>
              NÃO substitui profissionais de saúde ou segurança
            </Text>
          </View>
          <View style={styles.highlightItem}>
            <Text style={styles.highlightBullet}>•</Text>
            <Text style={styles.highlightText}>
              Dados armazenados localmente no seu dispositivo
            </Text>
          </View>
          <View style={styles.highlightItem}>
            <Text style={styles.highlightBullet}>•</Text>
            <Text style={styles.highlightText}>
              Conformidade com LGPD
            </Text>
          </View>
        </View>

        {/* Checkbox de aceite */}
        <TouchableOpacity
          style={styles.checkboxContainer}
          onPress={() => setAceiteTermos(!aceiteTermos)}
          activeOpacity={0.7}
        >
          <View style={[styles.checkbox, aceiteTermos && styles.checkboxChecked]}>
            {aceiteTermos && <Text style={styles.checkmark}>✓</Text>}
          </View>
          <Text style={styles.checkboxLabel}>
            Li e aceito os <Text style={styles.checkboxLabelBold}>Termos de Uso</Text> e{' '}
            <Text style={styles.checkboxLabelBold}>Política de Privacidade</Text> do Vigilaro Care
          </Text>
        </TouchableOpacity>

        {/* Botão de aceitar */}
        <TouchableOpacity
          style={[
            styles.aceitarButton,
            !aceiteTermos && styles.aceitarButtonDisabled,
          ]}
          onPress={handleAceitar}
          disabled={!aceiteTermos}
          activeOpacity={0.8}
        >
          <Text style={styles.aceitarButtonText}>
            ✅ Aceitar e Continuar
          </Text>
        </TouchableOpacity>

        {/* Informações de conformidade */}
        <View style={styles.conformidadeContainer}>
          <Text style={styles.conformidadeTitle}>🔒 Conformidade Legal</Text>
          <View style={styles.conformidadeRow}>
            {TERMOS_METADATA.conformidade.map((item, index) => (
              <View key={index} style={styles.conformidadeBadge}>
                <Text style={styles.conformidadeBadgeText}>{item}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Contato */}
        <View style={styles.contatoContainer}>
          <Text style={styles.contatoTitle}>📧 Contato</Text>
          <Text style={styles.contatoText}>
            Dúvidas sobre os Termos ou Política de Privacidade?{'\n\n'}
            <Text style={styles.contatoEmail}>contato@vigilaro.care</Text>{'\n'}
            Resposta em até 72 horas úteis
          </Text>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            © 2025 Vigilaro Care{'\n'}
            Método Prevenção 3D® - Agnaldo Fontinele{'\n'}
            Todos os direitos reservados
          </Text>
        </View>

        {/* Espaço final */}
        <View style={styles.bottomSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  backButton: {
    padding: 8,
    minWidth: 60,
  },
  backButtonText: {
    fontSize: 16,
    color: '#1976D2',
    fontWeight: '600',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  shareButton: {
    padding: 8,
    minWidth: 40,
    alignItems: 'flex-end',
  },
  shareButtonText: {
    fontSize: 24,
  },
  statusBadge: {
    backgroundColor: '#E8F5E9',
    padding: 12,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#C8E6C9',
  },
  statusText: {
    fontSize: 13,
    color: '#2E7D32',
    fontWeight: '500',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
  },
  versionInfo: {
    alignItems: 'center',
    marginBottom: 16,
    backgroundColor: '#E3F2FD',
    padding: 8,
    borderRadius: 8,
  },
  versionText: {
    fontSize: 12,
    color: '#1565C0',
    fontWeight: '500',
  },
  emergencyAlert: {
    flexDirection: 'row',
    backgroundColor: '#FFEBEE',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#F44336',
    elevation: 2,
  },
  emergencyIcon: {
    fontSize: 32,
    marginRight: 12,
  },
  emergencyContent: {
    flex: 1,
  },
  emergencyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#C62828',
    marginBottom: 8,
  },
  emergencyText: {
    fontSize: 14,
    color: '#B71C1C',
    lineHeight: 22,
  },
  buttonRow: {
    marginBottom: 16,
  },
  toggleButton: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#1976D2',
    borderRadius: 10,
    padding: 14,
    alignItems: 'center',
    elevation: 2,
  },
  toggleButtonActive: {
    backgroundColor: '#1976D2',
  },
  toggleButtonText: {
    color: '#1976D2',
    fontSize: 15,
    fontWeight: '600',
  },
  toggleButtonTextActive: {
    color: '#fff',
  },
  termosContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    maxHeight: 400,
  },
  termosScroll: {
    maxHeight: 360,
  },
  termosText: {
    fontSize: 14,
    lineHeight: 22,
    color: '#333',
  },
  highlightsContainer: {
    backgroundColor: '#FFF9C4',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#FBC02D',
  },
  highlightsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#F57F17',
    marginBottom: 12,
  },
  highlightItem: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  highlightBullet: {
    fontSize: 16,
    color: '#F57F17',
    marginRight: 8,
    fontWeight: 'bold',
  },
  highlightText: {
    flex: 1,
    fontSize: 14,
    color: '#F57F17',
    lineHeight: 20,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    paddingHorizontal: 4,
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    elevation: 2,
  },
  checkbox: {
    width: 28,
    height: 28,
    borderWidth: 2,
    borderColor: '#1976D2',
    borderRadius: 6,
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  checkboxChecked: {
    backgroundColor: '#1976D2',
    borderColor: '#1976D2',
  },
  checkmark: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  checkboxLabel: {
    flex: 1,
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
  },
  checkboxLabelBold: {
    fontWeight: 'bold',
    color: '#1976D2',
  },
  aceitarButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#4CAF50',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    marginBottom: 20,
  },
  aceitarButtonDisabled: {
    backgroundColor: '#BDBDBD',
    elevation: 0,
    shadowOpacity: 0,
  },
  aceitarButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  conformidadeContainer: {
    backgroundColor: '#E8EAF6',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  conformidadeTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#3F51B5',
    marginBottom: 12,
  },
  conformidadeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  conformidadeBadge: {
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#3F51B5',
  },
  conformidadeBadgeText: {
    fontSize: 12,
    color: '#3F51B5',
    fontWeight: '600',
  },
  contatoContainer: {
    backgroundColor: '#E1F5FE',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  contatoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0277BD',
    marginBottom: 8,
  },
  contatoText: {
    fontSize: 14,
    color: '#01579B',
    lineHeight: 22,
    textAlign: 'center',
  },
  contatoEmail: {
    fontWeight: 'bold',
    color: '#0277BD',
  },
  footer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  footerText: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    lineHeight: 18,
  },
  bottomSpacer: {
    height: 60,
  },
});
