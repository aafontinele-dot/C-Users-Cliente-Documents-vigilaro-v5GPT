/**
 * GestantesScreen.js
 * Tela completa de Gestação e Primeiros Meses
 * Vigilaro Care V5
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Dimensions
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GESTACAO_DADOS, CHECKLIST_MATERNIDADE, CHECKLIST_QUARTO_BEBE } from '../data/gestantes_data';

const { width } = Dimensions.get('window');

export default function GestantesScreen({ navigation }) {
  const [faseExpandida, setFaseExpandida] = useState(null);
  const [checklistAberto, setChecklistAberto] = useState(null);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>← Voltar</Text>
        </TouchableOpacity>
        <View style={styles.headerInfo}>
          <Text style={styles.headerIcon}>{GESTACAO_DADOS.icone}</Text>
          <Text style={styles.headerTitle}>{GESTACAO_DADOS.nome}</Text>
        </View>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.scrollView}>
        {/* Introdução */}
        <View style={[styles.card, styles.cardIntro]}>
          <Text style={styles.introTexto}>{GESTACAO_DADOS.descricao}</Text>
        </View>

        {/* Alerta importante */}
        <View style={styles.alertaImportante}>
          <Text style={styles.alertaIcon}>⚕️</Text>
          <View style={styles.alertaTexto}>
            <Text style={styles.alertaTitulo}>Importante</Text>
            <Text style={styles.alertaDescricao}>
              Este guia é informativo. SEMPRE consulte seu médico obstetra e pediatra para orientações personalizadas.
            </Text>
          </View>
        </View>

        {/* Fases da Gestação */}
        <Text style={styles.sectionTitle}>📅 Fases da Gestação e Primeiros Meses</Text>

        {GESTACAO_DADOS.fases.map((fase, index) => (
          <FaseCard
            key={fase.id}
            fase={fase}
            expandida={faseExpandida === fase.id}
            onToggle={() => setFaseExpandida(faseExpandida === fase.id ? null : fase.id)}
          />
        ))}

        {/* Checklists */}
        <Text style={styles.sectionTitle}>📋 Checklists Essenciais</Text>

        <ChecklistCard
          checklist={CHECKLIST_MATERNIDADE}
          aberto={checklistAberto === 'maternidade'}
          onToggle={() => setChecklistAberto(checklistAberto === 'maternidade' ? null : 'maternidade')}
        />

        <ChecklistCard
          checklist={CHECKLIST_QUARTO_BEBE}
          aberto={checklistAberto === 'quarto'}
          onToggle={() => setChecklistAberto(checklistAberto === 'quarto' ? null : 'quarto')}
        />

        {/* Emergências */}
        <View style={[styles.card, styles.cardEmergencia]}>
          <Text style={styles.emergenciaTitulo}>🚨 Números de Emergência</Text>
          <Text style={styles.emergenciaNumero}>SAMU: 192</Text>
          <Text style={styles.emergenciaNumero}>Bombeiros: 193</Text>
          <Text style={styles.emergenciaTexto}>
            Em caso de dúvida, SEMPRE procure seu médico ou vá ao hospital!
          </Text>
        </View>

        <View style={styles.espacoFinal} />
      </ScrollView>
    </SafeAreaView>
  );
}

// ============================================
// CARD DE FASE
// ============================================

