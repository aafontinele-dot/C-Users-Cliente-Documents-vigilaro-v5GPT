const fs = require('fs');
const path = require('path');

console.log('🧹 Removendo TODOS os imports duplicados de Colors...\\n');

const screensDir = path.join(__dirname, 'screens');

function getAllFiles(dir, files = []) {
    const items = fs.readdirSync(dir, { withFileTypes: true });
    for (const item of items) {
        const fullPath = path.join(dir, item.name);
        if (item.isDirectory()) {
            getAllFiles(fullPath, files);
        } else if (item.name.endsWith('.js') && !item.name.includes('backup')) {
            files.push(fullPath);
        }
    }
    return files;
}

const files = getAllFiles(screensDir);
let totalFixed = 0;

files.forEach(filePath => {
    const content = fs.readFileSync(filePath, 'utf8');
    const lines = content.split(/\r?\n/);

    let hasFullThemeImport = false;
    let duplicateLineIndices = [];

    // First pass: identify imports
    lines.forEach((line, index) => {
        // Check if this line imports Colors along with other Theme items
        if (line.match(/import\s+\{[^}]*(Colors|Spacing|Typography|BorderRadius|Shadows)[^}]*\}\s+from\s+['"]\.\.+\/utils\/Theme['"]/)) {
            hasFullThemeImport = true;
        }
        // Check for standalone Colors import
        if (line.match(/^import\s+\{\s*Colors\s*\}\s+from\s+['"]\.\.+\/utils\/Theme['"]/)) {
            if (hasFullThemeImport) {
                duplicateLineIndices.push(index);
            }
        }
    });

    // If duplicates found, remove them
    if (duplicateLineIndices.length > 0) {
        const newLines = lines.filter((_, index) => !duplicateLineIndices.includes(index));
        fs.writeFileSync(filePath, newLines.join('\n'), 'utf8');

        const filename = path.relative(screensDir, filePath);
        console.log(`✓ ${filename} - ${duplicateLineIndices.length} duplicate(s) removed`);
        totalFixed++;
    }
});

console.log('\\n' + '='.repeat(60));
console.log(`📄 Arquivos corrigidos: ${totalFixed}`);
console.log('='.repeat(60));
console.log(totalFixed > 0 ? '\\n✅ Todos os imports duplicados removidos!\\n' : '\\nℹ️  Nenhum import duplicado encontrado.\\n');
