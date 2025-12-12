/**
 * HousingOptions.js
 * Constantes Centralizadas para Moradia - Vigilaro Care
 * 
 * ATENÇÃO: Este arquivo é a ÚNICA fonte de verdade para opções de moradia.
 * Não duplique estas constantes em outros arquivos!
 */

// ========================================
// TIPOS DE MORADIA
// ========================================
export const TIPOS_MORADIA = [
    { id: 'casa', label: 'Casa', icon: 'home', desc: 'Residência térrea (1 andar)' },
    { id: 'apartamento', label: 'Apartamento', icon: 'business', desc: 'Unidade em prédio' },
    { id: 'sobrado', label: 'Sobrado', icon: 'business-outline', desc: 'Casa com 2+ andares' },
    { id: 'condominio', label: 'Condomínio', icon: 'grid', desc: 'Casa em condomínio fechado' },
];

// ========================================
// REGIÕES
// ========================================
export const REGIOES = [
    { id: 'urbana', label: 'Urbana', icon: 'business', desc: 'Cidade' },
    { id: 'rural', label: 'Rural', icon: 'leaf', desc: 'Campo/Fazenda' },
    { id: 'litoral', label: 'Litoral', icon: 'water', desc: 'Praia/Costa' },
];

// ========================================
// CARACTERÍSTICAS DA MORADIA (Estrutura)
// ========================================
export const CARACTERISTICAS = [
    { id: 'escadas', label: 'Escadas', icon: 'trending-up', riscoRelacionado: 'queda' },
    { id: 'piscina', label: 'Piscina', icon: 'water', riscoRelacionado: 'afogamento' },
    { id: 'varanda', label: 'Varanda/Sacada', icon: 'sunny', riscoRelacionado: 'queda' },
    { id: 'jardim', label: 'Jardim/Quintal', icon: 'leaf', riscoRelacionado: 'animais_peconhentos' },
    { id: 'lareira', label: 'Lareira', icon: 'flame', riscoRelacionado: 'incendio' },
    { id: 'churrasqueira', label: 'Churrasqueira', icon: 'bonfire', riscoRelacionado: 'queimadura' },
    { id: 'garagem', label: 'Garagem', icon: 'car', riscoRelacionado: 'intoxicacao' },
    { id: 'area_servico', label: 'Área de Serviço', icon: 'water-outline', riscoRelacionado: null },
];

// ========================================
// AMBIENTES INTERNOS
// ========================================
export const AMBIENTES_INTERNOS = [
    { id: 'cozinha', label: 'Cozinha', icon: 'stove', type: 'material' },
    { id: 'sala', label: 'Sala', icon: 'sofa', type: 'material' },
    { id: 'banheiro_social', label: 'Banh. Social', icon: 'toilet', type: 'material' },
    { id: 'banheiro_suite', label: 'Banh. Suíte', icon: 'shower', type: 'material' },
    { id: 'quarto_casal', label: 'Quarto Casal', icon: 'bed', type: 'material' },
    { id: 'quarto_solteiro', label: 'Quarto Solteiro', icon: 'bed-outline', type: 'ion' },
    { id: 'quarto_infantil', label: 'Quarto Infantil', icon: 'happy-outline', type: 'ion' },
    { id: 'quarto_hospedes', label: 'Quarto Hóspedes', icon: 'person-outline', type: 'ion' },
    { id: 'quarto_pcd', label: 'Quarto PCD', icon: 'accessibility-outline', type: 'ion' },
    { id: 'quarto_adolescente', label: 'Quarto Adolescente', icon: 'game-controller-outline', type: 'ion' },
    { id: 'escritorio', label: 'Escritório', icon: 'desktop-outline', type: 'ion' },
    { id: 'lavanderia', label: 'Lavanderia', icon: 'shirt-outline', type: 'ion' },
    { id: 'despensa', label: 'Despensa', icon: 'cube-outline', type: 'ion' },
    { id: 'escadas', label: 'Escadas', icon: 'stairs', type: 'material' },
    { id: 'corredor', label: 'Corredores', icon: 'arrow-forward-outline', type: 'ion' },
];