function FaseCard({ fase, expandida, onToggle }) {
  return (
    <View style={[styles.faseCard, { borderLeftColor: fase.cor }]}>
      <TouchableOpacity
        style={styles.faseHeader}
        onPress={onToggle}
        activeOpacity={0.7}
      >
        <View style={styles.faseHeaderLeft}>
          <Text style={styles.faseIcon}>{fase.icone}</Text>
          <View>
            <Text style={styles.faseNome}>{fase.nome}</Text>
            <Text style={styles.fasePeriodo}>{fase.periodo}</Text>
          </View>
        </View>
        <Text style={styles.faseSeta}>{expandida ? '▲' : '▼'}</Text>
      </TouchableOpacity>

      {expandida && (
        <View style={styles.faseConteudo}>
          {/* Desenvolvimento */}
          <View style={styles.secao}>
            <Text style={styles.secaoTitulo}>👶 Desenvolvimento do Bebê</Text>
            <Text style={styles.secaoTexto}>{fase.desenvolvimento}</Text>
          </View>

          {/* Sintomas comuns */}
          {fase.sintomas_comuns && (
            <View style={styles.secao}>
              <Text style={styles.secaoTitulo}>💭 Sintomas Comuns</Text>
              {fase.sintomas_comuns.map((sintoma, idx) => (
                <Text key={idx} style={styles.listaItem}>
                  • {sintoma}
                </Text>
              ))}
            </View>
          )}

          {/* Riscos */}
          <View style={styles.secao}>
            <Text style={styles.secaoTitulo}>⚠️ Riscos e Prevenções</Text>
            {fase.riscos.map((risco, idx) => (
              <RiscoItem key={idx} risco={risco} />
            ))}
          </View>

          {/* Consultas e Exames */}
          {fase.consultas_exames && (
            <View style={styles.secao}>
              <Text style={styles.secaoTitulo}>🏥 Consultas e Exames</Text>
              {fase.consultas_exames.map((item, idx) => (
                <Text key={idx} style={styles.listaItem}>
                  ✓ {item}
                </Text>
              ))}
            </View>
          )}

          {/* Sinais de Alerta */}
          {fase.sinais_alerta && (
            <View style={[styles.secao, styles.secaoAlerta]}>
              <Text style={styles.secaoTitulo}>🚨 Sinais de Alerta</Text>
              <Text style={styles.alertaSubtitulo}>
                Procure atendimento médico imediatamente se:
              </Text>
              {fase.sinais_alerta.map((sinal, idx) => (
                <Text key={idx} style={[styles.listaItem, styles.listaItemAlerta]}>
                  {sinal}
                </Text>
              ))}
            </View>
          )}

          {/* Sinais de Trabalho de Parto */}
          {fase.sinais_trabalho_parto && (
            <View style={[styles.secao, styles.secaoAlerta]}>
              <Text style={styles.secaoTitulo}>🚨 Sinais de Trabalho de Parto</Text>
              {fase.sinais_trabalho_parto.map((sinal, idx) => (
                <Text key={idx} style={[styles.listaItem, styles.listaItemAlerta]}>
                  {sinal}
                </Text>
              ))}
            </View>
          )}

          {/* Amamentação */}
          {fase.amamentacao && (
            <View style={styles.secao}>
              <Text style={styles.secaoTitulo}>🍼 Amamentação</Text>
              
              <Text style={styles.subSecaoTitulo}>Benefícios:</Text>
              {fase.amamentacao.beneficios.map((item, idx) => (
                <Text key={idx} style={[styles.listaItem, styles.listaItemSucesso]}>
                  ✓ {item}
                </Text>
              ))}
              
              <Text style={styles.subSecaoTitulo}>Dicas:</Text>
              {fase.amamentacao.dicas.map((item, idx) => (
                <Text key={idx} style={styles.listaItem}>
                  • {item}
                </Text>
              ))}
              
              <Text style={styles.subSecaoTitulo}>Problemas Comuns:</Text>
              {fase.amamentacao.problemas_comuns.map((item, idx) => (
                <Text key={idx} style={styles.listaItem}>
                  • {item}
                </Text>
              ))}
            </View>
          )}

          {/* Coto Umbilical */}
          {fase.coto_umbilical && (
            <View style={styles.secao}>
              <Text style={styles.secaoTitulo}>🩹 Cuidados com Coto Umbilical</Text>
              {fase.coto_umbilical.map((item, idx) => (
                <Text key={idx} style={styles.listaItem}>
                  • {item}
                </Text>
              ))}
            </View>
          )}

          {/* Vacinas */}
          {fase.vacinas_primeiro_mes && (
            <View style={styles.secao}>
              <Text style={styles.secaoTitulo}>💉 Vacinas e Testes</Text>
              {fase.vacinas_primeiro_mes.map((item, idx) => (
                <Text key={idx} style={styles.listaItem}>
                  ✓ {item}
                </Text>
              ))}
            </View>
          )}

          {/* Preparação para o bebê */}
          {fase.preparacao_bebe && (
            <View style={styles.secao}>
              <Text style={styles.secaoTitulo}>🛍️ Preparação para o Bebê</Text>
              {fase.preparacao_bebe.map((item, idx) => (
                <Text key={idx} style={styles.listaItem}>
                  ☐ {item}
                </Text>
              ))}
            </View>
          )}

          {/* Preparação final */}
          {fase.preparacao_final && (
            <View style={styles.secao}>
              <Text style={styles.secaoTitulo}>✅ Preparação Final</Text>
              {fase.preparacao_final.map((item, idx) => (
                <Text key={idx} style={styles.listaItem}>
                  ☐ {item}
                </Text>
              ))}
            </View>
          )}

          {/* Bolsa Maternidade */}
          {fase.bolsa_maternidade && (
            <View style={styles.secao}>
              <Text style={styles.secaoTitulo}>🎒 Bolsa da Maternidade</Text>
              
              <Text style={styles.subSecaoTitulo}>Para a Mãe:</Text>
              {fase.bolsa_maternidade.mae.map((item, idx) => (
                <Text key={idx} style={styles.listaItem}>
                  ☐ {item}
                </Text>
              ))}
              
              <Text style={styles.subSecaoTitulo}>Para o Bebê:</Text>
              {fase.bolsa_maternidade.bebe.map((item, idx) => (
                <Text key={idx} style={styles.listaItem}>
                  ☐ {item}
                </Text>
              ))}
              
              <Text style={styles.subSecaoTitulo}>Para o Acompanhante:</Text>
              {fase.bolsa_maternidade.acompanhante.map((item, idx) => (
                <Text key={idx} style={styles.listaItem}>
                  ☐ {item}
                </Text>
              ))}
            </View>
          )}

          {/* Dicas de bem-estar */}
          {fase.dicas_bemestar && (
            <View style={[styles.secao, styles.secaoDica]}>
              <Text style={styles.secaoTitulo}>💚 Dicas de Bem-estar</Text>
              {fase.dicas_bemestar.map((item, idx) => (
                <Text key={idx} style={styles.listaItem}>
                  ✨ {item}
                </Text>
              ))}
            </View>
          )}

          {/* Desenvolvimento esperado */}
          {fase.desenvolvimento_esperado && (
            <View style={styles.secao}>
              <Text style={styles.secaoTitulo}>👶 Desenvolvimento Esperado</Text>
              {fase.desenvolvimento_esperado.map((item, idx) => (
                <Text key={idx} style={styles.listaItem}>
                  ✓ {item}
                </Text>
              ))}
            </View>
          )}

          {/* Cuidados essenciais */}
          {fase.cuidados_essenciais && (
            <View style={styles.secao}>
              <Text style={styles.secaoTitulo}>⭐ Cuidados Essenciais</Text>
              {fase.cuidados_essenciais.map((item, idx) => (
                <Text key={idx} style={[styles.listaItem, styles.listaItemDestaque]}>
                  • {item}
                </Text>
              ))}
            </View>
          )}
        </View>
      )}
    </View>
  );
}

