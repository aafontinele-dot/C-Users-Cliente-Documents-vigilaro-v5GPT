const fs = require('fs');
const path = require('path');

console.log('🔧 Corrigindo imports malformados...\\n');

const screensDir = path.join(__dirname, 'screens');

// Get all .js files recursively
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
    let content = fs.readFileSync(filePath, 'utf8');
    const originalContent = content;

    // Fix \\n in imports
    const malformedPattern = /;\\\\nimport/g;
    if (malformedPattern.test(content)) {
        content = content.replace(/;\\\\nimport/g, ';\\nimport');

        fs.writeFileSync(filePath + '.backup-importfix', originalContent);
        fs.writeFileSync(filePath, content, 'utf8');

        const filename = path.relative(screensDir, filePath);
        console.log(`✓ ${filename}`);
        totalFixed++;
    }
});

console.log('\\n' + '='.repeat(60));
console.log(`📄 Arquivos corrigidos: ${totalFixed}`);
console.log('='.repeat(60));
console.log(totalFixed > 0 ? '\\n✅ Concluído!\\n' : '\\nℹ️  Nenhum importmalformado encontrado.\\n');
