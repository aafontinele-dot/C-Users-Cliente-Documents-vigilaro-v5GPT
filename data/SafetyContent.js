/**
 * SafetyContent.js
 * Repositório central de conteúdo "atomizado" do Blog Prevenir em Casa.
 * Contém Guias, Checklists e Protocolos.
 */

import { Colors } from "../utils/Theme";

// =============================================================================
// 1. GUIAS DE APRENDIZADO (Leitura)
// =============================================================================
export const GUIDES = [
    {
        id: "panela_pressao",
        titulo: "Panela de Pressão",
        descricao: "Como escolher e usar com segurança total.",
        categoria: "Cozinha",
        icone: "restaurant-outline",
        cor: "#FF9800",
        conteudo: [
            { titulo: "A Válvula de Segurança", texto: "Nunca opere a panela se a válvula estiver suja ou entupida. Limpe-a com um agulha ou arame fino a cada uso.", tipo: "perigo" },
            { titulo: "A Borracha de Vedação", texto: "Se estiver ressecada ou quebradiça, troque imediatamente. Ela garante que a pressão não escape pelas laterais.", tipo: "dica" },
            { titulo: "Nível de Água", texto: "Nunca encha mais de 2/3 da panela. O vapor precisa de espaço para se formar.", tipo: "dica" },
            { titulo: "Resfriamento", texto: "Jamais force a abertura. Deixe esfriar naturalmente ou coloque sob água corrente fria (sem molhar a válvula).", tipo: "perigo" },
        ]
    },
    {
        id: "seguranca_idosos",
        titulo: "Segurança para Idosos",
        descricao: "Adaptando a casa para evitar quedas.",
        categoria: "Idosos",
        icone: "body-outline",
        cor: "#2196F3",
        conteudo: [
            { titulo: "Tapetes Soltos", texto: "São os maiores vilões. Remova-os ou use fitas dupla-face potentes para fixá-los.", tipo: "perigo" },
            { titulo: "Barras de Apoio", texto: "Instale no box e ao lado do vaso sanitário. A altura ideal é 75cm do chão.", tipo: "dica" },
            { titulo: "Iluminação", texto: "Instale luzes com sensor de movimento no trajeto quarto-banheiro para a noite.", tipo: "dica" },
            { titulo: "Calçados", texto: "Prefira sapatos fechados e com solado de borracha. Chinelos de dedo aumentam o risco de tropeço.", tipo: "dica" },
        ]
    },
    {
        id: "engasgo_bebe",
        titulo: "Engasgo em Bebês",
        descricao: "O que fazer (e não fazer) na hora do pânico.",
        categoria: "Bebês",
        icone: "happy-outline",
        cor: "#E91E63",
        conteudo: [
            { titulo: "Sinais de Engasgo", texto: "Bebê roxo, sem conseguir chorar ou tossir. Se ele tossir, incentive a tosse.", tipo: "perigo" },
            { titulo: "Manobra de Heimlich (Bebês)", texto: "Coloque o bebê de bruços no seu antebraço e dê 5 tapas firmes nas costas.", tipo: "dica" },
            { titulo: "Leite Materno", texto: "Se engasgar mamando, pare, coloque em pé para arrotar e acalme. Não sacuda o bebê.", tipo: "dica" },
        ]
    },
    {
        id: "queimaduras",
        titulo: "Primeiros Socorros: Queimaduras",
        descricao: "Água corrente é o melhor remédio.",
        categoria: "Geral",
        icone: "flame-outline",
        cor: "#F44336",
        conteudo: [
            { titulo: "O que fazer", texto: "Coloque a área queimada sob água corrente fria por 10 a 15 minutos.", tipo: "dica" },
            { titulo: "O que NÃO fazer", texto: "Nunca passe pasta de dente, manteiga ou pó de café. Isso infecta a ferida.", tipo: "perigo" },
            { titulo: "Bolhas", texto: "Nunca estoure as bolhas. Elas são um curativo natural do corpo.", tipo: "perigo" },
        ]
    }
];

