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

const DISPOSITIVOS = [
  {
    id: 1,
    nome: 'Proteção para Quinas',
    emoji: '🛡️',
    categoria: 'Proteção de Móveis',
    nivelImportancia: 'Essencial',
    descricao: 'Proteção acolchoada para cantos de móveis e superfícies pontiagudas',
    paraQueServe: [
      'Prevenir lesões na cabeça de bebês e crianças',
      'Proteger contra impactos em quedas',
      'Evitar cortes e hematomas',
      'Criar ambiente mais seguro para primeiros passos'
    ],
    tipos: [
      'Protetor de plástico macio',
      'Protetor emborrachado',
      'Protetor de silicone',
      'Rolo protetor para bordas',
      'Protetor em L para cantos'
    ],
    comoInstalar: [
      'Limpe bem a superfície antes de aplicar',
      'Retire o adesivo protetor',
      'Pressione firmemente por 30 segundos',
      'Aguarde 24h antes de testar',
      'Verifique periodicamente se está bem fixado'
    ],
    ondeUsar: [
      'Cantos de mesas',
      'Quinas de móveis',
      'Bordas de balcões',
      'Cantos de paredes',
      'Batentes de portas'
    ],
    faixaPreco: 'R$ 15 a R$ 50 (kit com 4-8 unidades)',
    ondeComprar: [
      'Lojas de bebê',
      'Mercado Livre',
      'Shopee',
      'Magazine Luiza',
      'Casas Bahia',
      'Farmácias'
    ],
    dicas: [
      'Compre quantidade suficiente para toda casa',
      'Prefira modelos transparentes para combinar com qualquer móvel',
      'Teste a aderência antes de aplicar em todos os locais',
      'Tenha extras de reserva'
    ],
    cuidados: [
      'Verifique semanalmente se continuam bem fixados',
      'Substitua se perderem aderência',
      'Não use em superfícies úmidas',
      'Crianças maiores podem tentar remover - supervisione'
    ]
  },
  {
    id: 2,
    nome: 'Travas para Armários e Gavetas',
    emoji: '🔒',
    categoria: 'Bloqueio de Acesso',
    nivelImportancia: 'Essencial',
    descricao: 'Dispositivos que impedem abertura de armários e gavetas por crianças',
    paraQueServe: [
      'Bloquear acesso a produtos de limpeza',
      'Proteger medicamentos',
      'Evitar acesso a objetos cortantes',
      'Impedir que gavetas caiam sobre a criança',
      'Proteger objetos frágeis'
    ],
    tipos: [
      'Trava simples com adesivo',
      'Trava magnética (mais segura)',
      'Trava flexível para múltiplas portas',
      'Trava com botão de pressão',
      'Trava para geladeira'
    ],
    comoInstalar: [
      'Escolha o tipo adequado ao móvel',
      'Limpe a superfície',
      'Cole ou parafuse conforme instruções',
      'Teste abertura adulta e resistência criança',
      'Verifique alinhamento das portas'
    ],
    ondeUsar: [
      'Armários de cozinha (produtos de limpeza)',
      'Armário de remédios',
      'Gavetas com objetos cortantes',
      'Armários de banheiro',
      'Geladeira (para alguns casos)',
      'Estantes com objetos frágeis'
    ],
    faixaPreco: 'R$ 20 a R$ 80 (kit com 6-10 unidades)',
    ondeComprar: [
      'Lojas de segurança infantil',
      'E-commerce (Mercado Livre, Amazon)',
      'Lojas de bebê',
      'Casas especializadas em organização'
    ],
    dicas: [
      'Travas magnéticas são mais difíceis de burladas por crianças',
      'Instale em TODOS os armários com produtos perigosos',
      'Ensine outros adultos a abrir corretamente',
      'Guarde a chave magnética em local seguro'
    ],
    cuidados: [
      'Não confie 100% - supervisione sempre',
      'Teste regularmente',
      'Substitua se danificadas',
      'Crianças acima de 5 anos podem aprender a abrir algumas travas'
    ]
  },
  {
    id: 3,
    nome: 'Proteção para Portas',
    emoji: '🚪',
    categoria: 'Prevenção de Esmagamento',
    nivelImportancia: 'Recomendado',
    descricao: 'Proteções que evitam esmagamento de dedos em portas',
    paraQueServe: [
      'Prevenir esmagamento de dedos',
      'Evitar que porta feche completamente',
      'Impedir acesso a áreas perigosas',
      'Proteger em dias de vento forte',
      'Evitar trancamento acidental'
    ],
    tipos: [
      'Protetor de dedos (dobradiça)',
      'Trava de porta tipo U',
      'Batente de segurança',
      'Trava adesiva',
      'Fecho com alarme'
    ],
    comoInstalar: [
      'Protetor de dobradiça: fixar na parte superior da porta',
      'Trava U: simplesmente encaixar na porta',
      'Batente: posicionar na parte inferior',
      'Verificar se não atrapalha passagem',
      'Testar abertura e fechamento'
    ],
    ondeUsar: [
      'Quartos',
      'Banheiros',
      'Armários',
      'Portas externas',
      'Áreas de serviço',
      'Garagens'
    ],
    faixaPreco: 'R$ 15 a R$ 60 (unidade ou kit)',
    ondeComprar: [
      'Lojas de ferragens',
      'E-commerce',
      'Lojas de bebê',
      'Home centers'
    ],
    dicas: [
      'Use protetor de dobradiça em portas que batem com força',
      'Travas U são práticas para uso temporário',
      'Considere cores discretas para não chamar atenção da criança',
      'Instale em altura que a criança não alcance'
    ],
    cuidados: [
      'Não deixe porta totalmente aberta (pode bater)',
      'Substitua se danificados',
      'Em dias de vento, reforce proteção',
      'Ensine crianças maiores sobre o perigo'
    ]
  },
  {
    id: 4,
    nome: 'Proteções para Tomadas',
    emoji: '🔌',
    categoria: 'Proteção Elétrica',
    nivelImportancia: 'Essencial',
    descricao: 'Dispositivos que bloqueiam acesso de crianças às tomadas',
    paraQueServe: [
      'Prevenir choques elétricos',
      'Bloquear curiosidade infantil',
      'Impedir inserção de objetos metálicos',
      'Proteger contra acidentes fatais',
      'Criar barreira física de segurança'
    ],
    tipos: [
      'Tampa simples (plug)',
      'Tampa com chave giratória',
      'Tampa com trava de segurança',
      'Protetor de tomada com capa',
      'Tomada com proteção interna (mais segura)'
    ],
    comoInstalar: [
      'Tampa simples: apenas encaixar na tomada',
      'Tampa com chave: encaixar e girar para travar',
      'Verificar se encaixe está firme',
      'Testar se criança não consegue remover',
      'Instalar em TODAS as tomadas acessíveis'
    ],
    ondeUsar: [
      'Todas as tomadas baixas',
      'Tomadas em quartos infantis',
      'Tomadas na sala',
      'Tomadas no banheiro',
      'Extensões e benjamins',
      'Qualquer tomada ao alcance de crianças'
    ],
    faixaPreco: 'R$ 10 a R$ 40 (kit com 10-20 unidades)',
    ondeComprar: [
      'Lojas de material elétrico',
      'Supermercados',
      'Farmácias',
      'E-commerce',
      'Lojas de bebê'
    ],
    dicas: [
      'Compre quantidade suficiente para a casa toda',
      'Prefira modelos com trava (mais seguros)',
      'Considere trocar tomadas antigas por modelos com proteção interna',
      'Verifique se o modelo é compatível com suas tomadas (padrão brasileiro)'
    ],
    cuidados: [
      'NÃO use em tomadas que você usa diariamente (praticidade)',
      'Verifique se não soltam facilmente',
      'Substitua protetores danificados',
      'Ensine crianças maiores sobre o perigo da eletricidade',
      'Nunca deixe tomadas sem proteção ao alcance de crianças'
    ]
  },
  {
    id: 5,
    nome: 'Grades "Babygade"',
    emoji: '⛔',
    categoria: 'Bloqueio de Áreas',
    nivelImportancia: 'Essencial',
    descricao: 'Grades de segurança para bloquear acesso a áreas perigosas',
    paraQueServe: [
      'Bloquear acesso a escadas',
      'Impedir entrada na cozinha',
      'Proteger acesso a piscinas',
      'Isolar áreas de risco',
      'Delimitar espaço seguro do bebê'
    ],
    tipos: [
      'Grade com pressão (sem furos)',
      'Grade parafusada (mais segura)',
      'Grade retrátil',
      'Grade de canto (em L)',
      'Cercadinho portátil'
    ],
    comoInstalar: [
      'Medir corretamente o vão',
      'Para escadas: instalar no topo E na base',
      'Grade de pressão: ajustar firmemente',
      'Grade parafusada: fixar com buchas apropriadas',
      'Testar resistência antes de confiar',
      'Altura mínima: 75cm'
    ],
    ondeUsar: [
      'Topo de escadas (obrigatório)',
      'Base de escadas',
      'Entrada da cozinha',
      'Acesso à área de serviço',
      'Portas de varanda/sacada',
      'Áreas com piscina'
    ],
    faixaPreco: 'R$ 150 a R$ 600 (dependendo do tamanho e modelo)',
    ondeComprar: [
      'Lojas especializadas em bebê',
      'E-commerce',
      'Grandes varejistas (Magazine Luiza, etc)',
      'Marketplaces'
    ],
    dicas: [
      'SEMPRE use grade no topo da escada',
      'Prefira modelos parafusados para escadas',
      'Grade de pressão pode ser usada em áreas menos críticas',
      'Verifique se a grade abre para fora (nunca para dentro da escada)',
      'Certifique-se que não há espaço para a criança passar'
    ],
    cuidados: [
      'NUNCA use grade de pressão no topo de escadas',
      'Verifique diariamente se está firme',
      'Ensine todos os adultos a abrir/fechar corretamente',
      'Mantenha sempre fechada',
      'Não use grades improvisadas ou adaptadas',
      'Substitua se apresentar folgas'
    ]
  },
  {
    id: 6,
    nome: 'Telas de Proteção',
    emoji: '🪟',
    categoria: 'Proteção de Altura',
    nivelImportancia: 'Essencial',
    descricao: 'Telas de segurança para janelas, sacadas e varandas',
    paraQueServe: [
      'PREVENIR QUEDAS FATAIS de altura',
      'Obrigatório por lei em muitas cidades',
      'Proteger crianças e pets',
      'Permitir ventilação segura',
      'Dar tranquilidade aos pais'
    ],
    tipos: [
      'Tela de nylon multifilamento',
      'Tela de polietileno',
      'Tela de aço inox (mais resistente)',
      'Com ou sem acabamento estético',
      'Várias espessuras (3mm, 5mm)'
    ],
    comoInstalar: [
      '⚠️ INSTALAÇÃO DEVE SER FEITA POR PROFISSIONAL',
      'Verificar certificação da tela (INMETRO)',
      'Fixação em todos os pontos da janela/sacada',
      'Usar ganchos apropriados',
      'Testar resistência após instalação',
      'Revisão periódica obrigatória'
    ],
    ondeUsar: [
      '🚨 TODAS as janelas acima do térreo',
      'Sacadas e varandas',
      'Áreas de churrasqueira em altura',
      'Mezaninos',
      'Qualquer abertura acima de 1 metro do solo'
    ],
    faixaPreco: 'R$ 80 a R$ 200 por m² (com instalação)',
    ondeComprar: [
      'Empresas especializadas em redes de proteção',
      'Instaladores certificados',
      'Não compre e instale sozinho - risco de falha'
    ],
    dicas: [
      '🚨 ESSENCIAL: Não more em altura sem tela de proteção',
      'Verifique certificação INMETRO',
      'Peça garantia do instalador',
      'Faça revisão anual',
      'Não tente economizar - é questão de vida',
      'Em muitas cidades é OBRIGATÓRIO por lei'
    ],
    cuidados: [
      'Inspecione visualmente mensalmente',
      'Verifique se há rompimentos ou desgaste',
      'Não pendure roupas ou objetos pesados',
      'Sol e chuva desgastam ao longo do tempo',
      'Substitua a cada 3-5 anos ou conforme recomendação',
      'NUNCA confie apenas na tela - supervisione crianças'
    ]
  },
  {
    id: 7,
    nome: 'EPI Doméstico',
    emoji: '🧤',
    categoria: 'Equipamento de Proteção',
    nivelImportancia: 'Recomendado',
    descricao: 'Equipamentos de proteção individual para uso em tarefas domésticas',
    paraQueServe: [
      'Proteger durante limpeza pesada',
      'Prevenir acidentes em reformas',
      'Evitar contato com produtos químicos',
      'Proteger durante jardinagem',
      'Segurança em manutenções'
    ],
    tipos: [
      'Luvas de proteção (látex, nitrilo, borracha)',
      'Óculos de proteção',
      'Máscara respiratória (PFF2, P100)',
      'Capacete (reformas)',
      'Botas de segurança',
      'Avental impermeável'
    ],
    comoInstalar: [
      'Luvas: escolher tamanho adequado',
      'Óculos: ajustar às têmporas',
      'Máscara: ajustar ao rosto sem folgas',
      'Capacete: ajustar tira de segurança',
      'Verificar integridade antes do uso'
    ],
    ondeUsar: [
      'Limpeza com produtos químicos fortes',
      'Desentupimento de ralos',
      'Pintura e reformas',
      'Jardinagem (poda, veneno)',
      'Troca de lâmpadas em altura',
      'Limpeza de caixa d\'água'
    ],
    faixaPreco: 'R$ 10 a R$ 100 (dependendo do item)',
    ondeComprar: [
      'Lojas de EPI',
      'Lojas de ferragens',
      'Supermercados (luvas básicas)',
      'E-commerce',
      'Farmácias (máscaras)'
    ],
    dicas: [
      'Tenha kit básico sempre em casa',
      'Luvas de nitrilo são mais resistentes que látex',
      'Máscara PFF2 protege contra poeira e produtos químicos',
      'Óculos evitam respingos nos olhos',
      'Use SEMPRE ao manusear produtos perigosos'
    ],
    cuidados: [
      'Verifique validade e integridade',
      'Descarte itens danificados',
      'Lave luvas reutilizáveis após uso',
      'Guarde em local seco',
      'Não use EPI vencido ou danificado',
      'Ensine familiares a usar corretamente'
    ]
  }
];

