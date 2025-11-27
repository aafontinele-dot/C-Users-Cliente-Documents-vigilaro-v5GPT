/**
 * animais_ciatox.js
 * Dados de animais peçonhentos baseados nas diretrizes do CIATOX/PR e SESA.
 * Atualizado com lista nacional e estrutura rica para UI Premium.
 * Vigilaro Care V5
 */

// Catálogo detalhado para o Guia Geral
export const animaisCatalog = [
    {
        id: 'jararaca',
        nomePopular: 'Jararaca',
        nomeCientifico: 'Bothrops jararaca',
        emoji: '🐍',
        nivelPerigo: 'Muito Alto',
        descricao: 'Serpente venenosa responsável por cerca de 90% dos acidentes ofídicos no Brasil. Possui coloração marrom-acinzentada com manchas triangulares escuras.',
        habitat: 'Áreas rurais, matas, plantações, pilhas de lenha e entulho. Comum em todo o Brasil, exceto Amazônia central.',
        comportamento: 'Geralmente não é agressiva, mas ataca quando se sente ameaçada. Mais ativa ao entardecer e à noite.',
        tipoVeneno: 'Veneno Proteolítico e Coagulante',
        efeito: 'Causa necrose local, hemorragia e alteração da coagulação sanguínea.',
        sintomas: {
            imediatos: [
                'Dor intensa no local da picada',
                'Inchaço progressivo',
                'Manchas roxas (equimoses)',
                'Sangramento no local'
            ],
            tardios: [
                'Sangramento em gengivas e nariz',
                'Presença de sangue na urina',
                'Náuseas e vômitos',
                'Pressão baixa'
            ],
            graves: [
                'Insuficiência renal aguda',
                'Choque hipovolêmico',
                'Necrose extensa com perda de tecidos',
                'Hemorragia cerebral'
            ]
        },
        primeirosSocorros: {
            fazer: [
                'Mantenha a vítima calma e deitada',
                'Chame SAMU (192) imediatamente',
                'Lave o local com água e sabão',
                'Mantenha o membro afetado em posição neutra',
                'Remova anéis, pulseiras e roupas apertadas',
                'Ofereça água para a vítima',
                'Se possível, fotografe o animal de longe',
                'Leve a vítima ao hospital IMEDIATAMENTE'
            ],
            naoFazer: [
                'Fazer torniquete ou garrote',
                'Cortar ou furar o local da picada',
                'Sugar o veneno com a boca',
                'Aplicar gelo, folhas, pó de café ou qualquer substância',
                'Dar bebida alcoólica',
                'Tentar capturar ou matar a cobra',
                'Fazer a vítima correr ou se movimentar muito'
            ]
        },
        caracteristicas: [
            'Cabeça triangular e achatada',
            'Corpo robusto de 70cm a 1,5m',
            'Coloração marrom-acinzentada',
            'Manchas triangulares escuras ao longo do corpo',
            'Fosseta loreal (buraco) entre olho e narina',
            'Cauda curta e não enrolada'
        ],
        periodoAtivo: 'Mais ativa ao entardecer e durante a noite. No inverno, menos ativa.',
        prevencao: [
            'Use botas de cano alto em áreas de risco',
            'Limpe terrenos e remova entulhos',
            'Mantenha jardins e gramas aparados',
            'Vede frestas e buracos em muros',
            'Use luvas ao manusear lenha ou entulho',
            'Ilumine caminhos durante a noite',
            'Evite acúmulo de lixo que atraia roedores'
        ],
        tratamento: 'O tratamento específico é feito com soro antibotrópico, disponível em hospitais de referência. Quanto mais rápido o atendimento, menor o risco de sequelas graves.',
        gravidade: 'MUITO GRAVE - Taxa de mortalidade de 0,3% quando não tratada. Com tratamento adequado em até 6 horas, a taxa cai para 0,04%. Pode causar sequelas permanentes como perda de dedos ou membros.',
        imagem: require('../assets/images/placeholder_spider.png'), // Fallback
        tipo: 'cobra'
    },
    {
        id: 'escorpiao_amarelo',
        nomePopular: 'Escorpião Amarelo',
        nomeCientifico: 'Tityus serrulatus',
        emoji: '🦂',
        nivelPerigo: 'Muito Alto',
        descricao: 'O escorpião mais perigoso do Brasil. Responsável por acidentes graves, principalmente em crianças. Reprodução assexuada facilita proliferação.',
        habitat: 'Áreas urbanas, entulhos, madeiras empilhadas, dentro de casas (sapatos, roupas, camas). Preferem locais escuros e úmidos.',
        comportamento: 'Hábitos noturnos. Durante o dia fica escondido. Não é agressiva, mas ferroa quando se sente ameaçado ou pressionado.',
        tipoVeneno: 'Neurotóxico',
        efeito: 'Afeta sistema nervoso, causando dor intensa e alterações cardiovasculares e respiratórias graves.',
        sintomas: {
            imediatos: [
                'Dor local intensa e imediata',
                'Sensação de choque no local',
                'Suor excessivo',
                'Náuseas',
                'Agitação'
            ],
            tardios: [
                'Vômitos intensos',
                'Salivação excessiva',
                'Tremores',
                'Visão turva'
            ],
            graves: [
                'Arritmias cardíacas',
                'Edema pulmonar agudo',
                'Convulsões',
                'Insuficiência respiratória',
                'Morte (principalmente crianças)'
            ]
        },
        primeirosSocorros: {
            fazer: [
                'Lavar o local com água e sabão',
                'Aplicar compressa fria (NÃO gelo direto)',
                'Chamar SAMU (192) IMEDIATAMENTE',
                'Manter a pessoa calma',
                'Anotar hora do acidente',
                'Se possível, capturar o escorpião com cuidado',
                'Levar ao hospital urgentemente'
            ],
            naoFazer: [
                'Fazer torniquete',
                'Cortar ou perfurar o local',
                'Aplicar qualquer substância',
                'Dar bebidas alcoólicas',
                'Apertar ou espremer o local'
            ]
        },
        caracteristicas: [
            'Coloração amarelo claro',
            'Tamanho: 6-7 cm',
            'Cauda com aguilhão venenoso',
            'Patas e cauda com serrilhas',
            'Fluorescente sob luz ultravioleta'
        ],
        periodoAtivo: 'Principalmente à noite. Mais ativo em períodos quentes e chuvosos.',
        prevencao: [
            'Mantenha casa limpa e sem entulhos',
            'Vede frestas e buracos',
            'Sacuda roupas e sapatos antes de usar',
            'Use telas em ralos',
            'Afaste camas das paredes',
            'Evite acúmulo de lixo',
            'Use luvas ao mexer em entulhos'
        ],
        tratamento: 'Soro antiescorpiônico disponível em hospitais. CRIANÇA sempre deve receber soro. Adultos dependendo da gravidade.',
        gravidade: 'EXTREMAMENTE GRAVE em crianças menores de 7 anos. Pode levar à morte em 2-3 horas sem tratamento adequado.',
        imagem: require('../assets/images/placeholder_scorpion.png'),
        tipo: 'escorpiao'
    },
    {
        id: 'aranha_marrom',
        nomePopular: 'Aranha Marrom',
        nomeCientifico: 'Loxosceles spp.',
        emoji: '🕷️',
        nivelPerigo: 'Alto',
        descricao: 'Aranha pequena mas muito venenosa. Acidentes podem causar necrose grave. Vive em ambientes domésticos.',
        habitat: 'Interior de residências, atrás de móveis, quadros, cortinas, roupas guardadas, sapatos, porões.',
        comportamento: 'Não é agressiva. Acidentes ocorrem quando a aranha é pressionada contra a pele (vestir roupas, calçar sapatos).',
        tipoVeneno: 'Proteolítico e Hemolítico',
        efeito: 'Causa necrose tecidual extensa e pode afetar rins e causar problemas de coagulação.',
        sintomas: {
            imediatos: [
                'Dor leve ou ausente no momento',
                'Marca de picada pouco visível',
                'Sensação de queimadura leve'
            ],
            tardios: [
                'Vermelhidão e inchaço (após 12-24h)',
                'Bolhas na região',
                'Escurecimento da pele',
                'Febre'
            ],
            graves: [
                'Necrose extensa da pele',
                'Insuficiência renal',
                'Anemia grave',
                'Icterícia',
                'Úlcera que demora meses para cicatrizar'
            ]
        },
        primeirosSocorros: {
            fazer: [
                'Lavar o local com água e sabão',
                'Aplicar compressa fria',
                'Procurar atendimento médico IMEDIATO',
                'Se possível, capturar a aranha para identificação',
                'Anotar hora do acidente',
                'Manter área elevada'
            ],
            naoFazer: [
                'Fazer torniquete',
                'Cortar ou furar',
                'Aplicar produtos caseiros',
                'Esperar sintomas piorarem'
            ]
        },
        caracteristicas: [
            'Coloração marrom clara',
            'Tamanho: corpo 8-15mm',
            'Desenho de violino no cefalotórax',
            'Seis olhos (3 pares)',
            'Pernas finas e longas'
        ],
        periodoAtivo: 'Hábitos noturnos. Durante o dia fica escondida.',
        prevencao: [
            'Sacudir roupas e sapatos antes de usar',
            'Afastar camas das paredes',
            'Não acumular roupas em cantos',
            'Limpar atrás de móveis regularmente',
            'Vedar frestas em rodapés',
            'Guardar roupas em sacos plásticos fechados'
        ],
        tratamento: 'Tratamento com soro antiaracnídeo nos casos graves. Pode necessitar desbridamento cirúrgico da necrose.',
        gravidade: 'GRAVE - Pode causar necrose extensa necessitando cirurgia e enxertos. Cicatrizes permanentes são comuns.',
        imagem: require('../assets/images/placeholder_spider.png'),
        tipo: 'aranha'
    },
    {
        id: 'coral',
        nomePopular: 'Cobra Coral',
        nomeCientifico: 'Micrurus spp.',
        emoji: '🐍',
        nivelPerigo: 'Muito Alto',
        descricao: 'Serpente extremamente venenosa. Possui anéis coloridos (vermelho, preto, branco/amarelo). Veneno neurotóxico potente pode causar paralisia respiratória.',
        habitat: 'Matas, áreas rurais, jardins. Hábitos subterrâneos e noturnos. Encontrada em todo Brasil.',
        comportamento: 'Geralmente dócil e tímida. Foge do ser humano. Acidentes raros mas muito graves. Boca pequena dificulta mordida.',
        tipoVeneno: 'Neurotóxico',
        efeito: 'Paralisa músculos, incluindo respiratórios. Pode causar insuficiência respiratória e morte.',
        sintomas: {
            imediatos: [
                'Dor leve ou ausente no local',
                'Marca de picada discreta',
                'Visão dupla',
                'Pálpebras caídas (ptose)'
            ],
            tardios: [
                'Dificuldade para engolir',
                'Fraqueza muscular progressiva',
                'Dificuldade respiratória',
                'Paralisia dos membros'
            ],
            graves: [
                'Parada respiratória',
                'Morte por asfixia',
                'Necessidade de ventilação mecânica'
            ]
        },
        primeirosSocorros: {
            fazer: [
                'Chamar SAMU (192) URGENTEMENTE',
                'Manter vítima ABSOLUTAMENTE calma e deitada',
                'Imobilizar membro afetado',
                'Observar sinais respiratórios',
                'Transportar com urgência mesmo sem sintomas',
                'Fotografar cobra se possível (segurança)'
            ],
            naoFazer: [
                'Fazer torniquete',
                'Cortar, perfurar ou sugar',
                'Dar bebidas ou alimentos',
                'Esperar sintomas aparecerem para buscar ajuda',
                'Perder tempo'
            ]
        },
        caracteristicas: [
            'Anéis coloridos: vermelho, preto, branco/amarelo',
            'Cabeça pequena, arredondada',
            'Corpo cilíndrico, tamanho 60-100cm',
            'Olhos pequenos',
            'Padrão: vermelho tocando amarelo/branco',
            'Não possui fosseta loreal'
        ],
        periodoAtivo: 'Principalmente noturna e crepuscular. Hábitos subterrâneos.',
        prevencao: [
            'Botas de cano alto e perneiras',
            'Não mexer em folhas secas sem proteção',
            'Cuidado ao manusear lenha',
            'Não introduzir mãos em buracos',
            'Lanternas em caminhadas noturnas',
            'Manter jardins limpos'
        ],
        tratamento: 'Soro anticoral (antielapídico). URGÊNCIA ABSOLUTA mesmo sem sintomas. Ventilação mecânica pode ser necessária.',
        gravidade: 'EXTREMAMENTE GRAVE - Alta letalidade se não tratada rapidamente. Sintomas podem demorar horas para aparecer mas evolução é rápida.',
        imagem: require('../assets/images/placeholder_spider.png'), // Fallback
        tipo: 'cobra'
    },
    {
        id: 'aranha_armadeira',
        nomePopular: 'Aranha Armadeira',
        nomeCientifico: 'Phoneutria spp.',
        emoji: '🕷️',
        nivelPerigo: 'Muito Alto',
        descricao: 'Aranha agressiva e peçonhenta. Considerada uma das mais venenosas do mundo. Postura de ataque característica com patas dianteiras levantadas.',
        habitat: 'Bananeiras (daí o nome aranha-de-banana), áreas rurais, jardins, dentro de casas, sapatos, roupas.',
        comportamento: 'Extremamente agressiva quando ameaçada. Não foge, assume postura de ataque. Pula em direção ao agressor.',
        tipoVeneno: 'Neurotóxico',
        efeito: 'Causa dor intensa, alterações cardiovasculares e neurológicas. Pode ser fatal em crianças.',
        sintomas: {
            imediatos: [
                'Dor muito intensa e imediata',
                'Sudorese no local',
                'Taquicardia',
                'Agitação',
                'Salivação excessiva'
            ],
            tardios: [
                'Vômitos',
                'Diarreia',
                'Alteração da pressão arterial',
                'Arritmias'
            ],
            graves: [
                'Edema pulmonar agudo',
                'Choque',
                'Priapismo (ereção prolongada e dolorosa)',
                'Morte (raro, mas possível em crianças)'
            ]
        },
        primeirosSocorros: {
            fazer: [
                'Lavar com água e sabão',
                'Compressa fria',
                'Chamar SAMU (192) imediatamente',
                'Manter pessoa calma',
                'Capturar aranha se possível (com segurança)',
                'Levar ao hospital urgentemente'
            ],
            naoFazer: [
                'Fazer torniquete',
                'Cortar ou perfurar',
                'Aplicar substâncias',
                'Dar bebidas alcoólicas'
            ]
        },
        caracteristicas: [
            'Corpo grande: 4-5 cm sem pernas',
            'Pernas longas e robustas',
            'Coloração marrom-acinzentada',
            'Pelos densos nas pernas',
            'Quelíceras vermelhas',
            'Postura de ataque: patas dianteiras levantadas'
        ],
        periodoAtivo: 'Principalmente noturna, mas pode ser encontrada durante o dia.',
        prevencao: [
            'Sacudir roupas, sapatos, toalhas',
            'Cuidado ao colher bananas',
            'Verificar calçados antes de usar',
            'Não andar descalço',
            'Usar luvas ao mexer em jardins',
            'Verificar roupas de cama',
            'Manter ambientes limpos'
        ],
        tratamento: 'Soro antiaracnídico. Analgésicos para controle da dor intensa. Hospitalização recomendada.',
        gravidade: 'MUITO GRAVE - Dor extrema, pode ser fatal em crianças. Acidentes são comuns por ser agressiva.',
        imagem: require('../assets/images/placeholder_spider.png'),
        tipo: 'aranha'
    },
    {
        id: 'lacraia',
        nomePopular: 'Lacraia/Centopeia',
        nomeCientifico: 'Scolopendra spp.',
        emoji: '🐛',
        nivelPerigo: 'Médio',
        descricao: 'Artrópode com corpo alongado e muitas pernas. Possui ferrão venenoso. Acidentes causam dor intensa mas raramente são graves.',
        habitat: 'Locais úmidos e escuros: embaixo de pedras, madeiras, folhas. Jardins, porões, banheiros.',
        comportamento: 'Noturna. Rápida e agressiva quando perturbada. Morde com o primeiro par de patas modificado (forcípulas).',
        tipoVeneno: 'Tóxico local',
        efeito: 'Causa dor intensa, inflamação local e raramente sintomas sistêmicos.',
        sintomas: {
            imediatos: [
                'Dor intensa e imediata',
                'Vermelhidão no local',
                'Inchaço',
                'Sensação de queimadura'
            ],
            tardios: [
                'Dor pode durar até 48 horas',
                'Edema persistente',
                'Raramente náuseas'
            ],
            graves: [
                'Infecção secundária',
                'Reações alérgicas (raro)',
                'Necrose local (muito raro)'
            ]
        },
        primeirosSocorros: {
            fazer: [
                'Lavar com água e sabão',
                'Compressa fria para aliviar dor',
                'Analgésico oral se necessário',
                'Observar sinais de infecção',
                'Procurar médico se sintomas graves'
            ],
            naoFazer: [
                'Fazer torniquete',
                'Cortar ou perfurar',
                'Aplicar produtos caseiros'
            ]
        },
        caracteristicas: [
            'Corpo alongado e achatado',
            'Tamanho: 5-25cm',
            'Coloração amarronzada ou esverdeada',
            'Um par de pernas por segmento',
            'Antenas longas',
            'Movimentos rápidos'
        ],
        periodoAtivo: 'Principalmente noturna. Busca umidade.',
        prevencao: [
            'Eliminar umidade excessiva',
            'Vedar frestas e buracos',
            'Não acumular entulho',
            'Sacudir roupas e sapatos',
            'Usar luvas ao mexer em jardim',
            'Manter ambientes secos'
        ],
        tratamento: 'Sintomático: analgésicos e anti-inflamatórios. Raramente necessita soro.',
        gravidade: 'MODERADO - Dor intensa mas raramente grave. Risco maior é infecção secundária.',
        imagem: require('../assets/images/placeholder_spider.png'), // Fallback
        tipo: 'centopeia'
    },
    {
        id: 'abelhas',
        nomePopular: 'Abelhas e Vespas',
        nomeCientifico: 'Apis mellifera / Vespa spp.',
        emoji: '🐝',
        nivelPerigo: 'Médio a Alto',
        descricao: 'Insetos que ferroam quando se sentem ameaçados. Abelhas morrem após ferroar (deixam ferrão). Vespas/marimbondos podem ferroar múltiplas vezes.',
        habitat: 'Abelhas: colmeias em árvores, telhados, muros. Vespas: ninhos em beirais, arbustos, solo.',
        comportamento: 'Atacam quando colmeia é ameaçada. Abelhas africanas são mais agressivas. Vespas defendem território.',
        tipoVeneno: 'Alérgeno',
        efeito: 'Reação local ou alérgica. Múltiplas ferroadas podem causar intoxicação. Risco de anafilaxia.',
        sintomas: {
            imediatos: [
                'Dor intensa no local',
                'Vermelhidão e inchaço',
                'Coceira',
                'Sensação de queimadura'
            ],
            tardios: [
                'Edema que aumenta por 48h',
                'Múltiplas ferroadas: náuseas, vômitos',
                'Cefaleia'
            ],
            graves: [
                'Reação alérgica (anafilaxia)',
                'Dificuldade respiratória',
                'Inchaço de língua e garganta',
                'Queda de pressão',
                'Choque anafilático',
                'Insuficiência renal (múltiplas ferroadas)'
            ]
        },
        primeirosSocorros: {
            fazer: [
                'Afastar-se do local calmamente',
                'Retirar ferrão raspando (não apertar)',
                'Lavar com água e sabão',
                'Compressa fria',
                'Se sinais de alergia: CHAMAR 192 URGENTE',
                'Caneta de epinefrina se disponível (alérgicos)'
            ],
            naoFazer: [
                'Apertar ou puxar ferrão com pinça',
                'Correr ou fazer movimentos bruscos perto',
                'Tentar destruir ninho sozinho'
            ]
        },
        caracteristicas: [
            'Abelhas: corpo peludo, amarelo/preto',
            'Vespas: corpo liso, cintura fina',
            'Tamanho: 1-3cm',
            'Voo zumbido característico',
            'Ferrão na parte traseira'
        ],
        periodoAtivo: 'Diurnas. Mais ativas em dias quentes e ensolarados.',
        prevencao: [
            'Não se aproximar de colmeias/ninhos',
            'Não fazer movimentos bruscos',
            'Evitar perfumes fortes',
            'Roupas claras (evitar cores escuras)',
            'Remover ninhos: chamar profissional',
            'Alérgicos: caneta de epinefrina sempre',
            'Educar crianças sobre perigos'
        ],
        tratamento: 'Anti-histamínicos e analgésicos. Reação alérgica: epinefrina e hospital. Múltiplas ferroadas: internação.',
        gravidade: 'VARIA - Leve em pessoas não alérgicas (ferroada única). MUITO GRAVE em alérgicos ou múltiplas ferroadas (+ 50).',
        imagem: require('../assets/images/placeholder_spider.png'), // Fallback
        tipo: 'inseto'
    }
];

