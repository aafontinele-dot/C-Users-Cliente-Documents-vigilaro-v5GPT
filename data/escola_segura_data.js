/**
 * escola_segura_data.js
 * Dados do checklist Escola Segura
 * Vigilaro Care V5
 * 
 * Fonte: Ministério da Educação, Corpo de Bombeiros, ABNT
 * Atualizado: Novembro/2025
 */

// ============================================
// CHECKLIST ESCOLA SEGURA
// ============================================

export const CHECKLIST_ESCOLA_SEGURA = {
  id: 'escola-segura',
  nome: 'Escola Segura',
  icone: '🏫',
  cor: '#4169E1',
  descricao: 'Checklist completo para avaliar segurança da instituição de ensino',
  
  introducao: `Ao matricular crianças em uma escola, é fundamental avaliar as condições de segurança do ambiente. Este checklist ajuda pais e responsáveis a verificar se a instituição está preparada para prevenir acidentes.

IMPORTANTE: Solicite um tour pelas instalações e não hesite em fazer perguntas sobre segurança.`,
  
  categorias: [
    {
      id: 'estrutura-fisica',
      nome: 'Estrutura Física',
      icone: '🏗️',
      cor: '#FF8C00',
      
      itens: [
        {
          id: 'escadas-rampas',
          texto: 'Escadas e rampas possuem piso antiderrapante',
          critico: true,
          detalhes: 'Superfícies antiderrapantes previnem quedas, especialmente em dias de chuva.'
        },
        {
          id: 'corrimao',
          texto: 'Corrimãos instalados em escadas e rampas',
          critico: true,
          detalhes: 'Corrimãos devem estar em ambos os lados e em altura adequada para as crianças.'
        },
        {
          id: 'corrimao-altura',
          texto: 'Altura dos corrimãos adequada às crianças',
          critico: false,
          detalhes: 'Para crianças pequenas, pode ser necessário corrimão duplo (um mais baixo).'
        },
        {
          id: 'janelas-protegidas',
          texto: 'Janelas possuem grades ou telas de proteção',
          critico: true,
          detalhes: 'Fundamental em andares superiores. Grades com espaçamento máximo de 6 cm.'
        },
        {
          id: 'vidros-seguros',
          texto: 'Vidros são temperados ou laminados',
          critico: true,
          detalhes: 'Vidros de segurança não se estilhaçam em pedaços cortantes.'
        },
        {
          id: 'tomadas-protegidas',
          texto: 'Tomadas protegidas com tampas ou em altura elevada',
          critico: true,
          detalhes: 'Previne choque elétrico. Tomadas baixas devem ter proteção.'
        },
        {
          id: 'fiacao-protegida',
          texto: 'Não há fiação elétrica aparente ou desencapada',
          critico: true,
          detalhes: 'Toda fiação deve estar embutida ou em conduítes.'
        },
        {
          id: 'iluminacao',
          texto: 'Iluminação adequada em todos os ambientes',
          critico: false,
          detalhes: 'Boa iluminação previne acidentes e favorece a aprendizagem.'
        },
        {
          id: 'ventilacao',
          texto: 'Ventilação adequada nas salas de aula',
          critico: false,
          detalhes: 'Ambiente bem ventilado previne propagação de doenças.'
        },
        {
          id: 'saidas-emergencia',
          texto: 'Saídas de emergência sinalizadas e desobstruídas',
          critico: true,
          detalhes: 'Fundamental para evacuação rápida em caso de emergência.'
        },
        {
          id: 'extintores',
          texto: 'Extintores de incêndio visíveis e dentro da validade',
          critico: true,
          detalhes: 'Verificar se há extintores suficientes e se estão em locais acessíveis.'
        },
        {
          id: 'piso-conservacao',
          texto: 'Pisos em bom estado (sem buracos, desníveis)',
          critico: true,
          detalhes: 'Pisos irregulares são grande causa de quedas.'
        }
      ]
    },
    
    {
      id: 'mobiliario',
      nome: 'Mobiliário e Equipamentos',
      icone: '🪑',
      cor: '#8B4513',
      
      itens: [
        {
          id: 'moveis-adequados',
          texto: 'Móveis adequados à faixa etária das crianças',
          critico: true,
          detalhes: 'Mesas, cadeiras e prateleiras devem ter altura apropriada.'
        },
        {
          id: 'moveis-estabilidade',
          texto: 'Móveis fixados ou com boa estabilidade',
          critico: true,
          detalhes: 'Estantes e armários altos devem ser fixados na parede.'
        },
        {
          id: 'quinas-protegidas',
          texto: 'Quinas de móveis protegidas ou arredondadas',
          critico: false,
          detalhes: 'Protetores de quina previnem ferimentos em quedas.'
        },
        {
          id: 'moveis-conservacao',
          texto: 'Móveis em bom estado de conservação',
          critico: true,
          detalhes: 'Sem lascas, pregos expostos ou partes quebradas.'
        },
        {
          id: 'bercos-certificados',
          texto: 'Berços certificados pelo Inmetro (para berçários)',
          critico: true,
          detalhes: 'Verificar selo do Inmetro e conformidade com normas ABNT.'
        },
        {
          id: 'bercos-individuais',
          texto: 'Um bebê por berço (nunca compartilhado)',
          critico: true,
          detalhes: 'Compartilhar berço aumenta risco de sufocação.'
        },
        {
          id: 'bercos-grades',
          texto: 'Grades dos berços com espaçamento adequado (máx 6 cm)',
          critico: true,
          detalhes: 'Evita que cabeça do bebê fique presa.'
        }
      ]
    },
    
    {
      id: 'banheiros',
      nome: 'Banheiros',
      icone: '🚽',
      cor: '#4682B4',
      
      itens: [
        {
          id: 'banheiro-idade',
          texto: 'Banheiros adaptados à faixa etária',
          critico: true,
          detalhes: 'Vasos sanitários, pias e torneiras em altura acessível para as crianças.'
        },
        {
          id: 'banheiro-higiene',
          texto: 'Banheiros limpos e bem conservados',
          critico: true,
          detalhes: 'Higiene previne doenças e infecções.'
        },
        {
          id: 'banheiro-privacidade',
          texto: 'Divisórias garantindo privacidade',
          critico: false,
          detalhes: 'Importante para desenvolvimento da autonomia e pudor.'
        },
        {
          id: 'banheiro-piso',
          texto: 'Piso antiderrapante',
          critico: true,
          detalhes: 'Fundamental para prevenir quedas em ambiente molhado.'
        },
        {
          id: 'banheiro-iluminacao',
          texto: 'Iluminação adequada',
          critico: false,
          detalhes: 'Boa visibilidade aumenta segurança.'
        },
        {
          id: 'banheiro-ventilacao',
          texto: 'Ventilação adequada',
          critico: false,
          detalhes: 'Previne mofo e umidade excessiva.'
        },
        {
          id: 'fraldario',
          texto: 'Fraldário com trocador seguro (para bebês)',
          critico: true,
          detalhes: 'Trocador com cintas de segurança e superfície antiderrapante.'
        }
      ]
    },
    
    {
      id: 'parquinho',
      nome: 'Parquinho e Área de Lazer',
      icone: '🎠',
      cor: '#32CD32',
      
      itens: [
        {
          id: 'parquinho-certificacao',
          texto: 'Brinquedos seguem recomendações da ABNT',
          critico: true,
          detalhes: 'Normas ABNT NBR 16071 garantem segurança dos equipamentos.'
        },
        {
          id: 'parquinho-manutencao',
          texto: 'Brinquedos recebem manutenção constante',
          critico: true,
          detalhes: 'Perguntar frequência das inspeções (recomendado: mensalmente).'
        },
        {
          id: 'parquinho-conservacao',
          texto: 'Brinquedos em bom estado (sem ferrugem, peças soltas)',
          critico: true,
          detalhes: 'Verificar parafusos, correntes, balanços e escorregadores.'
        },
        {
          id: 'parquinho-quinas',
          texto: 'Sem quinas afiadas ou partes cortantes',
          critico: true,
          detalhes: 'Bordas devem ser arredondadas.'
        },
        {
          id: 'parquinho-piso',
          texto: 'Piso absorvente de impacto (grama, areia, borracha)',
          critico: true,
          detalhes: 'Piso adequado reduz gravidade de quedas. Nunca concreto ou asfalto.'
        },
        {
          id: 'parquinho-piso-espessura',
          texto: 'Espessura adequada do piso absorvente',
          critico: true,
          detalhes: 'Areia ou material emborrachado com no mínimo 30 cm de profundidade.'
        },
        {
          id: 'parquinho-cercado',
          texto: 'Área do parquinho cercada ou delimitada',
          critico: false,
          detalhes: 'Impede que crianças corram para áreas perigosas.'
        },
        {
          id: 'parquinho-supervisao',
          texto: 'Há supervisão adulta constante no parquinho',
          critico: true,
          detalhes: 'Fundamental para intervenção rápida em acidentes.'
        },
        {
          id: 'parquinho-sombra',
          texto: 'Área com sombra ou cobertura',
          critico: false,
          detalhes: 'Protege do sol forte, especialmente em regiões quentes.'
        }
      ]
    },
    
    {
      id: 'area-esportiva',
      nome: 'Quadras e Equipamentos Esportivos',
      icone: '⚽',
      cor: '#FFD700',
      
      itens: [
        {
          id: 'quadra-piso',
          texto: 'Piso nivelado e capaz de absorver impacto',
          critico: true,
          detalhes: 'Piso emborrachado ou sintético é ideal. Evitar concreto puro.'
        },
        {
          id: 'quadra-drenagem',
          texto: 'Boa drenagem (não acumula água)',
          critico: false,
          detalhes: 'Previne escorregões e permite uso após chuva.'
        },
        {
          id: 'basquete-protecao',
          texto: 'Postes de basquete protegidos com espuma',
          critico: true,
          detalhes: 'Proteção acolchoada previne lesões em colisões.'
        },
        {
          id: 'traves-conservacao',
          texto: 'Traves de gol sem ferrugem',
          critico: true,
          detalhes: 'Estruturas enferrujadas podem quebrar ou causar tétano.'
        },
        {
          id: 'traves-fixacao',
          texto: 'Traves bem fixadas no solo',
          critico: true,
          detalhes: 'Traves soltas podem tombar e causar acidentes graves.'
        },
        {
          id: 'ganchos-protegidos',
          texto: 'Ganchos de rede protegidos',
          critico: true,
          detalhes: 'Ganchos expostos podem causar ferimentos.'
        },
        {
          id: 'arquibancada',
          texto: 'Arquibancadas seguras (se houver)',
          critico: false,
          detalhes: 'Com corrimãos e espaçamento adequado entre assentos.'
        }
      ]
    },
    
    {
      id: 'piscina',
      nome: 'Piscina (se houver)',
      icone: '🏊',
      cor: '#00CED1',
      
      itens: [
        {
          id: 'piscina-cerca',
          texto: 'Piscina cercada por grade',
          critico: true,
          detalhes: 'Cerca de no mínimo 1,5m de altura ao redor de toda a piscina.'
        },
        {
          id: 'piscina-portao',
          texto: 'Portão com trava de segurança',
          critico: true,
          detalhes: 'Portão deve trancar automaticamente e ter trava fora do alcance de crianças.'
        },
        {
          id: 'piscina-acesso',
          texto: 'Acesso bloqueado quando não em uso',
          critico: true,
          detalhes: 'Crianças não devem ter acesso à área da piscina sem supervisão.'
        },
        {
          id: 'piscina-profundidade',
          texto: 'Profundidade claramente sinalizada',
          critico: true,
          detalhes: 'Marcações visíveis das profundidades.'
        },
        {
          id: 'piscina-escada',
          texto: 'Escada/degraus com corrimão',
          critico: true,
          detalhes: 'Entrada e saída seguras da piscina.'
        },
        {
          id: 'piscina-borda',
          texto: 'Bordas antiderrapantes',
          critico: true,
          detalhes: 'Previne escorregões ao redor da piscina.'
        },
        {
          id: 'piscina-equipamentos',
          texto: 'Equipamentos de salvamento acessíveis (boia, vara)',
          critico: true,
          detalhes: 'Devem estar sempre disponíveis para uso imediato.'
        },
        {
          id: 'piscina-supervisao',
          texto: 'Supervisor/monitor capacitado sempre presente',
          critico: true,
          detalhes: 'Profissional com treinamento em salvamento aquático.'
        },
        {
          id: 'piscina-primeiros-socorros',
          texto: 'Kit de primeiros socorros próximo à piscina',
          critico: true,
          detalhes: 'Para atendimento imediato em caso de acidente.'
        },
        {
          id: 'piscina-higiene',
          texto: 'Água tratada e limpa',
          critico: true,
          detalhes: 'Análise periódica da qualidade da água (pH, cloro).'
        }
      ]
    },
    
    {
      id: 'refeitorio',
      nome: 'Refeitório/Cantina',
      icone: '🍽️',
      cor: '#FF6347',
      
      itens: [
        {
          id: 'refeitorio-higiene',
          texto: 'Ambiente limpo e higienizado',
          critico: true,
          detalhes: 'Limpeza frequente de mesas, cadeiras e pisos.'
        },
        {
          id: 'cozinha-separada',
          texto: 'Cozinha separada da área de refeição',
          critico: true,
          detalhes: 'Crianças não devem ter acesso à área de preparo.'
        },
        {
          id: 'alimentos-armazenamento',
          texto: 'Alimentos armazenados adequadamente',
          critico: true,
          detalhes: 'Refrigeração adequada e proteção contra pragas.'
        },
        {
          id: 'agua-potavel',
          texto: 'Água potável disponível',
          critico: true,
          detalhes: 'Bebedouros ou copos higienizados.'
        },
        {
          id: 'mesas-conservacao',
          texto: 'Mesas e cadeiras em bom estado',
          critico: false,
          detalhes: 'Sem lascas ou partes soltas.'
        },
        {
          id: 'alergias',
          texto: 'Controle de alergias alimentares',
          critico: true,
          detalhes: 'Escola tem protocolo para lidar com alergias.'
        }
      ]
    },
    
    {
      id: 'seguranca-geral',
      nome: 'Segurança Geral',
      icone: '🔒',
      cor: '#DC143C',
      
      itens: [
        {
          id: 'controle-acesso',
          texto: 'Controle de entrada e saída de pessoas',
          critico: true,
          detalhes: 'Recepção com identificação de visitantes.'
        },
        {
          id: 'portoes-trancados',
          texto: 'Portões mantidos trancados durante horário de aula',
          critico: true,
          detalhes: 'Impede saída não autorizada e entrada de estranhos.'
        },
        {
          id: 'cameras',
          texto: 'Sistema de câmeras de segurança (opcional)',
          critico: false,
          detalhes: 'Aumenta segurança e permite monitoramento.'
        },
        {
          id: 'plano-emergencia',
          texto: 'Plano de emergência e evacuação documentado',
          critico: true,
          detalhes: 'Rotinas de simulação de incêndio e evacuação.'
        },
        {
          id: 'simulacoes',
          texto: 'Simulações periódicas de evacuação',
          critico: true,
          detalhes: 'Recomendado: pelo menos 2 vezes ao ano.'
        },
        {
          id: 'primeiros-socorros',
          texto: 'Equipe treinada em primeiros socorros',
          critico: true,
          detalhes: 'Pelo menos um funcionário capacitado por turno.'
        },
        {
          id: 'medicamentos',
          texto: 'Protocolo para administração de medicamentos',
          critico: true,
          detalhes: 'Apenas com prescrição médica e autorização dos pais.'
        },
        {
          id: 'ficha-medica',
          texto: 'Fichas médicas das crianças atualizadas',
          critico: true,
          detalhes: 'Incluindo alergias, condições especiais e contatos de emergência.'
        },
        {
          id: 'enfermaria',
          texto: 'Espaço para atendimento de emergências',
          critico: false,
          detalhes: 'Sala de enfermaria ou espaço adequado para primeiros socorros.'
        },
        {
          id: 'comunicacao-pais',
          texto: 'Sistema de comunicação rápida com os pais',
          critico: true,
          detalhes: 'Telefones atualizados e meios de contato emergencial.'
        }
      ]
    },
    
    {
      id: 'professores',
      nome: 'Equipe e Capacitação',
      icone: '👨‍🏫',
      cor: '#9370DB',
      
      itens: [
        {
          id: 'numero-criancas',
          texto: 'Número adequado de crianças por professor',
          critico: true,
          detalhes: 'Recomendado: até 15 crianças por professor (varia por idade).'
        },
        {
          id: 'treinamento-seguranca',
          texto: 'Equipe treinada em segurança e prevenção',
          critico: true,
          detalhes: 'Capacitação regular em prevenção de acidentes.'
        },
        {
          id: 'treinamento-primeiros-socorros',
          texto: 'Treinamento em primeiros socorros atualizado',
          critico: true,
          detalhes: 'Reciclagem a cada 2 anos no mínimo.'
        },
        {
          id: 'supervisao-recreio',
          texto: 'Supervisão adequada durante recreio',
          critico: true,
          detalhes: 'Adultos atentos em todas as áreas de recreação.'
        },
        {
          id: 'protocolo-bullying',
          texto: 'Protocolo de prevenção e combate ao bullying',
          critico: true,
          detalhes: 'Política clara e ações definidas.'
        }
      ]
    }
  ],
  
  // Resumo de critérios críticos
  criterios_criticos: 29,
  total_itens: 89,
  
  // Orientações finais
  orientacoes_finais: `
COMO USAR ESTE CHECKLIST:

1. **Agende uma visita**: Peça para conhecer todas as instalações
2. **Faça perguntas**: Não hesite em questionar sobre segurança
3. **Observe atentamente**: Veja como funcionários e crianças interagem
4. **Priorize itens críticos**: São os mais importantes para segurança
5. **Compare escolas**: Use o mesmo checklist para comparar opções

IMPORTANTE:
- Nenhuma escola será perfeita em todos os itens
- Priorize os itens marcados como "críticos"
- Questione como a escola pretende melhorar pontos fracos
- Reavalie periodicamente a segurança da escola
  `,
  
  // Perguntas adicionais para fazer
  perguntas_sugeridas: [
    'Com que frequência é feita inspeção dos brinquedos do parquinho?',
    'Qual o protocolo em caso de acidente?',
    'Como é feita a comunicação com os pais em emergências?',
    'Há seguro de acidentes para as crianças?',
    'Quantos funcionários têm treinamento em primeiros socorros?',
    'Com que frequência são realizados simulados de evacuação?',
    'Como a escola lida com crianças com necessidades especiais?',
    'Qual a política de administração de medicamentos?',
    'Como é feito o controle de visitantes?',
    'A escola já teve algum acidente grave? Como foi tratado?'
  ]
};

