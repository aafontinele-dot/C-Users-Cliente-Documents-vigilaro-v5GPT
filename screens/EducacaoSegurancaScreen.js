import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { useTheme } from '../utils/ThemeContext';
import CustomIcon from '../components/CustomIcon';

const CONCEITOS = [
  {
    id: 1,
    titulo: 'O que é um Acidente?',
    emoji: '⚠️',
    definicao: 'Acidente é um evento não planejado e indesejável que resulta em lesão, dano ou perda. No contexto doméstico, são situações que ocorrem de forma súbita e podem causar danos físicos, materiais ou emocionais.',
    importancia: 'Compreender o conceito de acidente é o primeiro passo para a prevenção. Muitos acidentes são evitáveis quando identificamos os riscos e tomamos medidas preventivas adequadas.',
    exemplos: [
      'Quedas de altura (escadas, janelas, camas)',
      'Queimaduras (fogão, líquidos quentes, produtos químicos)',
      'Intoxicações (medicamentos, produtos de limpeza)',
      'Cortes e perfurações (facas, vidros quebrados)',
      'Choques elétricos (tomadas, aparelhos)',
      'Afogamentos (piscinas, banheiras, baldes)',
      'Sufocação (objetos pequenos, sacos plásticos)'
    ],
    comoIdentificar: [
      'Observar o ambiente em busca de perigos potenciais',
      'Considerar a idade e capacidade das pessoas que usam o espaço',
      'Analisar situações que quase resultaram em acidentes',
      'Verificar histórico de acidentes no local',
      'Fazer inspeções regulares de segurança'
    ],
    comoEvitar: [
      'Implementar dispositivos de segurança adequados',
      'Manter supervisão constante de crianças',
      'Educar todos os moradores sobre riscos',
      'Manter ambiente organizado e livre de obstáculos',
      'Realizar manutenção preventiva de equipamentos',
      'Guardar produtos perigosos em locais seguros'
    ],
    estatisticas: 'Segundo o Ministério da Saúde, acidentes domésticos são a principal causa de morte de crianças de 1 a 14 anos no Brasil. Estima-se que 90% desses acidentes poderiam ser evitados com medidas preventivas adequadas.',
    curiosidades: [
      'A maior parte dos acidentes ocorre em ambientes que as pessoas consideram seguros',
      'Crianças de 1 a 4 anos são o grupo mais vulnerável',
      'Finais de semana e feriados concentram maior número de acidentes',
      'A cozinha é o ambiente com maior índice de acidentes domésticos',
      'Muitos acidentes acontecem durante atividades rotineiras'
    ]
  },
  {
    id: 2,
    titulo: 'Ato Inseguro',
    emoji: '🚫',
    definicao: 'Ato inseguro é qualquer ação ou comportamento humano que aumenta o risco de acidente. São atitudes conscientes ou inconscientes que violam procedimentos de segurança ou bom senso.',
    importancia: 'Identificar e corrigir atos inseguros é fundamental, pois estudos indicam que cerca de 85% dos acidentes envolvem algum tipo de comportamento inadequado. Mudanças de hábitos podem salvar vidas.',
    exemplos: [
      'Deixar produtos perigosos ao alcance de crianças',
      'Usar celular enquanto cozinha ou supervisiona crianças',
      'Não usar EPI ao manusear produtos químicos',
      'Subir em móveis instáveis para alcançar objetos',
      'Deixar panelas com cabos virados para fora do fogão',
      'Armazenar medicamentos sem identificação',
      'Deixar crianças sozinhas no banho',
      'Usar aparelhos elétricos próximos à água',
      'Não verificar temperatura da água antes do banho',
      'Deixar portas e janelas abertas sem proteção'
    ],
    comoIdentificar: [
      'Observar comportamentos de risco no dia a dia',
      'Questionar: "Isso pode causar um acidente?"',
      'Analisar rotinas e hábitos familiares',
      'Prestar atenção em "quase acidentes"',
      'Verificar se todos conhecem procedimentos seguros'
    ],
    comoEvitar: [
      'Educar todos os moradores sobre segurança',
      'Estabelecer regras claras de comportamento',
      'Corrigir imediatamente atos inseguros observados',
      'Dar o exemplo - adultos devem ser referência',
      'Criar rotinas seguras e reforçá-las constantemente',
      'Explicar consequências de comportamentos de risco'
    ],
    estatisticas: 'Pesquisas mostram que 85% dos acidentes domésticos têm como causa principal um ato inseguro, enquanto apenas 15% são causados exclusivamente por condições inseguras do ambiente.',
    curiosidades: [
      'Pressa e distração são as principais causas de atos inseguros',
      'Pessoas cansadas tendem a cometer mais atos inseguros',
      'Excesso de confiança pode levar a comportamentos de risco',
      'Crianças imitam comportamentos adultos - inclusive os inseguros',
      'Mudança de hábito é mais eficaz que apenas conhecimento teórico'
    ]
  },
  {
    id: 3,
    titulo: 'Condições Inseguras',
    emoji: '🏚️',
    definicao: 'Condições inseguras são características físicas ou ambientais que aumentam o risco de acidentes. São situações relacionadas ao estado do ambiente, equipamentos ou instalações.',
    importancia: 'Identificar e corrigir condições inseguras elimina riscos permanentes do ambiente. Diferente dos atos inseguros, condições inseguras existem independentemente do comportamento das pessoas.',
    exemplos: [
      'Pisos escorregadios ou irregulares',
      'Iluminação inadequada',
      'Tomadas sem proteção',
      'Móveis com quinas pontiagudas',
      'Escadas sem corrimão',
      'Janelas sem telas de proteção',
      'Produtos químicos sem rótulo',
      'Fiação elétrica exposta ou danificada',
      'Portas emperradas ou com fechos defeituosos',
      'Brinquedos quebrados com partes cortantes',
      'Armazenamento inadequado de materiais pesados'
    ],
    comoIdentificar: [
      'Realizar inspeções periódicas em todos os cômodos',
      'Usar checklists de segurança',
      'Observar onde já ocorreram acidentes ou quase acidentes',
      'Considerar diferentes usuários (crianças, idosos, pessoas com deficiência)',
      'Verificar equipamentos e instalações regularmente'
    ],
    comoEvitar: [
      'Fazer manutenção preventiva constante',
      'Instalar dispositivos de segurança adequados',
      'Organizar e limpar regularmente todos os ambientes',
      'Substituir equipamentos danificados',
      'Adequar o ambiente conforme moradores (adaptação por idade)',
      'Consultar profissionais para correções estruturais'
    ],
    estatisticas: 'Embora apenas 15% dos acidentes sejam causados exclusivamente por condições inseguras, sua correção pode prevenir múltiplos acidentes ao longo do tempo, beneficiando todos os moradores.',
    curiosidades: [
      'Uma condição insegura pode causar acidentes repetidamente',
      'Muitas condições inseguras passam despercebidas até causar acidente',
      'Ambientes antigos tendem a acumular mais condições inseguras',
      'A correção de condições inseguras é geralmente mais duradoura que mudança de comportamento',
      'Alguns riscos só são percebidos quando há crianças ou idosos na casa'
    ]
  },
  {
    id: 4,
    titulo: 'Quase Acidentes',
    emoji: '😰',
    definicao: 'Quase acidente (ou incidente) é uma situação em que não houve lesão, dano ou perda, mas havia potencial para tal. É um "aviso" de que algo está errado e precisa ser corrigido.',
    importancia: 'Quase acidentes são oportunidades valiosas de aprendizado. Para cada acidente grave, estima-se que ocorram cerca de 600 quase acidentes. Aprender com eles evita tragédias futuras.',
    exemplos: [
      'Criança quase derrubou panela com água quente',
      'Tropeçou mas conseguiu se segurar antes de cair',
      'Quase deixou criança sozinha perto da piscina',
      'Percebeu produto de limpeza ao alcance da criança',
      'Criança quase colocou objeto pequeno na boca',
      'Quase esqueceu de fechar o portão',
      'Vidro quase quebrou quando bateu a porta',
      'Criança quase chegou perto do fogão ligado'
    ],
    comoIdentificar: [
      'Estar atento a situações que "quase aconteceram"',
      'Não ignorar ou minimizar esses eventos',
      'Perguntar-se: "O que poderia ter acontecido?"',
      'Observar reações de susto ou alívio',
      'Registrar mentalmente esses eventos'
    ],
    comoEvitar: [
      'Analisar cada quase acidente como se fosse um acidente real',
      'Identificar o que falhou (ato ou condição insegura)',
      'Implementar correções imediatamente',
      'Compartilhar aprendizados com outros moradores',
      'Usar como momento educativo (especialmente com crianças maiores)',
      'Não esperar o acidente acontecer para tomar providências'
    ],
    estatisticas: 'A pirâmide de Heinrich mostra que para cada acidente grave há 29 acidentes leves e 300 quase acidentes. Ou seja, há muito mais "avisos" do que acidentes reais.',
    curiosidades: [
      'Muitas pessoas não dão importância aos quase acidentes',
      'Sensação de alívio pode fazer esquecer a necessidade de correção',
      'Quase acidentes frequentes no mesmo local indicam problema sério',
      'Crianças aprendem muito observando quase acidentes',
      'Registrar quase acidentes ajuda a identificar padrões de risco'
    ]
  },
  {
    id: 5,
    titulo: 'Prevenção 3D',
    emoji: '🛡️',
    definicao: 'Prevenção 3D é uma metodologia de segurança baseada em três pilares fundamentais: Detecção de riscos, Decisão de ações preventivas e Defesa (proteção). É uma abordagem sistemática para prevenir acidentes.',
    importancia: 'A metodologia 3D fornece um framework completo para a prevenção de acidentes, indo além da simples reação. É uma abordagem proativa que salva vidas através de planejamento e ação consciente.',
    exemplos: [
      '🔍 DETECÇÃO: Identificar que a cozinha tem produtos perigosos acessíveis',
      '🤔 DECISÃO: Escolher instalar travas nos armários baixos',
      '🛡️ DEFESA: Implementar travas + educar família + supervisionar',
      '',
      '🔍 DETECÇÃO: Perceber que criança está começando a escalar móveis',
      '🤔 DECISÃO: Fixar móveis na parede e remover acesso a janelas',
      '🛡️ DEFESA: Instalar proteções + orientar criança + vigiar',
      '',
      '🔍 DETECÇÃO: Notar piso escorregadio no banheiro',
      '🤔 DECISÃO: Instalar tapete antiderrapante',
      '🛡️ DEFESA: Tapete + barra de apoio + orientar sobre cuidados'
    ],
    comoIdentificar: [
      '1️⃣ DETECÇÃO - Inspecione sua casa sistematicamente',
      '2️⃣ DECISÃO - Para cada risco, planeje ações específicas',
      '3️⃣ DEFESA - Implemente múltiplas camadas de proteção',
      'Use checklists para não esquecer áreas',
      'Envolva toda família no processo',
      'Revise periodicamente as proteções'
    ],
    comoEvitar: [
      'Não confie apenas em uma camada de proteção',
      'Combine dispositivos + educação + supervisão',
      'Mantenha ciclo contínuo: detectar → decidir → defender → revisar',
      'Adapte proteções conforme crianças crescem',
      'Não espere acontecer para agir',
      'Priorize riscos mais graves primeiro'
    ],
    estatisticas: 'Estudos mostram que abordagens sistemáticas de prevenção (como o 3D) reduzem acidentes em até 70% comparado a ações isoladas ou reativas.',
    curiosidades: [
      'Defesa em camadas é mais eficaz que proteção única',
      'Detecção precoce de riscos é o passo mais importante',
      'Decisões bem planejadas economizam tempo e dinheiro',
      'Famílias que aplicam metodologia estruturada têm menos acidentes',
      'O "D" de Defesa inclui não apenas dispositivos, mas também educação'
    ]
  },
  {
    id: 6,
    titulo: 'Estatísticas de Acidentes',
    emoji: '📊',
    definicao: 'As estatísticas de acidentes domésticos revelam dados importantes sobre frequência, causas e vítimas mais comuns. Conhecer esses números ajuda a direcionar esforços de prevenção de forma mais eficaz.',
    importancia: 'Dados estatísticos orientam políticas públicas e ações individuais de prevenção. Saber onde, quando e com quem os acidentes mais acontecem permite focar esforços nas áreas mais críticas.',
    exemplos: [
      '📈 Acidentes domésticos são a PRINCIPAL causa de morte de crianças de 1 a 14 anos no Brasil',
      '🏠 90% dos acidentes domésticos poderiam ser evitados',
      '👶 Faixa etária 1-4 anos é a mais vulnerável',
      '🍳 Cozinha concentra 40% dos acidentes domésticos',
      '⏰ Finais de semana e férias têm 35% mais acidentes',
      '💊 Intoxicação é a 4ª causa de morte acidental infantil',
      '💧 Afogamento é a 2ª causa de morte acidental em crianças',
      '🔥 Queimaduras: 200 mil casos/ano no Brasil'
    ],
    comoIdentificar: [
      'Quedas: 50% dos acidentes domésticos',
      'Intoxicações: 15% dos casos',
      'Queimaduras: 12% dos casos',
      'Cortes: 10% dos casos',
      'Choques elétricos: 8% dos casos',
      'Outros: 5% dos casos'
    ],
    comoEvitar: [
      'Focar prevenção nas causas mais comuns (quedas e intoxicações)',
      'Redobrar atenção com crianças de 1-4 anos',
      'Aumentar vigilância em finais de semana',
      'Priorizar segurança na cozinha',
      'Implementar múltiplas barreiras de proteção',
      'Educar continuamente sobre riscos'
    ],
    estatisticas: 'DADOS BRASILEIROS:\n\n• 150 mil crianças hospitalizadas/ano por acidentes\n• 4.500 mortes infantis/ano por acidentes\n• Custo anual: mais de R$ 1 bilhão ao SUS\n• Tempo médio internação: 7,5 dias\n• 1 criança morre a cada 2 horas por acidente\n• 70% das mortes ocorrem antes de chegar ao hospital',
    curiosidades: [
      'Brasil tem taxa de mortes por acidentes 4x maior que países desenvolvidos',
      'Acidentes em casa matam mais que violência urbana na primeira infância',
      'Cada R$ 1 investido em prevenção economiza R$ 7 em tratamento',
      'Campanhas educativas reduzem acidentes em até 40%',
      'Legislação de telas de proteção reduziu quedas em 60% onde aplicada',
      'Apps como Vigilaro Care podem reduzir acidentes em até 50%'
    ]
  }
];

