/**
 * data/visitChecklists.js
 * Checklists for Visits (Receiving and Visiting)
 */

export const VISIT_TYPES = {
  RECEIVING: 'recebendo',
  VISITING: 'visitando',
};

export const RISK_GROUPS = [
  { id: 'idoso', label: 'Idosos', icon: 'body' },
  { id: 'pcd', label: 'PCD / Mobilidade Reduzida', icon: 'walk' },
  { id: 'bebe', label: 'Bebês (0-2 anos)', icon: 'happy' },
  { id: 'crianca_arteira', label: 'Crianças (Hiperativas/Arteiras)', icon: 'bicycle' },
  { id: 'enfermo', label: 'Enfermos / Convalescentes', icon: 'medkit' },
];

export const VISIT_CHECKLISTS = {
  [VISIT_TYPES.RECEIVING]: {
    base: [
      { key: 'pets', label: 'Animais presos ou em local seguro' },
      { key: 'pool', label: 'Piscina coberta ou cercada' },
      { key: 'entry', label: 'Entrada desobstruída e iluminada' },
      { key: 'wifi', label: 'Senha do Wi-Fi disponível (opcional)' },
    ],
    risks: {
      idoso: [
        { key: 'rugs', label: 'Retirar tapetes soltos (risco de queda)' },
        { key: 'stairs', label: 'Sinalizar degraus e desníveis' },
        { key: 'bathroom', label: 'Disponibilizar cadeira/apoio no banheiro' },
      ],
      pcd: [
        { key: 'access', label: 'Verificar largura de portas para passagem' },
        { key: 'ramps', label: 'Instalar rampas provisórias se necessário' },
        { key: 'obstacles', label: 'Remover móveis do caminho principal' },
      ],
      bebe: [
        { key: 'small_objects', label: 'Retirar objetos pequenos do alcance' },
        { key: 'outlets', label: 'Proteger tomadas baixas' },
        { key: 'cleaning', label: 'Produtos de limpeza trancados' },
      ],
      crianca_arteira: [
        { key: 'windows', label: 'Travar janelas e varandas' },
        { key: 'breakables', label: 'Guardar objetos quebráveis/valiosos' },
        { key: 'doors', label: 'Trancar portas de cômodos proibidos' },
        { key: 'sharp', label: 'Esconder facas e ferramentas' },
      ],
      enfermo: [
        { key: 'noise', label: 'Reduzir ruídos na casa' },
        { key: 'ventilation', label: 'Garantir boa ventilação no quarto' },
        { key: 'meds', label: 'Espaço para medicamentos organizado' },
      ],
    },
  },
  [VISIT_TYPES.VISITING]: {
    base: [
      { key: 'contact', label: 'Ter contato de emergência à mão' },
      { key: 'meds_personal', label: 'Levar medicamentos de uso contínuo' },
      { key: 'allergies', label: 'Informar anfitrião sobre alergias' },
    ],
    risks: {
      idoso: [
        { key: 'ask_stairs', label: 'Perguntar sobre escadas no local' },
        { key: 'ask_bathroom', label: 'Verificar acessibilidade do banheiro' },
      ],
      pcd: [
        { key: 'ask_access', label: 'Confirmar acessibilidade (elevador/rampas)' },
        { key: 'transport', label: 'Planejar transporte adequado' },
      ],
      bebe: [
        { key: 'safe_sleep', label: 'Levar berço portátil ou local seguro' },
        { key: 'baby_proofing', label: 'Inspecionar o local ao chegar (tomadas/objetos)' },
      ],
      crianca_arteira: [
        { key: 'supervision', label: 'Definir quem supervisionará a criança' },
        { key: 'boundaries', label: 'Estabelecer limites claros do espaço permitido' },
        { key: 'pool_check', label: 'Verificar imediatamente acesso à piscina/rua' },
      ],
      enfermo: [
        { key: 'rest_area', label: 'Garantir local para repouso' },
        { key: 'schedule', label: 'Planejar visita curta para não cansar' },
      ],
    },
  },
};
