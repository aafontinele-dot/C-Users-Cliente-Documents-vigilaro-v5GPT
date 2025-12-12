const fs = require('fs');
const path = require('path');
const https = require('https');

const data = JSON.parse(fs.readFileSync('sinitox_data.json', 'utf8'));
const baseDir = path.join(__dirname, 'assets', 'images', 'sinitox');
const animaisDir = path.join(baseDir, 'animais');
const plantasDir = path.join(baseDir, 'plantas');

if (!fs.existsSync(animaisDir)) fs.mkdirSync(animaisDir, { recursive: true });
if (!fs.existsSync(plantasDir)) fs.mkdirSync(plantasDir, { recursive: true });

function downloadImage(url, dest) {
    return new Promise((resolve, reject) => {
        const file = fs.createWriteStream(dest);
        https.get(url, (response) => {
            if (response.statusCode !== 200) {
                reject(new Error(`Failed to download ${url}: ${response.statusCode}`));
                return;
            }
            response.pipe(file);
            file.on('finish', () => {
                file.close();
                resolve();
            });
        }).on('error', (err) => {
            fs.unlink(dest, () => { });
            reject(err);
        });
    });
}

function sanitizeFilename(name) {
    return name.replace(/[^a-z0-9]/gi, '_').toLowerCase();
}

async function processItems(items, dir, type) {
    const results = [];
    for (const item of items) {
        // Parse alt text to get names
        // Format: "Animais peçonhentos; nome científico: Crotalus durissus; nome popular: Cascavel"
        // Format: "Plantas Tóxicas; Nome científico: Calandium bicolor; Nome popular: Tinhorão "

        const parts = item.alt.split(';');
        let nomeCientifico = 'Unknown';
        let nomePopular = 'Unknown';

        parts.forEach(part => {
            if (part.toLowerCase().includes('nome científico:')) {
                nomeCientifico = part.split(':')[1].trim();
            }
            if (part.toLowerCase().includes('nome popular:')) {
                nomePopular = part.split(':')[1].trim();
            }
        });

        // Fallback if parsing fails or format is different
        if (nomeCientifico === 'Unknown' && nomePopular === 'Unknown') {
            // Try to guess from URL or just use a counter
            const urlParts = item.url.split('/');
            const filename = urlParts[urlParts.length - 1];
            nomeCientifico = filename.split('.')[0];
        }

        const filename = sanitizeFilename(nomeCientifico) + '_' + sanitizeFilename(nomePopular) + path.extname(item.url);
        const dest = path.join(dir, filename);

        // Check if already downloaded (to avoid duplicates if multiple images for same species)
        // Actually, SINITOX has multiple images per species. We should probably keep them all?
        // The user wants to "replace" images. Maybe we pick the best one?
        // Or we download all and pick one for the main image, and maybe others for a gallery?
        // For now, let's download all but give them unique names.

        let uniqueDest = dest;
        let counter = 1;
        while (fs.existsSync(uniqueDest)) {
            const nameObj = path.parse(filename);
            uniqueDest = path.join(dir, `${nameObj.name}_${counter}${nameObj.ext}`);
            counter++;
        }

        try {
            console.log(`Downloading ${item.url} to ${uniqueDest}...`);
            await downloadImage(item.url, uniqueDest);
            results.push({
                originalUrl: item.url,
                localPath: uniqueDest,
                relativePath: path.relative(__dirname, uniqueDest).replace(/\\/g, '/'),
                nomeCientifico,
                nomePopular,
                type
            });
        } catch (err) {
            console.error(`Error downloading ${item.url}:`, err.message);
        }
    }
    return results;
}

(async () => {
    console.log('Processing Animais...');
    const animaisResults = await processItems(data.animais, animaisDir, 'animal');

    console.log('Processing Plantas...');
    const plantasResults = await processItems(data.plantas, plantasDir, 'planta');

    const mapping = {
        animais: animaisResults,
        plantas: plantasResults
    };

    fs.writeFileSync('sinitox_mapping.json', JSON.stringify(mapping, null, 2));
    console.log('Done! Mapping saved to sinitox_mapping.json');
})();