// ============================================
// ITEM DE RISCO
// ============================================

function RiscoItem({ risco }) {
  const [expandido, setExpandido] = useState(false);

  return (
    <View style={[styles.riscoItem, { borderLeftColor: risco.cor }]}>
      <TouchableOpacity
        style={styles.riscoHeader}
        onPress={() => setExpandido(!expandido)}
        activeOpacity={0.7}
      >
        <View style={styles.riscoHeaderLeft}>
          <Text style={styles.riscoIcon}>{risco.icone}</Text>
          <View style={styles.riscoInfo}>
            <Text style={styles.riscoTipo}>{risco.tipo}</Text>
            <View style={[styles.nivelBadge, { backgroundColor: risco.cor }]}>
              <Text style={styles.nivelText}>{risco.nivel}</Text>
            </View>
          </View>
        </View>
        <Text style={styles.riscoSeta}>{expandido ? '▲' : '▼'}</Text>
      </TouchableOpacity>

      {expandido && (
        <View style={styles.riscoConteudo}>
          <Text style={styles.riscoDescricao}>{risco.descricao}</Text>
          <Text style={styles.prevencoesTitulo}>🛡️ Como Prevenir:</Text>
          {risco.prevencoes.map((prev, idx) => (
            <Text key={idx} style={styles.prevencaoItem}>
              • {prev}
            </Text>
          ))}
        </View>
      )}
    </View>
  );
}

