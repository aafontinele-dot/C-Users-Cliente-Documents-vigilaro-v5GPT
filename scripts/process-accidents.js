/**
 * process-accidents.js
 * Processa dados brutos de acidentes e extrai informações estruturadas
 * Usa análise de palavras-chave (sem API externa)
 */

const fs = require('fs');
const path = require('path');

const INPUT_PATH = path.join(__dirname, '..', 'data', 'casosReais.json');
const OUTPUT_PATH = path.join(__dirname, '..', 'data', 'casosEstruturados.js');
const STATS_PATH = path.join(__dirname, '..', 'data', 'estatisticasAcidentes.js');

// Categorias de acidentes
const CATEGORIAS = {
    queda: ['queda', 'caiu', 'cair', 'escorregou', 'telhado', 'escada', 'tombo', 'tropeçou'],
    afogamento: ['afogamento', 'afogou', 'piscina', 'banheira', 'rio', 'lago', 'praia', 'mar'],
    queimadura: ['queimadura', 'queimou', 'fogo', 'incêndio', 'chama', 'fogão', 'panela quente', 'óleo quente'],
    intoxicacao: ['intoxicação', 'envenenamento', 'produto de limpeza', 'remédio', 'medicamento', 'ingeriu', 'engoliu'],
    corte: ['corte', 'cortou', 'faca', 'vidro', 'lâmina', 'tesoura', 'ferimento'],
    choque: ['choque', 'eletrocutado', 'tomada', 'fio', 'elétrico'],
    engasgo: ['engasgo', 'engasgou', 'sufocou', 'asfixia', 'objeto na garganta'],
    atropelamento: ['atropelamento', 'atropelado', 'veículo', 'carro', 'moto'],
    esmagamento: ['esmagamento', 'esmagado', 'prensado', 'porta', 'dedo', 'mão'],
    animal: ['mordida', 'picada', 'animal', 'cachorro', 'cobra', 'aranha', 'escorpião']
};

// Locais do acidente
const LOCAIS = {
    banheiro: ['banheiro', 'box', 'banheira', 'chuveiro', 'vaso'],
    cozinha: ['cozinha', 'fogão', 'panela', 'faca', 'geladeira', 'microondas'],
    quarto: ['quarto', 'cama', 'berço', 'beliche'],
    sala: ['sala', 'sofá', 'escada', 'degrau'],
    area_externa: ['quintal', 'jardim', 'piscina', 'garagem', 'varanda', 'terraço', 'telhado'],
    geral: ['casa', 'residência', 'domicílio', 'lar', 'apartamento']
};

// Faixa etária das vítimas
const FAIXAS_ETARIAS = {
    bebe: ['bebê', 'recém-nascido', 'meses de vida', '0 a 1 ano', 'lactente'],
    crianca: ['criança', 'menino', 'menina', 'anos de idade', 'infantil', 'menor', 'filho', 'filha', '2 anos', '3 anos', '4 anos', '5 anos', '6 anos', '7 anos', '8 anos', '9 anos', '10 anos'],
    adolescente: ['adolescente', 'jovem', '12 anos', '13 anos', '14 anos', '15 anos', '16 anos', '17 anos'],
    adulto: ['homem', 'mulher', 'adulto', 'trabalhador', 'funcionário'],
    idoso: ['idoso', 'terceira idade', 'aposentado', '60 anos', '70 anos', '80 anos', '90 anos', 'avó', 'avô']
};

// Gravidade
const GRAVIDADE = {
    fatal: ['morte', 'morreu', 'faleceu', 'óbito', 'fatal', 'vida', 'mortal'],
    grave: ['grave', 'uti', 'internado', 'cirurgia', 'hospital', 'fratura', 'queimadura'],
    moderado: ['ferido', 'machucado', 'lesão', 'atendimento', 'socorro'],
    leve: ['leve', 'escoriação', 'arranhão', 'susto']
};

/**
 * Detecta categoria baseado em palavras-chave
 */
function detectarCategoria(texto) {
    const textoLower = texto.toLowerCase();
    for (const [categoria, palavras] of Object.entries(CATEGORIAS)) {
        for (const palavra of palavras) {
            if (textoLower.includes(palavra)) {
                return categoria;
            }
        }
    }
    return 'outro';
}

/**
 * Detecta local do acidente
 */
function detectarLocal(texto) {
    const textoLower = texto.toLowerCase();
    for (const [local, palavras] of Object.entries(LOCAIS)) {
        for (const palavra of palavras) {
            if (textoLower.includes(palavra)) {
                return local;
            }
        }
    }
    return 'nao_especificado';
}

