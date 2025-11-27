import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../utils/ThemeContext';
import CustomIcon from '../components/CustomIcon';

export default function TermosScreen({ navigation }) {
  const { theme } = useTheme();
  const [aceito, setAceito] = useState(false);

  const aceitarTermos = async () => {
    if (!aceito) {
      Alert.alert('Atenção', 'Você precisa aceitar os termos para continuar.');
      return;
    }

    try {
      const timestamp = new Date().toISOString();
      await AsyncStorage.setItem('termosAceitos', 'true');
      await AsyncStorage.setItem('termosAceitosData', timestamp);
      await AsyncStorage.setItem('termosVersao', '1.0');
      navigation.replace('PerfilWizard');
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível salvar. Tente novamente.');
      console.error('Erro ao aceitar termos:', error);
    }
  };

  return (
    <View style={[s.container, {backgroundColor: theme.background}]}>
      <LinearGradient colors={theme.primaryGradient} style={s.header}>
        <CustomIcon name="home" size={48} color="#fff" />
        <Text style={s.title}>Vigilaro Care</Text>
        <Text style={s.subtitle}>Prevenção 3D</Text>
      </LinearGradient>

      <ScrollView style={s.content} showsVerticalScrollIndicator={true}>
        
        <Text style={[s.bemVindo, {color: theme.textPrimary}]}>Bem-vindo(a)!</Text>
        <Text style={[s.intro, {color: theme.textSecondary}]}>
          Antes de começar, é importante que você leia e aceite nossos Termos de Uso e Política de Privacidade.
        </Text>

        <View style={[s.versaoBox, {backgroundColor: theme.prioridadeBg}]}>
          <Text style={[s.versaoLabel, {color: theme.primary}]}>
            📄 Versão dos Termos: 1.0 | Vigência: 2025
          </Text>
        </View>

        {/* SEÇÃO 1 */}
        <View style={[s.secao, {backgroundColor: theme.cardBackground}]}>
          <Text style={[s.secaoNum, {color: theme.primary}]}>1</Text>
          <Text style={[s.secaoTitulo, {color: theme.textPrimary}]}>
            Natureza Informativa
          </Text>
          <Text style={[s.secaoTexto, {color: theme.textSecondary}]}>
            O Vigilaro Care é um aplicativo informativo e educacional sobre prevenção de acidentes domésticos.
          </Text>
          <View style={s.alertaBox}>
            <CustomIcon name="alerta" size={16} color="#F44336" />
            <Text style={s.alertaTexto}>
              {' '}NÃO substitui orientação profissional (médica, engenharia, jurídica).
            </Text>
          </View>
          <Text style={[s.baseTexto, {color: theme.textTertiary}]}>
            Baseado em: NRs do Ministério do Trabalho, ABNT, Corpo de Bombeiros, Ministério da Saúde.
          </Text>
        </View>

        {/* SEÇÃO 2 */}
        <View style={[s.secao, {backgroundColor: theme.cardBackground}]}>
          <Text style={[s.secaoNum, {color: theme.primary}]}>2</Text>
          <Text style={[s.secaoTitulo, {color: theme.textPrimary}]}>
            Limitação de Responsabilidade
          </Text>
          <Text style={[s.secaoTexto, {color: theme.textSecondary}]}>
            O desenvolvedor NÃO se responsabiliza por:
          </Text>
          <Text style={[s.listaTexto, {color: theme.textSecondary}]}>
            • Danos diretos, indiretos ou consequenciais{'\n'}
            • Acidentes, lesões ou perdas materiais{'\n'}
            • Interpretação ou aplicação inadequada{'\n'}
            • Incompatibilidade com legislação local{'\n'}
            • Mudanças nas normas após publicação
          </Text>
          <View style={[s.destaque, {backgroundColor: '#FFF3CD', borderLeftColor: '#FF9800'}]}>
            <Text style={s.destaqueTexto}>
              <Text style={{fontWeight: 'bold'}}>IMPORTANTE:</Text> Você utiliza o app por sua conta e risco, assumindo total responsabilidade por suas decisões.
            </Text>
          </View>
        </View>

        {/* SEÇÃO 3 - EMERGÊNCIAS */}
        <View style={[s.secao, {backgroundColor: '#FFEBEE', borderWidth: 2, borderColor: '#F44336'}]}>
          <Text style={[s.secaoNum, {color: '#F44336'}]}>3</Text>
          <Text style={[s.secaoTitulo, {color: '#F44336'}]}>
            🚨 EMERGÊNCIAS
          </Text>
          <Text style={[s.secaoTexto, {color: '#333'}]}>
            O app NÃO substitui atendimento emergencial.
          </Text>
          <View style={s.emergenciaBox}>
            <Text style={s.emergenciaTitulo}>EM CASO DE EMERGÊNCIA:</Text>
            <Text style={s.emergenciaItem}>📞 SAMU: 192</Text>
            <Text style={s.emergenciaItem}>🚒 Bombeiros: 193</Text>
            <Text style={s.emergenciaItem}>☎️ CEATOX: 0800 722 6001</Text>
          </View>
          <Text style={[s.secaoTexto, {color: '#C62828', fontWeight: 'bold', marginTop: 10}]}>
            SEMPRE contate serviços profissionais IMEDIATAMENTE.
          </Text>
        </View>

        {/* SEÇÃO 4 */}
        <View style={[s.secao, {backgroundColor: theme.cardBackground}]}>
          <Text style={[s.secaoNum, {color: theme.primary}]}>4</Text>
          <Text style={[s.secaoTitulo, {color: theme.textPrimary}]}>
            Método Prevenção 3D®
          </Text>
          <Text style={[s.secaoTexto, {color: theme.textSecondary}]}>
            Autoria: Agnaldo Fontinele (Téc. Segurança do Trabalho)
          </Text>
          <View style={s.metodoDbox}>
            <Text style={s.metodoDitem}>📅 DIÁRIA: Hábito constante</Text>
            <Text style={s.metodoDitem}>🔄 DINÂMICA: Adaptável</Text>
            <Text style={s.metodoDitem}>⏳ DURADOURA: Sustentável</Text>
          </View>
          <Text style={[s.secaoTexto, {color: theme.textSecondary, fontStyle: 'italic'}]}>
            Eficácia depende da aplicação consistente. Não garante prevenção total de acidentes.
          </Text>
        </View>

        {/* SEÇÃO 5 - LGPD */}
        <View style={[s.secao, {backgroundColor: theme.cardBackground}]}>
          <Text style={[s.secaoNum, {color: theme.primary}]}>5</Text>
          <Text style={[s.secaoTitulo, {color: theme.textPrimary}]}>
            Privacidade (LGPD)
          </Text>
          <Text style={[s.secaoTexto, {color: theme.textSecondary}]}>
            ✅ Dados armazenados LOCALMENTE{'\n'}
            ✅ NÃO coletamos informações pessoais{'\n'}
            ✅ NÃO compartilhamos com terceiros{'\n'}
            ✅ Você pode apagar tudo a qualquer momento
          </Text>
          <Text style={[s.baseTexto, {color: theme.textTertiary}]}>
            Conforme Lei 13.709/2018 (LGPD)
          </Text>
        </View>

        {/* SEÇÃO 6 */}
        <View style={[s.secao, {backgroundColor: theme.cardBackground}]}>
          <Text style={[s.secaoNum, {color: theme.primary}]}>6</Text>
          <Text style={[s.secaoTitulo, {color: theme.textPrimary}]}>
            Conteúdo do Aplicativo
          </Text>
          <Text style={[s.secaoTexto, {color: theme.textSecondary}]}>
            <Text style={{fontWeight: 'bold'}}>Animais/Plantas:</Text> Baseado em Ministério da Saúde, SINITOX{'\n'}
            <Text style={{fontWeight: 'bold'}}>Produtos:</Text> ANVISA, FISPQ{'\n'}
            <Text style={{fontWeight: 'bold'}}>Checklists:</Text> NRs, Código de Incêndio
          </Text>
          <View style={s.alertaBox}>
            <CustomIcon name="alerta" size={16} color="#FF9800" />
            <Text style={s.alertaTexto}>
              {' '}Identificação visual pode ser imprecisa. SEMPRE procure profissionais.
            </Text>
          </View>
        </View>

        {/* SEÇÃO 7 */}
        <View style={[s.secao, {backgroundColor: theme.cardBackground}]}>
          <Text style={[s.secaoNum, {color: theme.primary}]}>7</Text>
          <Text style={[s.secaoTitulo, {color: theme.textPrimary}]}>
            Idade e Supervisão
          </Text>
          <Text style={[s.secaoTexto, {color: theme.textSecondary}]}>
            👤 Uso recomendado: Maiores de 18 anos{'\n'}
            👨‍👩‍👧 Menores: Apenas com supervisão adulta{'\n'}
            ⚠️ Modificações: Apenas por profissionais habilitados
          </Text>
        </View>

        {/* SEÇÃO 8 */}
        <View style={[s.secao, {backgroundColor: theme.cardBackground}]}>
          <Text style={[s.secaoNum, {color: theme.primary}]}>8</Text>
          <Text style={[s.secaoTitulo, {color: theme.textPrimary}]}>
            Legislação e Foro
          </Text>
          <Text style={[s.secaoTexto, {color: theme.textSecondary}]}>
            Regido pelas leis do Brasil:{'\n'}
            • Código Civil (Lei 10.406/2002){'\n'}
            • CDC (Lei 8.078/1990){'\n'}
            • Marco Civil (Lei 12.965/2014){'\n'}
            • LGPD (Lei 13.709/2018)
          </Text>
          <Text style={[s.baseTexto, {color: theme.textTertiary, marginTop: 8}]}>
            Foro: [Inserir Comarca/UF]
          </Text>
        </View>

        {/* CONTATO */}
        <View style={[s.secao, {backgroundColor: theme.cardBackground}]}>
          <CustomIcon name="telefone-emergencia" size={24} color={theme.primary} />
          <Text style={[s.secaoTitulo, {color: theme.textPrimary, marginTop: 10}]}>
            Contato
          </Text>
          <Text style={[s.secaoTexto, {color: theme.info}]}>
            📧 contato@vigilaro.care{'\n'}
            ⏱️ Resposta em até 72h úteis
          </Text>
        </View>

        {/* CHECKBOX DE ACEITE */}
        <View style={[s.aceiteCard, {backgroundColor: '#E3F2FD', borderColor: '#2196F3'}]}>
          <Text style={s.aceiteTitle}>✅ DECLARAÇÃO DE ACEITE</Text>
          <Text style={s.aceiteTexto}>
            Ao aceitar, você DECLARA que:{'\n\n'}
            • Leu integralmente estes Termos{'\n'}
            • Compreendeu as limitações{'\n'}
            • Concorda em usar por sua conta e risco{'\n'}
            • Buscará orientação profissional quando necessário{'\n'}
            • Reconhece que não substitui emergências{'\n'}
            • Respeitará os direitos autorais do Método 3D®
          </Text>
        </View>

        <TouchableOpacity
          style={[s.checkboxCard, {backgroundColor: theme.cardBackground}]}
          onPress={() => setAceito(!aceito)}
        >
          <View style={[s.checkbox, aceito && {backgroundColor: theme.primary}]}>
            {aceito && <CustomIcon name="check" size={18} color="#fff" />}
          </View>
          <Text style={[s.checkboxTexto, {color: theme.textPrimary}]}>
            Li e aceito integralmente os Termos de Uso e Política de Privacidade
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[s.btnContinuar, {backgroundColor: aceito ? theme.primary : theme.divider}]}
          onPress={aceitarTermos}
          disabled={!aceito}
        >
          <Text style={[s.btnContinuarText, {color: aceito ? '#fff' : theme.textTertiary}]}>
            Aceitar e Continuar
          </Text>
        </TouchableOpacity>

        <Text style={[s.copyright, {color: theme.textTertiary}]}>
          © 2025 Vigilaro Care{'\n'}
          Método Prevenção 3D® - Agnaldo Fontinele{'\n'}
          Todos os direitos reservados
        </Text>

        <View style={{height: 40}} />
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  container: {flex: 1},
  header: {paddingTop: 60, paddingBottom: 30, alignItems: 'center', paddingHorizontal: 20},
  title: {fontSize: 28, fontWeight: 'bold', color: '#fff', marginTop: 15, marginBottom: 5},
  subtitle: {fontSize: 14, color: '#fff', opacity: 0.9},

  content: {flex: 1, padding: 20},

  bemVindo: {fontSize: 24, fontWeight: 'bold', marginBottom: 10},
  intro: {fontSize: 14, lineHeight: 22, marginBottom: 20},

  versaoBox: {padding: 12, borderRadius: 8, marginBottom: 20},
  versaoLabel: {fontSize: 12, fontWeight: 'bold', textAlign: 'center'},

  secao: {padding: 18, borderRadius: 12, marginBottom: 15, elevation: 2},
  secaoNum: {fontSize: 28, fontWeight: 'bold', marginBottom: 8},
  secaoTitulo: {fontSize: 18, fontWeight: 'bold', marginBottom: 10},
  secaoTexto: {fontSize: 14, lineHeight: 22, marginBottom: 8},
  baseTexto: {fontSize: 11, lineHeight: 16, marginTop: 8, fontStyle: 'italic'},
  listaTexto: {fontSize: 13, lineHeight: 24, marginTop: 8},

  alertaBox: {flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFEBEE', padding: 10, borderRadius: 8, marginTop: 10},
  alertaTexto: {flex: 1, fontSize: 12, color: '#C62828', fontWeight: '600'},

  destaque: {padding: 12, borderRadius: 8, marginTop: 12, borderLeftWidth: 4},
  destaqueTexto: {fontSize: 13, color: '#856404', lineHeight: 20},

  emergenciaBox: {backgroundColor: '#fff', padding: 15, borderRadius: 8, marginTop: 10, borderWidth: 2, borderColor: '#F44336'},
  emergenciaTitulo: {fontSize: 14, fontWeight: 'bold', color: '#C62828', marginBottom: 10},
  emergenciaItem: {fontSize: 16, fontWeight: 'bold', color: '#F44336', marginVertical: 4},

  metodoDbox: {backgroundColor: '#E3F2FD', padding: 12, borderRadius: 8, marginTop: 10},
  metodoDitem: {fontSize: 13, fontWeight: '600', color: '#1976D2', marginVertical: 3},

  aceiteCard: {padding: 18, borderRadius: 12, marginTop: 20, marginBottom: 15, borderWidth: 2},
  aceiteTitle: {fontSize: 16, fontWeight: 'bold', color: '#1976D2', marginBottom: 12},
  aceiteTexto: {fontSize: 12, lineHeight: 20, color: '#0D47A1'},

  checkboxCard: {flexDirection: 'row', padding: 18, borderRadius: 12, marginBottom: 20, elevation: 2, alignItems: 'center'},
  checkbox: {width: 32, height: 32, borderRadius: 16, borderWidth: 2, borderColor: '#999', justifyContent: 'center', alignItems: 'center', marginRight: 15, flexShrink: 0},
  checkboxTexto: {flex: 1, fontSize: 14, lineHeight: 20, fontWeight: '600'},

  btnContinuar: {padding: 18, borderRadius: 12, alignItems: 'center', elevation: 3, marginBottom: 20},
  btnContinuarText: {fontSize: 18, fontWeight: 'bold'},

  copyright: {fontSize: 11, textAlign: 'center', lineHeight: 18, marginTop: 10}
});