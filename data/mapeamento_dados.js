/**
 * mapeamento_dados.js
 * Dados de Ambientes e Checklists para o Mapeamento Doméstico
 * Vigilaro Care V5
 */

export const AMBIENTES = [
    // === FASE 1: ESSENCIAIS ===
    {
        id: 'cozinha',
        nome: 'Cozinha',
        emoji: '🍳',
        cor: '#FF6B6B',
        prioridade: 'Máxima',
        descricao: 'Risco de queimaduras e intoxicação',
        fase: 1,
    },
    {
        id: 'banheiro',
        nome: 'Banheiro',
        emoji: '🚿',
        cor: '#4ECDC4',
        prioridade: 'Máxima',
        descricao: 'Risco de quedas e afogamento',
        fase: 1,
    },
    {
        id: 'quarto_bebe',
        nome: 'Quarto do Bebê',
        emoji: '👶',
        cor: '#95E1D3',
        prioridade: 'Máxima',
        descricao: 'Segurança para 0-2 anos',
        condicional: 'bebe',
        fase: 1,
    },
    {
        id: 'quarto_idoso',
        nome: 'Quarto do Idoso',
        emoji: '👴',
        cor: '#F38181',
        prioridade: 'Máxima',
        descricao: 'Prevenção de quedas',
        condicional: 'idoso',
        fase: 1,
    },
    {
        id: 'sala',
        nome: 'Sala',
        emoji: '🛋️',
        cor: '#AA96DA',
        prioridade: 'Alta',
        descricao: 'Área de convivência familiar',
        fase: 1,
    },
    {
        id: 'escadas',
        nome: 'Escadas',
        emoji: '🪜',
        cor: '#FCBAD3',
        prioridade: 'Alta',
        descricao: 'Principal causa de quedas',
        condicional: 'opcional',
        fase: 1,
    },

    // === FASE 2: COMPLEMENTARES ===
    {
        id: 'area_servico',
        nome: 'Área de Serviço',
        emoji: '🧺',
        cor: '#A8E6CF',
        prioridade: 'Alta',
        descricao: 'Produtos químicos e máquinas',
        fase: 2,
    },
    {
        id: 'quintal',
        nome: 'Quintal',
        emoji: '🌳',
        cor: '#87CEEB',
        prioridade: 'Alta',
        descricao: 'Animais e plantas perigosas',
        condicional: 'opcional',
        fase: 2,
    },
    {
        id: 'piscina',
        nome: 'Piscina',
        emoji: '🏊',
        cor: '#00CED1',
        prioridade: 'Máxima',
        descricao: 'Risco de afogamento',
        condicional: 'opcional',
        fase: 2,
    },
    {
        id: 'quarto_crianca',
        nome: 'Quarto da Criança',
        emoji: '👧',
        cor: '#FFB6C1',
        prioridade: 'Alta',
        descricao: 'Segurança para 3-12 anos',
        condicional: 'crianca',
        fase: 2,
    },
    {
        id: 'quarto_adulto',
        nome: 'Quarto de Adulto',
        emoji: '👨',
        cor: '#B0C4DE',
        prioridade: 'Média',
        descricao: 'Segurança geral',
        fase: 2,
    },

    // === FASE 3: OPCIONAIS ===
    {
        id: 'garagem',
        nome: 'Garagem',
        emoji: '🚗',
        cor: '#778899',
        prioridade: 'Média',
        descricao: 'Produtos tóxicos e CO',
        condicional: 'opcional',
        fase: 3,
    },
    {
        id: 'despensa',
        nome: 'Despensa',
        emoji: '📦',
        cor: '#DEB887',
        prioridade: 'Média',
        descricao: 'Armazenamento seguro',
        condicional: 'opcional',
        fase: 3,
    },
    {
        id: 'deposito',
        nome: 'Depósito',
        emoji: '🗄️',
        cor: '#BC8F8F',
        prioridade: 'Média',
        descricao: 'Ferramentas e produtos',
        condicional: 'opcional',
        fase: 3,
    },
    {
        id: 'varanda',
        nome: 'Varanda/Sacada',
        emoji: '🪴',
        cor: '#98D8C8',
        prioridade: 'Alta',
        descricao: 'Risco de quedas',
        condicional: 'opcional',
        fase: 3,
    },
    {
        id: 'copa',
        nome: 'Copa',
        emoji: '🍽️',
        cor: '#F4A460',
        prioridade: 'Média',
        descricao: 'Área de refeições',
        condicional: 'opcional',
        fase: 3,
    },
];