/**
 * Detecta faixa etária
 */
function detectarFaixaEtaria(texto) {
    const textoLower = texto.toLowerCase();

    // Primeiro tenta extrair idade numérica
    const idadeMatch = texto.match(/(\d+)\s*(anos|meses)/i);
    if (idadeMatch) {
        const valor = parseInt(idadeMatch[1]);
        const unidade = idadeMatch[2].toLowerCase();

        if (unidade === 'meses' || valor <= 1) return 'bebe';
        if (valor <= 11) return 'crianca';
        if (valor <= 17) return 'adolescente';
        if (valor <= 59) return 'adulto';
        return 'idoso';
    }

    // Se não encontrou, usa palavras-chave
    for (const [faixa, palavras] of Object.entries(FAIXAS_ETARIAS)) {
        for (const palavra of palavras) {
            if (textoLower.includes(palavra)) {
                return faixa;
            }
        }
    }
    return 'nao_especificado';
}

/**
 * Detecta gravidade
 */
function detectarGravidade(texto) {
    const textoLower = texto.toLowerCase();
    for (const [nivel, palavras] of Object.entries(GRAVIDADE)) {
        for (const palavra of palavras) {
            if (textoLower.includes(palavra)) {
                return nivel;
            }
        }
    }
    return 'nao_especificado';
}

/**
 * Extrai mês do acidente
 */
function extrairMes(data) {
    if (!data) return null;
    const match = data.match(/\d{4}-(\d{2})/);
    if (match) {
        return parseInt(match[1]);
    }
    return null;
}

/**
 * Processa todos os casos
 */