// ========================================
// ÁREAS EXTERNAS
// ========================================
export const AREAS_EXTERNAS = [
    { id: 'jardim', label: 'Quintal/Jardim', icon: 'flower-outline', type: 'ion' },
    { id: 'garagem', label: 'Garagem', icon: 'car-outline', type: 'ion' },
    { id: 'piscina', label: 'Piscina', icon: 'water-outline', type: 'ion' },
    { id: 'churrasqueira', label: 'Churrasqueira', icon: 'flame-outline', type: 'ion' },
    { id: 'varanda', label: 'Varanda/Sacada', icon: 'sunny-outline', type: 'ion' },
    { id: 'parquinho', label: 'Parquinho', icon: 'balloon-outline', type: 'ion' },
    { id: 'terraco', label: 'Terraço/Laje', icon: 'sunny-outline', type: 'ion' },
    { id: 'deposito', label: 'Depósito/Galpão', icon: 'cube-outline', type: 'ion' },
];

// ========================================
// EQUIPAMENTOS DE SEGURANÇA
// ========================================
export const EQUIPAMENTOS_SEGURANCA = [
    { id: 'cerca_eletrica', label: 'Cerca Elétrica', icon: 'flash' },
    { id: 'alarme', label: 'Alarme/Monitoramento', icon: 'shield' },
    { id: 'detector_fumaca', label: 'Detector de Fumaça', icon: 'alert-circle' },
    { id: 'extintor', label: 'Extintor de Incêndio', icon: 'flame-outline' },
    { id: 'portao_eletrico', label: 'Portão Eletrônico', icon: 'enter' },
    { id: 'camera', label: 'Câmeras', icon: 'videocam' },
    { id: 'mangueira_incendio', label: 'Mangueira Incêndio', icon: 'water-outline' },
    { id: 'saida_emergencia', label: 'Saída Emergência', icon: 'exit-outline' },
];

// ========================================
// UTILIDADES (Infraestrutura)
// ========================================
export const UTILIDADES = [
    { id: 'gas_encanado', label: 'Gás Encanado', icon: 'flame', color: '#FF9800' },
    { id: 'botijao', label: 'Botijão de Gás', icon: 'flask', color: '#2196F3' },
    { id: 'eletrico', label: 'Apenas Elétrico', icon: 'flash', color: '#4CAF50' },
];

// ========================================
// FATORES DE RISCO
// ========================================
export const FATORES_RISCO = [
    { id: 'banheira', label: 'Banheira', icon: 'water-outline', risco: 'afogamento' },
    { id: 'piso_escorregadio', label: 'Piso Escorregadio', icon: 'warning-outline', risco: 'queda' },
    { id: 'janelas_baixas', label: 'Janelas Baixas', icon: 'resize-outline', risco: 'queda' },
    { id: 'sacada_sem_rede', label: 'Sacada sem Rede', icon: 'remove-outline', risco: 'queda' },
    { id: 'escada_sem_portao', label: 'Escada sem Portão', icon: 'lock-open-outline', risco: 'queda' },
    { id: 'produtos_limpeza', label: 'Produtos de Limpeza', icon: 'flask-outline', risco: 'intoxicacao' },
    { id: 'medicamentos', label: 'Remédios', icon: 'medkit-outline', risco: 'intoxicacao' },
    { id: 'tomadas_baixas', label: 'Tomadas Baixas', icon: 'flash-outline', risco: 'choque' },
    { id: 'poc_cisterna', label: 'Poço/Cisterna', icon: 'water', risco: 'afogamento' },
];

