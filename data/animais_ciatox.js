/**
 * animais_ciatox.js
 * Dados de animais peçonhentos baseados nas diretrizes do CIATOX/PR e SESA.
 * Atualizado com lista nacional e estrutura rica para UI Premium.
 * Vigilaro Care V5
 */

// Catálogo detalhado para o Guia Geral
export const animaisCatalog = [
    {
        id: "jararaca",
        nomePopular: "Jararaca",
        nomeCientifico: "Bothrops jararaca",
        emoji: "🐍",
        nivelPerigo: "Muito Alto",
        descricao: "Serpente venenosa responsável por cerca de 90% dos acidentes ofídicos no Brasil. Possui coloração marrom-acinzentada com manchas triangulares escuras.",
        habitat: "Áreas rurais, matas, plantações, pilhas de lenha e entulho. Comum em todo o Brasil, exceto Amazônia central.",
        comportamento: "Geralmente não é agressiva, mas ataca quando se sente ameaçada. Mais ativa ao entardecer e à noite.",
        tipoVeneno: "Veneno Proteolítico e Coagulante",
        efeito: "Causa necrose local, hemorragia e alteração da coagulação sanguínea.",
        sintomas: {
            "imediatos": [
                "Dor intensa no local da picada",
                "Inchaço progressivo",
                "Manchas roxas (equimoses)",
                "Sangramento no local"
            ],
            "tardios": [
                "Sangramento em gengivas e nariz",
                "Presença de sangue na urina",
                "Náuseas e vômitos",
                "Pressão baixa"
            ],
            "graves": [
                "Insuficiência renal aguda",
                "Choque hipovolêmico",
                "Necrose extensa com perda de tecidos",
                "Hemorragia cerebral"
            ]
        },
        primeirosSocorros: {
            "fazer": [
                "Mantenha a vítima calma e deitada",
                "Chame SAMU (192) imediatamente",
                "Lave o local com água e sabão",
                "Mantenha o membro afetado em posição neutra",
                "Remova anéis, pulseiras e roupas apertadas",
                "Ofereça água para a vítima",
                "Se possível, fotografe o animal de longe",
                "Leve a vítima ao hospital IMEDIATAMENTE"
            ],
            "naoFazer": [
                "Fazer torniquete ou garrote",
                "Cortar ou furar o local da picada",
                "Sugar o veneno com a boca",
                "Aplicar gelo, folhas, pó de café ou qualquer substância",
                "Dar bebida alcoólica",
                "Tentar capturar ou matar a cobra",
                "Fazer a vítima correr ou se movimentar muito"
            ]
        },
        caracteristicas: [
            "Cabeça triangular e achatada",
            "Corpo robusto de 70cm a 1,5m",
            "Coloração marrom-acinzentada",
            "Manchas triangulares escuras ao longo do corpo",
            "Fosseta loreal (buraco) entre olho e narina",
            "Cauda curta e não enrolada"
        ],
        periodoAtivo: "Mais ativa ao entardecer e durante a noite. No inverno, menos ativa.",
        prevencao: [
            "Use botas de cano alto em áreas de risco",
            "Limpe terrenos e remova entulhos",
            "Mantenha jardins e gramas aparados",
            "Vede frestas e buracos em muros",
            "Use luvas ao manusear lenha ou entulho",
            "Ilumine caminhos durante a noite",
            "Evite acúmulo de lixo que atraia roedores"
        ],
        tratamento: "O tratamento específico é feito com soro antibotrópico, disponível em hospitais de referência. Quanto mais rápido o atendimento, menor o risco de sequelas graves.",
        gravidade: "MUITO GRAVE - Taxa de mortalidade de 0,3% quando não tratada. Com tratamento adequado em até 6 horas, a taxa cai para 0,04%. Pode causar sequelas permanentes como perda de dedos ou membros.",
        imagem: require('../assets/images/sinitox/animais/bothrops_jararaca_jararaca.jpg'),
        tipo: "cobra",
    },
    {
        id: "escorpiao_amarelo",
        nomePopular: "Escorpião Amarelo",
        nomeCientifico: "Tityus serrulatus",
        emoji: "🦂",
        nivelPerigo: "Muito Alto",
        descricao: "O escorpião mais perigoso do Brasil. Responsável por acidentes graves, principalmente em crianças. Reprodução assexuada facilita proliferação.",
        habitat: "Áreas urbanas, entulhos, madeiras empilhadas, dentro de casas (sapatos, roupas, camas). Preferem locais escuros e úmidos.",
        comportamento: "Hábitos noturnos. Durante o dia fica escondido. Não é agressiva, mas ferroa quando se sente ameaçado ou pressionado.",
        tipoVeneno: "Neurotóxico",
        efeito: "Afeta sistema nervoso, causando dor intensa e alterações cardiovasculares e respiratórias graves.",
        sintomas: {
            "imediatos": [
                "Dor local intensa e imediata",
                "Sensação de choque no local",
                "Suor excessivo",
                "Náuseas",
                "Agitação"
            ],
            "tardios": [
                "Vômitos intensos",
                "Salivação excessiva",
                "Tremores",
                "Visão turva"
            ],
            "graves": [
                "Arritmias cardíacas",
                "Edema pulmonar agudo",
                "Convulsões",
                "Insuficiência respiratória",
                "Morte (principalmente crianças)"
            ]
        },
        primeirosSocorros: {
            "fazer": [
                "Lavar o local com água e sabão",
                "Aplicar compressa fria (NÃO gelo direto)",
                "Chamar SAMU (192) IMEDIATAMENTE",
                "Manter a pessoa calma",
                "Anotar hora do acidente",
                "Se possível, capturar o escorpião com cuidado",
                "Levar ao hospital urgentemente"
            ],
            "naoFazer": [
                "Fazer torniquete",
                "Cortar ou perfurar o local",
                "Aplicar qualquer substância",
                "Dar bebidas alcoólicas",
                "Apertar ou espremer o local"
            ]
        },
        caracteristicas: [
            "Coloração amarelo claro",
            "Tamanho: 6-7 cm",
            "Cauda com aguilhão venenoso",
            "Patas e cauda com serrilhas",
            "Fluorescente sob luz ultravioleta"
        ],
        periodoAtivo: "Principalmente à noite. Mais ativo em períodos quentes e chuvosos.",
        prevencao: [
            "Mantenha casa limpa e sem entulhos",
            "Vede frestas e buracos",
            "Sacuda roupas e sapatos antes de usar",
            "Use telas em ralos",
            "Afaste camas das paredes",
            "Evite acúmulo de lixo",
            "Use luvas ao mexer em entulhos"
        ],
        tratamento: "Soro antiescorpiônico disponível em hospitais. CRIANÇA sempre deve receber soro. Adultos dependendo da gravidade.",
        gravidade: "EXTREMAMENTE GRAVE em crianças menores de 7 anos. Pode levar à morte em 2-3 horas sem tratamento adequado.",
        imagem: require('../assets/images/sinitox/animais/tityus_serrulatus_escorpi_o_amarelo.jpg'),
        tipo: "escorpiao",
    },
    {
        id: "aranha_marrom",
        nomePopular: "Aranha Marrom",
        nomeCientifico: "Loxosceles spp.",
        emoji: "🕷️",
        nivelPerigo: "Alto",
        descricao: "Aranha pequena mas muito venenosa. Acidentes podem causar necrose grave. Vive em ambientes domésticos.",
        habitat: "Interior de residências, atrás de móveis, quadros, cortinas, roupas guardadas, sapatos, porões.",
        comportamento: "Não é agressiva. Acidentes ocorrem quando a aranha é pressionada contra a pele (vestir roupas, calçar sapatos).",
        tipoVeneno: "Proteolítico e Hemolítico",
        efeito: "Causa necrose tecidual extensa e pode afetar rins e causar problemas de coagulação.",
        sintomas: {
            "imediatos": [
                "Dor leve ou ausente no momento",
                "Marca de picada pouco visível",
                "Sensação de queimadura leve"
            ],
            "tardios": [
                "Vermelhidão e inchaço (após 12-24h)",
                "Bolhas na região",
                "Escurecimento da pele",
                "Febre"
            ],
            "graves": [
                "Necrose extensa da pele",
                "Insuficiência renal",
                "Anemia grave",
                "Icterícia",
                "Úlcera que demora meses para cicatrizar"
            ]
        },
        primeirosSocorros: {
            "fazer": [
                "Lavar o local com água e sabão",
                "Aplicar compressa fria",
                "Procurar atendimento médico IMEDIATO",
                "Se possível, capturar a aranha para identificação",
                "Anotar hora do acidente",
                "Manter área elevada"
            ],
            "naoFazer": [
                "Fazer torniquete",
                "Cortar ou furar",
                "Aplicar produtos caseiros",
                "Esperar sintomas piorarem"
            ]
        },
        caracteristicas: [
            "Coloração marrom clara",
            "Tamanho: corpo 8-15mm",
            "Desenho de violino no cefalotórax",
            "Seis olhos (3 pares)",
            "Pernas finas e longas"
        ],
        periodoAtivo: "Hábitos noturnos. Durante o dia fica escondida.",
        prevencao: [
            "Sacudir roupas e sapatos antes de usar",
            "Afastar camas das paredes",
            "Não acumular roupas em cantos",
            "Limpar atrás de móveis regularmente",
            "Vedar frestas em rodapés",
            "Guardar roupas em sacos plásticos fechados"
        ],
        tratamento: "Tratamento com soro antiaracnídeo nos casos graves. Pode necessitar desbridamento cirúrgico da necrose.",
        gravidade: "GRAVE - Pode causar necrose extensa necessitando cirurgia e enxertos. Cicatrizes permanentes são comuns.",
        imagem: require('../assets/images/sinitox/animais/loxosceles_intermedia_aranha_marrom.jpg'),
        tipo: "aranha",
    },
    {
        id: "coral",
        nomePopular: "Cobra Coral",
        nomeCientifico: "Micrurus spp.",
        emoji: "🐍",
        nivelPerigo: "Muito Alto",
        descricao: "Serpente extremamente venenosa. Possui anéis coloridos (vermelho, preto, branco/amarelo). Veneno neurotóxico potente pode causar paralisia respiratória.",
        habitat: "Matas, áreas rurais, jardins. Hábitos subterrâneos e noturnos. Encontrada em todo Brasil.",
        comportamento: "Geralmente dócil e tímida. Foge do ser humano. Acidentes raros mas muito graves. Boca pequena dificulta mordida.",
        tipoVeneno: "Neurotóxico",
        efeito: "Paralisa músculos, incluindo respiratórios. Pode causar insuficiência respiratória e morte.",
        sintomas: {
            "imediatos": [
                "Dor leve ou ausente no local",
                "Marca de picada discreta",
                "Visão dupla",
                "Pálpebras caídas (ptose)"
            ],
            "tardios": [
                "Dificuldade para engolir",
                "Fraqueza muscular progressiva",
                "Dificuldade respiratória",
                "Paralisia dos membros"
            ],
            "graves": [
                "Parada respiratória",
                "Morte por asfixia",
                "Necessidade de ventilação mecânica"
            ]
        },
        primeirosSocorros: {
            "fazer": [
                "Chamar SAMU (192) URGENTEMENTE",
                "Manter vítima ABSOLUTAMENTE calma e deitada",
                "Imobilizar membro afetado",
                "Observar sinais respiratórios",
                "Transportar com urgência mesmo sem sintomas",
                "Fotografar cobra se possível (segurança)"
            ],
            "naoFazer": [
                "Fazer torniquete",
                "Cortar, perfurar ou sugar",
                "Dar bebidas ou alimentos",
                "Esperar sintomas aparecerem para buscar ajuda",
                "Perder tempo"
            ]
        },
        caracteristicas: [
            "Anéis coloridos: vermelho, preto, branco/amarelo",
            "Cabeça pequena, arredondada",
            "Corpo cilíndrico, tamanho 60-100cm",
            "Olhos pequenos",
            "Padrão: vermelho tocando amarelo/branco",
            "Não possui fosseta loreal"
        ],
        periodoAtivo: "Principalmente noturna e crepuscular. Hábitos subterrâneos.",
        prevencao: [
            "Botas de cano alto e perneiras",
            "Não mexer em folhas secas sem proteção",
            "Cuidado ao manusear lenha",
            "Não introduzir mãos em buracos",
            "Lanternas em caminhadas noturnas",
            "Manter jardins limpos"
        ],
        tratamento: "Soro anticoral (antielapídico). URGÊNCIA ABSOLUTA mesmo sem sintomas. Ventilação mecânica pode ser necessária.",
        gravidade: "EXTREMAMENTE GRAVE - Alta letalidade se não tratada rapidamente. Sintomas podem demorar horas para aparecer mas evolução é rápida.",
        imagem: require('../assets/images/sinitox/animais/micrurus_corallinus_cobra_coral.jpg'),
        tipo: "cobra",
    },
    {
        id: "aranha_armadeira",
        nomePopular: "Aranha Armadeira",
        nomeCientifico: "Phoneutria spp.",
        emoji: "🕷️",
        nivelPerigo: "Muito Alto",
        descricao: "Aranha agressiva e peçonhenta. Considerada uma das mais venenosas do mundo. Postura de ataque característica com patas dianteiras levantadas.",
        habitat: "Bananeiras (daí o nome aranha-de-banana), áreas rurais, jardins, dentro de casas, sapatos, roupas.",
        comportamento: "Extremamente agressiva quando ameaçada. Não foge, assume postura de ataque. Pula em direção ao agressor.",
        tipoVeneno: "Neurotóxico",
        efeito: "Causa dor intensa, alterações cardiovasculares e neurológicas. Pode ser fatal em crianças.",
        sintomas: {
            "imediatos": [
                "Dor muito intensa e imediata",
                "Sudorese no local",
                "Taquicardia",
                "Agitação",
                "Salivação excessiva"
            ],
            "tardios": [
                "Vômitos",
                "Diarreia",
                "Alteração da pressão arterial",
                "Arritmias"
            ],
            "graves": [
                "Edema pulmonar agudo",
                "Choque",
                "Priapismo (ereção prolongada e dolorosa)",
                "Morte (raro, mas possível em crianças)"
            ]
        },
        primeirosSocorros: {
            "fazer": [
                "Lavar com água e sabão",
                "Compressa fria",
                "Chamar SAMU (192) imediatamente",
                "Manter pessoa calma",
                "Capturar aranha se possível (com segurança)",
                "Levar ao hospital urgentemente"
            ],
            "naoFazer": [
                "Fazer torniquete",
                "Cortar ou perfurar",
                "Aplicar substâncias",
                "Dar bebidas alcoólicas"
            ]
        },
        caracteristicas: [
            "Corpo grande: 4-5 cm sem pernas",
            "Pernas longas e robustas",
            "Coloração marrom-acinzentada",
            "Pelos densos nas pernas",
            "Quelíceras vermelhas",
            "Postura de ataque: patas dianteiras levantadas"
        ],
        periodoAtivo: "Principalmente noturna, mas pode ser encontrada durante o dia.",
        prevencao: [
            "Sacudir roupas, sapatos, toalhas",
            "Cuidado ao colher bananas",
            "Verificar calçados antes de usar",
            "Não andar descalço",
            "Usar luvas ao mexer em jardins",
            "Verificar roupas de cama",
            "Manter ambientes limpos"
        ],
        tratamento: "Soro antiaracnídico. Analgésicos para controle da dor intensa. Hospitalização recomendada.",
        gravidade: "MUITO GRAVE - Dor extrema, pode ser fatal em crianças. Acidentes são comuns por ser agressiva.",
        imagem: require('../assets/images/sinitox/animais/phoneutria_pert_armadeira.jpg'),
        tipo: "aranha",
    },
    {
        id: "lacraia",
        nomePopular: "Lacraia/Centopeia",
        nomeCientifico: "Scolopendra spp.",
        emoji: "🐛",
        nivelPerigo: "Médio",
        descricao: "Artrópode com corpo alongado e muitas pernas. Possui ferrão venenoso. Acidentes causam dor intensa mas raramente são graves.",
        habitat: "Locais úmidos e escuros: embaixo de pedras, madeiras, folhas. Jardins, porões, banheiros.",
        comportamento: "Noturna. Rápida e agressiva quando perturbada. Morde com o primeiro par de patas modificado (forcípulas).",
        tipoVeneno: "Tóxico local",
        efeito: "Causa dor intensa, inflamação local e raramente sintomas sistêmicos.",
        sintomas: {
            "imediatos": [
                "Dor intensa e imediata",
                "Vermelhidão no local",
                "Inchaço",
                "Sensação de queimadura"
            ],
            "tardios": [
                "Dor pode durar até 48 horas",
                "Edema persistente",
                "Raramente náuseas"
            ],
            "graves": [
                "Infecção secundária",
                "Reações alérgicas (raro)",
                "Necrose local (muito raro)"
            ]
        },
        primeirosSocorros: {
            "fazer": [
                "Lavar com água e sabão",
                "Compressa fria para aliviar dor",
                "Analgésico oral se necessário",
                "Observar sinais de infecção",
                "Procurar médico se sintomas graves"
            ],
            "naoFazer": [
                "Fazer torniquete",
                "Cortar ou perfurar",
                "Aplicar produtos caseiros"
            ]
        },
        caracteristicas: [
            "Corpo alongado e achatado",
            "Tamanho: 5-25cm",
            "Coloração amarronzada ou esverdeada",
            "Um par de pernas por segmento",
            "Antenas longas",
            "Movimentos rápidos"
        ],
        periodoAtivo: "Principalmente noturna. Busca umidade.",
        prevencao: [
            "Eliminar umidade excessiva",
            "Vedar frestas e buracos",
            "Não acumular entulho",
            "Sacudir roupas e sapatos",
            "Usar luvas ao mexer em jardim",
            "Manter ambientes secos"
        ],
        tratamento: "Sintomático: analgésicos e anti-inflamatórios. Raramente necessita soro.",
        gravidade: "MODERADO - Dor intensa mas raramente grave. Risco maior é infecção secundária.",
        imagem: require('../assets/images/sinitox/animais/scolopendra_cf_gigantea_lacraia.jpg'),
        tipo: "centopeia",
    },
    {
        id: "abelhas",
        nomePopular: "Abelhas",
        nomeCientifico: "Apis mellifera",
        emoji: "🐝",
        nivelPerigo: "Médio a Alto",
        descricao: "Insetos sociais importantes para polinização, mas que ferroam para defender a colmeia. O ferrão possui farpas e fica preso na pele, causando a morte da abelha.",
        habitat: "Colmeias em árvores, telhados, muros, buracos em pedras. Podem formar enxames migratórios.",
        comportamento: "Atacam em grupo quando a colmeia é ameaçada. Abelhas africanizadas são muito defensivas e perseguem invasores por longas distâncias.",
        tipoVeneno: "Apitoxina (Mistura complexa)",
        efeito: "Dor local, inflamação. Em múltiplas picadas, pode causar intoxicação sistêmica. Risco grave de choque anafilático em alérgicos.",
        sintomas: {
            "imediatos": [
                "Dor aguda e imediata",
                "Vermelhidão e calor no local",
                "Inchaço (edema)",
                "Presença do ferrão na pele"
            ],
            "tardios": [
                "Coceira intensa",
                "Inchaço que pode aumentar por 24-48h"
            ],
            "graves": [
                "Dificuldade para respirar (edema de glote)",
                "Urticária generalizada",
                "Tontura e desmaio",
                "Choque anafilático",
                "Insuficiência renal (em caso de centenas de picadas)"
            ]
        },
        primeirosSocorros: {
            "fazer": [
                "Remover o ferrão IMEDIATAMENTE raspando com um cartão ou faca (NÃO usar pinça)",
                "Lavar com água e sabão",
                "Aplicar compressa fria",
                "Se alérgico: usar caneta de epinefrina e ir ao hospital",
                "Se múltiplas picadas: ir ao hospital imediatamente"
            ],
            "naoFazer": [
                "Espremer o ferrão (isso injeta mais veneno)",
                "Coçar o local (risco de infecção)",
                "Aplicar álcool ou produtos caseiros"
            ]
        },
        caracteristicas: [
            "Corpo peludo, listrado em amarelo e preto",
            "Tamanho: 1-1.5cm",
            "Ferrão serrilhado (fica preso)",
            "Vivem em colônias grandes",
            "Produzem mel e cera"
        ],
        periodoAtivo: "Diurnas. Muito ativas em dias quentes e ensolarados.",
        prevencao: [
            "Não se aproximar de colmeias",
            "Evitar ruídos e vibrações fortes perto de ninhos",
            "Não usar roupas escuras ou perfumes fortes em matas",
            "Se atacado: correr em zigue-zague e proteger o rosto/pescoço",
            "Não matar abelhas perto da colmeia (libera feromônio de alarme)"
        ],
        tratamento: "Remoção do ferrão, analgésicos, anti-histamínicos. Corticoides em casos moderados. Adrenalina para anafilaxia.",
        gravidade: "VARIÁVEL - De leve (picada única em não alérgico) a FATAL (alérgicos ou ataque de enxame).",
        imagem: require('../assets/images/sinitox/animais/honey_bee_macro_realistic.png'), // Updated to new AI image
        tipo: "inseto",
    },
    {
        id: "vespas",
        nomePopular: "Vespas e Marimbondos",
        nomeCientifico: "Polistes spp. / Polybia spp.",
        emoji: "🦟",
        nivelPerigo: "Médio",
        descricao: "Insetos com corpo mais liso e cintura fina. Diferente das abelhas, não perdem o ferrão e podem picar múltiplas vezes sem morrer.",
        habitat: "Ninhos de papel (casas de marimbondo) em beirais, forros, arbustos, galhos de árvores.",
        comportamento: "Defendem o ninho agressivamente se perturbadas. Algumas espécies são solitárias, outras sociais.",
        tipoVeneno: "Complexo proteico",
        efeito: "Dor intensa, similar à queimadura. Risco de reação alérgica, embora menos comum que em abelhas.",
        sintomas: {
            "imediatos": [
                "Dor intensa e latejante",
                "Vermelhidão local",
                "Inchaço",
                "Sensação de queimação"
            ],
            "tardios": [
                "Coceira",
                "Inchaço persistente"
            ],
            "graves": [
                "Reação alérgica sistêmica",
                "Inchaço na garganta",
                "Queda de pressão"
            ]
        },
        primeirosSocorros: {
            "fazer": [
                "Lavar com água e sabão",
                "Aplicar compressa fria ou gelo envolto em pano",
                "Manter o local elevado se possível",
                "Observar sinais de alergia"
            ],
            "naoFazer": [
                "Tentar espremer o local",
                "Cutucar o ninho",
                "Matar o inseto perto do ninho (pode atrair outros)"
            ]
        },
        caracteristicas: [
            "Corpo liso e brilhante (poucos pelos)",
            "Cintura bem marcada ('cintura de vespa')",
            "Pernas longas",
            "Cores variadas: preto, amarelo, avermelhado",
            "Não deixam ferrão"
        ],
        periodoAtivo: "Diurnas. Ativas no calor.",
        prevencao: [
            "Verificar beirais e telhados regularmente",
            "Não deixar restos de comida ou bebidas doces expostos",
            "Remover ninhos pequenos à noite (com cuidado extremo)",
            "Chamar controle de pragas para ninhos grandes"
        ],
        tratamento: "Sintomático para dor e inchaço. Atendimento médico se houver reação alérgica.",
        gravidade: "MODERADA - Dolorosa, mas geralmente não fatal, exceto em alérgicos.",
        imagem: require('../assets/images/sinitox/animais/paper_wasp_macro_realistic.png'), // Updated to new AI image
        tipo: "inseto",
    },
    {
        id: "cascavel",
        nomePopular: "Cascavel",
        nomeCientifico: "Crotalus durissus",
        emoji: "⚠️",
        nivelPerigo: "Atenção",
        descricao: "Espécie identificada na base do SINITOX. Informações detalhadas sobre comportamento e primeiros socorros serão adicionadas em breve.",
        habitat: "Consulte especialistas locais.",
        comportamento: "Evite contato.",
        tipoVeneno: "Peçonhento",
        efeito: "Pode causar acidentes.",
        sintomas: {
            "imediatos": [
                "Dor local",
                "Possível inchaço"
            ],
            "tardios": [
                "Procure atendimento médico"
            ],
            "graves": [
                "Risco de complicações"
            ]
        },
        primeirosSocorros: {
            "fazer": [
                "Lave o local",
                "Procure atendimento médico",
                "Leve foto do animal"
            ],
            "naoFazer": [
                "Não faça torniquete",
                "Não chupe o veneno"
            ]
        },
        caracteristicas: [
            "Identificado por foto do SINITOX"
        ],
        periodoAtivo: "Variável",
        prevencao: [
            "Mantenha distância",
            "Use calçados fechados"
        ],
        tratamento: "Sintomático e soro específico se disponível.",
        gravidade: "Variável - Consulte CIATOX (0800 014 8110)",
        imagem: require('../assets/images/sinitox/animais/crotalus_durissus_cascavel.jpg'),
        tipo: "outro",
    },
    {
        id: "jararacu_u",
        nomePopular: "Jararacuçu",
        nomeCientifico: "Bothrops jararacussu",
        emoji: "⚠️",
        nivelPerigo: "Atenção",
        descricao: "Espécie identificada na base do SINITOX. Informações detalhadas sobre comportamento e primeiros socorros serão adicionadas em breve.",
        habitat: "Consulte especialistas locais.",
        comportamento: "Evite contato.",
        tipoVeneno: "Peçonhento",
        efeito: "Pode causar acidentes.",
        sintomas: {
            "imediatos": [
                "Dor local",
                "Possível inchaço"
            ],
            "tardios": [
                "Procure atendimento médico"
            ],
            "graves": [
                "Risco de complicações"
            ]
        },
        primeirosSocorros: {
            "fazer": [
                "Lave o local",
                "Procure atendimento médico",
                "Leve foto do animal"
            ],
            "naoFazer": [
                "Não faça torniquete",
                "Não chupe o veneno"
            ]
        },
        caracteristicas: [
            "Identificado por foto do SINITOX"
        ],
        periodoAtivo: "Variável",
        prevencao: [
            "Mantenha distância",
            "Use calçados fechados"
        ],
        tratamento: "Sintomático e soro específico se disponível.",
        gravidade: "Variável - Consulte CIATOX (0800 014 8110)",
        imagem: require('../assets/images/sinitox/animais/bothrops_jararacussu_jararacu_u.jpg'),
        tipo: "outro",
    },
    {
        id: "jararacu_u_albina",
        nomePopular: "Jararacuçu albina",
        nomeCientifico: "Bothrops jararacussu (albina)",
        emoji: "⚠️",
        nivelPerigo: "Atenção",
        descricao: "Espécie identificada na base do SINITOX. Informações detalhadas sobre comportamento e primeiros socorros serão adicionadas em breve.",
        habitat: "Consulte especialistas locais.",
        comportamento: "Evite contato.",
        tipoVeneno: "Peçonhento",
        efeito: "Pode causar acidentes.",
        sintomas: {
            "imediatos": [
                "Dor local",
                "Possível inchaço"
            ],
            "tardios": [
                "Procure atendimento médico"
            ],
            "graves": [
                "Risco de complicações"
            ]
        },
        primeirosSocorros: {
            "fazer": [
                "Lave o local",
                "Procure atendimento médico",
                "Leve foto do animal"
            ],
            "naoFazer": [
                "Não faça torniquete",
                "Não chupe o veneno"
            ]
        },
        caracteristicas: [
            "Identificado por foto do SINITOX"
        ],
        periodoAtivo: "Variável",
        prevencao: [
            "Mantenha distância",
            "Use calçados fechados"
        ],
        tratamento: "Sintomático e soro específico se disponível.",
        gravidade: "Variável - Consulte CIATOX (0800 014 8110)",
        imagem: require('../assets/images/sinitox/animais/bothrops_jararacussu__albina__jararacu_u_albina.jpg'),
        tipo: "outro",
    },
    {
        id: "surucucu",
        nomePopular: "Surucucu",
        nomeCientifico: "Lachesia muta",
        emoji: "⚠️",
        nivelPerigo: "Atenção",
        descricao: "Espécie identificada na base do SINITOX. Informações detalhadas sobre comportamento e primeiros socorros serão adicionadas em breve.",
        habitat: "Consulte especialistas locais.",
        comportamento: "Evite contato.",
        tipoVeneno: "Peçonhento",
        efeito: "Pode causar acidentes.",
        sintomas: {
            "imediatos": [
                "Dor local",
                "Possível inchaço"
            ],
            "tardios": [
                "Procure atendimento médico"
            ],
            "graves": [
                "Risco de complicações"
            ]
        },
        primeirosSocorros: {
            "fazer": [
                "Lave o local",
                "Procure atendimento médico",
                "Leve foto do animal"
            ],
            "naoFazer": [
                "Não faça torniquete",
                "Não chupe o veneno"
            ]
        },
        caracteristicas: [
            "Identificado por foto do SINITOX"
        ],
        periodoAtivo: "Variável",
        prevencao: [
            "Mantenha distância",
            "Use calçados fechados"
        ],
        tratamento: "Sintomático e soro específico se disponível.",
        gravidade: "Variável - Consulte CIATOX (0800 014 8110)",
        imagem: require('../assets/images/sinitox/animais/lachesia_muta_surucucu.jpg'),
        tipo: "outro",
    },
    {
        id: "cobra_coral",
        nomePopular: "Cobra-coral",
        nomeCientifico: "Micrurus corallinus",
        emoji: "⚠️",
        nivelPerigo: "Atenção",
        descricao: "Espécie identificada na base do SINITOX. Informações detalhadas sobre comportamento e primeiros socorros serão adicionadas em breve.",
        habitat: "Consulte especialistas locais.",
        comportamento: "Evite contato.",
        tipoVeneno: "Peçonhento",
        efeito: "Pode causar acidentes.",
        sintomas: {
            "imediatos": [
                "Dor local",
                "Possível inchaço"
            ],
            "tardios": [
                "Procure atendimento médico"
            ],
            "graves": [
                "Risco de complicações"
            ]
        },
        primeirosSocorros: {
            "fazer": [
                "Lave o local",
                "Procure atendimento médico",
                "Leve foto do animal"
            ],
            "naoFazer": [
                "Não faça torniquete",
                "Não chupe o veneno"
            ]
        },
        caracteristicas: [
            "Identificado por foto do SINITOX"
        ],
        periodoAtivo: "Variável",
        prevencao: [
            "Mantenha distância",
            "Use calçados fechados"
        ],
        tratamento: "Sintomático e soro específico se disponível.",
        gravidade: "Variável - Consulte CIATOX (0800 014 8110)",
        imagem: require('../assets/images/sinitox/animais/micrurus_corallinus_cobra_coral.jpg'),
        tipo: "outro",
    },

    {
        id: "unknown",
        nomePopular: "Unknown",
        nomeCientifico: "41a_%20Tityus_serrulatus",
        emoji: "⚠️",
        nivelPerigo: "Atenção",
        descricao: "Espécie identificada na base do SINITOX. Informações detalhadas sobre comportamento e primeiros socorros serão adicionadas em breve.",
        habitat: "Consulte especialistas locais.",
        comportamento: "Evite contato.",
        tipoVeneno: "Peçonhento",
        efeito: "Pode causar acidentes.",
        sintomas: {
            "imediatos": [
                "Dor local",
                "Possível inchaço"
            ],
            "tardios": [
                "Procure atendimento médico"
            ],
            "graves": [
                "Risco de complicações"
            ]
        },
        primeirosSocorros: {
            "fazer": [
                "Lave o local",
                "Procure atendimento médico",
                "Leve foto do animal"
            ],
            "naoFazer": [
                "Não faça torniquete",
                "Não chupe o veneno"
            ]
        },
        caracteristicas: [
            "Identificado por foto do SINITOX"
        ],
        periodoAtivo: "Variável",
        prevencao: [
            "Mantenha distância",
            "Use calçados fechados"
        ],
        tratamento: "Sintomático e soro específico se disponível.",
        gravidade: "Variável - Consulte CIATOX (0800 014 8110)",
        imagem: require('../assets/images/sinitox/animais/41a__20tityus_serrulatus_unknown.jpg'),
        tipo: "outro",
    },
    {
        id: "aranha_caranguejeira",
        nomePopular: "Aranha caranguejeira",
        nomeCientifico: "Grammostola mollicoma",
        emoji: "⚠️",
        nivelPerigo: "Atenção",
        descricao: "Espécie identificada na base do SINITOX. Informações detalhadas sobre comportamento e primeiros socorros serão adicionadas em breve.",
        habitat: "Consulte especialistas locais.",
        comportamento: "Evite contato.",
        tipoVeneno: "Peçonhento",
        efeito: "Pode causar acidentes.",
        sintomas: {
            "imediatos": [
                "Dor local",
                "Possível inchaço"
            ],
            "tardios": [
                "Procure atendimento médico"
            ],
            "graves": [
                "Risco de complicações"
            ]
        },
        primeirosSocorros: {
            "fazer": [
                "Lave o local",
                "Procure atendimento médico",
                "Leve foto do animal"
            ],
            "naoFazer": [
                "Não faça torniquete",
                "Não chupe o veneno"
            ]
        },
        caracteristicas: [
            "Identificado por foto do SINITOX"
        ],
        periodoAtivo: "Variável",
        prevencao: [
            "Mantenha distância",
            "Use calçados fechados"
        ],
        tratamento: "Sintomático e soro específico se disponível.",
        gravidade: "Variável - Consulte CIATOX (0800 014 8110)",
        imagem: require('../assets/images/sinitox/animais/grammostola_mollicoma_aranha_caranguejeira.jpg'),
        tipo: "outro",
    },
    {
        id: "viuva_negra",
        nomePopular: "Viúva-negra",
        nomeCientifico: "Latrodectus spp.",
        emoji: "🕷️",
        nivelPerigo: "Alto",
        descricao: "Aranha pequena, preta com mancha vermelha (ampulheta) no abdômen. Veneno neurotóxico potente.",
        habitat: "Teias irregulares em arbustos, gramíneas, cascas de coco, pneus velhos, latas vazias.",
        comportamento: "Não é agressiva, pica quando comprimida contra o corpo.",
        tipoVeneno: "Neurotóxico",
        efeito: "Dor intensa, cãibras musculares, tremores, alterações cardíacas.",
        sintomas: {
            "imediatos": [
                "Dor na picada (sensação de alfinetada)",
                "Pequena mancha vermelha",
                "Suor local"
            ],
            "tardios": [
                "Dor muscular intensa (cãibras)",
                "Abdômen rígido (parece apendicite)",
                "Tremores e ansiedade",
                "Taquicardia"
            ],
            "graves": [
                "Choque",
                "Distúrbios cardíacos graves"
            ]
        },
        primeirosSocorros: {
            "fazer": [
                "Lavar com água e sabão",
                "Compressa morna (ajuda na dor muscular)",
                "Hospital IMEDIATAMENTE"
            ],
            "naoFazer": [
                "Não fazer torniquete",
                "Não sugar veneno"
            ]
        },
        caracteristicas: [
            "Cor preta brilhante",
            "Mancha vermelha em forma de ampulheta no ventre",
            "Tamanho pequeno (1-1.5cm)"
        ],
        periodoAtivo: "Ano todo",
        prevencao: [
            "Usar luvas ao mexer em entulhos",
            "Limpar jardins regularmente"
        ],
        tratamento: "Soro antilatrodéctico e relaxantes musculares.",
        gravidade: "GRAVE - Requer atendimento médico urgente.",
        imagem: require('../assets/images/placeholder_spider.png'),
        tipo: "aranha",
    },
    {
        id: "formiga_lava_pes",
        nomePopular: "Formiga Lava-pés",
        nomeCientifico: "Solenopsis spp.",
        emoji: "🐜",
        nivelPerigo: "Médio",
        descricao: "Formigas agressivas que atacam em grupo. A picada causa dor, queimação e pústulas (bolinhas de pus).",
        habitat: "Montículos de terra solta em jardins, gramados e calçadas.",
        comportamento: "Defendem o ninho agressivamente. Picam e ferroam simultaneamente.",
        tipoVeneno: "Alcaloides (Solenopsina)",
        efeito: "Dor, queimação, reação alérgica.",
        sintomas: {
            "imediatos": [
                "Dor aguda e queimação",
                "Vermelhidão",
                "Inchaço"
            ],
            "tardios": [
                "Pústulas (bolhas com pus) estéreis após 24h",
                "Coceira intensa"
            ],
            "graves": [
                "Choque anafilático (em alérgicos)",
                "Urticária generalizada"
            ]
        },
        primeirosSocorros: {
            "fazer": [
                "Lavar com água e sabão",
                "Compressa fria",
                "Antialérgico (se prescrito)"
            ],
            "naoFazer": [
                "Não estourar as bolhas (risco de infecção)"
            ]
        },
        caracteristicas: [
            "Cor avermelhada a preta",
            "Ninhos em forma de murundus (montinhos de terra)"
        ],
        periodoAtivo: "Diurno",
        prevencao: [
            "Cuidado ao pisar em gramados",
            "Usar calçados fechados"
        ],
        tratamento: "Sintomático. Adrenalina em caso de anafilaxia.",
        gravidade: "MODERADA - Risco alto apenas para alérgicos.",
        imagem: require('../assets/images/placeholder_animal.png'),
        tipo: "inseto",
    },
    {
        id: "lonomia",
        nomePopular: "Taturana Lonomia",
        nomeCientifico: "Lonomia obliqua",
        emoji: "🐛",
        nivelPerigo: "Muito Alto",
        descricao: "Lagarta com cerdas urticantes em forma de 'pinheirinho'. O contato causa queimadura e pode levar a hemorragias graves.",
        habitat: "Troncos de árvores frutíferas e nativas. Vivem em colônias (agrupadas).",
        comportamento: "Ficam camufladas nos troncos durante o dia.",
        tipoVeneno: "Hemorrágico",
        efeito: "Diminui a coagulação do sangue, causando sangramentos.",
        sintomas: {
            "imediatos": [
                "Dor em queimação",
                "Vermelhidão e inchaço"
            ],
            "tardios": [
                "Sangramento na gengiva, nariz e urina",
                "Manchas roxas pelo corpo",
                "Dor de cabeça"
            ],
            "graves": [
                "Insuficiência renal",
                "Hemorragia cerebral",
                "Morte"
            ]
        },
        primeirosSocorros: {
            "fazer": [
                "Lavar com água fria",
                "Hospital IMEDIATAMENTE",
                "Levar a lagarta (com cuidado) ou foto"
            ],
            "naoFazer": [
                "Não esfregar",
                "Não passar nada na pele"
            ]
        },
        caracteristicas: [
            "Cor marrom-esverdeada",
            "Cerdas parecem pinheiros",
            "Vivem agrupadas"
        ],
        periodoAtivo: "Verão e outono",
        prevencao: [
            "Observar troncos antes de encostar",
            "Usar luvas na jardinagem"
        ],
        tratamento: "Soro antilonômico.",
        gravidade: "MUITO GRAVE - Risco de morte por hemorragia.",
        imagem: require('../assets/images/placeholder_caterpillar.png'),
        tipo: "outro",
    },
    {
        id: "agua_viva",
        nomePopular: "Água-viva",
        nomeCientifico: "Cnidários",
        emoji: "🪼",
        nivelPerigo: "Médio",
        descricao: "Animais marinhos gelatinosos com tentáculos que liberam toxinas ao toque.",
        habitat: "Mar (águas costeiras).",
        comportamento: "Flutuam na água. Tentáculos podem ser longos e invisíveis.",
        tipoVeneno: "Neurotóxico e dermatonecrótico",
        efeito: "Queimadura química intensa.",
        sintomas: {
            "imediatos": [
                "Dor intensa e ardência",
                "Marcas vermelhas (linhas) na pele"
            ],
            "tardios": [
                "Bolhas",
                "Necrose superficial"
            ],
            "graves": [
                "Reação alérgica",
                "Arritmia (raro em espécies comuns no BR)"
            ]
        },
        primeirosSocorros: {
            "fazer": [
                "Sair da água",
                "Lavar com ÁGUA DO MAR",
                "Aplicar VINAGRE por 30 min",
                "Remover tentáculos com pinça"
            ],
            "naoFazer": [
                "NÃO usar água doce (ativa mais veneno)",
                "NÃO esfregar",
                "NÃO usar urina ou álcool"
            ]
        },
        caracteristicas: [
            "Corpo gelatinoso transparente ou azulado",
            "Tentáculos longos"
        ],
        periodoAtivo: "Verão",
        prevencao: [
            "Evitar banho de mar com presença de águas-vivas",
            "Perguntar aos guarda-vidas"
        ],
        tratamento: "Vinagre e controle da dor.",
        gravidade: "MODERADA - Dor intensa.",
        imagem: require('../assets/images/placeholder_jellyfish.png'),
        tipo: "aquatico",
    },
    {
        id: "caravela",
        nomePopular: "Caravela Portuguesa",
        nomeCientifico: "Physalia physalis",
        emoji: "⛵",
        nivelPerigo: "Alto",
        descricao: "Parecida com água-viva, mas com flutuador roxo/azulado fora da água. Tentáculos podem chegar a 30 metros.",
        habitat: "Mar aberto e praias.",
        comportamento: "Flutua na superfície.",
        tipoVeneno: "Potente",
        efeito: "Dor excruciante, choque, problemas respiratórios.",
        sintomas: {
            "imediatos": [
                "Dor extrema imediata",
                "Marcas vermelhas intensas"
            ],
            "tardios": [
                "Mal-estar geral",
                "Náuseas"
            ],
            "graves": [
                "Choque",
                "Parada cardiorrespiratória (raro)"
            ]
        },
        primeirosSocorros: {
            "fazer": [
                "Não tocar nos tentáculos",
                "Lavar com ÁGUA DO MAR",
                "Aplicar VINAGRE",
                "Procurar médico"
            ],
            "naoFazer": [
                "NÃO usar água doce",
                "NÃO esfregar"
            ]
        },
        caracteristicas: [
            "Flutuador roxo/rosa (parece um balão)",
            "Tentáculos azuis muito longos"
        ],
        periodoAtivo: "Verão",
        prevencao: [
            "Não tocar mesmo se estiver na areia (ainda queima)",
            "Afastar-se ao ver o balão na água"
        ],
        tratamento: "Vinagre, analgésicos potentes, suporte hospitalar.",
        gravidade: "GRAVE - Dor incapacitante.",
        imagem: require('../assets/images/placeholder_jellyfish.png'),
        tipo: "aquatico",
    },
    {
        id: "arraia",
        nomePopular: "Arraia",
        nomeCientifico: "Potamotrygon spp. (rio) / Dasyatis spp. (mar)",
        emoji: "🦈",
        nivelPerigo: "Médio",
        descricao: "Peixe com ferrão serrilhado na cauda. Fica enterrada na areia/lama.",
        habitat: "Rios e mar, fundos arenosos.",
        comportamento: "Defensiva. Ferroa quando pisada.",
        tipoVeneno: "Necrosante",
        efeito: "Dor lancinante e ferida lacerante.",
        sintomas: {
            "imediatos": [
                "Dor extrema",
                "Sangramento",
                "Inchaço"
            ],
            "tardios": [
                "Necrose (tecido morre) na ferida",
                "Infecção secundária"
            ],
            "graves": [
                "Tétano",
                "Gangrena"
            ]
        },
        primeirosSocorros: {
            "fazer": [
                "Mergulhar local em ÁGUA QUENTE (45°C) por 30-90 min (alivia dor e anula veneno)",
                "Lavar bem a ferida",
                "Procurar médico"
            ],
            "naoFazer": [
                "Não fazer torniquete"
            ]
        },
        caracteristicas: [
            "Corpo achatado",
            "Ferrão na base da cauda"
        ],
        periodoAtivo: "Dia e noite",
        prevencao: [
            "Andar arrastando os pés na água (espanta o animal)",
            "Olhar onde pisa"
        ],
        tratamento: "Água quente, limpeza cirúrgica, antibióticos.",
        gravidade: "MODERADA a GRAVE (pela infecção/necrose).",
        imagem: require('../assets/images/placeholder_animal.png'),
        tipo: "aquatico",
    },
    {
        id: "peixe_escorpiao",
        nomePopular: "Peixe-escorpião / Peixe-pedra",
        nomeCientifico: "Scorpaena spp. / Synanceia spp.",
        emoji: "🐠",
        nivelPerigo: "Alto",
        descricao: "Peixes que se camuflam entre pedras e corais. Possuem espinhos venenosos no dorso.",
        habitat: "Recifes, costões rochosos.",
        comportamento: "Imóveis, confiam na camuflagem.",
        tipoVeneno: "Miotóxico e neurotóxico",
        efeito: "Dor insuportável, edema, paralisia.",
        sintomas: {
            "imediatos": [
                "Dor excruciante",
                "Inchaço rápido"
            ],
            "tardios": [
                "Bolhas",
                "Necrose"
            ],
            "graves": [
                "Choque",
                "Parada cardíaca (Peixe-pedra)"
            ]
        },
        primeirosSocorros: {
            "fazer": [
                "ÁGUA QUENTE (45°C) no local imediatamente",
                "Hospital urgente"
            ],
            "naoFazer": [
                "Não cortar",
                "Não fazer torniquete"
            ]
        },
        caracteristicas: [
            "Parecem pedras ou corais",
            "Espinhos dorsais"
        ],
        periodoAtivo: "Dia e noite",
        prevencao: [
            "Usar calçados de proteção no mar",
            "Não tocar em pedras/corais"
        ],
        tratamento: "Água quente, soro específico (para Peixe-pedra, se disponível), suporte.",
        gravidade: "GRAVE - Peixe-pedra pode ser fatal.",
        imagem: require('../assets/images/placeholder_animal.png'),
        tipo: "aquatico",
    },
    {
        id: "sapo_cururu",
        nomePopular: "Sapo Cururu",
        nomeCientifico: "Rhinella marina",
        emoji: "🐸",
        nivelPerigo: "Baixo (para humanos) / Alto (para pets)",
        descricao: "Anfíbio comum. Possui glândulas de veneno atrás dos olhos. Só libera veneno se as glândulas forem comprimidas (mordida de cão).",
        habitat: "Jardins, áreas úmidas.",
        comportamento: "Noturno. Não ataca.",
        tipoVeneno: "Cardiotóxico",
        efeito: "Irritação de mucosas. Em pets: arritmia e convulsão.",
        sintomas: {
            "imediatos": [
                "Irritação nos olhos/boca (se houver contato)",
                "Em cães: salivação intensa, vômito"
            ],
            "tardios": [
                "Em cães: convulsão, parada cardíaca"
            ],
            "graves": [
                "Morte de animais domésticos"
            ]
        },
        primeirosSocorros: {
            "fazer": [
                "Lavar boca/olhos com água abundante",
                "Levar pet ao veterinário URGENTE"
            ],
            "naoFazer": [
                "Não deixar pet brincar com sapo"
            ]
        },
        caracteristicas: [
            "Grande porte",
            "Pele verrugosa",
            "Glândulas grandes atrás da cabeça"
        ],
        periodoAtivo: "Noturno",
        prevencao: [
            "Vigiar cães à noite no jardim"
        ],
        tratamento: "Lavagem e suporte sintomático.",
        gravidade: "LEVE (humanos) / GRAVE (pets).",
        imagem: require('../assets/images/placeholder_animal.png'),
        tipo: "anfibio",
    },
    {
        id: "baiacu",
        nomePopular: "Baiacu",
        nomeCientifico: "Tetraodontidae",
        emoji: "🐡",
        nivelPerigo: "Muito Alto (Ingestão)",
        descricao: "Peixe que infla quando ameaçado. Sua carne/vísceras contém Tetrodotoxina, um veneno mortal sem antídoto.",
        habitat: "Mar e rios.",
        comportamento: "Não ataca. Perigo é comer.",
        tipoVeneno: "Tetrodotoxina (Neurotóxico)",
        efeito: "Paralisia muscular progressiva, parada respiratória.",
        sintomas: {
            "imediatos": [
                "Dormência nos lábios e língua",
                "Tontura"
            ],
            "tardios": [
                "Paralisia do corpo",
                "Dificuldade de respirar"
            ],
            "graves": [
                "Parada respiratória (consciência preservada)",
                "Morte"
            ]
        },
        primeirosSocorros: {
            "fazer": [
                "Hospital IMEDIATAMENTE ao primeiro sintoma após comer peixe",
                "Ventilação mecânica (respirador) salva vidas"
            ],
            "naoFazer": [
                "Não esperar passar"
            ]
        },
        caracteristicas: [
            "Infla o corpo",
            "Dentes fundidos (bico)"
        ],
        periodoAtivo: "Dia",
        prevencao: [
            "NÃO consumir baiacu se não for preparado por chef especializado",
            "Evitar pescar e comer sem conhecer"
        ],
        tratamento: "Suporte ventilatório até o veneno sair do corpo.",
        gravidade: "EXTREMAMENTE GRAVE - Mortal.",
        imagem: require('../assets/images/placeholder_animal.png'),
        tipo: "aquatico",
    },
    {
        id: "polvo_aneis_azuis",
        nomePopular: "Polvo-de-anéis-azuis",
        nomeCientifico: "Hapalochlaena spp.",
        emoji: "🐙",
        nivelPerigo: "Extremo",
        descricao: "Pequeno polvo com anéis azuis brilhantes. Um dos animais mais venenosos do mundo. Raro no Brasil, mas perigoso.",
        habitat: "Recifes de coral.",
        comportamento: "Tímido, mas morde se manuseado. Anéis brilham quando irritado.",
        tipoVeneno: "Tetrodotoxina",
        efeito: "Paralisia respiratória em minutos.",
        sintomas: {
            "imediatos": [
                "Mordida indolor",
                "Dormência na boca/rosto",
                "Fraqueza muscular"
            ],
            "tardios": [
                "Parada respiratória"
            ],
            "graves": [
                "Morte rápida"
            ]
        },
        primeirosSocorros: {
            "fazer": [
                "Respiração boca-a-boca ou RCP IMEDIATA",
                "Não parar até chegar socorro médico avançado",
                "Hospital urgente"
            ],
            "naoFazer": [
                "Não tocar no animal"
            ]
        },
        caracteristicas: [
            "Pequeno (tamanho de uma mão)",
            "Anéis azuis elétricos"
        ],
        periodoAtivo: "Dia e noite",
        prevencao: [
            "NUNCA tocar em polvos coloridos",
            "Não colocar mãos em tocas"
        ],
        tratamento: "Ventilação mecânica.",
        gravidade: "MORTAL.",
        imagem: require('../assets/images/placeholder_jellyfish.png'),
        tipo: "aquatico",
    },
    {
        id: "salamandra",
        nomePopular: "Salamandra",
        nomeCientifico: "Salamandra spp.",
        emoji: "🦎",
        nivelPerigo: "Baixo",
        descricao: "Anfíbios com cauda. Algumas espécies liberam toxinas pela pele.",
        habitat: "Locais úmidos.",
        comportamento: "Passivas.",
        tipoVeneno: "Irritante",
        efeito: "Irritação de mucosas.",
        sintomas: {
            "imediatos": [
                "Ardência se tocar nos olhos/boca"
            ],
            "tardios": [
                "Dermatite leve"
            ],
            "graves": [
                "Intoxicação se ingerida (pets/crianças)"
            ]
        },
        primeirosSocorros: {
            "fazer": [
                "Lavar mãos após tocar",
                "Lavar olhos se houver contato"
            ],
            "naoFazer": [
                "Não levar à boca"
            ]
        },
        caracteristicas: [
            "Corpo alongado, pele úmida",
            "Cores vivas (aviso de perigo)"
        ],
        periodoAtivo: "Noturno",
        prevencao: [
            "Apenas observar, não tocar"
        ],
        tratamento: "Sintomático.",
        gravidade: "LEVE.",
        imagem: require('../assets/images/placeholder_animal.png'),
        tipo: "anfibio",
    },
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
