const fs = require('fs');
const path = require('path');

const mapping = JSON.parse(fs.readFileSync('sinitox_mapping.json', 'utf8'));

function transformToCommonJS(content, varName) {
    // Remove imports (like require image placeholder if it was import, but it's require so it's fine)
    // Change export const varName = to module.exports =
    let newContent = content.replace(new RegExp(`export const ${varName} =`), 'module.exports =');
    // Remove other exports if any
    newContent = newContent.replace(/export const .*? = .*?;/g, '');
    // We only want the array.
    // Actually, the file might have other code.
    // Let's just extract the array block and assign it to module.exports.

    // Better: just use eval with a mock environment, but since eval failed, let's try the temp file approach.
    // If we just replace the export line, and the rest is valid JS, it works.
    // The file has `export const animaisPorEstado = ...` too.
    // We need to comment that out or remove it for the temp file.

    return newContent;
}

function loadDataSafe(filePath, varName) {
    const content = fs.readFileSync(filePath, 'utf8');
    // Extract just the array we want.
    // We assume it starts with `export const varName = [`
    const startMarker = `export const ${varName} = [`;
    const startIndex = content.indexOf(startMarker);
    if (startIndex === -1) throw new Error(`Var ${varName} not found`);

    // Find the matching closing bracket.
    let open = 0;
    let end = -1;
    for (let i = startIndex + startMarker.length - 1; i < content.length; i++) {
        if (content[i] === '[') open++;
        if (content[i] === ']') open--;
        if (open === 0) {
            end = i + 1;
            break;
        }
    }

    if (end === -1) throw new Error(`Could not find end of array for ${varName}`);

    const arrayBlock = content.substring(startIndex + startMarker.length - 1, end);

    // Create a temp file that exports this array
    const tempFile = path.join(__dirname, `temp_${varName}.js`);
    // We need to handle the `require` calls inside the array.
    // We can mock `require` globally or just let it run if the paths exist.
    // The paths are `../assets/...`. Since we run from root, `../` might be wrong relative to temp file?
    // If temp file is in root, `../` is up one level.
    // The original file is in `data/`. `../` goes to root.
    // If we put temp file in `data/`, `../` works.

    const tempFilePath = path.join(__dirname, 'data', `temp_${varName}.js`);
    fs.writeFileSync(tempFilePath, `module.exports = ${arrayBlock};`);

    try {
        const data = require(tempFilePath);
        // Clean up
        fs.unlinkSync(tempFilePath);
        return data;
    } catch (e) {
        // If require fails (e.g. image not found), we can try to mock require.
        // But we can't easily mock require for a required module without a library.
        // So we will replace `require(` with ` "require(` to make them strings.

        const stringifiedBlock = arrayBlock.replace(/require\(/g, '"require(').replace(/\)/g, ')"');
        // Fix the closing quote? No, `require('path')` -> `"require('path')"`
        // Wait, `require('path')` becomes `"require('path')"` which is a string.
        // But we need to handle the closing parenthesis.
        // Regex: `require\((.*?)\)` -> `"require($1)"`

        const safeBlock = arrayBlock.replace(/require\((['"].*?['"])\)/g, '"require($1)"');
        fs.writeFileSync(tempFilePath, `module.exports = ${safeBlock};`);
        const data = require(tempFilePath);
        fs.unlinkSync(tempFilePath);
        return data;
    }
}

// ... Logic to update ...
// (Same as before)

function generateContent(originalContent, variableName, newData) {
    // Same logic as before to replace the block
    const startMarker = `export const ${variableName} = [`;
    const startIndex = originalContent.indexOf(startMarker);

    let open = 0;
    let end = -1;
    for (let i = startIndex + startMarker.length - 1; i < originalContent.length; i++) {
        if (originalContent[i] === '[') open++;
        if (originalContent[i] === ']') open--;
        if (open === 0) {
            end = i + 1;
            break;
        }
    }

    const before = originalContent.substring(0, startIndex);
    const after = originalContent.substring(end);

    let arrayContent = `export const ${variableName} = [\n`;

    newData.forEach(item => {
        arrayContent += `    {\n`;
        Object.keys(item).forEach(key => {
            let val = item[key];
            if (key === 'imagem') {
                // If it's a string starting with "require(", remove quotes
                if (typeof val === 'string' && val.startsWith('require(')) {
                    arrayContent += `        ${key}: ${val},\n`;
                } else if (val === null) {
                    arrayContent += `        ${key}: require('../assets/images/placeholder_spider.png'),\n`;
                } else {
                    // It might be the actual require result if we loaded it successfully
                    // But we want the string path.
                    // This is tricky if we loaded the real module.
                    // So the "safeBlock" approach where we convert to string is better.
                    arrayContent += `        ${key}: ${val},\n`;
                }
            } else if (typeof val === 'string') {
                arrayContent += `        ${key}: ${JSON.stringify(val)},\n`;
            } else {
                arrayContent += `        ${key}: ${JSON.stringify(val, null, 12).replace(/\n/g, '\n        ')},\n`;
            }
        });
        arrayContent += `    },\n`;
    });
    arrayContent += `]`;

    return before + arrayContent + after;
}

// Main
try {
    const animaisFile = path.join(__dirname, 'data', 'animais_ciatox.js');
    const plantasFile = path.join(__dirname, 'data', 'plantas_ciatox.js');

    let animaisData = loadDataSafe(animaisFile, 'animaisCatalog');
    let plantasData = loadDataSafe(plantasFile, 'plantasCiatox');

    // Helper to find image
    function findImage(list, nameCientifico, namePopular) {
        let match = list.find(img => img.nomeCientifico.toLowerCase().includes(nameCientifico.toLowerCase()));
        if (!match && namePopular) {
            match = list.find(img => img.nomePopular.toLowerCase().includes(namePopular.toLowerCase()));
        }
        return match;
    }

    // Update Animais
    animaisData.forEach(animal => {
        const match = findImage(mapping.animais, animal.nomeCientifico.split(' ')[0], animal.nomePopular);
        if (match) {
            animal.imagem = `require('../${match.relativePath}')`;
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
    plantasData.forEach(planta => {
        const match = findImage(mapping.plantas, planta.nomeCientifico.split(' ')[0], planta.nomePopular);
        if (match) {
            planta.imagem = `require('../${match.relativePath}')`;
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

    console.log('Success!');

} catch (err) {
    console.error('Error:', err);
    process.exit(1);
}