// =============================================================================
// 2. CHECKLISTS (Ação)
// =============================================================================
export const CHECKLISTS = [
    {
        id: "cozinha",
        titulo: "Cozinha Segura",
        grupo: "comodos",
        descricao: "Fogo, facas, químicos e queimaduras.",
        icone: "restaurant-outline",
        cor: "#FF9800",
        itens: [
            { titulo: "Facas e cortantes em gavetas travadas ou suporte alto", tipo: "verificacao", tags: ["criancas"] },
            { titulo: "Cabos de panela sempre virados para dentro/centro", tipo: "verificacao", tags: [] },
            { titulo: "Produtos de limpeza em armários altos ou trancados", tipo: "verificacao", tags: ["criancas", "pets"] },
            { titulo: "Válvula do gás fechada após o uso", tipo: "verificacao", tags: ["gas_encanado"] },
            { titulo: "Panela de pressão: Válvula limpa e borracha nova", tipo: "verificacao", tags: [] },
            { titulo: "Sacos plásticos guardados com nó (risco sufocamento)", tipo: "verificacao", tags: ["criancas"] },
            { titulo: "Lixeira com tampa (evitar acesso de pets/pragas)", tipo: "verificacao", tags: ["pets"] },
            { titulo: "Eletrodomésticos fora da tomada após uso", tipo: "verificacao", tags: [] },
        ]
    },
    {
        id: "banheiro",
        titulo: "Banheiro Seguro",
        grupo: "comodos",
        descricao: "Quedas, afogamento e medicamentos.",
        icone: "water-outline",
        cor: "#2196F3",
        itens: [
            { titulo: "Tapetes antiderrapantes dentro e fora do box", tipo: "verificacao", tags: ["idosos"] },
            { titulo: "Barras de apoio no box e vaso sanitário", tipo: "verificacao", tags: ["idosos"] },
            { titulo: "Tampa do vaso sanitário sempre fechada (trava)", tipo: "verificacao", tags: ["criancas", "pets"] },
            { titulo: "Medicamentos/Cosméticos em armário alto e fechado", tipo: "verificacao", tags: ["criancas"] },
            { titulo: "Secadores e chapinhas longe da água/pia", tipo: "verificacao", tags: [] },
            { titulo: "Ralos com tela (evitar baratas/escorpiões)", tipo: "verificacao", tags: ["casa", "sitio"] },
        ]
    },
    {
        id: "sala",
        titulo: "Sala de Estar",
        grupo: "comodos",
        descricao: "Impactos, quedas e eletrônicos.",
        icone: "tv-outline",
        cor: "#4CAF50",
        itens: [
            { titulo: "Protetores em todas as tomadas baixas", tipo: "verificacao", tags: ["criancas"] },
            { titulo: "Quinas de móveis protegidas (silicone/espuma)", tipo: "verificacao", tags: ["criancas", "idosos"] },
            { titulo: "Redes de proteção em janelas e sacadas", tipo: "verificacao", tags: ["apartamento", "criancas", "pets"] },
            { titulo: "Plantas tóxicas removidas do ambiente", tipo: "verificacao", tags: ["pets", "criancas"] },
            { titulo: "Fios elétricos organizados e escondidos", tipo: "verificacao", tags: [] },
            { titulo: "Tapetes fixos no chão (sem dobras/soltos)", tipo: "verificacao", tags: ["idosos"] },
            { titulo: "Controles remotos (pilhas) fechados com fita/parafuso", tipo: "verificacao", tags: ["criancas"] },
        ]
    },
    {
        id: "quarto",
        titulo: "Quartos",
        grupo: "comodos",
        descricao: "Sono seguro e prevenção de quedas.",
        icone: "bed-outline",
        cor: "#9C27B0",
        itens: [
            { titulo: "Cama longe da janela (evitar escalada)", tipo: "verificacao", tags: ["criancas"] },
            { titulo: "Cordões de cortina curtos ou presos no alto", tipo: "verificacao", tags: ["criancas", "pets"] },
            { titulo: "Móveis (cômodas/TV) fixados na parede", tipo: "verificacao", tags: ["criancas"] },
            { titulo: "Carregadores de celular fora da tomada se não usados", tipo: "verificacao", tags: [] },
            { titulo: "Iluminação noturna (abajur ou luz guia)", tipo: "verificacao", tags: ["idosos", "criancas"] },
            { titulo: "Ausência de naftalina em armários baixos", tipo: "verificacao", tags: ["criancas"] },
        ]
    },
    {
        id: "area_servico",
        titulo: "Área de Serviço",
        grupo: "comodos",
        descricao: "Intoxicação e acidentes mecânicos.",
        icone: "shirt-outline",
        cor: "#00BCD4",
        itens: [
            { titulo: "Baldes vazios e virados para baixo (afogamento)", tipo: "verificacao", tags: ["criancas"] },
            { titulo: "Produtos químicos originais (não usar garrafa PET)", tipo: "verificacao", tags: [] },
            { titulo: "Produtos de limpeza em prateleiras altas", tipo: "verificacao", tags: ["criancas", "pets"] },
            { titulo: "Máquina de lavar fechada (se possível, travada)", tipo: "verificacao", tags: ["criancas", "pets"] },
            { titulo: "Tanque fixado firmemente na parede", tipo: "verificacao", tags: ["criancas"] },
            { titulo: "Ferro de passar esfriando em local alto", tipo: "verificacao", tags: ["criancas"] },
        ]
    },
    {
        id: "externa",
        titulo: "Quintal e Garagem",
        grupo: "comodos",
        descricao: "Animais, piscina e ferramentas.",
        icone: "car-outline",
        cor: "#607D8B",
        itens: [
            { titulo: "Piscina com cerca física e portão travado", tipo: "verificacao", tags: ["piscina"] },
            { titulo: "Entulhos/Telhas removidos (abrigo de escorpiões)", tipo: "verificacao", tags: ["casa", "sitio"] },
            { titulo: "Plantas tóxicas identificadas e isoladas", tipo: "verificacao", tags: ["pets", "criancas"] },
            { titulo: "Ferramentas e venenos em armário trancado", tipo: "verificacao", tags: [] },
            { titulo: "Portão eletrônico com sensor de barreira", tipo: "verificacao", tags: ["casa"] },
            { titulo: "Ralos externos com tela de proteção", tipo: "verificacao", tags: ["casa", "sitio"] },
            { titulo: "Ausência de água parada (Dengue)", tipo: "verificacao", tags: [] },
        ]
    },
    // === VISITAS SEGURAS ===
    {
        id: "visita_idosos",
        titulo: "Recebendo Idosos",
        grupo: "visitas",
        descricao: "Prepare a casa para avós e idosos.",
        icone: "accessibility-outline",
        cor: "#3F51B5",
        itens: [
            { titulo: "Tapetes soltos removidos ou fixados", tipo: "perigo", tags: ["idosos"] },
            { titulo: "Caminhos livres de fios e obstáculos", tipo: "verificacao", tags: ["idosos"] },
            { titulo: "Iluminação adequada em corredores/banheiros", tipo: "verificacao", tags: ["idosos"] },
            { titulo: "Cadeira firme disponível (com braços)", tipo: "dica", tags: ["idosos"] },
            { titulo: "Acesso fácil ao banheiro (sem degraus se possível)", tipo: "verificacao", tags: ["idosos"] },
        ]
    },
    {
        id: "visita_criancas",
        titulo: "Recebendo Crianças",
        grupo: "visitas",
        descricao: "Torne sua casa segura para os pequenos.",
        icone: "happy-outline",
        cor: "#E91E63",
        itens: [
            { titulo: "Objetos quebráveis/pequenos guardados no alto", tipo: "perigo", tags: ["criancas"] },
            { titulo: "Produtos de limpeza/remédios trancados", tipo: "perigo", tags: ["criancas"] },
            { titulo: "Tomadas baixas protegidas", tipo: "verificacao", tags: ["criancas"] },
            { titulo: "Acesso à cozinha/escada bloqueado", tipo: "verificacao", tags: ["criancas"] },
            { titulo: "Janelas e sacadas fechadas/travadas", tipo: "perigo", tags: ["criancas"] },
        ]
    },
    // === REFORMAS E MANUTENÇÃO ===
    {
        id: "reforma_pintura",
        titulo: "Pintura e Reparos",
        grupo: "reformas",
        descricao: "Segurança durante pequenas obras.",
        icone: "color-palette-outline",
        cor: "#FF5722",
        itens: [
            { titulo: "Área isolada de crianças e animais", tipo: "perigo", tags: ["criancas", "pets"] },
            { titulo: "Ventilação máxima (janelas abertas)", tipo: "verificacao", tags: [] },
            { titulo: "Escadas firmes e travadas antes de subir", tipo: "perigo", tags: [] },
            { titulo: "Espelhos de tomada protegidos com fita", tipo: "verificacao", tags: [] },
            { titulo: "Panos com solvente descartados em local seguro (risco fogo)", tipo: "perigo", tags: [] },
        ]
    },
    {
        id: "reforma_obras",
        titulo: "Obras Estruturais",
        grupo: "reformas",
        descricao: "Demolição, pisos e elétrica.",
        icone: "hammer-outline",
        cor: "#795548",
        itens: [
            { titulo: "Uso de EPIs (Óculos, Luvas, Máscara)", tipo: "verificacao", tags: [] },
            { titulo: "Disjuntor geral desligado ao mexer na elétrica", tipo: "perigo", tags: ["eletrica"] },
            { titulo: "Entulho ensacado e não acumulado no caminho", tipo: "verificacao", tags: [] },
            { titulo: "Ferramentas pesadas fora do alcance no intervalo", tipo: "perigo", tags: ["criancas"] },
            { titulo: "Sinalização de desníveis ou buracos", tipo: "verificacao", tags: [] },
        ]
    }
];

