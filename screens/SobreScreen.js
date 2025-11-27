import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../utils/ThemeContext';
import CustomIcon from '../components/CustomIcon';

export default function SobreScreen({ navigation }) {
  const { theme } = useTheme();

  const abrirLink = (url) => {
    Linking.openURL(url);
  };

  return (
    <View style={[s.container, {backgroundColor: theme.background}]}>
      <LinearGradient colors={theme.primaryGradient} style={s.header}>
        <TouchableOpacity style={s.backBtn} onPress={() => navigation.goBack()}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <CustomIcon name="voltar" size={20} />
            <Text style={s.backText}> Voltar</Text>
          </View>
        </TouchableOpacity>
        <CustomIcon name="info" size={48} color="#2196F3" />
        <Text style={s.title}>Sobre o Vigilaro Care</Text>
      </LinearGradient>

      <ScrollView style={s.content}>
        
        <View style={[s.card, {backgroundColor: theme.cardBackground}]}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <CustomIcon name="home" size={20} />
            <Text style={[s.cardTitle, {color: theme.primary}]}> Vigilaro Care</Text>
          </View>
          <Text style={[s.versaoTexto, {color: theme.textSecondary}]}>
            Versão 1.0.0{'\n'}
            Método Prevenção 3D
          </Text>
        </View>

        <View style={[s.card, {backgroundColor: theme.cardBackground}]}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <CustomIcon name="alerta" size={20} />
            <Text style={[s.cardTitle, {color: theme.primary}]}> Nossa Missão</Text>
          </View>
          <Text style={[s.cardTexto, {color: theme.textSecondary}]}>
            Tornar a prevenção de acidentes domésticos acessível, prática e eficiente para todas as famílias brasileiras, através de tecnologia inteligente e conteúdo de qualidade.
          </Text>
        </View>

        <View style={[s.card, {backgroundColor: theme.cardBackground}]}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <CustomIcon name="itens-protecao" size={20} />
            <Text style={[s.cardTitle, {color: theme.primary}]}> Método Prevenção 3D</Text>
          </View>
          <Text style={[s.cardTexto, {color: theme.textSecondary}]}>
            <Text style={{fontWeight: 'bold'}}>• DIÁRIA:</Text> Verificações e cuidados no dia a dia{'\n'}
            <Text style={{fontWeight: 'bold'}}>• DINÂMICA:</Text> Adaptação conforme mudanças na família{'\n'}
            <Text style={{fontWeight: 'bold'}}>• DURADOURA:</Text> Hábitos de segurança permanentes
          </Text>
        </View>

        <View style={[s.card, {backgroundColor: theme.cardBackground}]}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <CustomIcon name="perfil" size={20} />
            <Text style={[s.cardTitle, {color: theme.primary}]}> Criador</Text>
          </View>
          <Text style={[s.autorTexto, {color: theme.textSecondary}]}>
            <Text style={{fontWeight: 'bold', fontSize: 14}}>Técnico de Segurança do Trabalho</Text>
            {'\n'}
            <Text style={{fontWeight: 'bold', fontSize: 14}}>Criador do Método Prevenção 3D:</Text>
            {'\n'}
            <Text style={{fontWeight: 'bold', fontSize: 18, color: theme.primary}}>Agnaldo Fontinele</Text>
          </Text>
        </View>

        <View style={[s.card, {backgroundColor: theme.cardBackground}]}>
          <Text style={[s.cardTitle, {color: theme.primary}]}>📊 Conteúdo</Text>
          <Text style={[s.cardTexto, {color: theme.textSecondary}]}>
            ✅ 10 Checklists (188 itens de verificação){'\n'}
            ✅ 16 Plantas tóxicas catalogadas{'\n'}
            ✅ 35 Produtos perigosos identificados{'\n'}
            ✅ 10 Animais peçonhentos{'\n'}
            ✅ 17 Situações de primeiros socorros{'\n'}
            ✅ 7 Categorias de segurança no lazer{'\n'}
            ✅ 5 Faixas etárias de brinquedos{'\n'}
            ✅ Plano completo de incêndio/evacuação{'\n'}
            ✅ Personalização inteligente por perfil
          </Text>
        </View>

        <View style={[s.card, {backgroundColor: theme.cardBackground}]}>
          <Text style={[s.cardTitle, {color: theme.primary}]}>🌟 Diferenciais</Text>
          <Text style={[s.cardTexto, {color: theme.textSecondary}]}>
            • Personalização baseada no seu perfil familiar{'\n'}
            • Alertas contextuais (visitas, vizinhança){'\n'}
            • Compartilhamento de briefings de segurança{'\n'}
            • Gamificação e recompensas{'\n'}
            • Conteúdo offline (sem internet necessária){'\n'}
            • 100% gratuito e sem anúncios{'\n'}
            • Foco em prevenção, não apenas reação
          </Text>
        </View>

        <View style={[s.card, {backgroundColor: theme.cardBackground}]}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <CustomIcon name="telefone-emergencia" size={20} />
            <Text style={[s.cardTitle, {color: theme.primary}]}> Contato</Text>
          </View>
          <TouchableOpacity onPress={() => abrirLink('mailto:contato@vigilaro.care')}>
            <Text style={[s.linkTexto, {color: theme.info}]}>
              📧 contato@vigilaro.care
            </Text>
          </TouchableOpacity>
        </View>

        <View style={[s.card, {backgroundColor: theme.cardBackground}]}>
          <Text style={[s.cardTitle, {color: theme.primary}]}>⚖️ Termos e Privacidade</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Termos')}>
            <Text style={[s.linkTexto, {color: theme.info}]}>
              📄 Termos de Uso e Política de Privacidade
            </Text>
          </TouchableOpacity>
        </View>

        <View style={[s.card, {backgroundColor: theme.cardBackground}]}>
          <Text style={[s.cardTitle, {color: theme.primary}]}>🔢 Versão e Tecnologias</Text>
          <Text style={[s.cardTexto, {color: theme.textSecondary}]}>
            Versão: 1.0.0{'\n'}
            Build: React Native + Expo{'\n'}
            Armazenamento: AsyncStorage{'\n'}
            Navegação: React Navigation{'\n'}
            UI: Expo Linear Gradient
          </Text>
        </View>

        <View style={[s.infoBox, {backgroundColor: theme.prioridadeBg, borderLeftColor: theme.primary}]}>
          <Text style={s.infoIcon}>💚</Text>
          <View style={s.infoContent}>
            <Text style={[s.infoTitle, {color: theme.primary}]}>
              Desenvolvido com ❤️ no Brasil
            </Text>
            <Text style={[s.infoTexto, {color: theme.textSecondary}]}>
              Vigilaro Care é um projeto brasileiro dedicado a tornar lares mais seguros através da prevenção inteligente e acessível.
            </Text>
          </View>
        </View>

        <View style={[s.alertBox, {backgroundColor: theme.lembreteBg, borderColor: theme.lembreteBorder}]}>
          <CustomIcon name="alerta" size={48} color="#FF9800" />
          <Text style={[s.alertTexto, {color: theme.textSecondary}]}>
            <Text style={{fontWeight: 'bold', color: theme.badgeWarningText}}>Aviso:</Text> As informações fornecidas neste aplicativo são educacionais e não substituem orientação profissional médica, legal ou de segurança. Em caso de emergência, sempre contate os serviços de emergência (SAMU: 192, Bombeiros: 193).
          </Text>
        </View>

        <Text style={[s.copyright, {color: theme.textTertiary}]}>
          © 2025 Vigilaro Care{'\n'}
          Todos os direitos reservados{'\n'}
          Método Prevenção 3D® - Agnaldo Fontinele
        </Text>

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
  title: {fontSize: 28, fontWeight: 'bold', color: '#fff', textAlign: 'center'},
  
  content: {flex: 1, padding: 20},
  
  card: {padding: 20, borderRadius: 12, marginBottom: 15, elevation: 2},
  cardTitle: {fontSize: 18, fontWeight: 'bold', marginBottom: 12},
  cardTexto: {fontSize: 14, lineHeight: 24},
  versaoTexto: {fontSize: 14, lineHeight: 22, textAlign: 'center'},
  autorTexto: {fontSize: 14, lineHeight: 26, textAlign: 'center'},
  linkTexto: {fontSize: 14, textDecorationLine: 'underline', marginVertical: 5},
  
  infoBox: {flexDirection: 'row', padding: 18, borderRadius: 12, marginTop: 20, marginBottom: 15, borderLeftWidth: 4},
  infoIcon: {fontSize: 28, marginRight: 12},
  infoContent: {flex: 1},
  infoTitle: {fontSize: 16, fontWeight: 'bold', marginBottom: 8},
  infoTexto: {fontSize: 13, lineHeight: 20},
  
  alertBox: {flexDirection: 'row', padding: 18, borderRadius: 12, marginBottom: 20, borderWidth: 2},
  alertIcon: {fontSize: 24, marginRight: 12},
  alertTexto: {flex: 1, fontSize: 12, lineHeight: 20},
  
  copyright: {fontSize: 12, textAlign: 'center', marginTop: 10, marginBottom: 30, lineHeight: 20}
});