export const CHECKLISTS = {
    // === FASE 1 ===
    cozinha: {
        categorias: [
            {
                nome: 'Prevenção de Queimaduras',
                emoji: '🔥',
                itens: [
                    { titulo: 'Cabos de panelas voltados para trás do fogão', tipo: 'perigo', tags: ['queimadura'] },
                    { titulo: 'Uso prioritário das bocas traseiras do fogão', tipo: 'sugestão', tags: ['prevenção'] },
                    { titulo: 'Válvula da panela de pressão verificada', tipo: 'perigo', tags: ['explosão'] },
                    { titulo: 'Borracha da panela de pressão em bom estado', tipo: 'normal', tags: ['manutenção'] },
                    { titulo: 'Bloqueio ou grade na porta (se houver crianças)', tipo: 'sugestão', tags: ['crianças'] },
                    { titulo: 'Luvas térmicas disponíveis e acessíveis', tipo: 'normal', tags: ['segurança'] },
                ],
            },
            {
                nome: 'Prevenção de Cortes',
                emoji: '🔪',
                itens: [
                    { titulo: 'Facas guardadas em gaveta bloqueada', tipo: 'perigo', tags: ['corte'] },
                    { titulo: 'Raladores fora do alcance de crianças', tipo: 'normal', tags: ['crianças'] },
                    { titulo: 'Vidros quebrados descartados imediatamente', tipo: 'perigo', tags: ['corte'] },
                    { titulo: 'Lixeira com tampa segura', tipo: 'normal', tags: ['higiene'] },
                ],
            },
            {
                nome: 'Segurança Elétrica',
                emoji: '⚡',
                itens: [
                    { titulo: 'Eletrodomésticos em bom estado', tipo: 'normal', tags: ['elétrica'] },
                    { titulo: 'Tomadas protegidas', tipo: 'perigo', tags: ['choque'] },
                    { titulo: 'Evitar uso de adaptadores "T"', tipo: 'sugestão', tags: ['incêndio'] },
                    { titulo: 'Fios elétricos sem contato com água', tipo: 'perigo', tags: ['choque'] },
                ],
            },
            {
                nome: 'Produtos Químicos',
                emoji: '🧪',
                itens: [
                    { titulo: 'Produtos em embalagens originais', tipo: 'perigo', tags: ['intoxicação'] },
                    { titulo: 'NUNCA reutilizar embalagens de alimentos', tipo: 'perigo', tags: ['intoxicação'] },
                    { titulo: 'Armazenados em local alto e trancado', tipo: 'perigo', tags: ['crianças'] },
                    { titulo: 'Separados de alimentos', tipo: 'normal', tags: ['contaminação'] },
                ],
            },
        ],
    },

    banheiro: {
        categorias: [
            {
                nome: 'Prevenção de Quedas',
                emoji: '⚠️',
                itens: [
                    { titulo: 'Tapete antiderrapante no box', tipo: 'perigo', tags: ['queda'] },
                    { titulo: 'Piso sem água acumulada', tipo: 'normal', tags: ['queda'] },
                    { titulo: 'Barras de apoio instaladas', tipo: 'sugestão', tags: ['idosos'] },
                    { titulo: 'Iluminação adequada', tipo: 'normal', tags: ['visão'] },
                ],
            },
            {
                nome: 'Segurança Elétrica',
                emoji: '⚡',
                itens: [
                    { titulo: 'Secador de cabelo longe da água', tipo: 'perigo', tags: ['choque'] },
                    { titulo: 'Aparelhos desligados após uso', tipo: 'normal', tags: ['economia'] },
                    { titulo: 'Tomadas protegidas', tipo: 'perigo', tags: ['choque'] },
                ],
            },
        ],
    },

    sala: {
        categorias: [
            {
                nome: 'Mobília e Disposição',
                emoji: '🛋️',
                itens: [
                    { titulo: 'Móveis fixados na parede', tipo: 'perigo', tags: ['tombamento'] },
                    { titulo: 'Cantos de mesa protegidos', tipo: 'normal', tags: ['impacto'] },
                    { titulo: 'Espaço livre para circulação', tipo: 'normal', tags: ['acessibilidade'] },
                    { titulo: 'Tapetes fixos (não soltos)', tipo: 'perigo', tags: ['queda'] },
                ],
            },
            {
                nome: 'Segurança Elétrica',
                emoji: '⚡',
                itens: [
                    { titulo: 'Tomadas protegidas', tipo: 'perigo', tags: ['choque'] },
                    { titulo: 'Fios organizados', tipo: 'normal', tags: ['tropeço'] },
                    { titulo: 'TV fixada na parede ou base estável', tipo: 'perigo', tags: ['tombamento'] },
                ],
            },
        ],
    },

    quarto_bebe: {
        categorias: [
            {
                nome: 'Sono Seguro',
                emoji: '🛏️',
                itens: [
                    { titulo: 'Berço livre (apenas colchão firme)', tipo: 'perigo', tags: ['sufocamento'] },
                    { titulo: 'Sem travesseiros ou cobertores fofos', tipo: 'perigo', tags: ['sufocamento'] },
                    { titulo: 'Espaçamento entre grades seguro', tipo: 'normal', tags: ['aprisionamento'] },
                ],
            },
            {
                nome: 'Mobília',
                emoji: '🪑',
                itens: [
                    { titulo: 'Móveis fixados na parede', tipo: 'perigo', tags: ['tombamento'] },
                    { titulo: 'Trocador com bordas elevadas', tipo: 'normal', tags: ['queda'] },
                ],
            },
        ],
    },

    quarto_idoso: {
        categorias: [
            {
                nome: 'Prevenção de Quedas',
                emoji: '⚠️',
                itens: [
                    { titulo: 'Tapetes antiderrapantes ou fixos', tipo: 'perigo', tags: ['queda'] },
                    { titulo: 'Caminho livre de obstáculos', tipo: 'normal', tags: ['acessibilidade'] },
                    { titulo: 'Barras de apoio próximas à cama', tipo: 'sugestão', tags: ['mobilidade'] },
                    { titulo: 'Iluminação noturna no trajeto', tipo: 'normal', tags: ['visão'] },
                ],
            },
            {
                nome: 'Acessibilidade',
                emoji: '♿',
                itens: [
                    { titulo: 'Altura da cama adequada', tipo: 'normal', tags: ['conforto'] },
                    { titulo: 'Interruptor de luz acessível da cama', tipo: 'sugestão', tags: ['autonomia'] },
                    { titulo: 'Maçanetas fáceis de abrir (alavanca)', tipo: 'normal', tags: ['acessibilidade'] },
                ],
            },
        ],
    },

    area_servico: {
        categorias: [
            {
                nome: 'Produtos Químicos',
                emoji: '🧪',
                itens: [
                    { titulo: 'Armazenados em local alto/trancado', tipo: 'perigo', tags: ['intoxicação'] },
                    { titulo: 'Embalagens originais mantidas', tipo: 'perigo', tags: ['segurança'] },
                    { titulo: 'Longe de alimentos e bebidas', tipo: 'normal', tags: ['contaminação'] },
                ],
            },
            {
                nome: 'Equipamentos',
                emoji: '⚙️',
                itens: [
                    { titulo: 'Máquina de lavar fechada após uso', tipo: 'normal', tags: ['crianças'] },
                    { titulo: 'Ferro de passar guardado frio', tipo: 'perigo', tags: ['queimadura'] },
                    { titulo: 'Baldes vazios e virados para baixo', tipo: 'perigo', tags: ['afogamento'] },
                ],
            },
        ],
    },

    quintal: {
        categorias: [
            {
                nome: 'Ambiente Externo',
                emoji: '🌳',
                itens: [
                    { titulo: 'Sem plantas tóxicas acessíveis', tipo: 'perigo', tags: ['intoxicação'] },
                    { titulo: 'Piso regular e sem buracos', tipo: 'normal', tags: ['queda'] },
                    { titulo: 'Ferramentas de jardim guardadas', tipo: 'perigo', tags: ['corte'] },
                    { titulo: 'Sem focos de água parada', tipo: 'perigo', tags: ['dengue'] },
                ],
            },
        ],
    },

    piscina: {
        categorias: [
            {
                nome: 'Segurança Aquática',
                emoji: '🏊',
                itens: [
                    { titulo: 'Cerca de proteção (1.20m) com trava', tipo: 'perigo', tags: ['afogamento'] },
                    { titulo: 'Ralos anti-aprisionamento', tipo: 'perigo', tags: ['segurança'] },
                    { titulo: 'Boias e equipamentos de resgate visíveis', tipo: 'sugestão', tags: ['emergência'] },
                    { titulo: 'Piso antiderrapante ao redor', tipo: 'normal', tags: ['queda'] },
                ],
            },
        ],
    },

    quarto_crianca: {
        categorias: [
            {
                nome: 'Segurança Geral',
                emoji: '🧸',
                itens: [
                    { titulo: 'Janelas com redes de proteção', tipo: 'perigo', tags: ['queda'] },
                    { titulo: 'Móveis fixados na parede', tipo: 'perigo', tags: ['tombamento'] },
                    { titulo: 'Tomadas com protetores', tipo: 'perigo', tags: ['choque'] },
                    { titulo: 'Sem cordões de cortina acessíveis', tipo: 'perigo', tags: ['estrangulamento'] },
                ],
            },
            {
                nome: 'Brinquedos',
                emoji: '🎲',
                itens: [
                    { titulo: 'Adequados à faixa etária', tipo: 'normal', tags: ['segurança'] },
                    { titulo: 'Guardados em caixas baixas ou no chão', tipo: 'sugestão', tags: ['queda'] },
                ],
            },
        ],
    },

    quarto_adulto: {
        categorias: [
            {
                nome: 'Prevenção',
                emoji: '🛡️',
                itens: [
                    { titulo: 'Medicamentos fora do alcance de crianças', tipo: 'perigo', tags: ['intoxicação'] },
                    { titulo: 'Tapetes fixos', tipo: 'normal', tags: ['queda'] },
                    { titulo: 'Sem fios soltos no caminho', tipo: 'normal', tags: ['tropeço'] },
                ],
            },
        ],
    },

    garagem: {
        categorias: [
            {
                nome: 'Segurança',
                emoji: '🚗',
                itens: [
                    { titulo: 'Portão com sensor de barreira', tipo: 'perigo', tags: ['esmagamento'] },
                    { titulo: 'Produtos automotivos trancados', tipo: 'perigo', tags: ['intoxicação'] },
                    { titulo: 'Ferramentas organizadas e seguras', tipo: 'normal', tags: ['corte'] },
                ],
            },
        ],
    },

    varanda: {
        categorias: [
            {
                nome: 'Proteção',
                emoji: '🛡️',
                itens: [
                    { titulo: 'Rede de proteção instalada e íntegra', tipo: 'perigo', tags: ['queda'] },
                    { titulo: 'Sem móveis próximos à grade (efeito escada)', tipo: 'perigo', tags: ['queda'] },
                    { titulo: 'Piso antiderrapante', tipo: 'normal', tags: ['queda'] },
                ],
            },
        ],
    },

    // Outros opcionais podem ser adicionados aqui
};
