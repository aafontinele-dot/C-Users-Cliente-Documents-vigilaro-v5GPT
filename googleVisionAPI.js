/**
 * googleVisionAPI.js
 * Helper para integração com Google Cloud Vision API
 * Análise de riscos em imagens
 */

// TODO: Adicionar sua chave API do Google Cloud Vision
const GOOGLE_VISION_API_KEY = 'SUA_API_KEY_AQUI';
const GOOGLE_VISION_URL = `https://vision.googleapis.com/v1/images:annotate?key=${GOOGLE_VISION_API_KEY}`;

/**
 * Analisa imagem usando Google Vision API
 * @param {string} base64Image - Imagem em base64
 * @returns {Promise<object>} - Resultado da análise
 */
export const analisarImagemComGoogleVision = async (base64Image) => {
  try {
    const requestBody = {
      requests: [
        {
          image: {
            content: base64Image,
          },
          features: [
            { type: 'LABEL_DETECTION', maxResults: 20 },
            { type: 'OBJECT_LOCALIZATION', maxResults: 20 },
            { type: 'SAFE_SEARCH_DETECTION' },
          ],
        },
      ],
    };

    const response = await fetch(GOOGLE_VISION_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      throw new Error('Erro na requisição para Google Vision API');
    }

    const data = await response.json();
    return processarResultadoGoogleVision(data);
  } catch (error) {
    console.error('Erro ao analisar com Google Vision:', error);
    throw error;
  }
};

/**
 * Processa resultado bruto da Google Vision e identifica riscos
 * @param {object} googleVisionData - Dados retornados pela API
 * @returns {object} - Riscos estruturados
 */
const processarResultadoGoogleVision = (googleVisionData) => {
  const response = googleVisionData.responses[0];
  
  if (!response) {
    throw new Error('Resposta inválida da API');
  }

  const labels = response.labelAnnotations || [];
  const objects = response.localizedObjectAnnotations || [];
  
  // Extrai descrições
  const labelsDetectados = labels.map(l => l.description.toLowerCase());
  const objetosDetectados = objects.map(o => o.name);

  // Identifica riscos baseado nos labels e objetos
  const riscos = identificarRiscos(labelsDetectados, objetosDetectados);

  // Gera recomendações
  const recomendacoes = gerarRecomendacoes(riscos);

  // Determina nível geral de risco
  const nivelGeral = determinarNivelGeral(riscos);

  return {
    riscosDetectados: riscos,
    objetosDetectados: [...new Set([...objetosDetectados, ...labelsDetectados])].slice(0, 10),
    recomendacoes,
    nivelGeralRisco: nivelGeral,
    rawData: response, // Dados brutos para debug
  };
};

/**
 * Identifica riscos baseado em labels e objetos detectados
 * @param {array} labels - Labels detectados
 * @param {array} objects - Objetos detectados
 * @returns {array} - Lista de riscos identificados
 */
