/**
 * MobilidadeSeguraScreen.js
 * Tela de Mobilidade Segura (DRV, bikes, trânsito)
 * Vigilaro Care V5
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  DISPOSITIVOS_RETENCAO,
  MOBILIDADE_ATIVA,
  SEGURANCA_PEDESTRE,
  SEGURANCA_MOTO,
  getDispositivoPorIdade
} from '../data/mobilidade_data';

const { width } = Dimensions.get('window');

export default function MobilidadeSeguraScreen({ navigation }) {
  const [tabAtiva, setTabAtiva] = useState('drv'); // drv, ativa, pedestre, moto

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
        <Text style={styles.headerTitle}>Mobilidade Segura</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity
          style={[styles.tab, tabAtiva === 'drv' && styles.tabAtiva]}
          onPress={() => setTabAtiva('drv')}
        >
          <Text style={[styles.tabText, tabAtiva === 'drv' && styles.tabTextAtiva]}>
            🚗 DRV
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, tabAtiva === 'ativa' && styles.tabAtiva]}
          onPress={() => setTabAtiva('ativa')}
        >
          <Text style={[styles.tabText, tabAtiva === 'ativa' && styles.tabTextAtiva]}>
            🚴 Bikes
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, tabAtiva === 'pedestre' && styles.tabAtiva]}
          onPress={() => setTabAtiva('pedestre')}
        >
          <Text style={[styles.tabText, tabAtiva === 'pedestre' && styles.tabTextAtiva]}>
            🚸 Pedestre
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, tabAtiva === 'moto' && styles.tabAtiva]}
          onPress={() => setTabAtiva('moto')}
        >
          <Text style={[styles.tabText, tabAtiva === 'moto' && styles.tabTextAtiva]}>
            🏍️ Moto
          </Text>
        </TouchableOpacity>
      </View>

      {/* Conteúdo */}
      <ScrollView style={styles.scrollView}>
        {tabAtiva === 'drv' && <ConteudoDRV />}
        {tabAtiva === 'ativa' && <ConteudoAtiva />}
        {tabAtiva === 'pedestre' && <ConteudoPedestre />}
        {tabAtiva === 'moto' && <ConteudoMoto />}
      </ScrollView>
    </SafeAreaView>
  );
}

// ============================================
// CONTEÚDO: DISPOSITIVOS DE RETENÇÃO (DRV)
// ============================================

