/**
 * produtos_scanner.js
 * Base de dados de produtos perigosos para scanner
 * Códigos de barras comuns de produtos domésticos
 */

export const PRODUTOS_PERIGOSOS = {
  // Produtos de limpeza comuns
  '7891022100105': {
    nome: 'Água Sanitária',
    categoria: 'Produto de Limpeza',
    perigo: 'Muito Alto',
    componentes: ['Hipoclorito de sódio 2-2,5%'],
    riscos: [
      'Corrosivo - queimaduras na pele, olhos e mucosas',
      'Tóxico se ingerido',
      'Emite gases tóxicos se misturado com ácidos',
      'NUNCA misturar com outros produtos'
    ],
    primeiros_socorros: {
      ingestao: 'NÃO induzir vômito. Dar água ou leite. Chamar CIATOX imediatamente.',
      pele: 'Lavar com água corrente por 15 minutos.',
      olhos: 'Lavar com água corrente por 15 minutos. Procurar oftalmologista.',
      inalacao: 'Levar para local ventilado. Se persistir, procurar médico.'
    },
    prevencao: [
      'Manter fora do alcance de crianças',
      'Usar em local ventilado',
      'Usar luvas ao manusear',
      'Nunca reutilizar embalagem'
    ],
    icone: '🧴',
    cor: '#F44336'
  },

  '7896004701516': {
    nome: 'Detergente Neutro',
    categoria: 'Produto de Limpeza',
    perigo: 'Médio',
    componentes: ['Surfactantes aniônicos', 'Preservantes'],
    riscos: [
      'Irritante para olhos',
      'Pode causar irritação na pele',
      'Tóxico se ingerido em grandes quantidades'
    ],
    primeiros_socorros: {
      ingestao: 'Dar água. Se ingeriu muito, procurar médico.',
      pele: 'Lavar com água e sabão.',
      olhos: 'Lavar com água corrente por 10 minutos.',
      inalacao: 'Levar para local ventilado.'
    },
    prevencao: [
      'Manter fora do alcance de crianças',
      'Não ingerir',
      'Em caso de contato com olhos, lavar imediatamente'
    ],
    icone: '🧼',
    cor: '#FF9800'
  },

  '7891022101201': {
    nome: 'Desinfetante',
    categoria: 'Produto de Limpeza',
    perigo: 'Alto',
    componentes: ['Cloreto de benzalcônio', 'Álcool', 'Fragrâncias'],
    riscos: [
      'Irritante para pele e olhos',
      'Tóxico se ingerido',
      'Pode causar queimaduras químicas',
      'Vapores podem irritar vias respiratórias'
    ],
    primeiros_socorros: {
      ingestao: 'NÃO induzir vômito. Dar água. Chamar CIATOX.',
      pele: 'Lavar com água e sabão por 10 minutos.',
      olhos: 'Lavar com água corrente por 15 minutos.',
      inalacao: 'Ar fresco. Se persistir, procurar médico.'
    },
    prevencao: [
      'Usar em ambiente ventilado',
      'Usar luvas',
      'Não misturar com outros produtos',
      'Manter longe de crianças e pets'
    ],
    icone: '🧴',
    cor: '#F44336'
  },

  // Exemplo genérico para produtos não cadastrados
  'default': {
    nome: 'Produto não identificado',
    categoria: 'Produto Doméstico',
    perigo: 'Desconhecido',
    riscos: [
      'Produto não identificado em nossa base de dados',
      'Por segurança, trate como potencialmente perigoso'
    ],
    primeiros_socorros: {
      ingestao: 'LIGAR IMEDIATAMENTE para CIATOX: 0800-722-6001',
      pele: 'Lavar com água corrente',
      olhos: 'Lavar com água corrente por 15 minutos',
      inalacao: 'Levar para local ventilado'
    },
    prevencao: [
      'Ler sempre o rótulo antes de usar',
      'Manter fora do alcance de crianças',
      'Seguir instruções do fabricante'
    ],
    icone: '⚠️',
    cor: '#FFC107'
  }
};

/**
 * Busca produto por código de barras
 * @param {string} codigo - Código de barras
 * @returns {object} - Dados do produto ou produto default
 */
export const buscarProduto = (codigo) => {
  return PRODUTOS_PERIGOSOS[codigo] || {
    ...PRODUTOS_PERIGOSOS['default'],
    codigo_barras: codigo
  };
};

/**
 * Categorias de perigo
 */
export const NIVEIS_PERIGO = {
  'Muito Alto': {
    cor: '#D32F2F',
    icone: '🔴',
    descricao: 'EXTREMAMENTE PERIGOSO - Manter longe de crianças e pets'
  },
  'Alto': {
    cor: '#F44336',
    icone: '🟠',
    descricao: 'MUITO PERIGOSO - Usar com extrema cautela'
  },
  'Médio': {
    cor: '#FF9800',
    icone: '🟡',
    descricao: 'CUIDADO - Potencialmente perigoso'
  },
  'Baixo': {
    cor: '#FFC107',
    icone: '🟢',
    descricao: 'BAIXO RISCO - Usar conforme instruções'
  },
  'Desconhecido': {
    cor: '#9E9E9E',
    icone: '❓',
    descricao: 'PERIGO DESCONHECIDO - Trate com cautela'
  }
};

/**
 * Dicas gerais de segurança
 */
export const DICAS_SEGURANCA = [
  'NUNCA misture produtos de limpeza',
  'SEMPRE leia o rótulo antes de usar',
  'Mantenha produtos na embalagem original',
  'Não reutilize embalagens de produtos perigosos',
  'Mantenha CIATOX na agenda: 0800-722-6001',
  'Use luvas ao manusear produtos químicos',
  'Mantenha ambiente ventilado',
  'Em caso de acidente, ligue IMEDIATAMENTE para CIATOX'
];

export default PRODUTOS_PERIGOSOS;
