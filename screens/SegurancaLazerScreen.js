import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';

export default function SegurancaLazerScreen({ navigation }) {
  const locaisLazer = [
    {
      id: 1,
      local: '🏖️ Praia',
      cor: '#FFE082',
      corBorda: '#F57C00',
      riscosPrincipais: [
        'Afogamento (correntes, ondas fortes)',
        'Insolação e queimaduras solares',
        'Desidratação',
        'Animais marinhos (águas-vivas, ouriços)',
        'Cortes em pedras e conchas',
      ],
      prevencao: [
        'NUNCA entre no mar sozinho',
        'Respeite as bandeiras dos salva-vidas',
        'Bandeira vermelha = NÃO ENTRE NA ÁGUA',
        'Nade paralelamente à praia, não se afaste',
        'Use protetor solar FPS 50+ (reaplicar a cada 2h)',
        'Beba água constantemente',
        'Evite exposição ao sol entre 10h-16h',
        'Crianças SEMPRE com colete salva-vidas',
        'Use chinelos (evita cortes e queimaduras)',
        'Observe crianças CONSTANTEMENTE na água',
      ],
      emergencias: [
        'Afogamento: Chame salva-vidas (193), inicie RCP se necessário',
        'Queimadura de água-viva: Lavar com água salgada (NÃO doce), aplicar vinagre',
        'Insolação: Levar para sombra, hidratar, compressas frias',
        'Corte de ouriço: Remover espinhos com pinça, lavar com água morna',
      ],
      dicasExtras: [
        'Chegue cedo (melhores lugares e menos sol)',
        'Leve guarda-sol ou barraca',
        'Kit primeiros socorros (band-aid, gaze, vinagre)',
        'Identifique ponto de referência para crianças',
        'Celular em saco plástico vedado',
      ],
    },
    {
      id: 2,
      local: '🏞️ Rio e Lago',
      cor: '#B3E5FC',
      corBorda: '#0277BD',
      riscosPrincipais: [
        'Afogamento (correnteza, profundidade inesperada)',
        'Hipotermia (água fria)',
        'Leptospirose e doenças de pele',
        'Animais aquáticos (jacarés, piranhas, arraias)',
        'Pedras escorregadias',
      ],
      prevencao: [
        'NUNCA nade em locais desconhecidos',
        'Evite rios após chuvas (correnteza forte)',
        'Use calçado aquático (protege de cortes)',
        'Colete salva-vidas é OBRIGATÓRIO para crianças',
        'Não mergulhe de cabeça (risco de colisão)',
        'Evite água parada ou com mau cheiro',
        'Não nade se houver placas de alerta',
        'Fique em áreas com salva-vidas',
        'Cuidado com redemoinhos e corredeiras',
        'Evite nadar ao amanhecer/entardecer (horário de animais)',
      ],
      emergencias: [
        'Afogamento: RCP imediata, chamar 193',
        'Correnteza: NÃO nade contra, nade na diagonal para margem',
        'Hipotermia: Retirar roupas molhadas, aquecer gradualmente',
        'Picada de arraia: Água quente (40-45°C), procurar médico',
        'Leptospirose: Febre após contato com água = procurar médico URGENTE',
      ],
      dicasExtras: [
        'Pesquise o local antes (profundidade, correnteza)',
        'Nunca confie em águas calmas (pode ter correnteza abaixo)',
        'Leve kit primeiros socorros',
        'Tenha forma de comunicação (celular protegido)',
      ],
    },
    {
      id: 3,
      local: '🏊 Piscina',
      cor: '#B2DFDB',
      corBorda: '#00695C',
      riscosPrincipais: [
        'Afogamento (especialmente crianças pequenas)',
        'Escorregões e quedas',
        'Bactérias (água mal tratada)',
        'Choque elétrico (equipamentos)',
      ],
      prevencao: [
        'CERCA de pelo menos 1,5m ao redor da piscina',
        'Portão com trava de segurança (fora do alcance de crianças)',
        'Supervise crianças CONSTANTEMENTE (não distraia com celular)',
        'Boia/colete para crianças que não sabem nadar',
        'Não deixe brinquedos flutuantes na água (atraem crianças)',
        'Piso antiderrapante ao redor',
        'Ensine crianças a não correr na borda',
        'Alarme de piscina',
        'Mantenha água limpa e tratada',
        'Equipamentos elétricos longe da água',
      ],
      emergencias: [
        'Afogamento: Retirar da água, RCP, chamar 192',
        'Criança submersa: A cada segundo conta, inicie RCP',
        'Queda/trauma: Não movimentar, chamar SAMU',
      ],
      dicasExtras: [
        'Aulas de natação desde cedo',
        'Tenha telefone próximo à piscina',
        'Curso de primeiros socorros para família',
        'Nunca confie apenas em boias',
        'Esvazie piscinas infláveis após uso',
      ],
    },
    {
      id: 4,
      local: '🏕️ Camping',
      cor: '#C8E6C9',
      corBorda: '#2E7D32',
      riscosPrincipais: [
        'Animais selvagens (cobras, aranhas, escorpiões)',
        'Intoxicação alimentar',
        'Hipotermia à noite',
        'Perder-se na trilha',
        'Incêndios',
      ],
      prevencao: [
        'Verifique previsão do tempo',
        'Leve kit primeiros socorros completo',
        'Informe alguém sobre sua localização',
        'Verifique barraca antes de dormir (animais)',
        'Sapatos fechados SEMPRE',
        'Não deixe comida na barraca (atrai animais)',
        'Fogueira longe de barracas e vegetação',
        'Lanterna e apito para emergências',
        'Roupas adequadas (camadas)',
        'Água potável suficiente',
      ],
      emergencias: [
        'Picada de cobra: Imobilizar membro, chamar resgate',
        'Perdido: Ficar no lugar, usar apito (3 apitos = socorro)',
        'Hipotermia: Aquecer gradualmente, bebidas quentes',
        'Incêndio: Abafar com terra/água, nunca deixar sozinho',
      ],
      dicasExtras: [
        'App de GPS offline',
        'Bússola e mapa físico',
        'Fósforos em saco plástico',
        'Comida não perecível',
      ],
    },
    {
      id: 5,
      local: '🎢 Parques de Diversão',
      cor: '#F8BBD0',
      corBorda: '#C2185B',
      riscosPrincipais: [
        'Quedas de brinquedos',
        'Perder-se (multidão)',
        'Insolação e desidratação',
        'Alergias alimentares',
      ],
      prevencao: [
        'Respeite limites de altura e idade dos brinquedos',
        'Pulseira de identificação em crianças (nome, telefone)',
        'Defina ponto de encontro caso se percam',
        'Hidratação constante',
        'Protetor solar',
        'Cuidado com alimentos (alergias)',
        'Não force criança assustada em brinquedo',
        'Verifique se cintos de segurança estão travados',
      ],
      emergencias: [
        'Criança perdida: Acionar segurança do parque IMEDIATAMENTE',
        'Acidente em brinquedo: Acionar funcionários, não sair até autorização',
        'Insolação: Sombra, água, procurar enfermaria',
      ],
      dicasExtras: [
        'Chegue cedo (menos filas)',
        'Foto das crianças no dia (ajuda se perder)',
        'Dinheiro/cartão guardado',
      ],
    },
    {
      id: 6,
      local: '⛰️ Trilhas e Montanhas',
      cor: '#D7CCC8',
      corBorda: '#5D4037',
      riscosPrincipais: [
        'Quedas de altura',
        'Torções e fraturas',
        'Picadas de animais',
        'Altitude (mal súbito)',
        'Mudanças climáticas repentinas',
      ],
      prevencao: [
        'Calçado apropriado (tênis de trilha)',
        'Bastões de caminhada',
        'Nunca faça trilha sozinho',
        'Informe localização a alguém',
        'Leve água e snacks',
        'Respeite seus limites físicos',
        'Não saia da trilha marcada',
        'Celular carregado',
        'Roupas em camadas',
        'Kit primeiros socorros',
      ],
      emergencias: [
        'Queda: Não movimentar vítima, chamar resgate 193',
        'Picada: Imobilizar, descer altitude, buscar ajuda',
        'Mal de altitude: Descer IMEDIATAMENTE',
        'Tempestade: Buscar abrigo, não ficar em áreas abertas',
      ],
      dicasExtras: [
        'GPS ou app de trilhas',
        'Apito de emergência',
        'Manta térmica',
        'Começar cedo (voltar com luz do dia)',
      ],
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#FF6F00" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Segurança no Lazer e Férias</Text>
          <Text style={styles.headerSubtitle}>
            Orientações para diversão segura
          </Text>
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {locaisLazer.map((local) => (
          <View key={local.id} style={styles.card}>
            <View style={[styles.cardHeader, { backgroundColor: local.cor }]}>
              <Text style={styles.cardTitle}>{local.local}</Text>
            </View>

            <View style={styles.cardContent}>
              {/* Riscos Principais */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>⚠️ Riscos Principais</Text>
                {local.riscosPrincipais.map((risco, index) => (
                  <Text key={index} style={styles.listItem}>• {risco}</Text>
                ))}
              </View>

              {/* Prevenção */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>✅ Como Prevenir</Text>
                {local.prevencao.map((prev, index) => (
                  <Text key={index} style={styles.listItem}>• {prev}</Text>
                ))}
              </View>

              {/* Emergências */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>🚨 Em Caso de Emergência</Text>
                {local.emergencias.map((emerg, index) => (
                  <Text key={index} style={styles.emergencyItem}>• {emerg}</Text>
                ))}
              </View>

              {/* Dicas Extras */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>💡 Dicas Extras</Text>
                {local.dicasExtras.map((dica, index) => (
                  <Text key={index} style={styles.tipItem}>• {dica}</Text>
                ))}
              </View>
            </View>
          </View>
        ))}

        <View style={styles.bottomSpace} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FF6F00',
    paddingTop: 16,
    paddingBottom: 20,
    paddingHorizontal: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  backIcon: {
    fontSize: 28,
    color: '#FFFFFF',
    fontWeight: '700',
  },
  headerContent: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    marginTop: 4,
  },
  scrollView: {
    flex: 1,
  },
  card: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardHeader: {
    padding: 16,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
  },
  cardContent: {
    padding: 16,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 8,
  },
  listItem: {
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 20,
    marginBottom: 4,
    paddingLeft: 8,
  },
  emergencyItem: {
    fontSize: 14,
    color: '#DC2626',
    lineHeight: 20,
    marginBottom: 4,
    paddingLeft: 8,
    fontWeight: '500',
  },
  tipItem: {
    fontSize: 14,
    color: '#059669',
    lineHeight: 20,
    marginBottom: 4,
    paddingLeft: 8,
  },
  bottomSpace: {
    height: 100,
  },
});