const identificarRiscos = (labels, objects) => {
  const riscos = [];

  // Dicionário de riscos por palavras-chave
  const riscosPorPalavraChave = {
    // Produtos químicos e limpeza
    'cleaning supply': {
      tipo: 'Produtos de Limpeza',
      descricao: 'Produtos químicos de limpeza detectados',
      nivel: 'alto',
      icone: '🧴',
      localizacao: 'Área detectada',
    },
    'chemical': {
      tipo: 'Produtos Químicos',
      descricao: 'Produtos químicos ao alcance',
      nivel: 'alto',
      icone: '⚠️',
      localizacao: 'Ambiente',
    },
    'bottle': {
      tipo: 'Frascos/Produtos',
      descricao: 'Frascos que podem conter substâncias perigosas',
      nivel: 'medio',
      icone: '🧴',
      localizacao: 'Superfície',
    },

    // Elétricos
    'electrical': {
      tipo: 'Equipamento Elétrico',
      descricao: 'Equipamentos elétricos expostos',
      nivel: 'medio',
      icone: '⚡',
      localizacao: 'Área detectada',
    },
    'outlet': {
      tipo: 'Tomadas',
      descricao: 'Tomadas sem proteção',
      nivel: 'medio',
      icone: '🔌',
      localizacao: 'Parede',
    },
    'wire': {
      tipo: 'Fios Expostos',
      descricao: 'Fios elétricos aparentes',
      nivel: 'alto',
      icone: '⚡',
      localizacao: 'Área detectada',
    },

    // Móveis e objetos perigosos
    'stairs': {
      tipo: 'Escada',
      descricao: 'Escada sem proteção visível',
      nivel: 'alto',
      icone: '🪜',
      localizacao: 'Acesso vertical',
    },
    'knife': {
      tipo: 'Objetos Cortantes',
      descricao: 'Objetos cortantes ao alcance',
      nivel: 'alto',
      icone: '🔪',
      localizacao: 'Superfície',
    },
    'sharp': {
      tipo: 'Objetos Pontiagudos',
      descricao: 'Objetos pontiagudos detectados',
      nivel: 'medio',
      icone: '⚠️',
      localizacao: 'Área',
    },
    'table': {
      tipo: 'Móveis com Quinas',
      descricao: 'Móveis com quinas expostas',
      nivel: 'medio',
      icone: '📐',
      localizacao: 'Mobília',
    },

    // Água e piscina
    'pool': {
      tipo: 'Piscina',
      descricao: 'Piscina sem cercado visível',
      nivel: 'alto',
      icone: '🏊',
      localizacao: 'Área externa',
    },
    'water': {
      tipo: 'Água',
      descricao: 'Área com água - risco de afogamento',
      nivel: 'medio',
      icone: '💧',
      localizacao: 'Área detectada',
    },

    // Cozinha
    'stove': {
      tipo: 'Fogão',
      descricao: 'Fogão sem proteção',
      nivel: 'alto',
      icone: '🔥',
      localizacao: 'Cozinha',
    },
    'oven': {
      tipo: 'Forno',
      descricao: 'Forno acessível',
      nivel: 'medio',
      icone: '🔥',
      localizacao: 'Cozinha',
    },

    // Medicamentos
    'medicine': {
      tipo: 'Medicamentos',
      descricao: 'Medicamentos ao alcance',
      nivel: 'alto',
      icone: '💊',
      localizacao: 'Superfície',
    },
    'pill': {
      tipo: 'Medicamentos',
      descricao: 'Remédios acessíveis',
      nivel: 'alto',
      icone: '💊',
      localizacao: 'Área detectada',
    },
  };

  // Verifica cada label/objeto contra o dicionário
  const todosItens = [...labels, ...objects.map(o => o.toLowerCase())];
  
  todosItens.forEach(item => {
    Object.keys(riscosPorPalavraChave).forEach(palavra => {
      if (item.includes(palavra)) {
        // Evita duplicatas
        const jaExiste = riscos.some(r => r.tipo === riscosPorPalavraChave[palavra].tipo);
        if (!jaExiste) {
          riscos.push(riscosPorPalavraChave[palavra]);
        }
      }
    });
  });

  // Se não detectou nenhum risco específico, retorna análise genérica
  if (riscos.length === 0) {
    riscos.push({
      tipo: 'Análise Geral',
      descricao: 'Nenhum risco crítico detectado nesta imagem',
      nivel: 'baixo',
      icone: '✅',
      localizacao: 'Ambiente geral',
    });
  }

  return riscos.slice(0, 5); // Limita a 5 riscos mais relevantes
};

/**
 * Gera recomendações baseadas nos riscos identificados
 * @param {array} riscos - Riscos detectados
 * @returns {array} - Lista de recomendações
 */
