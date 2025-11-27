const fs = require('fs');
const path = require('path');

console.log('🔍 Auditando uso de ícones nas telas...\n');

const screensDir = path.join(__dirname, 'screens');
const files = fs.readdirSync(screensDir)
  .filter(f => f.endsWith('.js') && !f.includes('backup') && !f.includes('Copia') && !f.includes('.txt'));

const commonEmojis = [
  '🏠', '📋', '🐍', '🌿', '☠️', '🧴', '🚑', '🚨', '⚠️', '⚡',
  '👶', '📚', '🎓', '🛡️', '📤', '📱', '✅', '❌', '🔍', '➕',
  '✏️', '🗑️', '⚙️', '🔔', '💾', '◀️', '▶️', 'ℹ️', '🏥', '🚒',
  '🚓', '📞', '🎯', '👤', '🔧', '⛑️', '➡️', '→'
];

const results = {
  usingCustomIcon: [],
  usingEmojis: [],
  noIcons: [],
  details: {}
};

files.forEach(filename => {
  const filePath = path.join(screensDir, filename);
  const content = fs.readFileSync(filePath, 'utf8');
  
  const hasCustomIcon = content.includes('CustomIcon');
  const hasCustomIconImport = content.includes("import CustomIcon from");
  
  let foundEmojis = [];
  commonEmojis.forEach(emoji => {
    if (content.includes(emoji)) {
      foundEmojis.push(emoji);
    }
  });
  
  results.details[filename] = {
    hasCustomIcon,
    hasCustomIconImport,
    emojis: foundEmojis,
    status: 'unknown'
  };
  
  if (hasCustomIcon && hasCustomIconImport) {
    results.usingCustomIcon.push(filename);
    results.details[filename].status = 'ok';
  } else if (foundEmojis.length > 0) {
    results.usingEmojis.push(filename);
    results.details[filename].status = 'needs-update';
  } else {
    results.noIcons.push(filename);
    results.details[filename].status = 'no-icons';
  }
});

console.log('='.repeat(60));
console.log('📊 RESUMO DA AUDITORIA');
console.log('='.repeat(60));
console.log('✅ Usando CustomIcon: ' + results.usingCustomIcon.length);
console.log('⚠️  Usando emojis (precisa atualizar): ' + results.usingEmojis.length);
console.log('ℹ️  Sem ícones visíveis: ' + results.noIcons.length);
console.log('');

if (results.usingEmojis.length > 0) {
  console.log('⚠️  TELAS QUE PRECISAM SER ATUALIZADAS:');
  console.log('='.repeat(60));
  results.usingEmojis.forEach(filename => {
    const detail = results.details[filename];
    console.log('\n📄 ' + filename);
    console.log('   Emojis encontrados: ' + detail.emojis.join(', '));
    console.log('   Import CustomIcon: ' + (detail.hasCustomIconImport ? '✅' : '❌'));
  });
  console.log('');
}

console.log('\n✅ TELAS JÁ ATUALIZADAS:');
console.log('='.repeat(60));
results.usingCustomIcon.forEach(filename => {
  console.log('✓ ' + filename);
});

const reportPath = path.join(__dirname, 'relatorio-icones.json');
fs.writeFileSync(reportPath, JSON.stringify(results, null, 2), 'utf8');
console.log('\n📄 Relatório detalhado salvo em: relatorio-icones.json\n');