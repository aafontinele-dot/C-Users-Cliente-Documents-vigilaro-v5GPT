/**
 * data/renovationChecklists.js
 * Checklists for Renovations (Home, Building, Rural)
 */

export const RENOVATION_TYPES = {
    HOME: 'casa',
    BUILDING: 'predio',
    RURAL: 'rural',
};

export const RENOVATION_CHECKLISTS = {
    [RENOVATION_TYPES.HOME]: [
        { key: 'ferramentas', label: 'Ferramentas fora do alcance de crianças' },
        { key: 'quimicos', label: 'Produtos químicos armazenados corretamente' },
        { key: 'isolamento', label: 'Áreas em obra isoladas fisicamente' },
        { key: 'extensoes', label: 'Extensões e fios organizados' },
        { key: 'epis', label: 'Trabalhadores usando EPIs' },
        { key: 'entulho', label: 'Entulho retirado diariamente' },
    ],
    [RENOVATION_TYPES.BUILDING]: [
        { key: 'sinalizacao', label: 'Sinalização de obra nas áreas comuns' },
        { key: 'elevador', label: 'Proteção no elevador de serviço' },
        { key: 'horario', label: 'Respeito aos horários de silêncio' },
        { key: 'poeira', label: 'Vedação de portas para evitar poeira no corredor' },
        { key: 'entulho_caçamba', label: 'Caçamba em local permitido e sinalizado' },
        { key: 'circulacao', label: 'Não obstruir rotas de fuga/escadas' },
    ],
    [RENOVATION_TYPES.RURAL]: [
        { key: 'animais', label: 'Animais afastados da área de obra' },
        { key: 'maquinas', label: 'Máquinas pesadas travadas quando paradas' },
        { key: 'terreno', label: 'Sinalizar buracos e valas no terreno' },
        { key: 'eletrica_rural', label: 'Cuidado com rede elétrica aérea/subterrânea' },
        { key: 'agua', label: 'Proteção de poços e cisternas abertas' },
        { key: 'fogo', label: 'Prevenção de incêndios em mata seca' },
    ],
};
