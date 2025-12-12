export const AGE_GROUPS = [
    {
        id: 'bebes',
        title: 'Bebês',
        subtitle: '0-2 anos',
        icon: 'happy-outline',
        color: '#3B82F6', // Blue
        description: 'Proteção total para quem está descobrindo o mundo.',
        risks: [
            { id: 'b1', text: 'Sufocamento no berço (cobertores/pelúcias)' },
            { id: 'b2', text: 'Quedas de trocadores e camas' },
            { id: 'b3', text: 'Afogamento (banheira, baldes, vasos)' },
            { id: 'b4', text: 'Queimaduras (água do banho, mamadeira)' },
            { id: 'b5', text: 'Engasgo com pequenos objetos/alimentos' },
            { id: 'b6', text: 'Intoxicação por medicamentos/produtos' },
            { id: 'b7', text: 'Estrangulamento (cordões de cortina/chupeta)' },
            { id: 'b8', text: 'Uso de Andadores (Risco de quedas graves - Contraindicado)' },
            { id: 'b9', text: 'Sufocamento com Protetores de Berço/Kit Berço' },
            { id: 'b10', text: 'SIDS (Morte Súbita) - Dormir de bruços' }
        ],
        checklist: [
            { id: 'cb1', text: 'Berço livre de objetos soltos?' },
            { id: 'cb2', text: 'Protetores de tomada instalados?' },
            { id: 'cb3', text: 'Cantos de móveis protegidos?' },
            { id: 'cb4', text: 'Cordões de cortina fora de alcance?' },
            { id: 'cb5', text: 'Remédios e produtos de limpeza trancados?' },
            { id: 'cb6', text: 'Portões de segurança em escadas?' },
            { id: 'cb7', text: 'Temperatura da água testada antes do banho?' },
            { id: 'cb8', text: 'Bebê dorme de barriga para cima (prevenção SIDS)?' },
            { id: 'cb9', text: 'Berço SEM protetores, travesseiros ou bichos de pelúcia?' },
            { id: 'cb10', text: 'Bebê Conforto: Cabeça não ultrapassa o topo do assento?' }
        ]
    },
    {
        id: 'criancas',
        title: 'Crianças',
        subtitle: '3-10 anos',
        icon: 'bicycle-outline',
        color: '#10B981', // Green
        description: 'Segurança para brincar e explorar.',
        risks: [
            { id: 'c1', text: 'Quedas de janelas e sacadas' },
            { id: 'c2', text: 'Afogamento em piscinas (mesmo com boia)' },
            { id: 'c3', text: 'Queimaduras no fogão/forno' },
            { id: 'c4', text: 'Choques elétricos' },
            { id: 'c5', text: 'Atropelamento em garagens/rua' },
            { id: 'c6', text: 'Intoxicação (produtos coloridos)' },
            { id: 'c7', text: 'Cortes com facas/tesouras' }
        ],
        checklist: [
            { id: 'cc1', text: 'Redes de proteção em todas as janelas?' },
            { id: 'cc2', text: 'Cabos de panela virados para dentro?' },
            { id: 'cc3', text: 'Piscina cercada e com portão trancado?' },
            { id: 'cc4', text: 'Produtos tóxicos em prateleiras altas?' },
            { id: 'cc5', text: 'Facas e objetos cortantes guardados?' },
            { id: 'cc6', text: 'Uso de capacete ao andar de bicicleta?' },
            { id: 'cc7', text: 'Móveis pesados fixados na parede?' }
        ]
    },
    {
        id: 'adolescentes',
        title: 'Adolescentes',
        subtitle: '11-17 anos',
        icon: 'headset-outline',
        color: '#8B5CF6', // Purple
        description: 'Prevenção com foco em tecnologia e comportamento.',
        risks: [
            { id: 'a1', text: 'Cyberbullying e assédio online' },
            { id: 'a2', text: 'Exposição a conteúdos impróprios' },
            { id: 'a3', text: 'Vício em telas/jogos' },
            { id: 'a4', text: 'Desafios perigosos da internet' },
            { id: 'a5', text: 'Uso de álcool e drogas' },
            { id: 'a6', text: 'Transtornos alimentares/imagem' }
        ],
        checklist: [
            { id: 'ca1', text: 'Diálogo aberto sobre segurança online?' },
            { id: 'ca2', text: 'Configurações de privacidade revisadas?' },
            { id: 'ca3', text: 'Limites de tempo de tela definidos?' },
            { id: 'ca4', text: 'Conhecimento sobre amizades virtuais?' },
            { id: 'ca5', text: 'Orientação sobre não compartilhar dados?' },
            { id: 'ca6', text: 'Sinais de isolamento monitorados?' }
        ]
    },
    {
        id: 'adultos',
        title: 'Adultos',
        subtitle: '18-59 anos',
        icon: 'briefcase-outline',
        color: '#6B7280', // Gray
        description: 'Segurança no trabalho e manutenção do lar.',
        risks: [
            { id: 'ad1', text: 'Acidentes na cozinha (cortes/fogo)' },
            { id: 'ad2', text: 'Quedas em escadas/banheiros' },
            { id: 'ad3', text: 'Incêndios (velas, elétrica, cigarro)' },
            { id: 'ad4', text: 'Estresse e Burnout' },
            { id: 'ad5', text: 'Sedentarismo e má postura' },
            { id: 'ad6', text: 'Choques em reparos domésticos' }
        ],
        checklist: [
            { id: 'cad1', text: 'Extintor de incêndio válido e acessível?' },
            { id: 'cad2', text: 'Detector de fumaça/gás instalado?' },
            { id: 'cad3', text: 'Kit de primeiros socorros completo?' },
            { id: 'cad4', text: 'Tapetes antiderrapantes no banheiro?' },
            { id: 'cad5', text: 'Instalação elétrica revisada (5 anos)?' },
            { id: 'cad6', text: 'Botijão de gás em local ventilado?' }
        ]
    },
    {
        id: 'idosos',
        title: 'Idosos',
        subtitle: '60+ anos',
        icon: 'accessibility-outline',
        color: '#F59E0B', // Amber
        description: 'Prevenção de quedas e autonomia.',
        risks: [
            { id: 'i1', text: 'Quedas (tapetes, degraus, piso liso)' },
            { id: 'i2', text: 'Erros na medicação (confusão)' },
            { id: 'i3', text: 'Queimaduras (sensibilidade reduzida)' },
            { id: 'i4', text: 'Golpes financeiros/telefone' },
            { id: 'i5', text: 'Desidratação' },
            { id: 'i6', text: 'Isolamento social' }
        ],
        checklist: [
            { id: 'ci1', text: 'Tapetes soltos removidos ou fixados?' },
            { id: 'ci2', text: 'Barras de apoio no box e vaso sanitário?' },
            { id: 'ci3', text: 'Iluminação noturna nos corredores?' },
            { id: 'ci4', text: 'Organizador de remédios em uso?' },
            { id: 'ci5', text: 'Sapatos fechados e antiderrapantes?' },
            { id: 'ci6', text: 'Números de emergência em letras grandes?' },
            { id: 'ci7', text: 'Móveis estáveis para apoio?' }
        ]
    },
    {
        id: 'pcds',
        title: 'PCDs',
        subtitle: 'Acessibilidade',
        icon: 'accessibility-outline',
        color: '#EC4899', // Pink
        description: 'Adaptações para segurança e conforto.',
        risks: [
            { id: 'p1', text: 'Barreiras físicas (degraus, portas estreitas)' },
            { id: 'p2', text: 'Pisos escorregadios ou irregulares' },
            { id: 'p3', text: 'Dificuldade de evacuação em emergência' },
            { id: 'p4', text: 'Móveis instáveis ou pontiagudos' },
            { id: 'p5', text: 'Alcance difícil a interruptores/janelas' }
        ],
        checklist: [
            { id: 'cp1', text: 'Portas com largura adequada (min 80cm)?' },
            { id: 'cp2', text: 'Rampas de acesso ou elevadores?' },
            { id: 'cp3', text: 'Banheiro adaptado (barras, cadeira)?' },
            { id: 'cp4', text: 'Sinalização visual/sonora de emergência?' },
            { id: 'cp5', text: 'Caminhos de circulação desobstruídos?' },
            { id: 'cp6', text: 'Tomadas e interruptores acessíveis?' }
        ]
    },
    {
        id: 'pets',
        title: 'Pets',
        subtitle: 'Animais',
        icon: 'paw-outline',
        color: '#F97316', // Orange
        description: 'Cuidado com quem não sabe falar.',
        risks: [
            { id: 'pt1', text: 'Plantas tóxicas (Lírio, Comigo-ninguém-pode)' },
            { id: 'pt2', text: 'Fios elétricos (risco de roer)' },
            { id: 'pt3', text: 'Ingestão de objetos pequenos/brinquedos' },
            { id: 'pt4', text: 'Fuga por portões ou janelas' },
            { id: 'pt5', text: 'Acesso a lixo ou restos de comida' },
            { id: 'pt6', text: 'Produtos de limpeza no chão' }
        ],
        checklist: [
            { id: 'cpt1', text: 'Plantas tóxicas removidas/elevadas?' },
            { id: 'cpt2', text: 'Redes de proteção nas janelas?' },
            { id: 'cpt3', text: 'Lixeiras com tampa travada?' },
            { id: 'cpt4', text: 'Fios elétricos protegidos/escondidos?' },
            { id: 'cpt5', text: 'Produtos de limpeza trancados?' },
            { id: 'cpt6', text: 'Coleira com identificação (tag/chip)?' },
            { id: 'cpt7', text: 'Vacinas e vermífugos em dia?' }
        ]
    },
    {
        id: 'gestantes',
        title: 'Gestantes',
        subtitle: 'Maternidade',
        icon: 'heart-outline',
        color: '#EF4444', // Red
        description: 'Cuidado redobrado nesta fase especial.',
        risks: [
            { id: 'g1', text: 'Quedas (mudança de centro de gravidade)' },
            { id: 'g2', text: 'Inalação de produtos químicos fortes' },
            { id: 'g3', text: 'Esforço físico/levantamento de peso' },
            { id: 'g4', text: 'Estresse excessivo' },
            { id: 'g5', text: 'Riscos alimentares (crus, mal lavados)' }
        ],
        checklist: [
            { id: 'cg1', text: 'Tapetes removidos ou fixados?' },
            { id: 'cg2', text: 'Uso de sapatos confortáveis/antiderrapantes?' },
            { id: 'cg3', text: 'Evitar subir em bancos/escadas?' },
            { id: 'cg4', text: 'Produtos de limpeza suaves/naturais?' },
            { id: 'cg5', text: 'Mala da maternidade organizada?' },
            { id: 'cg6', text: 'Plano de parto/emergência definido?' },
            { id: 'cg7', text: 'Consultas de pré-natal em dia?' }
        ]
    }
];