export default function EducacaoSegurancaScreen({ navigation }) {
  const { theme } = useTheme();
  const styles = getStyles(theme);

  const renderConceito = (conceito) => (
    <TouchableOpacity
      key={conceito.id}
      style={styles.card}
      onPress={() => navigation.navigate('ConceitoDetail', { conceito })}
      activeOpacity={0.7}
    >
      <View style={styles.cardContent}>
        <Text style={styles.emoji}>{conceito.emoji}</Text>
        <View style={styles.cardInfo}>
          <Text style={styles.cardTitle}>{conceito.titulo}</Text>
          <Text style={styles.cardSubtitle} numberOfLines={2}>
            {conceito.definicao}
          </Text>
        </View>
        <Text style={styles.arrow}>›</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <CustomIcon name="educacao" size={20} />
            <Text style={styles.headerTitle}> Educação em Segurança</Text>
          </View>
          <Text style={styles.headerSubtitle}>
            Conceitos fundamentais para prevenir acidentes domésticos
          </Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>💡 Por que aprender sobre segurança?</Text>
          <Text style={styles.infoText}>
            Conhecimento é a base da prevenção. Entender os conceitos fundamentais de segurança 
            permite identificar riscos, tomar decisões corretas e proteger sua família de forma eficaz.
          </Text>
        </View>

        <View style={styles.statsCard}>
          <Text style={styles.statsTitle}>📊 Você sabia?</Text>
          <Text style={styles.statsText}>
            • 90% dos acidentes domésticos são evitáveis{'\n'}
            • Acidentes são a principal causa de morte infantil{'\n'}
            • Prevenção é 7x mais econômica que tratamento{'\n'}
            • Educação reduz acidentes em até 40%
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📖 Conceitos Essenciais</Text>
          {CONCEITOS.map(conceito => renderConceito(conceito))}
        </View>

        <View style={styles.finalCard}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <CustomIcon name="alerta" size={20} />
            <Text style={styles.finalTitle}> Coloque em prática!</Text>
          </View>
          <Text style={styles.finalText}>
            Conhecimento sem ação não salva vidas. Use os conceitos aprendidos para identificar 
            riscos em sua casa, tomar decisões preventivas e implementar proteções adequadas.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const getStyles = (theme) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    backgroundColor: '#3F51B5',
    padding: 20,
    paddingTop: 10,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  infoCard: {
    margin: 16,
    padding: 16,
    backgroundColor: '#E8EAF6',
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#3F51B5',
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#283593',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#1A237E',
    lineHeight: 20,
  },
  statsCard: {
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 16,
    backgroundColor: '#E3F2FD',
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
  },
  statsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1565C0',
    marginBottom: 8,
  },
  statsText: {
    fontSize: 14,
    color: '#0D47A1',
    lineHeight: 22,
  },
  section: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.text,
    marginBottom: 16,
  },
  card: {
    backgroundColor: theme.card,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  emoji: {
    fontSize: 48,
    marginRight: 16,
  },
  cardInfo: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.text,
    marginBottom: 6,
  },
  cardSubtitle: {
    fontSize: 14,
    color: theme.subText,
    lineHeight: 20,
  },
  arrow: {
    fontSize: 32,
    color: theme.subText,
    marginLeft: 8,
  },
  finalCard: {
    margin: 16,
    marginTop: 0,
    padding: 16,
    backgroundColor: '#E8F5E9',
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
  },
  finalTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 8,
  },
  finalText: {
    fontSize: 14,
    color: '#1B5E20',
    lineHeight: 20,
  },
});

