const fs = require('fs');
const path = require('path');

console.log('🎨 Substituindo Cores Hardcoded por Theme.js...\\n');

const screensDir = path.join(__dirname, 'screens');
const files = fs.readdirSync(screensDir, { withFileTypes: true })
    .filter(dirent => {
        if (dirent.isDirectory()) {
            // Process subdirectories
            const subDir = path.join(screensDir, dirent.name);
            return false; // We'll handle directories separately
        }
        return dirent.name.endsWith('.js') && !dirent.name.includes('backup');
    })
    .map(dirent => dirent.name);

// Add files from subdirectories
const dirs = ['menus', 'RenovationFlow', 'VisitFlow'];
dirs.forEach(dir => {
    const dirPath = path.join(screensDir, dir);
    if (fs.existsSync(dirPath)) {
        const subFiles = fs.readdirSync(dirPath)
            .filter(f => f.endsWith('.js') && !f.includes('backup'))
            .map(f => path.join(dir, f));
        files.push(...subFiles);
    }
});

// Color mappings (most common)
const colorMappings = [
    { from: /#FFFFFF|#fff(?![0-9A-Fa-f])/g, to: 'Colors.white', name: 'white' },
    { from: /#F5F5F5/gi, to: 'Colors.surfaceVariant', name: 'surfaceVariant' },
    { from: /#FAFAFA/gi, to: 'Colors.surfaceVariant', name: 'surfaceVariant (FAFAFA)' },
    { from: /#1976D2/gi, to: 'Colors.primary', name: 'primary (1976D2)' },
    { from: /#2196F3/gi, to: 'Colors.primary', name: 'primary (2196F3)' },
    { from: /#4CAF50/gi, to: 'Colors.success', name: 'success' },
    { from: /#32C787/gi, to: 'Colors.success', name: 'success (32C787)' },
];

let totalFiles = 0;
let totalReplacements = 0;

files.forEach(filename => {
    const filePath = path.join(screensDir, filename);
    if (!fs.existsSync(filePath)) return;

    let content = fs.readFileSync(filePath, 'utf8');
    const originalContent = content;
    let fileReplacements = 0;

    // Check if Theme is imported
    const hasThemeImport = content.includes("from '../utils/Theme'") || content.includes('from "..utils/Theme"');

    // Apply color replacements
    colorMappings.forEach(mapping => {
        const before = content;
        content = content.replace(mapping.from, mapping.to);
        if (content !== before) {
            const count = (before.match(mapping.from) || []).length;
            fileReplacements += count;
        }
    });

    // Add Theme import if needed and replacements were made
    if (fileReplacements > 0 && !hasThemeImport) {
        // Find the last import line
        const importRegex = /^import .+;$/gm;
        const matches = content.match(importRegex);
        if (matches && matches.length > 0) {
            const lastImport = matches[matches.length - 1];
            content = content.replace(lastImport, lastImport + "\\nimport { Colors } from '../utils/Theme';");
        }
    }

    if (content !== originalContent) {
        fs.writeFileSync(filePath + '.backup-colors', originalContent);
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`✓ ${filename} - ${fileReplacements} substituições`);
        totalFiles++;
        totalReplacements += fileReplacements;
    }
});

console.log('\\n' + '='.repeat(60));
console.log(`📄 Arquivos: ${totalFiles} | Substituições: ${totalReplacements}`);
console.log('='.repeat(60));
console.log(totalFiles > 0 ? '\\n✅ Concluído!\\n' : '\\nℹ️  Cores já padronizadas.\\n');
