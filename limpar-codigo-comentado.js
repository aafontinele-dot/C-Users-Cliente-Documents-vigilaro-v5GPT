const fs = require('fs');
const path = require('path');

console.log('🧹 Limpando código comentado...\n');

const screensDir = path.join(__dirname, 'screens');
const files = fs.readdirSync(screensDir)
  .filter(f => f.endsWith('.js') && !f.includes('backup') && !f.includes('Copia') && !f.includes('.txt'));

let totalFiles = 0;
let totalLinesRemoved = 0;

files.forEach(filename => {
  const filePath = path.join(screensDir, filename);
  let content = fs.readFileSync(filePath, 'utf8');
  const originalContent = content;
  const originalLines = content.split('\n').length;
  let modified = false;

  const blockCommentPattern = /\/\*[\s\S]*?\*\//g;
  const blockComments = content.match(blockCommentPattern);
  
  if (blockComments) {
    blockComments.forEach(comment => {
      if (!comment.includes('@') && !comment.includes('TODO') && 
          !comment.includes('FIXME') && !comment.includes('NOTE') && comment.length > 50) {
        content = content.replace(comment, '');
        modified = true;
      }
    });
  }

  const lines = content.split('\n');
  const newLines = lines.filter(line => {
    const trimmed = line.trim();
    if (!trimmed.startsWith('//')) return true;
    if (trimmed.includes('TODO') || trimmed.includes('FIXME') || 
        trimmed.includes('NOTE') || trimmed.includes('IMPORTANT')) return true;
    if (trimmed.length > 5) {
      modified = true;
      return false;
    }
    return true;
  });

  content = newLines.join('\n');
  content = content.replace(/\n{3,}/g, '\n\n');

  if (content !== originalContent) {
    fs.writeFileSync(filePath + '.backup-cleanup', originalContent);
    fs.writeFileSync(filePath, content, 'utf8');
    const removed = originalLines - content.split('\n').length;
    console.log(`✓ ${filename} - ${removed} linhas`);
    totalFiles++;
    totalLinesRemoved += removed;
  }
});

console.log('\n' + '='.repeat(60));
console.log(`📄 Arquivos: ${totalFiles} | Linhas removidas: ${totalLinesRemoved}`);
console.log('='.repeat(60));
console.log(totalFiles > 0 ? '\n✅ Concluído!\n' : '\nℹ️  Código já limpo.\n');