// ============================================
// CARD DE CHECKLIST
// ============================================

function ChecklistCard({ checklist, aberto, onToggle }) {
  return (
    <View style={styles.checklistCard}>
      <TouchableOpacity
        style={styles.checklistHeader}
        onPress={onToggle}
        activeOpacity={0.7}
      >
        <View style={styles.checklistHeaderLeft}>
          <Text style={styles.checklistIcon}>{checklist.icone}</Text>
          <Text style={styles.checklistNome}>{checklist.nome}</Text>
        </View>
        <Text style={styles.checklistSeta}>{aberto ? '▲' : '▼'}</Text>
      </TouchableOpacity>

      {aberto && (
        <View style={styles.checklistConteudo}>
          {checklist.categorias ? (
            // Checklist com categorias (Bolsa Maternidade)
            checklist.categorias.map((cat, idx) => (
              <View key={idx} style={styles.checklistCategoria}>
                <Text style={styles.checklistCategoriaTitulo}>{cat.categoria}</Text>
                {cat.itens.map((item, itemIdx) => (
                  <Text key={itemIdx} style={styles.checklistItem}>
                    ☐ {item}
                  </Text>
                ))}
              </View>
            ))
          ) : (
            // Checklist simples (Quarto Bebê)
            checklist.itens.map((item, idx) => (
              <View key={idx} style={styles.checklistItemContainer}>
                <Text style={[
                  styles.checklistItem,
                  item.critico && styles.checklistItemCritico
                ]}>
                  {item.critico ? '⚠️' : '☐'} {item.item}
                </Text>
                {item.detalhes && (
                  <Text style={styles.checklistDetalhes}>{item.detalhes}</Text>
                )}
              </View>
            ))
          )}
        </View>
      )}
    </View>
  );
}