// ========================================
// INVENTÁRIO (O que tem na casa)
// ========================================
export const INVENTARIO_CATEGORIAS = [
    {
        id: 'produtos_quimicos',
        label: 'Produtos Químicos',
        icon: 'flask',
        pergunta: 'Onde você guarda produtos de limpeza?',
        opcoes: ['armário baixo', 'armário alto', 'área de serviço', 'banheiro'],
        riscoSemRespoota: 'intoxicacao'
    },
    {
        id: 'medicamentos',
        label: 'Medicamentos',
        icon: 'medkit',
        pergunta: 'Onde você guarda medicamentos?',
        opcoes: ['armário com chave', 'gaveta', 'cozinha', 'quarto'],
        riscoSemRespoota: 'intoxicacao'
    },
    {
        id: 'ferramentas',
        label: 'Ferramentas',
        icon: 'hammer',
        pergunta: 'Onde você guarda ferramentas?',
        opcoes: ['garagem', 'depósito', 'cozinha', 'área de serviço'],
        riscoSemRespoota: 'corte'
    },
    {
        id: 'armas',
        label: 'Armas',
        icon: 'close-circle',
        pergunta: 'Há armas de fogo na residência?',
        opcoes: ['não', 'sim, em cofre', 'sim, guardada'],
        riscoSemRespoota: 'disparo_acidental'
    },
];

// ========================================
// CONSTANTES DE COMPLETUDE
// ========================================
export const PESOS_COMPLETUDE = {
    perfil: 30,        // 30% do score total
    estrutura: 25,     // 25% do score total
    riscos: 25,        // 25% do score total
    inventario: 20,    // 20% do score total
};

// ========================================
// HELPER: Obter todas as opções de moradia consolidadas
// ========================================
export const getAllHomeOptions = () => ({
    tipos: TIPOS_MORADIA,
    regioes: REGIOES,
    caracteristicas: CARACTERISTICAS,
    ambientesInternos: AMBIENTES_INTERNOS,
    areasExternas: AREAS_EXTERNAS,
    equipamentos: EQUIPAMENTOS_SEGURANCA,
    utilidades: UTILIDADES,
    fatoresRisco: FATORES_RISCO,
    inventario: INVENTARIO_CATEGORIAS,
});

// ========================================
// HELPER: Calcular completude de moradia
// ========================================
export const calcularCompletudeMoradia = (moradia) => {
    if (!moradia) return { total: 0, estrutura: 0, riscos: 0, inventario: 0 };

    let estrutura = 0;
    let riscos = 0;
    let inventario = 0;

    // Estrutura
    if (moradia.tipo) estrutura += 25;
    if (moradia.regiao) estrutura += 25;
    if (moradia.ambientes?.length > 0) estrutura += 25;
    if (moradia.caracteristicas?.length > 0) estrutura += 25;

    // Riscos
    if (moradia.riscos?.identificados?.length >= 0) riscos += 50;
    if (moradia.equipamentosSeguranca?.length > 0) riscos += 50;

    // Inventário
    if (moradia.inventario) {
        const categoriasPreenchidas = Object.values(moradia.inventario)
            .filter(v => v && v.local).length;
        inventario = Math.round((categoriasPreenchidas / INVENTARIO_CATEGORIAS.length) * 100);
    }

    const total = Math.round(
        (estrutura * PESOS_COMPLETUDE.estrutura / 100) +
        (riscos * PESOS_COMPLETUDE.riscos / 100) +
        (inventario * PESOS_COMPLETUDE.inventario / 100)
    );

    return { total, estrutura, riscos, inventario };
};

export default {
    TIPOS_MORADIA,
    REGIOES,
    CARACTERISTICAS,
    AMBIENTES_INTERNOS,
    AREAS_EXTERNAS,
    EQUIPAMENTOS_SEGURANCA,
    UTILIDADES,
    FATORES_RISCO,
    INVENTARIO_CATEGORIAS,
    PESOS_COMPLETUDE,
    getAllHomeOptions,
    calcularCompletudeMoradia,
};