// =============================================================================
// 3. PROTOCOLOS (Emergência)
// =============================================================================
export const PROTOCOLS = [
    {
        id: "engasgo",
        titulo: "Engasgo (Heimlich)",
        descricao: "Via aérea bloqueada.",
        passos: [
            { texto: "Avalie: A pessoa tosse? Se sim, incentive a tosse.", imagem: "tosse" },
            { texto: "Se não tosse/respira: Posicione-se atrás da pessoa.", imagem: "posicao" },
            { texto: "Feche uma mão e coloque a boca do estômago.", imagem: "mao" },
            { texto: "Com a outra mão, comprima para dentro e para cima (J).", imagem: "compressao" },
            { texto: "Repita até desengasgar ou perder a consciência.", imagem: "repetir" },
        ]
    },
    {
        id: "queimadura",
        titulo: "Queimadura Térmica",
        descricao: "Fogo ou objetos quentes.",
        passos: [
            { texto: "Afaste a vítima da fonte de calor.", imagem: "afastar" },
            { texto: "Resfrie com água corrente (temp. ambiente) por 15 min.", imagem: "agua" },
            { texto: "Remova anéis e pulseiras antes que inche.", imagem: "aneis" },
            { texto: "Cubra com pano limpo e úmido.", imagem: "cobrir" },
            { texto: "Procure hospital se for extensa ou no rosto/mãos.", imagem: "hospital" },
        ]
    },
    {
        id: "convulsao",
        titulo: "Convulsão",
        descricao: "Abalos musculares involuntários.",
        passos: [
            { texto: "Deite a pessoa no chão e proteja a cabeça.", imagem: "cabeca" },
            { texto: "Vire a pessoa de lado para não aspirar saliva.", imagem: "lado" },
            { texto: "NUNCA coloque nada na boca ou segure a língua.", imagem: "boca" },
            { texto: "Aguarde passar e acalme a pessoa ao acordar.", imagem: "aguardar" },
        ]
    }
];
