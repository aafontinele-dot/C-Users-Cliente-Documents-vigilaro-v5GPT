/**
 * ebook_age_content.js
 * Conteúdo oficial do E-book de Prevenção de Acidentes
 * Vigilaro Care V5
 */

export const EBOOK_CONTENT = {
    'bebes-0-6': {
        title: 'Bebês de até 6 meses',
        description: 'Esta fase é de grande vulnerabilidade, com riscos de engasgo, asfixia e quedas.',
        risks: [
            {
                id: 'b06-1',
                titulo: 'Risco de Asfixia no Sono',
                descricao: 'Os bebês devem ser colocados para dormir de barriga para cima. Berço livre de brinquedos e almofadas.',
                prevencao: 'Dormir de barriga para cima. Lençóis ajustáveis. Evitar "kit berço".',
                icone: 'bed-outline',
                cor: '#EF5350'
            },
            {
                id: 'b06-2',
                titulo: 'Quedas e Queimaduras',
                descricao: 'Risco ao deixar bebê sozinho em trocadores ou camas. Queimaduras com líquidos quentes.',
                prevencao: 'Jamais se ausente. Tenha tudo à mão. Não consuma bebidas quentes com bebê no colo.',
                icone: 'alert-circle-outline',
                cor: '#FF7043'
            },
            {
                id: 'b06-3',
                titulo: 'Controle Térmico',
                descricao: 'Aquecimento de mamadeiras e temperatura do banho.',
                prevencao: 'Aquecer em banho-maria (não micro-ondas). Testar água do banho (fria depois quente).',
                icone: 'thermometer-outline',
                cor: '#FFA726'
            },
            {
                id: 'b06-4',
                titulo: 'Amamentação Segura',
                descricao: 'Posição correta para evitar engasgos.',
                prevencao: 'Nariz livre e boca de "peixinho". Queixo tocando a mama.',
                icone: 'heart-outline',
                cor: '#EC407A'
            }
        ],
        checklist: [
            { id: 'cb06-1', text: 'Bebê dorme de barriga para cima?' },
            { id: 'cb06-2', text: 'Berço livre de almofadas e brinquedos?' },
            { id: 'cb06-3', text: 'Lençóis bem ajustados?' },
            { id: 'cb06-4', text: 'Tudo à mão antes de trocar o bebê?' },
            { id: 'cb06-5', text: 'Termômetro de banheira em uso?' },
            { id: 'cb06-6', text: 'Roupas sem cordões ou botões soltos?' }
        ]
    },
    'bebes-7-12': {
        title: 'Bebês de 7 a 12 meses',
        description: 'Fase de engatinhar, ficar em pé e levar objetos à boca.',
        risks: [
            {
                id: 'b712-1',
                titulo: 'Engasgo e Intoxicação',
                descricao: 'Ingestão de pequenos objetos e acesso a produtos perigosos.',
                prevencao: 'Manter objetos pequenos fora do alcance. Remédios e produtos trancados.',
                icone: 'medical-outline',
                cor: '#AB47BC'
            },
            {
                id: 'b712-2',
                titulo: 'Perigos na Cozinha',
                descricao: 'Local mais perigoso: líquidos quentes, cabos e fogão.',
                prevencao: 'Usar grades (babygate). Evitar trânsito do bebê na cozinha.',
                icone: 'flame-outline',
                cor: '#EF5350'
            },
            {
                id: 'b712-3',
                titulo: 'Quedas e Choques',
                descricao: 'Escadas e tomadas elétricas.',
                prevencao: 'Portões em escadas. Protetores em TODAS as tomadas.',
                icone: 'flash-outline',
                cor: '#FFCA28'
            },
            {
                id: 'b712-4',
                titulo: 'Uso de Andadores',
                descricao: 'Risco de traumatismos e falsa noção de segurança.',
                prevencao: 'Uso desaconselhável. Preferir cercado com brinquedos seguros.',
                icone: 'walk-outline',
                cor: '#8D6E63'
            }
        ],
        checklist: [
            { id: 'cb712-1', text: 'Objetos pequenos fora do alcance?' },
            { id: 'cb712-2', text: 'Remédios e produtos trancados?' },
            { id: 'cb712-3', text: 'Grades (babygate) na cozinha e escadas?' },
            { id: 'cb712-4', text: 'Protetores em todas as tomadas?' },
            { id: 'cb712-5', text: 'Andador eliminado do uso?' },
            { id: 'cb712-6', text: 'Bebê Conforto firme (max 2cm de folga)?' }
        ]
    },
    'criancas-1-3': {
        title: 'Crianças de 1 a 3 anos',
        description: 'Crianças ativas e curiosas, escalando e abrindo portas.',
        risks: [
            {
                id: 'c13-1',
                titulo: 'Vigilância e Bloqueio',
                descricao: 'Falta de consciência dos perigos. Quedas e cortes.',
                prevencao: 'Vigilância constante. Trancar portas e acesso a escadas.',
                icone: 'lock-closed-outline',
                cor: '#5C6BC0'
            },
            {
                id: 'c13-2',
                titulo: 'Ingestão de Perigosos',
                descricao: 'Abertura de embalagens, fascínio por fogo e remédios.',
                prevencao: 'Fósforos, isqueiros e remédios fora do alcance.',
                icone: 'skull-outline',
                cor: '#D32F2F'
            },
            {
                id: 'c13-3',
                titulo: 'Alimentação Segura',
                descricao: 'Uso de utensílios inadequados.',
                prevencao: 'Pratos e copos inquebráveis. Estabilidade na cadeirinha.',
                icone: 'restaurant-outline',
                cor: '#66BB6A'
            }
        ],
        checklist: [
            { id: 'cc13-1', text: 'Portas e escadas trancadas/bloqueadas?' },
            { id: 'cc13-2', text: 'Fósforos e isqueiros escondidos?' },
            { id: 'cc13-3', text: 'Remédios em local alto e trancado?' },
            { id: 'cc13-4', text: 'Utensílios de alimentação inquebráveis?' }
        ]
    },
    'criancas-3-5': {
        title: 'Crianças de 3 a 5 anos',
        description: 'Exploração de novos territórios, bicicleta e brincadeiras dinâmicas.',
        risks: [
            {
                id: 'c35-1',
                titulo: 'Comportamento de Risco',
                descricao: 'Subir em árvores, brincar com fogo ou remédios.',
                prevencao: 'Supervisão constante, mesmo que compreendam orientações.',
                icone: 'bicycle-outline',
                cor: '#29B6F6'
            },
            {
                id: 'c35-2',
                titulo: 'Ciclismo Seguro',
                descricao: 'Riscos ao pedalar sem proteção ou sinalização.',
                prevencao: 'Capacete, kit de sinalização e roupas adequadas.',
                icone: 'bicycle-outline',
                cor: '#FFA726'
            }
        ],
        checklist: [
            { id: 'cc35-1', text: 'Supervisão em brincadeiras externas?' },
            { id: 'cc35-2', text: 'Capacete ao andar de bicicleta?' },
            { id: 'cc35-3', text: 'Educação sobre perigos do fogo/remédios?' },
            { id: 'cc35-4', text: 'Kit de sinalização na bicicleta?' }
        ]
    },
    'criancas-6-14': {
        title: 'Crianças de 6 a 14 anos',
        description: 'Energia "explodindo", autonomia e riscos de comportamento.',
        risks: [
            {
                id: 'c614-1',
                titulo: 'Riscos de Comportamento',
                descricao: 'Atitudes radicais, imitação de heróis, tempo longe de casa.',
                prevencao: 'Transmitir disciplina e responsabilidade. Monitorar atividades.',
                icone: 'body-outline',
                cor: '#7E57C2'
            }
        ],
        checklist: [
            { id: 'cc614-1', text: 'Diálogo sobre responsabilidade e limites?' },
            { id: 'cc614-2', text: 'Monitoramento de atividades fora de casa?' },
            { id: 'cc614-3', text: 'Uso de equipamentos de proteção em esportes?' }
        ]
    },
    'dicas-ouro': {
        title: 'Bebês e Crianças – Dicas de Ouro',
        description: 'Orientações valiosas para todas as fases.',
        risks: [
            {
                id: 'do-1',
                titulo: 'Segurança Estrutural',
                descricao: 'Grades ou telas em janelas e sacadas.',
                prevencao: 'Verificar validade das telas.',
                icone: 'shield-checkmark-outline',
                cor: '#FBC02D'
            },
            {
                id: 'do-2',
                titulo: 'Cozinha Segura',
                descricao: 'Cabos de panela para dentro. Produtos tóxicos no alto.',
                prevencao: 'Não usar embalagens reaproveitadas para produtos tóxicos.',
                icone: 'restaurant-outline',
                cor: '#F57F17'
            },
            {
                id: 'do-3',
                titulo: 'Outros Cuidados',
                descricao: 'Sacos plásticos, fios longos, cordões.',
                prevencao: 'Não permitir mastigar bexigas. Sem cordões no pescoço.',
                icone: 'warning-outline',
                cor: '#E65100'
            }
        ],
        checklist: [
            { id: 'cdo-1', text: 'Telas de proteção instaladas e válidas?' },
            { id: 'cdo-2', text: 'Protetores de tomada e travas de gaveta?' },
            { id: 'cdo-3', text: 'Cabos de panela virados para dentro?' },
            { id: 'cdo-4', text: 'Produtos tóxicos em embalagens originais?' },
            { id: 'cdo-5', text: 'Tapetes antiderrapantes em uso?' }
        ]
    },
    'brinquedos': {
        title: 'Cuidados Envolvendo Brinquedos',
        description: 'Segurança na escolha e manutenção dos brinquedos.',
        risks: [
            {
                id: 'bq-1',
                titulo: 'Teste de Segurança',
                descricao: 'Risco de asfixia com peças pequenas.',
                prevencao: 'Teste do rolo de papel higiênico: se passa, é perigoso.',
                icone: 'cube-outline',
                cor: '#EC407A'
            },
            {
                id: 'bq-2',
                titulo: 'Pilhas e Eletricidade',
                descricao: 'Pilhas são tóxicas e podem causar asfixia.',
                prevencao: 'Brinquedos a pilha fora do alcance de menores. Descartar danificados.',
                icone: 'battery-dead-outline',
                cor: '#C2185B'
            },
            {
                id: 'bq-3',
                titulo: 'Risco de Estrangulamento',
                descricao: 'Fios, cordas ou fitas em brinquedos.',
                prevencao: 'Não pendurar em berços ou cercados.',
                icone: 'alert-circle-outline',
                cor: '#880E4F'
            }
        ],
        checklist: [
            { id: 'cbq-1', text: 'Brinquedos adequados à faixa etária?' },
            { id: 'cbq-2', text: 'Embalagens plásticas descartadas?' },
            { id: 'cbq-3', text: 'Teste do rolo de papel higiênico feito?' },
            { id: 'cbq-4', text: 'Brinquedos quebrados descartados?' },
            { id: 'cbq-5', text: 'Pilhas protegidas e fora de alcance?' }
        ]
    },
    'adolescentes': {
        title: 'Adolescentes',
        description: 'Natureza ousada e busca por superação.',
        risks: [
            {
                id: 'ad-1',
                titulo: 'Riscos Comuns',
                descricao: 'Quedas, atropelamentos, afogamentos, choques, intoxicações.',
                prevencao: 'Diálogo constante sobre atitudes seguras.',
                icone: 'flash-outline',
                cor: '#7B1FA2'
            }
        ],
        checklist: [
            { id: 'cad-1', text: 'Diálogo sobre segurança no trânsito?' },
            { id: 'cad-2', text: 'Orientação sobre riscos de afogamento?' },
            { id: 'cad-3', text: 'Conversa sobre álcool e drogas?' }
        ]
    },
    'adultos': {
        title: 'Adultos',
        description: 'Acidentes por falta de cuidado, atenção e planejamento.',
        risks: [
            {
                id: 'adt-1',
                titulo: 'Fatores de Risco',
                descricao: 'Falta de EPI, improviso (gambiarra), desorganização.',
                prevencao: 'Usar EPIs, ferramentas adequadas e avaliar riscos.',
                icone: 'construct-outline',
                cor: '#455A64'
            }
        ],
        checklist: [
            { id: 'cadt-1', text: 'Uso de EPIs em reparos?' },
            { id: 'cadt-2', text: 'Escadas em bom estado?' },
            { id: 'cadt-3', text: 'Ambiente organizado?' }
        ]
    },
    'pcds': {
        title: 'Portadores de Necessidades Especiais (PNE)',
        description: 'Remoção de barreiras arquitetônicas para autonomia.',
        risks: [
            {
                id: 'pne-1',
                titulo: 'Barreiras Arquitetônicas',
                descricao: 'Portas estreitas, degraus, falta de espaço.',
                prevencao: 'Portas largas, corredores amplos, rampas.',
                icone: 'accessibility-outline',
                cor: '#C2185B'
            },
            {
                id: 'pne-2',
                titulo: 'Banheiro e Mobiliário',
                descricao: 'Dificuldade de acesso e uso.',
                prevencao: 'Barras de apoio, pias baixas, bacias altas.',
                icone: 'water-outline',
                cor: '#0288D1'
            }
        ],
        checklist: [
            { id: 'cpne-1', text: 'Portas e corredores largos?' },
            { id: 'cpne-2', text: 'Barras de apoio instaladas?' },
            { id: 'cpne-3', text: 'Móveis permitem circulação?' },
            { id: 'cpne-4', text: 'Rampas em desníveis?' }
        ]
    },
    'idosos': {
        title: 'Idosos',
        description: 'Alta suscetibilidade a quedas e lesões traumáticas.',
        risks: [
            {
                id: 'id-1',
                titulo: 'Quedas',
                descricao: 'Principal causa de lesões. Trajeto quarto-banheiro à noite.',
                prevencao: 'Iluminação adequada, barras de apoio, sem tapetes soltos.',
                icone: 'body-outline',
                cor: '#F57F17'
            },
            {
                id: 'id-2',
                titulo: 'Banheiro Seguro',
                descricao: 'Piso escorregadio, apoio em louças.',
                prevencao: 'Piso antiderrapante, barras no chuveiro e vaso.',
                icone: 'water-outline',
                cor: '#0288D1'
            },
            {
                id: 'id-3',
                titulo: 'Dicas de Ouro',
                descricao: 'Organização, iluminação e calçados.',
                prevencao: 'Calçados fechados, corrimãos em escadas, móveis estáveis.',
                icone: 'star-outline',
                cor: '#FFD600'
            },
            {
                id: 'id-4',
                titulo: 'Medicação Segura',
                descricao: 'Erros na prescrição e monitoramento.',
                prevencao: 'Organizador de remédios e acompanhamento médico regular.',
                icone: 'medical-outline',
                cor: '#43A047'
            }
        ],
        checklist: [
            { id: 'cid-1', text: 'Tapetes soltos removidos?' },
            { id: 'cid-2', text: 'Barras de apoio no banheiro?' },
            { id: 'cid-3', text: 'Iluminação noturna no trajeto quarto-banheiro?' },
            { id: 'cid-4', text: 'Calçados fechados e antiderrapantes?' },
            { id: 'cid-5', text: 'Corrimãos em ambos os lados da escada?' },
            { id: 'cid-6', text: 'Organizador de remédios em uso?' }
        ]
    }
};