function processarCasos() {
    console.log('═══════════════════════════════════════════');
    console.log('   VIGILARO CARE - Processador de Acidentes');
    console.log('═══════════════════════════════════════════\n');

    // Carregar dados brutos
    console.log('📖 Carregando dados brutos...');
    const dadosBrutos = JSON.parse(fs.readFileSync(INPUT_PATH, 'utf-8'));
    console.log(`   Total de casos: ${dadosBrutos.length}\n`);

    // Processar cada caso
    console.log('🔍 Processando casos...\n');
    const casosEstruturados = [];
    const estatisticas = {
        total: 0,
        porCategoria: {},
        porLocal: {},
        porFaixaEtaria: {},
        porGravidade: {},
        porMes: {}
    };

    for (const caso of dadosBrutos) {
        const textoCompleto = `${caso.titulo || ''} ${caso.resumo || ''}`;

        // Filtrar casos irrelevantes (violência doméstica, trânsito, etc.)
        if (textoCompleto.toLowerCase().includes('violência doméstica') ||
            textoCompleto.toLowerCase().includes('agressão') ||
            textoCompleto.toLowerCase().includes('br-') ||
            textoCompleto.toLowerCase().includes('rodovia')) {
            continue;
        }

        const categoria = detectarCategoria(textoCompleto);
        const local = detectarLocal(textoCompleto);
        const faixaEtaria = detectarFaixaEtaria(textoCompleto);
        const gravidade = detectarGravidade(textoCompleto);
        const mes = extrairMes(caso.data);

        // Só incluir se tiver categoria identificada
        if (categoria !== 'outro') {
            const casoEstruturado = {
                id: caso.id,
                data: caso.data,
                titulo: caso.titulo,
                categoria,
                local,
                faixaEtaria,
                gravidade,
                mes,
                resumo: caso.resumo?.substring(0, 300)
            };

            casosEstruturados.push(casoEstruturado);

            // Atualizar estatísticas
            estatisticas.total++;
            estatisticas.porCategoria[categoria] = (estatisticas.porCategoria[categoria] || 0) + 1;
            estatisticas.porLocal[local] = (estatisticas.porLocal[local] || 0) + 1;
            estatisticas.porFaixaEtaria[faixaEtaria] = (estatisticas.porFaixaEtaria[faixaEtaria] || 0) + 1;
            estatisticas.porGravidade[gravidade] = (estatisticas.porGravidade[gravidade] || 0) + 1;
            if (mes) {
                estatisticas.porMes[mes] = (estatisticas.porMes[mes] || 0) + 1;
            }
        }
    }

    // Ordenar estatísticas
    const ordenarObj = (obj) => Object.fromEntries(
        Object.entries(obj).sort(([, a], [, b]) => b - a)
    );

    estatisticas.porCategoria = ordenarObj(estatisticas.porCategoria);
    estatisticas.porLocal = ordenarObj(estatisticas.porLocal);
    estatisticas.porFaixaEtaria = ordenarObj(estatisticas.porFaixaEtaria);
    estatisticas.porGravidade = ordenarObj(estatisticas.porGravidade);

    // Exibir estatísticas
    console.log('📊 ESTATÍSTICAS:\n');
    console.log(`Total de casos relevantes: ${estatisticas.total}\n`);

    console.log('Por Categoria:');
    for (const [cat, count] of Object.entries(estatisticas.porCategoria)) {
        console.log(`   ${cat}: ${count}`);
    }

    console.log('\nPor Local:');
    for (const [loc, count] of Object.entries(estatisticas.porLocal)) {
        console.log(`   ${loc}: ${count}`);
    }

    console.log('\nPor Faixa Etária:');
    for (const [faixa, count] of Object.entries(estatisticas.porFaixaEtaria)) {
        console.log(`   ${faixa}: ${count}`);
    }

    console.log('\nPor Gravidade:');
    for (const [grav, count] of Object.entries(estatisticas.porGravidade)) {
        console.log(`   ${grav}: ${count}`);
    }

    // Salvar dados estruturados
    const casosContent = `/**
 * casosEstruturados.js
 * Base de dados estruturada de acidentes domésticos
 * Gerado automaticamente em ${new Date().toISOString()}
 * Total de casos: ${casosEstruturados.length}
 */

export const CASOS_ESTRUTURADOS = ${JSON.stringify(casosEstruturados, null, 2)};

export const CATEGORIAS_ACIDENTE = ${JSON.stringify(Object.keys(CATEGORIAS), null, 2)};

export const LOCAIS_ACIDENTE = ${JSON.stringify(Object.keys(LOCAIS), null, 2)};
`;

    fs.writeFileSync(OUTPUT_PATH, casosContent);
    console.log(`\n💾 Casos estruturados salvos em: ${OUTPUT_PATH}`);

    // Salvar estatísticas
    const statsContent = `/**
 * estatisticasAcidentes.js
 * Estatísticas de acidentes domésticos
 * Gerado automaticamente em ${new Date().toISOString()}
 */

export const ESTATISTICAS_ACIDENTES = ${JSON.stringify(estatisticas, null, 2)};

// Mensagens de alerta por categoria
export const ALERTAS_CATEGORIA = {
    queda: "Quedas são a principal causa de acidentes domésticos. Use tapetes antiderrapantes e instale barras de apoio.",
    afogamento: "Nunca deixe crianças sozinhas perto de água. Piscinas devem ter cerca e alarme.",
    queimadura: "Mantenha crianças longe do fogão. Use protetores de bocas e mantenha cabos de panelas virados para dentro.",
    intoxicacao: "Guarde produtos de limpeza e medicamentos em locais altos e trancados.",
    corte: "Mantenha facas e objetos cortantes fora do alcance de crianças.",
    choque: "Use protetores de tomada. Nunca mexa em equipamentos elétricos com as mãos molhadas.",
    engasgo: "Evite dar alimentos pequenos e duros para crianças. Aprenda a manobra de Heimlich.",
    esmagamento: "Use protetores de porta para evitar que dedos sejam prensados."
};

// Dicas por faixa etária
export const DICAS_FAIXA_ETARIA = {
    bebe: "Bebês exploram o mundo com a boca. Remova objetos pequenos do alcance.",
    crianca: "Crianças são curiosas e rápidas. Supervisão constante é essencial.",
    idoso: "Idosos têm maior risco de quedas. Remova obstáculos e melhore a iluminação."
};

// Alertas sazonais (baseado em mês)
export const ALERTAS_SAZONAIS = {
    1: "Verão: aumento de afogamentos. Reforce a vigilância em piscinas.",
    2: "Carnaval: cuidado com fantasias inflamáveis e sprays.",
    6: "Festas juninas: atenção redobrada com fogueiras e fogos.",
    12: "Natal: cuidado com decorações elétricas e objetos pequenos na árvore."
};
`;

    fs.writeFileSync(STATS_PATH, statsContent);
    console.log(`💾 Estatísticas salvas em: ${STATS_PATH}`);

    console.log('\n═══════════════════════════════════════════');
    console.log('   ✅ PROCESSAMENTO CONCLUÍDO!');
    console.log('═══════════════════════════════════════════\n');

    return { casosEstruturados, estatisticas };
}

// Executar
processarCasos();
