const fs = require('fs');
const path = require('path');

function extractImages(filePath, baseUrl) {
    const content = fs.readFileSync(filePath, 'utf8');
    const regex = /<img loading="lazy" src="([^"]+)"[^>]*alt="([^"]+)"/g;
    const images = [];
    let match;

    while ((match = regex.exec(content)) !== null) {
        let url = match[1];
        // Remove thumbnail style to get full resolution if possible, or just use as is
        // The URL in HTML is like /sites/.../styles/thumbnail/public/...
        // We want to try to get the original. 
        // Looking at the HTML: 
        // Thumbnail: /sites/sinitox.icict.fiocruz.br/files/styles/thumbnail/public/galeriaImagens/01a_%20Crotalus_durissus_0.JPG?itok=lVukmU9K
        // Original link is in the <a> tag wrapping it: <a href="/sites/sinitox.icict.fiocruz.br/files/galeriaImagens/01a_%20Crotalus_durissus_0.JPG">

        // Let's try to find the <a> tag href instead for better quality
    }

    // Improved regex to capture the A tag href
    const linkRegex = /<a href="([^"]+)">\s*<img/g;
    while ((match = linkRegex.exec(content)) !== null) {
        let fullUrl = baseUrl + match[1];
        // Now find the alt text in the img tag that follows
        const imgTagStart = match.index + match[0].length;
        const imgTagEnd = content.indexOf('>', imgTagStart);
        const imgTag = content.substring(imgTagStart, imgTagEnd + 1);
        const altMatch = /alt="([^"]+)"/.exec(imgTag);
        const alt = altMatch ? altMatch[1] : 'Unknown';

        images.push({ url: fullUrl, alt: alt });
    }

    return images;
}

const animais = extractImages('temp_animais.html', 'https://sinitox.icict.fiocruz.br');
const plantas = extractImages('temp_plantas.html', 'https://sinitox.icict.fiocruz.br');

fs.writeFileSync('sinitox_data.json', JSON.stringify({ animais, plantas }, null, 2));
console.log('Data saved to sinitox_data.json');