export default function DispositivosSegurancaScreen({ navigation }) {
  const { theme } = useTheme();
  const styles = getStyles(theme);

  const getNivelColor = (nivel) => {
    switch (nivel) {
      case 'Essencial':
        return '#D32F2F';
      case 'Recomendado':
        return '#FF9800';
      case 'Opcional':
        return '#4CAF50';
      default:
        return '#757575';
    }
  };

  const renderDispositivo = (dispositivo) => (
    <TouchableOpacity
      key={dispositivo.id}
      style={styles.card}
      onPress={() => navigation.navigate('DispositivoDetail', { dispositivo })}
      activeOpacity={0.7}
    >
      <View style={styles.cardContent}>
        <Text style={styles.emoji}>{dispositivo.emoji}</Text>
        <View style={styles.cardInfo}>
          <Text style={styles.cardTitle}>{dispositivo.nome}</Text>
          <Text style={styles.cardSubtitle}>{dispositivo.categoria}</Text>
          <View style={[styles.badge, { backgroundColor: getNivelColor(dispositivo.nivelImportancia) }]}>
            <Text style={styles.badgeText}>{dispositivo.nivelImportancia}</Text>
          </View>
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
            <CustomIcon name="itens-protecao" size={20} />
            <Text style={styles.headerTitle}> Dispositivos de Segurança</Text>
          </View>
          <Text style={styles.headerSubtitle}>
            Equipamentos essenciais para proteger sua casa e sua família
          </Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>💡 Por que usar dispositivos de segurança?</Text>
          <Text style={styles.infoText}>
            A prevenção de acidentes domésticos começa com a instalação adequada de dispositivos de segurança. 
            Muitos acidentes podem ser evitados com equipamentos simples e acessíveis.
          </Text>
        </View>

        <View style={styles.section}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <CustomIcon name="checklists" size={20} />
            <Text style={styles.sectionTitle}> Dispositivos Disponíveis</Text>
          </View>
          {DISPOSITIVOS.map(dispositivo => renderDispositivo(dispositivo))}
        </View>

        <View style={styles.warningCard}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <CustomIcon name="alerta" size={20} />
            <Text style={styles.warningTitle}> Atenção</Text>
          </View>
          <Text style={styles.warningText}>
            • Dispositivos de segurança NÃO substituem a supervisão de adultos{'\n'}
            • Instale em TODOS os locais necessários, não apenas alguns{'\n'}
            • Verifique regularmente se continuam funcionando{'\n'}
            • Substitua dispositivos danificados imediatamente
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
    backgroundColor: '#9C27B0',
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
    backgroundColor: '#F3E5F5',
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#9C27B0',
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#6A1B9A',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#4A148C',
    lineHeight: 20,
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
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 14,
    color: theme.subText,
    marginBottom: 8,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  arrow: {
    fontSize: 32,
    color: theme.subText,
    marginLeft: 8,
  },
  warningCard: {
    margin: 16,
    marginTop: 0,
    padding: 16,
    backgroundColor: '#FFF3E0',
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#FF9800',
  },
  warningTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#E65100',
    marginBottom: 8,
  },
  warningText: {
    fontSize: 14,
    color: '#E65100',
    lineHeight: 22,
  },
});

