/**
 * pet_safety_content.js
 * Conteúdo de Segurança para Pets
 * Vigilaro Care V5
 */

export const PET_SAFETY_CONTENT = {
    'filhotes': {
        title: 'Filhotes (Cães e Gatos)',
        description: 'Curiosidade excessiva e fase de dentição.',
        risks: [
            {
                id: 'pf-1',
                titulo: 'Ingestão de Objetos',
                descricao: 'Filhotes engolem meias, brinquedos e pedras.',
                prevencao: 'Chão sempre limpo. Brinquedos indestrutíveis.',
                icone: 'alert-circle-outline',
                cor: '#EF5350'
            },
            {
                id: 'pf-2',
                titulo: 'Fios Elétricos',
                descricao: 'Risco de choque ao roer fios.',
                prevencao: 'Protetores de fios e sprays amargos.',
                icone: 'flash-outline',
                cor: '#FFCA28'
            },
            {
                id: 'pf-3',
                titulo: 'Plantas Tóxicas',
                descricao: 'Muitas plantas comuns são mortais.',
                prevencao: 'Verificar lista de plantas tóxicas no app.',
                icone: 'leaf-outline',
                cor: '#66BB6A'
            }
        ],
        checklist: [
            { id: 'cpf-1', text: 'Fios elétricos protegidos?' },
            { id: 'cpf-2', text: 'Plantas tóxicas removidas?' },
            { id: 'cpf-3', text: 'Lixo trancado e inacessível?' },
            { id: 'cpf-4', text: 'Produtos de limpeza no alto?' }
        ]
    },
    'adultos': {
        title: 'Pets Adultos',
        description: 'Manutenção da saúde e prevenção de fugas.',
        risks: [
            {
                id: 'pa-1',
                titulo: 'Fugas',
                descricao: 'Portões abertos e muros baixos.',
                prevencao: 'Telas em janelas, portões automáticos seguros.',
                icone: 'walk-outline',
                cor: '#AB47BC'
            },
            {
                id: 'pa-2',
                titulo: 'Passeio Seguro',
                descricao: 'Atropelamentos e brigas.',
                prevencao: 'Sempre na guia. Coleira com identificação.',
                icone: 'paw-outline',
                cor: '#29B6F6'
            },
            {
                id: 'pa-3',
                titulo: 'Calor e Hipertermia',
                descricao: 'Passeios em horários quentes.',
                prevencao: 'Passear antes das 10h ou após as 17h.',
                icone: 'sunny-outline',
                cor: '#FF7043'
            }
        ],
        checklist: [
            { id: 'cpa-1', text: 'Vacinas em dia?' },
            { id: 'cpa-2', text: 'Plaquinha de identificação na coleira?' },
            { id: 'cpa-3', text: 'Telas de proteção em janelas?' },
            { id: 'cpa-4', text: 'Portão seguro contra fugas?' }
        ]
    }
};