function ConteudoDRV() {
  const [dispositivoExpandido, setDispositivoExpandido] = useState(null);

  return (
    <View style={styles.conteudo}>
      {/* Alerta importante */}
      <View style={styles.alertaImportante}>
        <Text style={styles.alertaIcon}>⚠️</Text>
        <View style={styles.alertaTexto}>
          <Text style={styles.alertaTitulo}>OBRIGATÓRIO POR LEI</Text>
          <Text style={styles.alertaDescricao}>
            O uso correto de DRV reduz em até 71% o risco de morte em acidentes.{'\n'}
            Multa: Gravíssima + 7 pontos na CNH
          </Text>
        </View>
      </View>

      {/* Calculadora rápida */}
      <View style={styles.card}>
        <Text style={styles.cardTitulo}>📊 Qual dispositivo meu filho precisa?</Text>
        <Text style={styles.cardSubtitulo}>
          Selecione a idade para ver o dispositivo recomendado:
        </Text>
        
        <View style={styles.idadeBotoesContainer}>
          {[
            { idade: 0, label: '0-1 ano' },
            { idade: 2, label: '1-4 anos' },
            { idade: 5, label: '4-10 anos' }
          ].map((item) => (
            <TouchableOpacity
              key={item.idade}
              style={styles.idadeBotao}
              onPress={() => {
                const dispositivo = getDispositivoPorIdade(item.idade);
                if (dispositivo) {
                  setDispositivoExpandido(dispositivo.id);
                }
              }}
            >
              <Text style={styles.idadeBotaoText}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Lista de dispositivos */}
      {DISPOSITIVOS_RETENCAO.map((dispositivo) => (
        <DispositivoCard
          key={dispositivo.id}
          dispositivo={dispositivo}
          expandido={dispositivoExpandido === dispositivo.id}
          onToggle={() => setDispositivoExpandido(
            dispositivoExpandido === dispositivo.id ? null : dispositivo.id
          )}
        />
      ))}

      {/* Dica final */}
      <View style={[styles.card, styles.cardDica]}>
        <Text style={styles.dicaIcon}>💡</Text>
        <Text style={styles.dicaTitulo}>Dica Importante</Text>
        <Text style={styles.dicaTexto}>
          • Sempre verificar selo do Inmetro{'\n'}
          • Seguir RIGOROSAMENTE instruções do fabricante{'\n'}
          • Substituir após qualquer acidente{'\n'}
          • Não usar dispositivos de segunda mão sem conhecer histórico{'\n'}
          • Crianças no banco traseiro até 10 anos
        </Text>
      </View>
    </View>
  );
}

function DispositivoCard({ dispositivo, expandido, onToggle }) {
  return (
    <View style={[styles.dispositivoCard, { borderLeftColor: dispositivo.cor }]}>
      <TouchableOpacity
        style={styles.dispositivoHeader}
        onPress={onToggle}
        activeOpacity={0.7}
      >
        <View style={styles.dispositivoHeaderLeft}>
          <Text style={styles.dispositivoIcon}>{dispositivo.icone}</Text>
          <View>
            <Text style={styles.dispositivoNome}>{dispositivo.nome}</Text>
            <Text style={styles.dispositivoIdade}>
              {dispositivo.idadeMin}-{dispositivo.idadeMax} anos • {dispositivo.pesoMin}-{dispositivo.pesoMax} kg
            </Text>
          </View>
        </View>
        <Text style={styles.dispositivoSeta}>{expandido ? '▲' : '▼'}</Text>
      </TouchableOpacity>

      {expandido && (
        <View style={styles.dispositivoConteudo}>
          {/* Descrição */}
          <Text style={styles.dispositivoDescricao}>{dispositivo.descricao}</Text>

          {/* Posição */}
          <View style={styles.secao}>
            <Text style={styles.secaoTitulo}>📍 Posição no Veículo</Text>
            <Text style={styles.secaoTexto}>
              <Text style={styles.textoDestaque}>{dispositivo.posicao}</Text>{'\n'}
              Local: {dispositivo.localizacao}
            </Text>
          </View>

          {/* Como instalar */}
          <View style={styles.secao}>
            <Text style={styles.secaoTitulo}>🔧 Como Instalar</Text>
            {dispositivo.comoInstalar.map((item, index) => (
              <Text key={index} style={styles.listaItem}>
                • {item}
              </Text>
            ))}
          </View>

          {/* Como usar */}
          <View style={styles.secao}>
            <Text style={styles.secaoTitulo}>👶 Como Usar</Text>
            {dispositivo.comoUsar.map((item, index) => (
              <Text key={index} style={styles.listaItem}>
                • {item}
              </Text>
            ))}
          </View>

          {/* Erros comuns */}
          <View style={[styles.secao, styles.secaoAviso]}>
            <Text style={styles.secaoTitulo}>❌ Erros Comuns (EVITE!)</Text>
            {dispositivo.errosComuns.map((item, index) => (
              <Text key={index} style={[styles.listaItem, styles.listaItemAviso]}>
                • {item}
              </Text>
            ))}
          </View>

          {/* Legislação */}
          <View style={[styles.secao, styles.secaoLegislacao]}>
            <Text style={styles.legislacaoTitulo}>⚖️ Legislação</Text>
            <Text style={styles.legislacaoTexto}>{dispositivo.legislacao}</Text>
            <Text style={styles.multaTexto}>Multa: {dispositivo.multa}</Text>
          </View>
        </View>
      )}
    </View>
  );
}

// ============================================
// CONTEÚDO: MOBILIDADE ATIVA
// ============================================

function ConteudoAtiva() {
  return (
    <View style={styles.conteudo}>
      {/* Introdução */}
      <View style={styles.card}>
        <Text style={styles.cardTitulo}>🚴 O que é Mobilidade Ativa?</Text>
        <Text style={styles.cardTexto}>{MOBILIDADE_ATIVA.definicao}</Text>
        
        <Text style={styles.subtitulo}>Benefícios:</Text>
        {MOBILIDADE_ATIVA.beneficios.map((beneficio, index) => (
          <Text key={index} style={styles.beneficioItem}>
            ✓ {beneficio}
          </Text>
        ))}
      </View>

      {/* Idade de autonomia */}
      <View style={[styles.card, styles.cardDestaque]}>
        <Text style={styles.destaqueIcon}>⚠️</Text>
        <Text style={styles.destaqueTitulo}>Idade de Autonomia</Text>
        <Text style={styles.destaqueTexto}>
          Crianças só devem transitar desacompanhadas a partir dos{' '}
          <Text style={styles.textoDestaque}>{MOBILIDADE_ATIVA.idadeAutonomia.idade} anos</Text>
        </Text>
        <Text style={styles.destaqueSubtitulo}>Por quê?</Text>
        {MOBILIDADE_ATIVA.idadeAutonomia.habilidadesNecessarias.map((hab, index) => (
          <Text key={index} style={styles.listaItem}>
            • {hab}
          </Text>
        ))}
      </View>

      {/* Tipos de mobilidade */}
      {MOBILIDADE_ATIVA.tipos.map((tipo, index) => (
        <TipoMobilidadeCard key={index} tipo={tipo} />
      ))}
    </View>
  );
}

function TipoMobilidadeCard({ tipo }) {
  const [expandido, setExpandido] = useState(false);

  return (
    <View style={styles.tipoCard}>
      <TouchableOpacity
        style={styles.tipoHeader}
        onPress={() => setExpandido(!expandido)}
        activeOpacity={0.7}
      >
        <View style={styles.tipoHeaderLeft}>
          <Text style={styles.tipoIcon}>{tipo.icone}</Text>
          <View>
            <Text style={styles.tipoNome}>{tipo.tipo}</Text>
            <Text style={styles.tipoIdade}>Idade mínima: {tipo.idadeMinima} anos</Text>
          </View>
        </View>
        <Text style={styles.tipoSeta}>{expandido ? '▲' : '▼'}</Text>
      </TouchableOpacity>

      {expandido && (
        <View style={styles.tipoConteudo}>
          {/* Equipamentos */}
          <View style={styles.secao}>
            <Text style={styles.secaoTitulo}>🛡️ Equipamentos Necessários</Text>
            {tipo.equipamentos.map((item, index) => (
              <Text key={index} style={styles.listaItem}>
                • {item}
              </Text>
            ))}
          </View>

          {/* Locais apropriados */}
          <View style={styles.secao}>
            <Text style={styles.secaoTitulo}>✅ Locais Apropriados</Text>
            {tipo.locaisApropriados.map((item, index) => (
              <Text key={index} style={[styles.listaItem, styles.listaItemSucesso]}>
                ✓ {item}
              </Text>
            ))}
          </View>

          {/* Locais a evitar */}
          {tipo.locaisEvitar && (
            <View style={styles.secao}>
              <Text style={styles.secaoTitulo}>❌ Locais a Evitar</Text>
              {tipo.locaisEvitar.map((item, index) => (
                <Text key={index} style={[styles.listaItem, styles.listaItemAviso]}>
                  ✗ {item}
                </Text>
              ))}
            </View>
          )}

          {/* Regras de segurança */}
          <View style={styles.secao}>
            <Text style={styles.secaoTitulo}>⚠️ Regras de Segurança</Text>
            {tipo.regrasSeguranca.map((item, index) => (
              <Text key={index} style={styles.listaItem}>
                • {item}
              </Text>
            ))}
          </View>

          {/* Manutenção */}
          {tipo.manutencao && (
            <View style={styles.secao}>
              <Text style={styles.secaoTitulo}>🔧 Manutenção</Text>
              {tipo.manutencao.map((item, index) => (
                <Text key={index} style={styles.listaItem}>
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
// CONTEÚDO: SEGURANÇA COMO PEDESTRE
// ============================================

function ConteudoPedestre() {
  return (
    <View style={styles.conteudo}>
      {/* Idade de autonomia */}
      <View style={[styles.card, styles.cardDestaque]}>
        <Text style={styles.destaqueIcon}>🚸</Text>
        <Text style={styles.destaqueTitulo}>Autonomia de Mobilidade</Text>
        <Text style={styles.destaqueTexto}>
          Crianças podem andar sozinhas na rua a partir dos{' '}
          <Text style={styles.textoDestaque}>{SEGURANCA_PEDESTRE.idadeAutonomia} anos</Text>
        </Text>
      </View>

      {/* Regras gerais */}
      <View style={styles.card}>
        <Text style={styles.cardTitulo}>📋 Regras Gerais de Segurança</Text>
        {SEGURANCA_PEDESTRE.regrasGerais.map((regra, index) => (
          <Text key={index} style={styles.listaItem}>
            • {regra}
          </Text>
        ))}
      </View>

      {/* Sinalização */}
      <View style={styles.card}>
        <Text style={styles.cardTitulo}>🚦 Entendendo a Sinalização</Text>
        {SEGURANCA_PEDESTRE.sinalizacaoVial.map((sinal, index) => (
          <View key={index} style={styles.sinalizacaoItem}>
            <Text style={styles.sinalizacaoSinal}>{sinal.sinal}</Text>
            <Text style={styles.sinalizacaoAcao}>{sinal.acao}</Text>
          </View>
        ))}
      </View>

      {/* Fatores de risco */}
      <View style={[styles.card, styles.cardAviso]}>
        <Text style={styles.cardTitulo}>⚠️ Fatores de Risco</Text>
        <Text style={styles.cardSubtitulo}>Evite vias com:</Text>
        {SEGURANCA_PEDESTRE.fatoresRisco.map((fator, index) => (
          <Text key={index} style={[styles.listaItem, styles.listaItemAviso]}>
            • {fator}
          </Text>
        ))}
      </View>

      {/* Dicas para noite */}
      <View style={styles.card}>
        <Text style={styles.cardTitulo}>🌙 Segurança à Noite</Text>
        {SEGURANCA_PEDESTRE.dicas_seguranca_noite.map((dica, index) => (
          <Text key={index} style={styles.listaItem}>
            • {dica}
          </Text>
        ))}
      </View>

      {/* Crianças específicas */}
      <View style={[styles.card, styles.cardDestaque]}>
        <Text style={styles.cardTitulo}>👶 Cuidados com Crianças</Text>
        {SEGURANCA_PEDESTRE.criancas_especificas.map((cuidado, index) => (
          <Text key={index} style={styles.listaItem}>
            • {cuidado}
          </Text>
        ))}
      </View>
    </View>
  );
}

// ============================================
// CONTEÚDO: SEGURANÇA EM MOTOCICLETAS
// ============================================

function ConteudoMoto() {
  return (
    <View style={styles.conteudo}>
      {/* Idade mínima */}
      <View style={[styles.card, styles.cardDestaque]}>
        <Text style={styles.destaqueIcon}>🏍️</Text>
        <Text style={styles.destaqueTitulo}>Idade Mínima</Text>
        <Text style={styles.destaqueTexto}>
          Crianças podem ser passageiras em motos a partir dos{' '}
          <Text style={styles.textoDestaque}>{SEGURANCA_MOTO.idadeMinimaPassageiro} anos</Text>
        </Text>
      </View>

      {/* Equipamentos obrigatórios */}
      {SEGURANCA_MOTO.equipamentos_obrigatorios.map((equip, index) => (
        <View key={index} style={styles.card}>
          <Text style={styles.cardTitulo}>🛡️ {equip.item}</Text>
          {equip.requisitos && equip.requisitos.map((req, idx) => (
            <Text key={idx} style={styles.listaItem}>
              • {req}
            </Text>
          ))}
          {equip.recomendacoes && equip.recomendacoes.map((rec, idx) => (
            <Text key={idx} style={styles.listaItem}>
              • {rec}
            </Text>
          ))}
        </View>
      ))}

      {/* Regras para passageiro */}
      <View style={styles.card}>
        <Text style={styles.cardTitulo}>👤 Regras para Passageiro</Text>
        {SEGURANCA_MOTO.regras_passageiro.map((regra, index) => (
          <Text key={index} style={styles.listaItem}>
            • {regra}
          </Text>
        ))}
      </View>

      {/* Regras para piloto */}
      <View style={styles.card}>
        <Text style={styles.cardTitulo}>🏍️ Regras para Piloto</Text>
        {SEGURANCA_MOTO.regras_piloto.map((regra, index) => (
          <Text key={index} style={styles.listaItem}>
            • {regra}
          </Text>
        ))}
      </View>

      {/* Riscos específicos */}
      <View style={[styles.card, styles.cardAviso]}>
        <Text style={styles.cardTitulo}>⚠️ Riscos Específicos das Motos</Text>
        {SEGURANCA_MOTO.riscos_especificos.map((risco, index) => (
          <Text key={index} style={[styles.listaItem, styles.listaItemAviso]}>
            • {risco}
          </Text>
        ))}
      </View>

      {/* Emergência */}
      <View style={[styles.card, styles.cardEmergencia]}>
        <Text style={styles.emergenciaTitulo}>🚨 Em caso de acidente</Text>
        <Text style={styles.emergenciaNumero}>SAMU: 192</Text>
        <Text style={styles.emergenciaNumero}>Bombeiros: 193</Text>
        <Text style={styles.emergenciaNumero}>PRF: 191</Text>
      </View>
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
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  placeholder: {
    width: 60,
  },
  tabsContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },
  tabAtiva: {
    borderBottomColor: '#1976D2',
  },
  tabText: {
    fontSize: 13,
    color: '#666',
    fontWeight: '500',
  },
  tabTextAtiva: {
    color: '#1976D2',
    fontWeight: 'bold',
  },
  scrollView: {
    flex: 1,
  },
  conteudo: {
    padding: 16,
  },
  
  // Alertas e Cards
  alertaImportante: {
    flexDirection: 'row',
    backgroundColor: '#FFEBEE',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#F44336',
  },
  alertaIcon: {
    fontSize: 32,
    marginRight: 12,
  },
  alertaTexto: {
    flex: 1,
  },
  alertaTitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#C62828',
    marginBottom: 4,
  },
  alertaDescricao: {
    fontSize: 14,
    color: '#B71C1C',
    lineHeight: 20,
  },
  
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
  },
  cardTitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  cardSubtitulo: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  cardTexto: {
    fontSize: 14,
    color: '#555',
    lineHeight: 22,
    marginBottom: 12,
  },
  
  // Dispositivos
  dispositivoCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 16,
    elevation: 2,
    borderLeftWidth: 4,
  },
  dispositivoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  dispositivoHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  dispositivoIcon: {
    fontSize: 32,
    marginRight: 12,
  },
  dispositivoNome: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  dispositivoIdade: {
    fontSize: 13,
    color: '#666',
    marginTop: 2,
  },
  dispositivoSeta: {
    fontSize: 16,
    color: '#666',
  },
  dispositivoConteudo: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  dispositivoDescricao: {
    fontSize: 14,
    color: '#555',
    lineHeight: 22,
    marginBottom: 16,
  },
  
  // Seções
  secao: {
    marginBottom: 16,
  },
  secaoTitulo: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1976D2',
    marginBottom: 8,
  },
  secaoTexto: {
    fontSize: 14,
    color: '#555',
    lineHeight: 20,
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
  listaItemAviso: {
    color: '#D32F2F',
  },
  
  // Destaques
  textoDestaque: {
    fontWeight: 'bold',
    color: '#1976D2',
  },
  
  // Cards especiais
  cardDestaque: {
    backgroundColor: '#E3F2FD',
    borderLeftWidth: 4,
    borderLeftColor: '#1976D2',
  },
  cardAviso: {
    backgroundColor: '#FFF3E0',
    borderLeftWidth: 4,
    borderLeftColor: '#FF9800',
  },
  cardEmergencia: {
    backgroundColor: '#FFEBEE',
    borderLeftWidth: 4,
    borderLeftColor: '#F44336',
  },
  cardDica: {
    backgroundColor: '#FFF9C4',
    borderLeftWidth: 4,
    borderLeftColor: '#FBC02D',
  },
  
  destaqueIcon: {
    fontSize: 40,
    textAlign: 'center',
    marginBottom: 8,
  },
  destaqueTitulo: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1565C0',
    textAlign: 'center',
    marginBottom: 8,
  },
  destaqueTexto: {
    fontSize: 14,
    color: '#01579B',
    lineHeight: 22,
    textAlign: 'center',
    marginBottom: 12,
  },
  destaqueSubtitulo: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1976D2',
    marginTop: 8,
    marginBottom: 4,
  },
  
  // Emergência
  emergenciaTitulo: {
    fontSize: 16,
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
  
  // Outros
  subtitulo: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 12,
    marginBottom: 8,
  },
  beneficioItem: {
    fontSize: 14,
    color: '#2E7D32',
    marginLeft: 8,
    marginBottom: 4,
  },
  
  idadeBotoesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 12,
  },
  idadeBotao: {
    backgroundColor: '#1976D2',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  idadeBotaoText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },
  
  tipoCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 16,
    elevation: 2,
  },
  tipoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  tipoHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  tipoIcon: {
    fontSize: 32,
    marginRight: 12,
  },
  tipoNome: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  tipoIdade: {
    fontSize: 13,
    color: '#666',
    marginTop: 2,
  },
  tipoSeta: {
    fontSize: 16,
    color: '#666',
  },
  tipoConteudo: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  
  sinalizacaoItem: {
    marginBottom: 12,
    padding: 12,
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
  },
  sinalizacaoSinal: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  sinalizacaoAcao: {
    fontSize: 13,
    color: '#555',
  },
  
  secaoAviso: {
    backgroundColor: '#FFEBEE',
    padding: 12,
    borderRadius: 8,
  },
  secaoLegislacao: {
    backgroundColor: '#E8EAF6',
    padding: 12,
    borderRadius: 8,
  },
  legislacaoTitulo: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#3F51B5',
    marginBottom: 4,
  },
  legislacaoTexto: {
    fontSize: 13,
    color: '#5C6BC0',
    marginBottom: 4,
  },
  multaTexto: {
    fontSize: 13,
    color: '#D32F2F',
    fontWeight: 'bold',
  },
  
  dicaIcon: {
    fontSize: 32,
    textAlign: 'center',
    marginBottom: 8,
  },
  dicaTitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#F57F17',
    textAlign: 'center',
    marginBottom: 8,
  },
  dicaTexto: {
    fontSize: 14,
    color: '#F57F17',
    lineHeight: 22,
  },
});
