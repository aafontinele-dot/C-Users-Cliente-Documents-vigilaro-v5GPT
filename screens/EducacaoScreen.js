/**
 * EducacaoScreen.js
 * Tela de Educação com 5 Guias de Segurança
 * Design premium integrado
 * Vigilaro Care V5
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { GUIAS_SEGURANCA } from '../data/guiasSeguranca';

export default function EducacaoScreen({ navigation }) {
  const guias = Object.values(GUIAS_SEGURANCA);

  const abrirGuia = (guia) => {
    navigation.navigate('GuiaSeguranca', { guia });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5F7FA" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.headerEmoji}>📚</Text>
          <View style={styles.headerTextContainer}>
            <Text style={styles.headerTitle}>Educação</Text>
            <Text style={styles.headerSubtitle}>Guias de Segurança</Text>
          </View>
        </View>
      </View>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Introdução */}
        <View style={styles.introCard}>
          <View style={styles.introHeader}>
            <Ionicons name="bulb" size={32} color="#F59E0B" />
            <Text style={styles.introTitulo}>Aprenda e Proteja</Text>
          </View>
          <Text style={styles.introTexto}>
            Conheça os principais riscos domésticos e saiba como prevenir acidentes. 
            5 guias completos com informações essenciais para a segurança da sua família.
          </Text>
          <View style={styles.introStats}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>5</Text>
              <Text style={styles.statLabel}>Guias</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>90%</Text>
              <Text style={styles.statLabel}>Evitáveis</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>24/7</Text>
              <Text style={styles.statLabel}>Disponível</Text>
            </View>
          </View>
        </View>

        {/* Título da Seção */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Guias Essenciais</Text>
          <Text style={styles.sectionSubtitle}>Toque para ler o guia completo</Text>
        </View>

        {/* Cards dos Guias */}
        {guias.map((guia, index) => (
          <TouchableOpacity
            key={guia.id}
            style={[styles.guiaCard, { borderLeftColor: guia.cor }]}
            onPress={() => abrirGuia(guia)}
            activeOpacity={0.7}
          >
            <View style={styles.guiaHeader}>
              <View style={[styles.guiaEmojiContainer, { backgroundColor: guia.cor + '20' }]}>
                <Text style={styles.guiaEmoji}>{guia.emoji}</Text>
              </View>
              
              <View style={styles.guiaInfo}>
                <Text style={styles.guiaTitulo}>{guia.titulo}</Text>
                <Text style={styles.guiaSubtitulo}>{guia.subtitulo}</Text>
              </View>

              <Ionicons name="chevron-forward" size={24} color="#999" />
            </View>

            <Text style={styles.guiaResumo} numberOfLines={2}>
              {guia.resumo}
            </Text>

            <View style={styles.guiaFooter}>
              <View style={[styles.prioridadeBadge, { backgroundColor: guia.cor + '20' }]}>
                <Text style={[styles.prioridadeTexto, { color: guia.cor }]}>
                  Prioridade {index === 0 || index === 1 ? 'Máxima' : 'Alta'}
                </Text>
              </View>
              <Text style={styles.lerMais}>Ler guia completo →</Text>
            </View>
          </TouchableOpacity>
        ))}

        {/* Card de Emergência */}
        <View style={styles.emergenciaCard}>
          <View style={styles.emergenciaHeader}>
            <Ionicons name="call" size={28} color="#EF4444" />
            <Text style={styles.emergenciaTitulo}>Números de Emergência</Text>
          </View>
          
          <Text style={styles.emergenciaSubtitulo}>
            Tenha sempre à mão em caso de necessidade
          </Text>

          <View style={styles.numerosList}>
            <View style={styles.numeroRow}>
              <View style={styles.numeroInfo}>
                <Text style={styles.numeroLabel}>SAMU</Text>
                <Text style={styles.numeroDescricao}>Ambulância</Text>
              </View>
              <Text style={styles.numeroTelefone}>192</Text>
            </View>

            <View style={styles.numeroRow}>
              <View style={styles.numeroInfo}>
                <Text style={styles.numeroLabel}>Bombeiros</Text>
                <Text style={styles.numeroDescricao}>Incêndio, acidentes</Text>
              </View>
              <Text style={styles.numeroTelefone}>193</Text>
            </View>

            <View style={styles.numeroRow}>
              <View style={styles.numeroInfo}>
                <Text style={styles.numeroLabel}>CIATOX</Text>
                <Text style={styles.numeroDescricao}>Intoxicações (24h)</Text>
              </View>
              <Text style={styles.numeroTelefoneLongo}>0800 722 6001</Text>
            </View>

            <View style={styles.numeroRow}>
              <View style={styles.numeroInfo}>
                <Text style={styles.numeroLabel}>Polícia Militar</Text>
                <Text style={styles.numeroDescricao}>Segurança</Text>
              </View>
              <Text style={styles.numeroTelefone}>190</Text>
            </View>
          </View>
        </View>

        {/* Card de Dica */}
        <View style={styles.dicaCard}>
          <View style={styles.dicaHeader}>
            <Text style={styles.dicaEmoji}>💡</Text>
            <Text style={styles.dicaTitulo}>Dica do Especialista</Text>
          </View>
          <Text style={styles.dicaTexto}>
            "90% dos acidentes domésticos podem ser evitados com medidas simples de prevenção. 
            Comece implementando 1 dica por semana dos nossos guias!"
          </Text>
          <Text style={styles.dicaAutor}>- Equipe Vigilaro Care</Text>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  header: {
    backgroundColor: '#FFF',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerEmoji: {
    fontSize: 32,
    marginRight: 12,
  },
  headerTextContainer: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 2,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 100,
  },
  introCard: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  introHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  introTitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginLeft: 12,
  },
  introTexto: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 22,
    marginBottom: 20,
  },
  introStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2196F3',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
  sectionHeader: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 13,
    color: '#6B7280',
  },
  guiaCard: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  guiaHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  guiaEmojiContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  guiaEmoji: {
    fontSize: 28,
  },
  guiaInfo: {
    flex: 1,
  },
  guiaTitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 2,
  },
  guiaSubtitulo: {
    fontSize: 12,
    color: '#6B7280',
  },
  guiaResumo: {
    fontSize: 13,
    color: '#6B7280',
    lineHeight: 20,
    marginBottom: 12,
  },
  guiaFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  prioridadeBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  prioridadeTexto: {
    fontSize: 11,
    fontWeight: '600',
  },
  lerMais: {
    fontSize: 13,
    color: '#2196F3',
    fontWeight: '600',
  },
  emergenciaCard: {
    backgroundColor: '#FEF2F2',
    borderRadius: 16,
    padding: 20,
    marginTop: 12,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#FECACA',
  },
  emergenciaHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  emergenciaTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#991B1B',
    marginLeft: 12,
  },
  emergenciaSubtitulo: {
    fontSize: 13,
    color: '#B91C1C',
    marginBottom: 16,
  },
  numerosList: {
    gap: 12,
  },
  numeroRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFF',
    padding: 12,
    borderRadius: 8,
  },
  numeroInfo: {
    flex: 1,
  },
  numeroLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 2,
  },
  numeroDescricao: {
    fontSize: 12,
    color: '#6B7280',
  },
  numeroTelefone: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#EF4444',
  },
  numeroTelefoneLongo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#EF4444',
  },
  dicaCard: {
    backgroundColor: '#DBEAFE',
    borderRadius: 12,
    padding: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
  },
  dicaHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  dicaEmoji: {
    fontSize: 24,
    marginRight: 8,
  },
  dicaTitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E40AF',
  },
  dicaTexto: {
    fontSize: 13,
    color: '#1E3A8A',
    lineHeight: 20,
    marginBottom: 12,
  },
  dicaAutor: {
    fontSize: 12,
    color: '#3B82F6',
    fontStyle: 'italic',
  },
});
