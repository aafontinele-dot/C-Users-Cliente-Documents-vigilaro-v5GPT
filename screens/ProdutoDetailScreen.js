import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Linking } from 'react-native';
import { useTheme } from '../utils/ThemeContext';
import CustomIcon from '../components/CustomIcon';

export default function ProdutoDetailScreen({ route, navigation }) {
  const { theme } = useTheme();
  const { produto } = route.params;

  const callEmergency = () => {
    Linking.openURL('tel:08007226001'); // Centro de Intoxicação
  };

  const callSAMU = () => {
    Linking.openURL('tel:192');
  };

  const getNivelPerigo = (nivel) => {
    const niveis = {
      'Muito Alto': { cor: '#D32F2F', emoji: '??', texto: 'ALTAMENTE PERIGOSO' },
      'Alto': { cor: '#F44336', emoji: '??', texto: 'PERIGOSO' },
      'Médio': { cor: '#FF9800', emoji: '??', texto: 'CUIDADO' },
      'Baixo': { cor: '#4CAF50', emoji: '??', texto: 'BAIXO RISCO' },
    };
    return niveis[nivel] || niveis['Médio'];
  };

  const nivelInfo = getNivelPerigo(produto.nivelPerigo);

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Header com Nome e Categoria */}
      <View style={[styles.header, { backgroundColor: nivelInfo.cor }]}>
        <Text style={styles.produtoEmoji}>{produto.emoji}</Text>
        <Text style={styles.produtoNome}>{produto.nome}</Text>
        <View style={styles.categoriaContainer}>
          <Text style={styles.categoriaText}>{produto.categoria}</Text>
        </View>
        
        <View style={styles.nivelBadge}>
          <Text style={styles.nivelEmoji}>{nivelInfo.emoji}</Text>
          <Text style={styles.nivelTexto}>{nivelInfo.texto}</Text>
        </View>
      </View>

      {/* Botões de Emergência */}
      <View style={styles.emergencyContainer}>
        <TouchableOpacity 
          style={[styles.emergencyButton, { backgroundColor: '#F44336' }]} 
          onPress={callEmergency}
        >
          <Text style={styles.emergencyIcon}>??</Text>
          <View style={styles.emergencyTextContainer}>
            <Text style={styles.emergencyTitle}>INTOXICAÇÃO</Text>
            <Text style={styles.emergencySubtitle}>0800 722 6001</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.emergencyButton, { backgroundColor: '#D32F2F' }]} 
          onPress={callSAMU}
        >
          <CustomIcon name="primeiros-socorros" size={48} color="#F44336" />
          <View style={styles.emergencyTextContainer}>
            <Text style={styles.emergencyTitle}>SAMU</Text>
            <Text style={styles.emergencySubtitle}>192</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Descrição */}
      <View style={[styles.section, { backgroundColor: theme.cardBackground }]}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          ?? Sobre o Produto
        </Text>
        <Text style={[styles.descriptionText, { color: theme.text }]}>
          {produto.descricao}
        </Text>
      </View>

      {/* Perigos Principais */}
      <View style={styles.dangerSection}>
        <Text style={styles.dangerTitle}>
          ?? Perigos Principais
        </Text>
        {produto.perigoPrincipal.map((perigo, index) => (
          <View key={index} style={styles.dangerItem}>
            <Text style={styles.dangerIcon}>??</Text>
            <Text style={styles.dangerText}>{perigo}</Text>
          </View>
        ))}
      </View>

      {/* Componentes Tóxicos */}
      {produto.componentesToxicos && (
        <View style={[styles.section, { backgroundColor: theme.cardBackground }]}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            ?? Componentes Tóxicos
          </Text>
          <View style={styles.tagContainer}>
            {produto.componentesToxicos.map((componente, index) => (
              <View key={index} style={styles.tag}>
                <Text style={styles.tagText}>{componente}</Text>
              </View>
            ))}
          </View>
        </View>
      )}

      {/* Vias de Intoxicação */}
      <View style={[styles.section, { backgroundColor: theme.cardBackground }]}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          ?? Como Ocorre a Intoxicação
        </Text>
        {produto.viasIntoxicacao.map((via, index) => (
          <View key={index} style={styles.viaItem}>
            <Text style={styles.viaIcon}>
              {via.includes('Ingestão') ? '??' : 
               via.includes('Inalação') ? '??' : 
               via.includes('Contato') ? '??' : '??'}
            </Text>
            <Text style={[styles.viaText, { color: theme.text }]}>{via}</Text>
          </View>
        ))}
      </View>

      {/* Sintomas de Intoxicação */}
      <View style={styles.sintomasSection}>
        <Text style={styles.sintomasTitle}>
          ?? Sintomas de Intoxicação
        </Text>
        
        {produto.sintomas.imediatos && (
          <>
            <Text style={styles.sintomasSubtitle}>Sintomas Imediatos:</Text>
            {produto.sintomas.imediatos.map((sintoma, index) => (
              <View key={index} style={styles.sintomaItem}>
                <Text style={styles.sintomaIcon}>•</Text>
                <Text style={styles.sintomaText}>{sintoma}</Text>
              </View>
            ))}
          </>
        )}

        {produto.sintomas.graves && (
          <>
            <Text style={[styles.sintomasSubtitle, { marginTop: 12, color: '#D32F2F' }]}>
              ?? Sintomas Graves:
            </Text>
            {produto.sintomas.graves.map((sintoma, index) => (
              <View key={index} style={styles.sintomaItem}>
                <Text style={[styles.sintomaIcon, { color: '#D32F2F' }]}>••</Text>
                <Text style={[styles.sintomaText, { fontWeight: 'bold' }]}>{sintoma}</Text>
              </View>
            ))}
          </>
        )}
      </View>

      {/* Primeiros Socorros */}
      <View style={[styles.section, { backgroundColor: theme.cardBackground }]}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          ?? Primeiros Socorros
        </Text>
        
        <View style={styles.primeirosSocorrosContainer}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <CustomIcon name="check" size={20} />
            <Text style={styles.doTitle}> O QUE FAZER:</Text>
          </View>
          {produto.primeirosSocorros.fazer.map((item, index) => (
            <View key={index} style={styles.actionItem}>
              <Text style={styles.actionNumber}>{index + 1}</Text>
              <Text style={[styles.actionText, { color: theme.text }]}>{item}</Text>
            </View>
          ))}

          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <CustomIcon name="fechar" size={20} />
            <Text style={styles.dontTitle}> NUNCA FAÇA:</Text>
          </View>
          {produto.primeirosSocorros.naoFazer.map((item, index) => (
            <View key={index} style={styles.actionItem}>
              <Text style={styles.actionIcon}>?</Text>
              <Text style={[styles.actionText, { color: theme.text }]}>{item}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Armazenamento Seguro */}
      <View style={styles.armazenamentoSection}>
        <Text style={styles.armazenamentoTitle}>
          ?? Armazenamento Seguro
        </Text>
        {produto.armazenamentoSeguro.map((dica, index) => (
          <View key={index} style={styles.armazenamentoItem}>
            <Text style={styles.armazenamentoIcon}>?</Text>
            <Text style={styles.armazenamentoText}>{dica}</Text>
          </View>
        ))}
      </View>

      {/* Prevenção de Acidentes */}
      <View style={styles.prevencaoSection}>
        <Text style={styles.prevencaoTitle}>
          ??? Prevenção de Acidentes
        </Text>
        {produto.prevencao.map((medida, index) => (
          <View key={index} style={styles.prevencaoItem}>
            <Text style={styles.prevencaoIcon}>?</Text>
            <Text style={styles.prevencaoText}>{medida}</Text>
          </View>
        ))}
      </View>

      {/* Alternativas Mais Seguras */}
      {produto.alternativasSeguras && (
        <View style={styles.alternativasSection}>
          <Text style={styles.alternativasTitle}>
            ?? Alternativas Mais Seguras
          </Text>
          <Text style={styles.alternativasSubtitle}>
            Considere substituir por produtos menos tóxicos:
          </Text>
          {produto.alternativasSeguras.map((alt, index) => (
            <View key={index} style={styles.alternativaItem}>
              <Text style={styles.alternativaEmoji}>?</Text>
              <Text style={styles.alternativaText}>{alt}</Text>
            </View>
          ))}
        </View>
      )}

      {/* Como Descartar */}
      {produto.descarte && (
        <View style={[styles.section, { backgroundColor: theme.cardBackground }]}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            ?? Descarte Correto
          </Text>
          <Text style={[styles.descarteText, { color: theme.text }]}>
            {produto.descarte}
          </Text>
        </View>
      )}

      {/* Aviso Legal */}
      <View style={styles.avisoLegalSection}>
        <Text style={styles.avisoLegalTitle}>?? Aviso Importante</Text>
        <Text style={styles.avisoLegalText}>
          • Sempre leia e siga as instruções do fabricante
        </Text>
        <Text style={styles.avisoLegalText}>
          • Mantenha o produto na embalagem original
        </Text>
        <Text style={styles.avisoLegalText}>
          • Em caso de dúvida, consulte o Centro de Intoxicação
        </Text>
        <Text style={styles.avisoLegalText}>
          • Esta é uma orientação geral, não substitui atendimento médico
        </Text>
      </View>

      {/* Botões de Ação Final */}
      <View style={styles.finalButtonsContainer}>
        <TouchableOpacity 
          style={styles.finalButton} 
          onPress={callEmergency}
        >
          <CustomIcon name="telefone-emergencia" size={48} color="#E91E63" />
          <Text style={styles.finalButtonText}>CENTRO DE INTOXICAÇÃO</Text>
          <Text style={styles.finalButtonSubtext}>0800 722 6001</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.finalButton, { backgroundColor: '#D32F2F' }]} 
          onPress={callSAMU}
        >
          <CustomIcon name="primeiros-socorros" size={48} color="#F44336" />
          <Text style={styles.finalButtonText}>SAMU</Text>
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
  produtoEmoji: {
    fontSize: 80,
    marginBottom: 16,
  },
  produtoNome: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 12,
  },
  categoriaContainer: {
    backgroundColor: 'rgba(255,255,255,0.3)',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 16,
    marginBottom: 12,
  },
  categoriaText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  nivelBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.3)',
    paddingHorizontal: 20,
    paddingVertical: 10,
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
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 4,
  },
  emergencyIcon: {
    fontSize: 28,
    marginRight: 12,
  },
  emergencyTextContainer: {
    flex: 1,
  },
  emergencyTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 2,
  },
  emergencySubtitle: {
    fontSize: 14,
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
  dangerSection: {
    backgroundColor: '#FFEBEE',
    margin: 16,
    marginTop: 0,
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#F44336',
  },
  dangerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#C62828',
    marginBottom: 12,
  },
  dangerItem: {
    flexDirection: 'row',
    marginBottom: 8,
    alignItems: 'flex-start',
  },
  dangerIcon: {
    fontSize: 16,
    marginRight: 8,
    color: '#F44336',
  },
  dangerText: {
    flex: 1,
    fontSize: 15,
    lineHeight: 22,
    color: '#4E342E',
  },
  tagContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    backgroundColor: '#D32F2F',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  tagText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: 'bold',
  },
  viaItem: {
    flexDirection: 'row',
    marginBottom: 10,
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
  },
  viaIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  viaText: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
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
  },
  sintomaText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    color: '#4E342E',
  },
  primeirosSocorrosContainer: {
    gap: 8,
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
  },
  actionText: {
    flex: 1,
    fontSize: 15,
    lineHeight: 22,
  },
  armazenamentoSection: {
    backgroundColor: '#E8F5E9',
    margin: 16,
    marginTop: 0,
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
  },
  armazenamentoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 12,
  },
  armazenamentoItem: {
    flexDirection: 'row',
    marginBottom: 8,
    alignItems: 'flex-start',
  },
  armazenamentoIcon: {
    fontSize: 18,
    marginRight: 8,
    color: '#4CAF50',
  },
  armazenamentoText: {
    flex: 1,
    fontSize: 15,
    lineHeight: 22,
    color: '#1B5E20',
  },
  prevencaoSection: {
    backgroundColor: '#E3F2FD',
    margin: 16,
    marginTop: 0,
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
  },
  prevencaoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0D47A1',
    marginBottom: 12,
  },
  prevencaoItem: {
    flexDirection: 'row',
    marginBottom: 8,
    alignItems: 'flex-start',
  },
  prevencaoIcon: {
    fontSize: 16,
    marginRight: 8,
    color: '#2196F3',
  },
  prevencaoText: {
    flex: 1,
    fontSize: 15,
    lineHeight: 22,
    color: '#0D47A1',
  },
  alternativasSection: {
    backgroundColor: '#F1F8E9',
    margin: 16,
    marginTop: 0,
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#8BC34A',
  },
  alternativasTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#558B2F',
    marginBottom: 8,
  },
  alternativasSubtitle: {
    fontSize: 14,
    color: '#689F38',
    marginBottom: 12,
  },
  alternativaItem: {
    flexDirection: 'row',
    marginBottom: 6,
    alignItems: 'center',
  },
  alternativaEmoji: {
    fontSize: 18,
    marginRight: 8,
    color: '#8BC34A',
  },
  alternativaText: {
    fontSize: 15,
    color: '#558B2F',
  },
  descarteText: {
    fontSize: 15,
    lineHeight: 22,
  },
  avisoLegalSection: {
    backgroundColor: '#FFF8E1',
    margin: 16,
    marginTop: 0,
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#FFC107',
  },
  avisoLegalTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#F57F17',
    marginBottom: 8,
  },
  avisoLegalText: {
    fontSize: 14,
    color: '#F57F17',
    marginBottom: 4,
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



