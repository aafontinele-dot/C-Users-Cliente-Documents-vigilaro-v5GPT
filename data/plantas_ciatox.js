/**
 * plantas_ciatox.js
 * Dados de plantas tóxicas baseados nas diretrizes do CIATOX/SC e SESA/PR.
 * Atualizado com lista nacional e estrutura rica para UI Premium.
 * Vigilaro Care V5
 */

export const plantasCiatox = [
    {
        id: 'comigo_ninguem_pode',
        nomePopular: 'Comigo-ninguém-pode',
        nomeCientifico: 'Dieffenbachia seguine / picta',
        descricao: 'Planta ornamental muito comum em interiores e jardins. Possui folhas grandes, verdes com manchas brancas ou amareladas. Todas as partes da planta são tóxicas pois contêm cristais de oxalato de cálcio em forma de agulha (ráfides).',
        nivelPerigo: 'Médio',
        emoji: '🌿',
        partesToxicas: ['Todas as partes', 'Caule', 'Folhas', 'Látex'],
        sintomasHumanos: [
            'Dor intensa e sensação de queimação na boca, língua e lábios',
            'Inchaço (edema) nos lábios e língua',
            'Salivação excessiva (sialorreia)',
            'Dificuldade para engolir e respirar',
            'Risco de asfixia por fechamento da glote (casos graves)'
        ],
        sintomasPets: [
            'Salivação intensa',
            'Vômitos',
            'Inchaço na boca e focinho',
            'Dificuldade respiratória',
            'Animal coça a boca com as patas'
        ],
        prevencao: [
            'Mantenha em locais altos ou suspensos (pendentes)',
            'Evite ter em casas com crianças pequenas ou pets curiosos',
            'Use luvas ao podar ou manusear',
            'Descarte restos de poda em lixo fechado'
        ],
        primeirosSocorros: {
            fazer: [
                'Retire restos da planta da boca cuidadosamente',
                'Enxágue a boca com água abundante e fresca',
                'Ofereça pequenos goles de água fria ou gelo (ajuda na dor)',
                'Procure atendimento médico imediatamente se houver inchaço'
            ],
            naoFazer: [
                'NÃO provoque vômito (pode piorar a irritação)',
                'NÃO ofereça leite (não neutraliza o veneno)',
                'NÃO deixe a pessoa sozinha'
            ]
        },
        caracteristicas: [
            'Folhas grandes e variegadas (manchadas)',
            'Caule grosso e suculento',
            'Seiva irritante'
        ],
        ondeEncontrada: 'Muito comum em vasos dentro de casa, escritórios e jardins ornamentais.',
        alternativasSeguras: ['Peperômia', 'Maranta', 'Palmeira-areca'],
        imagem: require('../assets/images/placeholder_plant.png'),
        tipo: 'planta'
    },
    {
        id: 'zamioculca',
        nomePopular: 'Zamioculca',
        nomeCientifico: 'Zamioculcas zamiifolia',
        descricao: 'Planta ornamental de folhas verdes escuras e brilhantes, muito resistente. Assim como a Comigo-ninguém-pode, contém cristais de oxalato de cálcio que causam irritação mecânica nas mucosas.',
        nivelPerigo: 'Baixo',
        emoji: '🌱',
        partesToxicas: ['Todas as partes'],
        sintomasHumanos: [
            'Irritação oral leve a moderada',
            'Dor e inchaço nos lábios e língua',
            'Vermelhidão na pele em contato com a seiva'
        ],
        sintomasPets: [
            'Vômitos',
            'Salivação',
            'Irritação oral'
        ],
        prevencao: [
            'Mantenha fora do alcance de crianças e pets',
            'Use luvas ao manusear se tiver pele sensível'
        ],
        primeirosSocorros: {
            fazer: [
                'Lave a região afetada com água corrente',
                'Enxágue a boca com água abundante',
                'Observe se há inchaço excessivo'
            ],
            naoFazer: [
                'NÃO esfregue os olhos se tiver tocado na planta'
            ]
        },
        caracteristicas: [
            'Folhas cerosas e muito brilhantes',
            'Rizoma (batata) na base',
            'Folhas compostas'
        ],
        ondeEncontrada: 'Interiores, shoppings, escritórios (tolera pouca luz).',
        alternativasSeguras: ['Espada-de-são-jorge (menos tóxica, mas cuidado)', 'Pacová'],
        imagem: require('../assets/images/placeholder_plant.png'),
        tipo: 'planta'
    },
    {
        id: 'espirradeira',
        nomePopular: 'Espirradeira',
        nomeCientifico: 'Nerium oleander',
        descricao: 'Arbusto muito utilizado em paisagismo urbano, com flores rosas, brancas ou vermelhas. É EXTREMAMENTE TÓXICA. Toda a planta contém glicosídeos cardiotóxicos que afetam o coração.',
        nivelPerigo: 'Muito Alto',
        emoji: '🌺',
        partesToxicas: ['Toda a planta', 'Flores', 'Folhas', 'Caule', 'Até a fumaça da queima é tóxica'],
        sintomasHumanos: [
            'Náuseas e vômitos intensos',
            'Tontura e confusão mental',
            'Arritmias cardíacas (coração descompassado)',
            'Queda da pressão arterial',
            'Risco de parada cardíaca e morte'
        ],
        sintomasPets: [
            'Vômitos',
            'Diarreia',
            'Fraqueza extrema',
            'Problemas cardíacos',
            'Morte súbita'
        ],
        prevencao: [
            'NÃO plante em locais acessíveis a crianças ou animais',
            'Cuidado redobrado em parques e calçadas',
            'Nunca utilize galhos para espetar churrasco',
            'Não queime a planta (fumaça tóxica)'
        ],
        primeirosSocorros: {
            fazer: [
                'Ligue para a emergência (192) ou vá ao hospital IMEDIATAMENTE',
                'Leve um pedaço da planta para identificação',
                'Mantenha a vítima em repouso absoluto'
            ],
            naoFazer: [
                'NÃO provoque vômito (risco de aspiração)',
                'NÃO espere os sintomas piorarem',
                'NÃO tente tratar em casa'
            ]
        },
        caracteristicas: [
            'Folhas longas e estreitas (lanceoladas)',
            'Flores em buquês',
            'Seiva leitosa'
        ],
        ondeEncontrada: 'Calçadas, parques, jardins públicos e cercas vivas.',
        alternativasSeguras: ['Hibisco', 'Ipê-de-jardim'],
        imagem: require('../assets/images/placeholder_plant.png'),
        tipo: 'planta'
    },
    {
        id: 'bico_de_papagaio',
        nomePopular: 'Bico-de-papagaio',
        nomeCientifico: 'Euphorbia pulcherrima',
        descricao: 'Conhecida como Flor de Natal. Possui brácteas (folhas modificadas) vermelhas vistosas. Sua seiva leitosa (látex) é irritante para pele e mucosas.',
        nivelPerigo: 'Baixo',
        emoji: '🎄',
        partesToxicas: ['Látex (seiva leitosa)', 'Folhas'],
        sintomasHumanos: [
            'Contato com a pele: Irritação, coceira, bolhas',
            'Contato com os olhos: Dor, lacrimejamento, conjuntivite',
            'Ingestão: Náuseas, vômitos e diarreia (raramente grave)'
        ],
        sintomasPets: [
            'Vômitos',
            'Salivação',
            'Conjuntivite se houver contato ocular'
        ],
        prevencao: [
            'Use luvas ao podar',
            'Evite contato das mãos com os olhos após manusear'
        ],
        primeirosSocorros: {
            fazer: [
                'Lave a pele com água e sabão neutro',
                'Lave os olhos com água corrente por 15 minutos',
                'Procure oftalmologista se a irritação ocular persistir'
            ],
            naoFazer: [
                'NÃO esfregue os olhos',
                'NÃO aplique colírios sem orientação'
            ]
        },
        caracteristicas: [
            'Folhas vermelhas no topo (parecem flores)',
            'Arbusto lenhoso',
            'Látex branco abundante'
        ],
        ondeEncontrada: 'Decoração de Natal, jardins.',
        alternativasSeguras: ['Antúrio (também tóxico, mas menos irritante ao toque)'],
        imagem: require('../assets/images/placeholder_plant.png'),
        tipo: 'planta'
    },
    {
        id: 'coroa_de_cristo',
        nomePopular: 'Coroa-de-Cristo',
        nomeCientifico: 'Euphorbia milii',
        descricao: 'Arbusto espinhoso muito usado em cercas. Além dos espinhos que causam ferimentos físicos, possui látex tóxico e irritante.',
        nivelPerigo: 'Médio',
        emoji: '🌵',
        partesToxicas: ['Látex', 'Espinhos (dano físico)'],
        sintomasHumanos: [
            'Pele: Queimação, inchaço, bolhas',
            'Olhos: Dor intensa, fotofobia, visão turva, risco de lesão na córnea e cegueira temporária/permanente'
        ],
        sintomasPets: [
            'Ferimentos na boca e patas',
            'Irritação ocular grave',
            'Dor intensa'
        ],
        prevencao: [
            'Cuidado ao podar (use óculos de proteção e luvas)',
            'Mantenha longe de caminhos de passagem'
        ],
        primeirosSocorros: {
            fazer: [
                'OLHOS: Lavar com água corrente por 15 a 30 minutos ininterruptamente',
                'PELE: Lavar com água e sabão',
                'Procurar oftalmologista URGENTE em caso de contato ocular'
            ],
            naoFazer: [
                'NÃO use colírios caseiros',
                'NÃO esfregue os olhos'
            ]
        },
        caracteristicas: [
            'Muitos espinhos',
            'Flores pequenas vermelhas ou amarelas',
            'Látex branco'
        ],
        ondeEncontrada: 'Cercas vivas, jardins.',
        alternativasSeguras: ['Buxinho', 'Murta'],
        imagem: require('../assets/images/placeholder_plant.png'),
        tipo: 'planta'
    },
    {
        id: 'mamona',
        nomePopular: 'Mamona',
        nomeCientifico: 'Ricinus communis',
        descricao: 'Arbusto comum em terrenos baldios. Suas sementes rajadas contêm RICINA, uma das toxinas biológicas mais potentes conhecidas. A ingestão das sementes mastigadas pode ser fatal.',
        nivelPerigo: 'Muito Alto',
        emoji: '🌰',
        partesToxicas: ['Sementes (principalmente)', 'Folhas (menos tóxicas)'],
        sintomasHumanos: [
            'Vômitos e diarreia (podendo ter sangue)',
            'Desidratação severa',
            'Dor abdominal intensa',
            'Convulsões',
            'Insuficiência renal e morte (casos graves)'
        ],
        sintomasPets: [
            'Vômitos, diarreia com sangue',
            'Fraqueza, tremores',
            'Coma e morte'
        ],
        prevencao: [
            'Remova pés de mamona de quintais e terrenos próximos',
            'Ensine crianças a NUNCA colocar sementes na boca (parecem feijão)',
            'Não use colares ou artesanato feito com sementes de mamona'
        ],
        primeirosSocorros: {
            fazer: [
                'Vá para o hospital IMEDIATAMENTE',
                'Leve a planta/semente se possível',
                'Hidratação vigorosa (no hospital)'
            ],
            naoFazer: [
                'NÃO provoque vômito',
                'NÃO tente tratar em casa'
            ]
        },
        caracteristicas: [
            'Folhas grandes em forma de palma',
            'Frutos com espinhos moles',
            'Sementes rajadas (parecem carrapatos ou feijão)'
        ],
        ondeEncontrada: 'Terrenos baldios, beira de estradas.',
        alternativasSeguras: ['Nenhuma (remover planta)'],
        imagem: require('../assets/images/placeholder_plant.png'),
        tipo: 'planta'
    },
    {
        id: 'copo_de_leite',
        nomePopular: 'Copo-de-leite',
        nomeCientifico: 'Zantedeschia aethiopica',
        descricao: 'Flor branca elegante, muito usada em arranjos. Contém oxalato de cálcio, causando irritação física intensa.',
        nivelPerigo: 'Médio',
        emoji: '🥛',
        partesToxicas: ['Todas as partes', 'Flores', 'Folhas'],
        sintomasHumanos: [
            'Dor em queimação imediata na boca',
            'Inchaço nos lábios e língua',
            'Dificuldade de engolir'
        ],
        sintomasPets: [
            'Salivação',
            'Vômitos',
            'Inchaço oral'
        ],
        prevencao: [
            'Mantenha arranjos fora do alcance',
            'Cuidado em casamentos e festas com crianças'
        ],
        primeirosSocorros: {
            fazer: [
                'Remova restos da boca',
                'Enxágue com água abundante',
                'Procure médico se houver inchaço significativo'
            ],
            naoFazer: [
                'NÃO provoque vômito'
            ]
        },
        caracteristicas: [
            'Flor branca em formato de copo/funil',
            'Espádice amarelo no centro',
            'Folhas verdes largas'
        ],
        ondeEncontrada: 'Jardins úmidos, arranjos florais.',
        alternativasSeguras: ['Lírio-da-paz (também tóxico, cuidado)', 'Rosas'],
        imagem: require('../assets/images/placeholder_plant.png'),
        tipo: 'planta'
    },
    {
        id: 'avelos',
        nomePopular: 'Avelós',
        nomeCientifico: 'Euphorbia tirucalli',
        descricao: 'Arbusto suculento sem folhas aparentes, também conhecido como "dedinho". Possui látex extremamente cáustico e tóxico.',
        nivelPerigo: 'Alto',
        emoji: '🌵',
        partesToxicas: ['Látex (seiva branca)'],
        sintomasHumanos: [
            'Pele: Queimaduras graves, bolhas e necrose',
            'Olhos: Dor excruciante, cegueira temporária ou permanente',
            'Ingestão: Queimação na boca e garganta, vômitos'
        ],
        sintomasPets: [
            'Úlceras na boca e pele',
            'Cegueira',
            'Vômitos'
        ],
        prevencao: [
            'Cuidado extremo ao podar (use óculos de proteção)',
            'Evite plantar em locais de passagem'
        ],
        primeirosSocorros: {
            fazer: [
                'Lave os olhos imediatamente com água corrente por 30 min',
                'Procure oftalmologista URGENTE',
                'Lave a pele com sabão neutro'
            ],
            naoFazer: [
                'NÃO esfregue os olhos',
                'NÃO use colírios sem prescrição'
            ]
        },
        caracteristicas: [
            'Ramos verdes cilíndricos (parecem dedos)',
            'Sem folhas visíveis',
            'Látex abundante'
        ],
        ondeEncontrada: 'Cercas vivas, jardins de suculentas.',
        alternativasSeguras: ['Ripsális', 'Cacto-macarrão'],
        imagem: require('../assets/images/placeholder_plant.png'),
        tipo: 'planta'
    },
    {
        id: 'chapeu_napoleao',
        nomePopular: 'Chapéu-de-Napoleão',
        nomeCientifico: 'Thevetia peruviana',
        descricao: 'Arbusto com flores amarelas ou laranjas em forma de funil. Suas sementes são altamente cardiotóxicas.',
        nivelPerigo: 'Muito Alto',
        emoji: '🌼',
        partesToxicas: ['Todas as partes', 'Sementes (muito tóxicas)'],
        sintomasHumanos: [
            'Arritmias cardíacas',
            'Tontura e desmaio',
            'Vômitos intensos',
            'Parada cardíaca'
        ],
        sintomasPets: [
            'Vômitos',
            'Tremores',
            'Problemas cardíacos',
            'Morte'
        ],
        prevencao: [
            'Não plante em casas com crianças',
            'Remova sementes caídas no chão'
        ],
        primeirosSocorros: {
            fazer: [
                'Hospital IMEDIATAMENTE',
                'Leve a planta para identificação'
            ],
            naoFazer: [
                'NÃO espere sintomas cardíacos aparecerem'
            ]
        },
        caracteristicas: [
            'Fruto triangular (formato de chapéu)',
            'Folhas finas e longas',
            'Flores amarelas/laranjas'
        ],
        ondeEncontrada: 'Calçadas, praças.',
        alternativasSeguras: ['Ipê-amarelo-de-jardim'],
        imagem: require('../assets/images/placeholder_plant.png'),
        tipo: 'planta'
    },
    {
        id: 'cinamomo',
        nomePopular: 'Cinamomo',
        nomeCientifico: 'Melia azedarach',
        descricao: 'Árvore comum em calçadas, produz cachos de frutos amarelos pequenos que são tóxicos se ingeridos.',
        nivelPerigo: 'Médio',
        emoji: '🌳',
        partesToxicas: ['Frutos', 'Folhas', 'Casca'],
        sintomasHumanos: [
            'Náuseas e vômitos',
            'Diarreia',
            'Dificuldade respiratória',
            'Confusão mental'
        ],
        sintomasPets: [
            'Vômitos',
            'Salivação',
            'Convulsões'
        ],
        prevencao: [
            'Varra os frutos caídos do quintal',
            'Evite que cães brinquem com os frutos'
        ],
        primeirosSocorros: {
            fazer: [
                'Procure atendimento médico',
                'Hidratação'
            ],
            naoFazer: [
                'NÃO provoque vômito sem orientação'
            ]
        },
        caracteristicas: [
            'Frutos redondos amarelos/marrons',
            'Flores lilases perfumadas',
            'Folhas recortadas'
        ],
        ondeEncontrada: 'Calçadas, parques.',
        alternativasSeguras: ['Oiti', 'Sibipiruna'],
        imagem: require('../assets/images/placeholder_plant.png'),
        tipo: 'planta'
    },
    {
        id: 'mandioca_brava',
        nomePopular: 'Mandioca-brava',
        nomeCientifico: 'Manihot esculenta (variedades tóxicas)',
        descricao: 'Diferente da macaxeira/aipim de mesa, a mandioca-brava contém altas concentrações de ácido cianídrico. Tóxica se ingerida crua ou mal processada.',
        nivelPerigo: 'Alto',
        emoji: '🍠',
        partesToxicas: ['Raiz (crua)', 'Folhas'],
        sintomasHumanos: [
            'Tontura e dor de cabeça',
            'Falta de ar (asfixia)',
            'Convulsões',
            'Coma e morte (envenenamento por cianeto)'
        ],
        sintomasPets: [
            'Dificuldade respiratória',
            'Mucosas vermelhas brilhantes',
            'Morte rápida'
        ],
        prevencao: [
            'Não consuma mandioca de procedência desconhecida',
            'Cuidado com plantações em sítios'
        ],
        primeirosSocorros: {
            fazer: [
                'Hospital URGENTE (risco de vida)',
                'Suporte respiratório'
            ],
            naoFazer: [
                'NÃO tente tratar com receitas caseiras'
            ]
        },
        caracteristicas: [
            'Difícil diferenciar visualmente da mansa',
            'Geralmente tem casca mais escura/grossa (não é regra)'
        ],
        ondeEncontrada: 'Zonas rurais, plantações.',
        alternativasSeguras: ['Mandioca de mesa (Aipim/Macaxeira) certificada'],
        imagem: require('../assets/images/placeholder_plant.png'),
        tipo: 'planta'
    },
    {
        id: 'pinhao_roxo',
        nomePopular: 'Pinhão-roxo',
        nomeCientifico: 'Jatropha gossypiifolia',
        descricao: 'Arbusto de folhas roxas muito usado como cerca viva ou medicinal (perigoso). Seus frutos e sementes são tóxicos.',
        nivelPerigo: 'Médio',
        emoji: '🍂',
        partesToxicas: ['Sementes', 'Frutos', 'Folhas'],
        sintomasHumanos: [
            'Vômitos e diarreia violentos',
            'Dor abdominal',
            'Desidratação'
        ],
        sintomasPets: [
            'Vômitos',
            'Diarreia',
            'Apatia'
        ],
        prevencao: [
            'Não use para chás caseiros',
            'Cuidado com crianças (frutos atrativos)'
        ],
        primeirosSocorros: {
            fazer: [
                'Hidratação',
                'Procure médico'
            ],
            naoFazer: [
                'NÃO use como purgante'
            ]
        },
        caracteristicas: [
            'Folhas roxas/arroxeadas',
            'Frutos parecidos com mamona (menores)',
            'Flores vermelhas pequenas'
        ],
        ondeEncontrada: 'Jardins, terrenos baldios.',
        alternativasSeguras: ['Dracena vermelha'],
        imagem: require('../assets/images/placeholder_plant.png'),
        tipo: 'planta'
    },
    {
        id: 'aroeira_brava',
        nomePopular: 'Aroeira-brava',
        nomeCientifico: 'Lithraea molleoides',
        descricao: 'Também chamada de Aroeira-do-mato ou Ração-de-bugre. Causa reações alérgicas graves na pele apenas por passar perto ou tocar.',
        nivelPerigo: 'Médio',
        emoji: '🌳',
        partesToxicas: ['Folhas', 'Casca', 'Pólen'],
        sintomasHumanos: [
            'Pele: Vermelhidão intensa, coceira, inchaço e bolhas (dermatite)',
            'Olhos: Irritação e inchaço',
            'Respiratório: Rinite alérgica'
        ],
        sintomasPets: [
            'Coceira intensa',
            'Pele vermelha',
            'Perda de pelo'
        ],
        prevencao: [
            'Aprenda a identificar e evite tocar',
            'Não faça fogueiras com a madeira (fumaça tóxica)'
        ],
        primeirosSocorros: {
            fazer: [
                'Lave a pele com água fria e sabão',
                'Tome antialérgico (se prescrito)',
                'Procure médico se houver inchaço no rosto'
            ],
            naoFazer: [
                'NÃO coce as bolhas',
                'NÃO aplique álcool'
            ]
        },
        caracteristicas: [
            'Folhas compostas verde-claras',
            'Frutos pequenos redondos',
            'Cheiro característico ao esmagar a folha'
        ],
        ondeEncontrada: 'Matas, beira de estradas, pastos.',
        alternativasSeguras: ['Aroeira-pimenteira (menos alergênica)'],
        imagem: require('../assets/images/placeholder_plant.png'),
        tipo: 'planta'
    },
    {
        id: 'saia_branca',
        nomePopular: 'Saia-branca',
        nomeCientifico: 'Brugmansia suaveolens',
        descricao: 'Conhecida como Trombeta ou Trombeta-de-anjo. Possui flores grandes pendentes. É alucinógena e altamente tóxica.',
        nivelPerigo: 'Alto',
        emoji: '🎺',
        partesToxicas: ['Todas as partes', 'Flores', 'Sementes'],
        sintomasHumanos: [
            'Alucinações e delírios',
            'Boca seca e pupila dilatada',
            'Taquicardia',
            'Coma e morte em altas doses'
        ],
        sintomasPets: [
            'Pupilas dilatadas',
            'Andar cambaleante',
            'Convulsões'
        ],
        prevencao: [
            'Não plante em jardins acessíveis',
            'Oriente adolescentes sobre os riscos (uso indevido)'
        ],
        primeirosSocorros: {
            fazer: [
                'Hospital IMEDIATAMENTE',
                'Monitore a respiração'
            ],
            naoFazer: [
                'NÃO deixe a pessoa sozinha (risco de acidentes por alucinação)'
            ]
        },
        caracteristicas: [
            'Flores brancas/rosas grandes (20-30cm)',
            'Formato de trombeta',
            'Perfume forte à noite'
        ],
        ondeEncontrada: 'Jardins, beira de rios.',
        alternativasSeguras: ['Jasmim-manga'],
        imagem: require('../assets/images/placeholder_plant.png'),
        tipo: 'planta'
    },
    {
        id: 'taioba_brava',
        nomePopular: 'Taioba-brava',
        nomeCientifico: 'Colocasia antiquorum',
        descricao: 'Muitas vezes confundida com a taioba comestível. Contém oxalato de cálcio, causando asfixia e queimação.',
        nivelPerigo: 'Médio',
        emoji: '🍃',
        partesToxicas: ['Folhas', 'Talos'],
        sintomasHumanos: [
            'Queimação na boca',
            'Inchaço na garganta',
            'Sensação de asfixia'
        ],
        sintomasPets: [
            'Salivação',
            'Vômitos',
            'Inchaço oral'
        ],
        prevencao: [
            'Diferencie: Taioba mansa tem talo verde e linha marginal na folha. Brava tem talo roxo/manchado e não tem linha.',
            'Na dúvida, NÃO COMA.'
        ],
        primeirosSocorros: {
            fazer: [
                'Enxágue a boca',
                'Procure médico se houver falta de ar'
            ],
            naoFazer: [
                'NÃO ingira leite ou óleos'
            ]
        },
        caracteristicas: [
            'Folhas grandes em forma de coração',
            'Talo arroxeado ou manchado',
            'Folha e talo se encontram no meio (peltada)'
        ],
        ondeEncontrada: 'Hortas, terrenos úmidos.',
        alternativasSeguras: ['Taioba mansa (Xanthosoma sagittifolium)'],
        imagem: require('../assets/images/placeholder_plant.png'),
        tipo: 'planta'
    },
    {
        id: 'tinhorao',
        nomePopular: 'Tinhorão',
        nomeCientifico: 'Caladium bicolor',
        descricao: 'Planta ornamental de folhagem colorida (rosa, vermelho, branco). Rica em oxalato de cálcio.',
        nivelPerigo: 'Médio',
        emoji: '🎨',
        partesToxicas: ['Todas as partes'],
        sintomasHumanos: [
            'Irritação oral e inchaço',
            'Dor nos olhos se houver contato'
        ],
        sintomasPets: [
            'Salivação',
            'Vômitos',
            'Dor na boca'
        ],
        prevencao: [
            'Mantenha vasos no alto',
            'Cuidado com pets curiosos'
        ],
        primeirosSocorros: {
            fazer: [
                'Lave a boca com água',
                'Gelo para aliviar a dor'
            ],
            naoFazer: [
                'NÃO provoque vômito'
            ]
        },
        caracteristicas: [
            'Folhas finas em formato de coração',
            'Cores vibrantes e variadas',
            'Sem caule lenhoso'
        ],
        ondeEncontrada: 'Jardins, vasos de interior.',
        alternativasSeguras: ['Maranta tricolor'],
        imagem: require('../assets/images/placeholder_plant.png'),
        tipo: 'planta'
    },
    {
        id: 'urtiga',
        nomePopular: 'Urtiga',
        nomeCientifico: 'Urera baccifera / Urtica dioica',
        descricao: 'Planta com pelos urticantes que injetam substâncias irritantes na pele, causando dor e coceira intensa.',
        nivelPerigo: 'Baixo',
        emoji: '🌿',
        partesToxicas: ['Folhas (pelos)'],
        sintomasHumanos: [
            'Dor imediata (queimação)',
            'Vermelhidão e inchaço (urticária)',
            'Coceira intensa'
        ],
        sintomasPets: [
            'Coceira',
            'Lamber a pata excessivamente',
            'Inchaço local'
        ],
        prevencao: [
            'Use calças e botas em trilhas',
            'Não toque em plantas desconhecidas'
        ],
        primeirosSocorros: {
            fazer: [
                'Lave com água e sabão',
                'Compressas frias',
                'Remova os pelos com fita adesiva (se visíveis)'
            ],
            naoFazer: [
                'NÃO coce (espalha a toxina)',
                'NÃO aplique álcool'
            ]
        },
        caracteristicas: [
            'Folhas denteadas',
            'Pelos finos na superfície',
            'Pode ser arbusto ou erva'
        ],
        ondeEncontrada: 'Matas, terrenos baldios, beira de cercas.',
        alternativasSeguras: ['Ora-pro-nóbis (comestível e segura)'],
        imagem: require('../assets/images/placeholder_plant.png'),
        tipo: 'planta'
    }
];
