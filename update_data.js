const fs = require('fs');
const path = require('path');

const mapping = JSON.parse(fs.readFileSync('sinitox_mapping.json', 'utf8'));

// Mock require to preserve paths as strings during eval
const require = (p) => `require('${p}')`;

function loadData(filePath, variableName) {
    let content = fs.readFileSync(filePath, 'utf8');
    // Find the start of the array
    const startMarker = `export const ${variableName} = [`;
    const startIndex = content.indexOf(startMarker);
    if (startIndex === -1) return [];

    // Find the end of the array (];)
    // This is a naive parser, assuming ]; closes the array and is at the start of a line or after the last element
    // A better way is to match balanced brackets, but for this file structure, finding the last ]; before the end of file or before another export might work.
    // Let's try to extract the block.

    let openBrackets = 0;
    let endIndex = -1;
    let foundStart = false;

    for (let i = startIndex + startMarker.length - 1; i < content.length; i++) {
        if (content[i] === '[') {
            openBrackets++;
            foundStart = true;
        } else if (content[i] === ']') {
            openBrackets--;
        }

        if (foundStart && openBrackets === 0) {
            endIndex = i + 1;
            break;
        }
    }

    if (endIndex === -1) return [];

    const arrayString = content.substring(startIndex + startMarker.length - 1, endIndex);

    try {
        return eval(arrayString);
    } catch (e) {
        console.error(`Error parsing ${variableName}:`, e);
        return [];
    }
}

function generateContent(originalContent, variableName, newData) {
    const startMarker = `export const ${variableName} = [`;
    const startIndex = originalContent.indexOf(startMarker);

    // Find end index again
    let openBrackets = 0;
    let endIndex = -1;
    let foundStart = false;

    for (let i = startIndex + startMarker.length - 1; i < originalContent.length; i++) {
        if (originalContent[i] === '[') {
            openBrackets++;
            foundStart = true;
        } else if (originalContent[i] === ']') {
            openBrackets--;
        }

        if (foundStart && openBrackets === 0) {
            endIndex = i + 1;
            break;
        }
    }

    const before = originalContent.substring(0, startIndex);
    const after = originalContent.substring(endIndex);

    let arrayContent = `export const ${variableName} = [\n`;

    newData.forEach(item => {
        arrayContent += `    {\n`;
        Object.keys(item).forEach(key => {
            let val = item[key];
            if (key === 'imagem') {
                // val is already "require('...')" string from our mock or update logic
                // If it's null, use placeholder
                if (!val) val = "require('../assets/images/placeholder_spider.png')";
                arrayContent += `        ${key}: ${val},\n`;
            } else if (typeof val === 'string') {
                arrayContent += `        ${key}: ${JSON.stringify(val)},\n`;
            } else {
                arrayContent += `        ${key}: ${JSON.stringify(val, null, 12).replace(/\n/g, '\n        ')},\n`;
            }
        });
        arrayContent += `    },\n`;
    });
    arrayContent += `]`; // Semicolon is usually after this in the file, but we'll let 'after' handle it if it captures it, or add it.
    // The 'after' part usually starts with ; if we stopped at ]

    return before + arrayContent + after;
}

// --- Main Logic ---

const animaisFile = path.join(__dirname, 'data', 'animais_ciatox.js');
const plantasFile = path.join(__dirname, 'data', 'plantas_ciatox.js');

let animaisData = loadData(animaisFile, 'animaisCatalog');
let plantasData = loadData(plantasFile, 'plantasCiatox');

// Helper to find image
function findImage(list, nameCientifico, namePopular) {
    let match = list.find(img => img.nomeCientifico.toLowerCase().includes(nameCientifico.toLowerCase()));
    if (!match && namePopular) {
        match = list.find(img => img.nomePopular.toLowerCase().includes(namePopular.toLowerCase()));
    }
    return match;
}

// Update Animais
const usedAnimais = new Set();
animaisData.forEach(animal => {
    const match = findImage(mapping.animais, animal.nomeCientifico.split(' ')[0], animal.nomePopular);
    if (match) {
        animal.imagem = `require('../${match.relativePath}')`;
        usedAnimais.add(match.localPath);
    }
});

// Add new Animais
const animalGroups = {};
mapping.animais.forEach(img => {
    const key = img.nomeCientifico || img.nomePopular;
    if (!animalGroups[key]) animalGroups[key] = [];
    animalGroups[key].push(img);
});