// Mapeamento por Estado (CIATOX) - Mantido igual, apenas referenciando os dados ricos se necessário
export const animaisPorEstado = {
    'AC': {
        estado: 'Acre',
        peconhentos: ['Jararaca-do-norte (Bothrops atrox)', 'Coral-verdadeira (Micrurus spp.)'],
        naoPeconhentos: ['Jiboia (Boa constrictor)', 'Caninana (Spilotes pullatus)', 'Falsas-corais (Oxyrhopus / Erythrolamprus)']
    },
    'AL': {
        estado: 'Alagoas',
        peconhentos: ['Jararaca-malha-de-sapo (Bothrops leucurus)', 'Bothrops locais'],
        naoPeconhentos: ['Jiboia (Boa constrictor)', 'Caninana (Spilotes pullatus)', 'Falsas-corais']
    },
    'AP': {
        estado: 'Amapá',
        peconhentos: ['Jararaca-do-norte (Bothrops atrox)', 'Coral-verdadeira (Micrurus spp.)', 'Lachesis (Surucucu) em florestas'],
        naoPeconhentos: ['Jiboia (Boa constrictor)', 'Caninana (Spilotes pullatus)', 'Colubrídeos variados']
    },
    'AM': {
        estado: 'Amazonas',
        peconhentos: ['Jararaca-do-norte (Bothrops atrox)', 'Surucucu / pico-de-jaca (Lachesis muta)', 'Coral-verdadeira (Micrurus spp.)'],
        naoPeconhentos: ['Jiboia (Boa constrictor / Epicrates spp.)', 'Caninana (Spilotes pullatus)', 'Erythrolamprus (falsas-corais)']
    },
    'BA': {
        estado: 'Bahia',
        peconhentos: ['Jararaca (Bothrops jararaca)', 'Jararaca-malha-de-sapo (Bothrops leucurus)', 'Cascavel (Crotalus durissus)', 'Corais (Micrurus spp.)'],
        naoPeconhentos: ['Jiboia (Boa constrictor)', 'Caninana (Spilotes pullatus)', 'Falsas-corais']
    },
    'CE': {
        estado: 'Ceará',
        peconhentos: ['Bothrops spp. (jararacas/urutus)', 'Cascavel (Crotalus durissus)', 'Corais (Micrurus spp.)'],
        naoPeconhentos: ['Caninana (Spilotes pullatus)', 'Jiboia', 'Colubrídeos (Philodryas, Erythrolamprus)']
    },
    'DF': {
        estado: 'Distrito Federal',
        peconhentos: ['Bothrops spp. (jararacas/urutus)', 'Cascavel (Crotalus durissus)', 'Micrurus spp.'],
        naoPeconhentos: ['Jiboia (Boa constrictor)', 'Caninana', 'Philodryas']
    },
    'ES': {
        estado: 'Espírito Santo',
        peconhentos: ['Jararaca (Bothrops jararaca)', 'Jararacuçu (Bothrops jararacussu)', 'Cascavel (Crotalus durissus)', 'Micrurus spp.'],
        naoPeconhentos: ['Caninana (Spilotes pullatus)', 'Jiboia', 'Falsas-corais']
    },
    'GO': {
        estado: 'Goiás',
        peconhentos: ['Bothrops spp. (jararacas/urutus)', 'Cascavel (Crotalus durissus)', 'Micrurus spp.'],
        naoPeconhentos: ['Jiboia', 'Caninana', 'Colubrídeos']
    },
    'MA': {
        estado: 'Maranhão',
        peconhentos: ['Bothrops atrox (norte)', 'Bothrops spp. (resto do estado)', 'Micrurus spp.', 'Lachesis (possível)'],
        naoPeconhentos: ['Jiboia', 'Caninana', 'Falsas-corais']
    },
    'MT': {
        estado: 'Mato Grosso',
        peconhentos: ['Bothrops atrox (norte)', 'Bothrops (Cerrado/Chaco)', 'Cascavel (Crotalus durissus)', 'Micrurus spp.'],
        naoPeconhentos: ['Jiboia', 'Caninana', 'Boa constrictor / Colubrídeos']
    },
    'MS': {
        estado: 'Mato Grosso do Sul',
        peconhentos: ['Bothrops spp. (urutus/caissacas)', 'Cascavel (Crotalus durissus)', 'Micrurus spp.'],
        naoPeconhentos: ['Jiboia', 'Caninana', 'Colubrídeos']
    },
    'MG': {
        estado: 'Minas Gerais',
        peconhentos: ['Jararaca (Bothrops jararaca)', 'Cascavel (Crotalus durissus)', 'Micrurus spp.'],
        naoPeconhentos: ['Jiboia', 'Caninana', 'Falsas-corais']
    },
    'PA': {
        estado: 'Pará',
        peconhentos: ['Bothrops atrox (muito relevante)', 'Micrurus spp.', 'Lachesis (florestas)'],
        naoPeconhentos: ['Jiboia', 'Caninana', 'Erythrolamprus (falsas-corais)']
    },
    'PB': {
        estado: 'Paraíba',
        peconhentos: ['Bothrops leucurus (litoral/nordeste)', 'Bothrops spp. locais', 'Micrurus spp.'],
        naoPeconhentos: ['Caninana', 'Jiboia', 'Falsas-corais']
    },
    'PR': {
        estado: 'Paraná',
        peconhentos: ['Jararaca (Bothrops jararaca)', 'Jararacuçu (Bothrops jararacussu)', 'Cascavel (Crotalus durissus)', 'Micrurus altirostris'],
        naoPeconhentos: ['Caninana (Spilotes pullatus)', 'Jiboia', 'Falsas-corais']
    },
    'PE': {
        estado: 'Pernambuco',
        peconhentos: ['Bothrops leucurus', 'Cascavel (ocasional)', 'Micrurus spp.'],
        naoPeconhentos: ['Caninana', 'Jiboia', 'Falsas-corais']
    },
    'PI': {
        estado: 'Piauí',
        peconhentos: ['Bothrops spp. (semiárido)', 'Cascavel (Crotalus durissus)', 'Micrurus spp.'],
        naoPeconhentos: ['Caninana', 'Jiboia', 'Colubrídeos']
    },
    'RJ': {
        estado: 'Rio de Janeiro',
        peconhentos: ['Jararaca (Bothrops jararaca)', 'Jararacuçu (litoral/serra)', 'Cascavel (ocasional)', 'Micrurus spp.'],
        naoPeconhentos: ['Caninana', 'Jiboia', 'Falsas-corais']
    },
    'RN': {
        estado: 'Rio Grande do Norte',
        peconhentos: ['Bothrops leucurus', 'Micrurus spp.', 'Cascavel (ocasional)'],
        naoPeconhentos: ['Caninana', 'Jiboia', 'Colubrídeos']
    },
    'RS': {
        estado: 'Rio Grande do Sul',
        peconhentos: ['Bothrops pubescens / neuwiedi', 'Cascavel (subsp. sulinas)', 'Micrurus altirostris'],
        naoPeconhentos: ['Jiboia (pontual)', 'Caninana', 'Colubrídeos do sul (Philodryas, Tachymenis)']
    },
    'RO': {
        estado: 'Rondônia',
        peconhentos: ['Bothrops atrox', 'Micrurus spp.', 'Lachesis (possível)'],
        naoPeconhentos: ['Jiboia', 'Caninana', 'Falsas-corais']
    },
    'RR': {
        estado: 'Roraima',
        peconhentos: ['Bothrops atrox', 'Micrurus spp.', 'Lachesis (florestas)'],
        naoPeconhentos: ['Jiboia', 'Caninana', 'Colubrídeos']
    },
    'SC': {
        estado: 'Santa Catarina',
        peconhentos: ['Jararaca (Bothrops jararaca)', 'Jararacuçu (litoral)', 'Cascavel (menos frequente)', 'Micrurus altirostris'],
        naoPeconhentos: ['Caninana (Spilotes pullatus)', 'Jiboia', 'Falsas-corais']
    },
    'SP': {
        estado: 'São Paulo',
        peconhentos: ['Jararaca (Bothrops jararaca)', 'Jararacuçu (Bothrops jararacussu)', 'Cascavel (Crotalus durissus)', 'Micrurus spp.'],
        naoPeconhentos: ['Jiboia', 'Caninana', 'Falsas-corais', 'Philodryas']
    },
    'SE': {
        estado: 'Sergipe',
        peconhentos: ['Bothrops leucurus', 'Bothrops locais', 'Micrurus spp.'],
        naoPeconhentos: ['Jiboia', 'Caninana', 'Falsas-corais']
    },
    'TO': {
        estado: 'Tocantins',
        peconhentos: ['Bothrops atrox (amazônia)', 'Bothrops (cerrado)', 'Cascavel (Crotalus durissus)', 'Micrurus spp.'],
        naoPeconhentos: ['Jiboia', 'Caninana', 'Colubrídeos']
    }
};

// Mantendo compatibilidade com código antigo que importava 'animaisCiatox'
export const animaisCiatox = animaisCatalog;
