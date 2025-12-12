export const areasInternas = [
    {
        id: 'sala',
        titulo: 'Sala de Estar',
        situacao: 'Convívio e Relaxamento',
        emoji: '🛋️',
        oQueFazer: [
            'Fixar móveis pesados (estantes, TV) na parede.',
            'Proteger quinas de mesas de centro.',
            'Manter fios e cabos organizados e fora do caminho.',
            'Usar tapetes antiderrapantes.'
        ],
        oQueNaoFazer: [
            'Deixar objetos pequenos ao alcance de crianças.',
            'Sobrecarregar tomadas com muitos adaptadores.',
            'Deixar janelas sem rede de proteção (se houver crianças/pets).'
        ],
        quandoChamarAjuda: 'Em caso de queda de móveis sobre alguém ou choque elétrico grave.'
    },
    {
        id: 'cozinha',
        titulo: 'Cozinha',
        situacao: 'Preparo de Alimentos',
        emoji: '🍳',
        oQueFazer: [
            'Manter cabos de panelas virados para dentro do fogão.',
            'Guardar facas e objetos cortantes em gavetas travadas.',
            'Manter produtos de limpeza em armários altos ou trancados.',
            'Verificar validade da mangueira do gás.'
        ],
        oQueNaoFazer: [
            'Cozinhar com crianças no colo.',
            'Deixar pano de prato próximo ao fogo.',
            'Jogar água em óleo quente (risco de incêndio).',
            'Usar toalhas de mesa compridas (risco de puxar líquidos quentes).'
        ],
        quandoChamarAjuda: 'Em caso de queimaduras graves, vazamento de gás intenso ou ingestão de produtos tóxicos.'
    },
    {
        id: 'banheiro',
        titulo: 'Banheiro',
        situacao: 'Higiene Pessoal',
        emoji: '🚿',
        oQueFazer: [
            'Usar tapetes antiderrapantes dentro e fora do box.',
            'Instalar barras de apoio (especialmente para idosos).',
            'Manter a tampa do vaso sanitário fechada (use travas de segurança).',
            'Guardar medicamentos e cosméticos fora do alcance de crianças.'
        ],
        oQueNaoFazer: [
            'Deixar aparelhos elétricos (secador) ligados próximos à água.',
            'Deixar crianças sozinhas na banheira (risco de afogamento).',
            'Deixar baldes ou bacias com água acessíveis.',
            'Misturar produtos de limpeza (risco de vapores tóxicos).'
        ],
        quandoChamarAjuda: 'Em caso de quedas graves, choque elétrico ou intoxicação.'
    },
    {
        id: 'quarto',
        titulo: 'Quarto',
        situacao: 'Descanso',
        emoji: '🛏️',
        oQueFazer: [
            'Manter o caminho livre de obstáculos para a noite.',
            'Usar protetores de tomada.',
            'Usar protetores salva-dedos nas portas.',
            'Verificar segurança de beliches e berços.',
            'Instalar redes de proteção nas janelas.'
        ],
        oQueNaoFazer: [
            'Cobrir abajures ou luminárias com tecidos (risco de incêndio).',
            'Fumar na cama.',
            'Deixar aquecedores ligados sem supervisão.'
        ],
        quandoChamarAjuda: 'Em caso de princípio de incêndio ou acidentes com móveis.'
    },
    {
        id: 'redes_protecao',
        titulo: 'Redes de Proteção',
        situacao: 'Prevenção de Quedas',
        emoji: '🕸️',
        oQueFazer: [
            'Instalar redes em TODAS as janelas, sacadas e varandas.',
            'Incluir janelas de banheiro e basculantes (ventarolas).',
            'Verificar a tensão e validade das redes anualmente.',
            'Usar ganchos galvanizados para evitar ferrugem.',
            'Prefira redes de Polietileno (impermeáveis) para áreas externas.',
            'Exija conformidade com a norma ABNT NBR 16046.'
        ],
        oQueNaoFazer: [
            'Deixar qualquer janela sem proteção se houver crianças/pets.',
            'Confiar apenas em travas de janela (redes são essenciais).',
            'Permitir que crianças brinquem perto de janelas abertas.',
            'Cortar ou remover a rede para limpeza ou pintura.'
        ],
        quandoChamarAjuda: 'Imediatamente se a rede apresentar rasgos, ganchos soltos ou perda de tensão.',
        dicaExtra: 'O uso de telas deve ser criterioso para evitar quedas de crianças e pets, bem como o lançamento de objetos que possam afetar outras pessoas. Instale mesmo em lugares improváveis.'
    },
    {
        id: 'quarto_crianca',
        titulo: 'Quarto de Criança',
        situacao: 'Brincadeiras e Sono',
        emoji: '🧸',
        oQueFazer: [
            'Proteger tomadas com protetores firmes.',
            'Fixar móveis (cômodas, estantes) na parede (anti-tombamento).',
            'Guardar brinquedos pequenos em caixas altas (risco de engasgo).',
            'Usar tapetes emborrachados ou fixos.'
        ],
        oQueNaoFazer: [
            'Deixar cordões de cortina ao alcance (risco de estrangulamento).',
            'Posicionar berço/cama perto da janela.',
            'Deixar baús de brinquedos com tampas pesadas sem trava.'
        ],
        quandoChamarAjuda: 'Em caso de ingestão de objetos ou quedas de altura.'
    },
    {
        id: 'quarto_idoso',
        titulo: 'Quarto de Idoso',
        situacao: 'Acessibilidade e Segurança',
        emoji: '👴',
        oQueFazer: [
            'Instalar interruptor de luz próximo à cama.',
            'Manter caminho livre de tapetes soltos e fios.',
            'Ter uma cadeira firme para auxiliar ao vestir-se.',
            'Altura da cama deve permitir apoiar os pés no chão sentado.'
        ],
        oQueNaoFazer: [
            'Usar ceras que deixem o piso escorregadio.',
            'Deixar objetos espalhados pelo chão.',
            'Usar camas muito altas ou muito baixas.'
        ],
        quandoChamarAjuda: 'Em caso de quedas ou dificuldade de locomoção súbita.'
    },
    {
        id: 'area_servico',
        titulo: 'Área de Serviço',
        situacao: 'Limpeza e Produtos',
        emoji: '🧺',
        oQueFazer: [
            'Guardar produtos de limpeza em armários altos e trancados.',
            'Manter baldes vazios e virados para baixo.',
            'Desligar ferro de passar logo após o uso.',
            'Manter a máquina de lavar fechada.'
        ],
        oQueNaoFazer: [
            'Armazenar produtos químicos em garrafas de refrigerante (confusão).',
            'Deixar tanque cheio de água (risco de afogamento).',
            'Deixar crianças brincarem escondidas atrás da máquina.'
        ],
        quandoChamarAjuda: 'Em caso de ingestão de produtos químicos (Ligue 0800-722-6001 - CIATox).'
    },
    {
        id: 'garagem',
        titulo: 'Garagem',
        situacao: 'Veículos e Ferramentas',
        emoji: '🚗',
        oQueFazer: [
            'Manter portão automático com sensor antiesmagamento.',
            'Guardar ferramentas em caixas altas ou trancadas.',
            'Recolher escadas após o uso.',
            'Manter piso limpo de óleo e graxa (risco de queda e incêndio).'
        ],
        oQueNaoFazer: [
            'Deixar carro ligado em local fechado (intoxicação por CO).',
            'Permitir brincadeiras atrás de veículos estacionados.',
            'Armazenar inflamáveis perto de fontes de calor.'
        ],
        quandoChamarAjuda: 'Em caso de intoxicação por fumaça ou esmagamento.'
    },
    {
        id: 'despensa',
        titulo: 'Despensa',
        situacao: 'Armazenamento',
        emoji: '🥫',
        oQueFazer: [
            'Verificar validade dos alimentos regularmente.',
            'Armazenar produtos pesados nas prateleiras de baixo.',
            'Manter venenos (ratoeiras) longe de alimentos e crianças.',
            'Garantir boa iluminação para evitar animais peçonhentos.'
        ],
        oQueNaoFazer: [
            'Misturar produtos de limpeza com alimentos.',
            'Deixar sacos plásticos ao alcance (risco de asfixia).',
            'Usar prateleiras instáveis ou sobrecarregadas.'
        ],
        quandoChamarAjuda: 'Em caso de ingestão de alimentos estragados ou picadas de insetos.'
    }
];