const gerarRecomendacoes = (riscos) => {
  const recomendacoesPorTipo = {
    'Produtos de Limpeza': [
      'Mantenha produtos de limpeza em armários altos e trancados',
      'Use travas de segurança em armários baixos',
      'Nunca reutilize embalagens de produtos de limpeza',
    ],
    'Produtos Químicos': [
      'Armazene produtos químicos fora do alcance de crianças',
      'Mantenha produtos na embalagem original',
      'Tenha o número do CIATOX sempre à mão',
    ],
    'Tomadas': [
      'Instale protetores em todas as tomadas acessíveis',
      'Mantenha fios organizados e fora do alcance',
    ],
    'Escada': [
      'Instale portões de segurança no topo e base da escada',
      'Verifique a firmeza do corrimão',
      'Mantenha escada livre de objetos',
    ],
    'Objetos Cortantes': [
      'Guarde facas e objetos cortantes em gavetas altas',
      'Use travas em gavetas com objetos perigosos',
    ],
    'Piscina': [
      'Instale cerca com portão que trava automaticamente',
      'Nunca deixe crianças sozinhas perto da água',
      'Mantenha boia salva-vidas acessível',
    ],
    'Fogão': [
      'Use grades de proteção no fogão',
      'Cozinhe nas bocas de trás com cabos virados para dentro',
      'Nunca deixe crianças sozinhas na cozinha',
    ],
    'Medicamentos': [
      'Guarde medicamentos em local alto e trancado',
      'Nunca deixe remédios em bolsas ou mesas',
      'Descarte medicamentos vencidos adequadamente',
    ],
  };

  const recomendacoes = [];
  
  riscos.forEach(risco => {
    const recs = recomendacoesPorTipo[risco.tipo];
    if (recs) {
      recomendacoes.push(...recs);
    }
  });

  // Remove duplicatas
  const recomendacoesUnicas = [...new Set(recomendacoes)];

  // Se não há recomendações específicas, adiciona genéricas
  if (recomendacoesUnicas.length === 0) {
    return [
      'Realize inspeções regulares de segurança',
      'Mantenha ambientes organizados e limpos',
      'Instale detectores de fumaça em todos os ambientes',
      'Tenha um kit de primeiros socorros completo',
    ];
  }

  return recomendacoesUnicas.slice(0, 6);
};

/**
 * Determina nível geral de risco
 * @param {array} riscos - Riscos detectados
 * @returns {string} - 'alto', 'medio' ou 'baixo'
 */
const determinarNivelGeral = (riscos) => {
  if (riscos.some(r => r.nivel === 'alto')) {
    return 'alto';
  }
  if (riscos.some(r => r.nivel === 'medio')) {
    return 'medio';
  }
  return 'baixo';
};

/**
 * Função para usar enquanto não tiver API Key configurada
 * Gera resultado simulado para testes
 */
export const analisarImagemSimulada = async () => {
  // Simula delay de API
  await new Promise(resolve => setTimeout(resolve, 1500));

  const exemplos = [
    {
      riscosDetectados: [
        {
          tipo: 'Produtos Químicos',
          descricao: 'Produtos de limpeza ao alcance de crianças',
          nivel: 'alto',
          icone: '🧴',
          localizacao: 'Armário baixo',
        },
        {
          tipo: 'Tomadas Expostas',
          descricao: 'Tomadas sem proteção',
          nivel: 'medio',
          icone: '🔌',
          localizacao: 'Parede próxima ao chão',
        },
      ],
      objetosDetectados: [
        'Produtos de limpeza',
        'Tomadas elétricas',
        'Móveis',
        'Parede',
        'Piso',
      ],
      recomendacoes: [
        'Instale travas de segurança nos armários baixos',
        'Utilize protetores de tomada',
        'Mantenha produtos de limpeza em local alto e trancado',
        'Verifique se há móveis que podem ser escalados',
      ],
      nivelGeralRisco: 'alto',
    },
    {
      riscosDetectados: [
        {
          tipo: 'Escada',
          descricao: 'Escada sem portão de segurança visível',
          nivel: 'alto',
          icone: '🪜',
          localizacao: 'Acesso vertical',
        },
      ],
      objetosDetectados: [
        'Escada',
        'Corrimão',
        'Degraus',
      ],
      recomendacoes: [
        'Instale portão de segurança no topo e base da escada',
        'Verifique firmeza do corrimão',
        'Mantenha escada livre de objetos',
        'Considere fitas antiderrapantes nos degraus',
      ],
      nivelGeralRisco: 'alto',
    },
    {
      riscosDetectados: [
        {
          tipo: 'Móveis com Quinas',
          descricao: 'Quinas de móveis expostas',
          nivel: 'medio',
          icone: '📐',
          localizacao: 'Mesa de centro',
        },
      ],
      objetosDetectados: [
        'Mesa',
        'Sofá',
        'Decoração',
        'Sala',
      ],
      recomendacoes: [
        'Instale protetores de quina em móveis baixos',
        'Considere móveis com bordas arredondadas',
        'Fixe móveis altos na parede',
        'Organize cabos e fios',
      ],
      nivelGeralRisco: 'medio',
    },
  ];

  return exemplos[Math.floor(Math.random() * exemplos.length)];
};

export default {
  analisarImagemComGoogleVision,
  analisarImagemSimulada,
};