// ============================================
// ESTILOS
// ============================================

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
  },
  backButton: {
    padding: 8,
  },
  backButtonText: {
    fontSize: 16,
    color: '#1976D2',
    fontWeight: '600',
  },
  headerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIcon: {
    fontSize: 28,
    marginRight: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  placeholder: {
    width: 60,
  },
  scrollView: {
    flex: 1,
  },
  
  // Cards
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginTop: 16,
    elevation: 2,
  },
  cardIntro: {
    backgroundColor: '#FFF9E6',
    borderLeftWidth: 4,
    borderLeftColor: '#FFC107',
  },
  introTexto: {
    fontSize: 15,
    color: '#555',
    lineHeight: 22,
    textAlign: 'center',
  },
  
  // Alerta
  alertaImportante: {
    flexDirection: 'row',
    backgroundColor: '#E3F2FD',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginTop: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
  },
  alertaIcon: {
    fontSize: 28,
    marginRight: 12,
  },
  alertaTexto: {
    flex: 1,
  },
  alertaTitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1565C0',
    marginBottom: 4,
  },
  alertaDescricao: {
    fontSize: 14,
    color: '#0D47A1',
    lineHeight: 20,
  },
  
  // Section Title
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginHorizontal: 16,
    marginTop: 24,
    marginBottom: 12,
  },
  
  // Fase Card
  faseCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginHorizontal: 16,
    marginBottom: 12,
    elevation: 2,
    borderLeftWidth: 4,
  },
  faseHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  faseHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  faseIcon: {
    fontSize: 32,
    marginRight: 12,
  },
  faseNome: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#333',
  },
  fasePeriodo: {
    fontSize: 13,
    color: '#666',
    marginTop: 2,
  },
  faseSeta: {
    fontSize: 16,
    color: '#666',
  },
  faseConteudo: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  
  // Seções
  secao: {
    marginBottom: 20,
  },
  secaoTitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1976D2',
    marginBottom: 8,
  },
  secaoTexto: {
    fontSize: 14,
    color: '#555',
    lineHeight: 22,
  },
  subSecaoTitulo: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 12,
    marginBottom: 6,
  },
  
  // Listas
  listaItem: {
    fontSize: 14,
    color: '#555',
    lineHeight: 22,
    marginBottom: 4,
  },
  listaItemSucesso: {
    color: '#2E7D32',
  },
  listaItemAlerta: {
    color: '#D32F2F',
    fontWeight: '600',
  },
  listaItemDestaque: {
    fontWeight: '600',
    color: '#1976D2',
  },
  
  // Seção Alerta
  secaoAlerta: {
    backgroundColor: '#FFEBEE',
    padding: 12,
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#F44336',
  },
  alertaSubtitulo: {
    fontSize: 13,
    color: '#C62828',
    marginBottom: 8,
    fontStyle: 'italic',
  },
  
  // Seção Dica
  secaoDica: {
    backgroundColor: '#E8F5E9',
    padding: 12,
    borderRadius: 8,
  },
  
  // Risco Item
  riscoItem: {
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    marginBottom: 12,
    borderLeftWidth: 3,
  },
  riscoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
  },
  riscoHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  riscoIcon: {
    fontSize: 24,
    marginRight: 10,
  },
  riscoInfo: {
    flex: 1,
  },
  riscoTipo: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  nivelBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  nivelText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#fff',
  },
  riscoSeta: {
    fontSize: 14,
    color: '#666',
  },
  riscoConteudo: {
    paddingHorizontal: 12,
    paddingBottom: 12,
  },
  riscoDescricao: {
    fontSize: 13,
    color: '#555',
    lineHeight: 20,
    marginBottom: 12,
  },
  prevencoesTitulo: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 6,
  },
  prevencaoItem: {
    fontSize: 13,
    color: '#555',
    lineHeight: 20,
    marginBottom: 3,
  },
  
  // Checklist Card
  checklistCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginHorizontal: 16,
    marginBottom: 12,
    elevation: 2,
  },
  checklistHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  checklistHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  checklistIcon: {
    fontSize: 28,
    marginRight: 12,
  },
  checklistNome: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#333',
  },
  checklistSeta: {
    fontSize: 16,
    color: '#666',
  },
  checklistConteudo: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  checklistCategoria: {
    marginBottom: 16,
  },
  checklistCategoriaTitulo: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1976D2',
    marginBottom: 8,
  },
  checklistItem: {
    fontSize: 14,
    color: '#555',
    lineHeight: 22,
    marginBottom: 4,
  },
  checklistItemContainer: {
    marginBottom: 12,
  },
  checklistItemCritico: {
    fontWeight: '600',
    color: '#D32F2F',
  },
  checklistDetalhes: {
    fontSize: 12,
    color: '#888',
    marginLeft: 20,
    marginTop: 2,
    fontStyle: 'italic',
  },
  
  // Emergência
  cardEmergencia: {
    backgroundColor: '#FFEBEE',
    borderLeftWidth: 4,
    borderLeftColor: '#F44336',
  },
  emergenciaTitulo: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#C62828',
    textAlign: 'center',
    marginBottom: 12,
  },
  emergenciaNumero: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#D32F2F',
    textAlign: 'center',
    marginVertical: 4,
  },
  emergenciaTexto: {
    fontSize: 13,
    color: '#B71C1C',
    textAlign: 'center',
    marginTop: 12,
    fontStyle: 'italic',
  },
  
  // Espaço final
  espacoFinal: {
    height: 40,
  },
});