Object.keys(animalGroups).forEach(key => {
    const group = animalGroups[key];
    const firstImg = group[0];

    const isCovered = animaisData.some(a =>
        (a.nomeCientifico && a.nomeCientifico.toLowerCase().includes(firstImg.nomeCientifico.toLowerCase())) ||
        (a.nomePopular && a.nomePopular.toLowerCase().includes(firstImg.nomePopular.toLowerCase()))
    );

    if (!isCovered) {
        const newId = firstImg.nomePopular.toLowerCase().replace(/[^a-z0-9]/g, '_');
        animaisData.push({
            id: newId,
            nomePopular: firstImg.nomePopular,
            nomeCientifico: firstImg.nomeCientifico,
            emoji: '⚠️',
            nivelPerigo: 'Atenção',
            descricao: 'Espécie identificada na base do SINITOX. Informações detalhadas sobre comportamento e primeiros socorros serão adicionadas em breve.',
            habitat: 'Consulte especialistas locais.',
            comportamento: 'Evite contato.',
            tipoVeneno: 'Peçonhento',
            efeito: 'Pode causar acidentes.',
            sintomas: {
                imediatos: ['Dor local', 'Possível inchaço'],
                tardios: ['Procure atendimento médico'],
                graves: ['Risco de complicações']
            },
            primeirosSocorros: {
                fazer: ['Lave o local', 'Procure atendimento médico', 'Leve foto do animal'],
                naoFazer: ['Não faça torniquete', 'Não chupe o veneno']
            },
            caracteristicas: ['Identificado por foto do SINITOX'],
            periodoAtivo: 'Variável',
            prevencao: ['Mantenha distância', 'Use calçados fechados'],
            tratamento: 'Sintomático e soro específico se disponível.',
            gravidade: 'Variável - Consulte CIATOX (0800 014 8110)',
            imagem: `require('../${firstImg.relativePath}')`,
            tipo: 'outro'
        });
    }
});

// Update Plantas
const usedPlantas = new Set();
plantasData.forEach(planta => {
    const match = findImage(mapping.plantas, planta.nomeCientifico.split(' ')[0], planta.nomePopular);
    if (match) {
        planta.imagem = `require('../${match.relativePath}')`;
        usedPlantas.add(match.localPath);
    }
});

// Add new Plantas
const plantaGroups = {};
mapping.plantas.forEach(img => {
    const key = img.nomeCientifico || img.nomePopular;
    if (!plantaGroups[key]) plantaGroups[key] = [];
    plantaGroups[key].push(img);
});

Object.keys(plantaGroups).forEach(key => {
    const group = plantaGroups[key];
    const firstImg = group[0];

    const isCovered = plantasData.some(p =>
        (p.nomeCientifico && p.nomeCientifico.toLowerCase().includes(firstImg.nomeCientifico.toLowerCase())) ||
        (p.nomePopular && p.nomePopular.toLowerCase().includes(firstImg.nomePopular.toLowerCase()))
    );

    if (!isCovered) {
        const newId = firstImg.nomePopular.toLowerCase().replace(/[^a-z0-9]/g, '_');
        plantasData.push({
            id: newId,
            nomePopular: firstImg.nomePopular,
            nomeCientifico: firstImg.nomeCientifico,
            emoji: '🌿',
            nivelPerigo: 'Atenção',
            descricao: 'Planta tóxica identificada na base do SINITOX.',
            partesToxicas: ['Todas as partes (potencialmente)'],
            sintomasHumanos: ['Irritação', 'Náuseas'],
            sintomasPets: ['Vômitos', 'Salivação'],
            prevencao: ['Mantenha fora do alcance de crianças e animais'],
            primeirosSocorros: {
                fazer: ['Lave o local', 'Procure médico'],
                naoFazer: ['Não provoque vômito']
            },
            caracteristicas: ['Identificada por foto do SINITOX'],
            ondeEncontrada: 'Jardins e matas',
            alternativasSeguras: ['Consulte um paisagista'],
            imagem: `require('../${firstImg.relativePath}')`,
            tipo: 'planta'
        });
    }
});

// Write files
const originalAnimaisContent = fs.readFileSync(animaisFile, 'utf8');
const newAnimaisContent = generateContent(originalAnimaisContent, 'animaisCatalog', animaisData);
fs.writeFileSync(animaisFile, newAnimaisContent);

const originalPlantasContent = fs.readFileSync(plantasFile, 'utf8');
const newPlantasContent = generateContent(originalPlantasContent, 'plantasCiatox', plantasData);
fs.writeFileSync(plantasFile, newPlantasContent);

console.log('Updated animais_ciatox.js and plantas_ciatox.js');