// ============================================
// HELPER FUNCTIONS
// ============================================

export const calcularPontuacao = (respostas) => {
  let totalItens = 0;
  let itensMarcados = 0;
  let criticosMarcados = 0;
  let totalCriticos = 0;
  
  CHECKLIST_ESCOLA_SEGURA.categorias.forEach(categoria => {
    categoria.itens.forEach(item => {
      totalItens++;
      if (item.critico) totalCriticos++;
      
      if (respostas[item.id]) {
        itensMarcados++;
        if (item.critico) criticosMarcados++;
      }
    });
  });
  
  return {
    total: totalItens,
    marcados: itensMarcados,
    percentual: Math.round((itensMarcados / totalItens) * 100),
    criticos_total: totalCriticos,
    criticos_marcados: criticosMarcados,
    criticos_percentual: Math.round((criticosMarcados / totalCriticos) * 100)
  };
};

export const getNivelSeguranca = (pontuacao) => {
  const { criticos_percentual } = pontuacao;
  
  if (criticos_percentual >= 90) {
    return {
      nivel: 'EXCELENTE',
      cor: '#4CAF50',
      icone: '✅',
      mensagem: 'A escola atende à maioria dos critérios críticos de segurança!'
    };
  } else if (criticos_percentual >= 70) {
    return {
      nivel: 'BOM',
      cor: '#FFD700',
      icone: '👍',
      mensagem: 'A escola atende a maioria dos critérios, mas há pontos a melhorar.'
    };
  } else if (criticos_percentual >= 50) {
    return {
      nivel: 'REGULAR',
      cor: '#FF9800',
      icone: '⚠️',
      mensagem: 'Atenção! Vários critérios críticos não são atendidos.'
    };
  } else {
    return {
      nivel: 'INSUFICIENTE',
      cor: '#F44336',
      icone: '❌',
      mensagem: 'ALERTA! A escola não atende critérios básicos de segurança.'
    };
  }
};

export default {
  CHECKLIST_ESCOLA_SEGURA,
  calcularPontuacao,
  getNivelSeguranca
};
