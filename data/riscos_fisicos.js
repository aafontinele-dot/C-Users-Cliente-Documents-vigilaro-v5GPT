export const riscosFisicos = [
    {
        id: 'rf_1',
        nome: 'Segurança Elétrica',
        categoria: 'Eletricidade',
        emoji: '⚡',
        risco: 'Choque e Incêndio',
        descricao: 'Instalações antigas e sobrecarga são as maiores causas de incêndio.',
        prevencao: [
            'Nunca ligue vários aparelhos potentes (micro-ondas, airfryer) no mesmo benjamim.',
            'Substitua fios descascados imediatamente.',
            'Instale protetores de tomada se houver crianças.',
            'Não passe fios por baixo de tapetes (aquecimento).',
        ],
        primeirosSocorros: 'Desligue a chave geral. Não toque na vítima se ela ainda estiver em contato com a corrente. Chame 192.'
    },
    {
        id: 'rf_2',
        nome: 'Prevenção de Incêndios',
        categoria: 'Fogo',
        emoji: '🔥',
        risco: 'Queimaduras e Morte',
        descricao: 'Cozinha e velas são os principais focos.',
        prevencao: [
            'Nunca deixe panelas no fogo sem supervisão.',
            'Mantenha velas longe de cortinas e móveis.',
            'Tenha um extintor ABC em casa e saiba usar.',
            'Instale detectores de fumaça nos corredores.',
            'Crie um plano de fuga com sua família.',
        ],
        primeirosSocorros: 'Saia imediatamente. Não tente salvar bens. Ligue 193. Se a roupa pegar fogo: Pare, Deite e Role.'
    },
    {
        id: 'rf_3',
        nome: 'Armas de Fogo',
        categoria: 'Armas',
        emoji: '🔫',
        risco: 'Morte Acidental',
        descricao: 'O acesso indevido por crianças ou em momentos de raiva pode ser fatal.',
        prevencao: [
            'Armazene a arma desmuniciada em cofre trancado.',
            'Guarde a munição em local separado e também trancado.',
            'A chave/segredo do cofre deve ser restrita aos donos.',
            'Eduque crianças: se virem uma arma, NÃO TOCAR, sair de perto e chamar um adulto.',
        ],
        primeirosSocorros: 'Ligue 192 e 190. Estanque sangramentos com compressão forte.'
    },
    {
        id: 'rf_4',
        nome: 'Prevenção de Quedas',
        categoria: 'Quedas',
        emoji: '🤕',
        risco: 'Fraturas e Traumas',
        descricao: 'Principal causa de acidentes com idosos e crianças.',
        prevencao: [
            'Instale corrimão em ambos os lados da escada.',
            'Iluminação adequada em corredores e banheiros.',
            'Remova tapetes soltos ou use antiderrapantes.',
            'Instale grades de proteção em janelas e sacadas.',
        ],
        primeirosSocorros: 'Não mova a vítima se houver suspeita de fratura na coluna/pescoço. Chame 192.'
    },
    {
        id: 'rf_5',
        nome: 'Afogamento',
        categoria: 'Água',
        emoji: '💧',
        risco: 'Morte por Asfixia',
        descricao: 'Pode acontecer em poucos centímetros de água (baldes, banheiras).',
        prevencao: [
            'Nunca deixe crianças sozinhas no banho ou piscina.',
            'Esvazie baldes e bacias após o uso.',
            'Mantenha a tampa do vaso sanitário travada.',
            'Cerque a piscina completamente.',
        ],
        primeirosSocorros: 'Retire da água. Se não respirar, inicie RCP imediatamente. Chame 193/192.'
    }
];
