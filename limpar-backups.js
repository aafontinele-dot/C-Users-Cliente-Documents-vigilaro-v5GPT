const fs = require('fs');
const path = require('path');

console.log('🧹 Limpando arquivos de backup...\n');

const screensDir = path.join(__dirname, 'screens');
const componentsDir = path.join(__dirname, 'components');

const backupPatterns = [
  '.backup-icons-auto',
  '.backup-auto-update',
  '.backup-final-fix',
  '.backup-icons',
  '.backup-final',
  '.backup-emoji',
  '.backup-erro',
  '.backup-svg',
  '.backup-cleanup',
  '.BACKUP',
  ' - Copia'
];

let totalRemoved = 0;
let totalSize = 0;

function cleanDirectory(dir, dirName) {
  if (!fs.existsSync(dir)) {
    console.log(`⏭️  Pasta ${dirName} não encontrada`);
    return;
  }

  const files = fs.readdirSync(dir);
  let dirRemoved = 0;

  files.forEach(file => {
    const shouldRemove = backupPatterns.some(pattern => file.includes(pattern));
    
    if (shouldRemove) {
      const filePath = path.join(dir, file);
      const stats = fs.statSync(filePath);
      const sizeKB = (stats.size / 1024).toFixed(2);
      
      fs.unlinkSync(filePath);
      console.log(`  🗑️  ${file} (${sizeKB} KB)`);
      
      dirRemoved++;
      totalRemoved++;
      totalSize += stats.size;
    }
  });

  if (dirRemoved > 0) {
    console.log(`✓ ${dirName}: ${dirRemoved} arquivos removidos\n`);
  } else {
    console.log(`✓ ${dirName}: Nenhum backup encontrado\n`);
  }
}

console.log('📁 Verificando pasta screens/...');
cleanDirectory(screensDir, 'screens');

console.log('📁 Verificando pasta components/...');
cleanDirectory(componentsDir, 'components');

console.log('='.repeat(60));
console.log(`🗑️  Total: ${totalRemoved} arquivos`);
console.log(`💾 Liberado: ${(totalSize / 1024 / 1024).toFixed(2)} MB`);
console.log('='.repeat(60));
console.log(totalRemoved > 0 ? '\n✅ Limpeza OK!\n' : '\nℹ️  Nenhum backup.\n');