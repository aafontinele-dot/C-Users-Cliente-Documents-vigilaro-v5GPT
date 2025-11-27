const fs = require('fs');
const path = require('path');

console.log('🔄 Atualizando telas restantes com CustomIcon...\n');

const reportPath = path.join(__dirname, 'relatorio-icones.json');
const report = JSON.parse(fs.readFileSync(reportPath, 'utf8'));

const telasParaAtualizar = report.usingEmojis;

const emojiToIcon = {
  '🏠': 'home', '📋': 'checklists', '🐍': 'animais-peconhentos', '🌿': 'plantas-toxicas',
  '☠️': 'produtos-perigosos', '🧴': 'produtos-perigosos', '🚑': 'primeiros-socorros',
  '🚨': 'emergencia', '⚠️': 'alerta', '⚡': 'riscos-fisicos', '👶': 'bebe',
  '📚': 'educacao', '🎓': 'educacao-seguranca', '🛡️': 'itens-protecao',
  '📤': 'compartilhar', '📱': 'home', '✅': 'check', '❌': 'fechar',
  '🔍': 'buscar', '➕': 'adicionar', '✏️': 'editar', '🗑️': 'excluir',
  '⚙️': 'configuracoes', '🔔': 'notificacao', '💾': 'salvar', '◀️': 'voltar',
  '▶️': 'avancar', 'ℹ️': 'info', '🏥': 'hospital', '🚒': 'bombeiro',
  '🚓': 'policia', '📞': 'telefone-emergencia', '🎯': 'alerta', '👤': 'perfil',
  '🔧': 'configuracoes', '⛑️': 'kit-primeiros-socorros', '→': 'avancar', '➡️': 'avancar'
};

let totalModified = 0;

telasParaAtualizar.forEach(filename => {
  const filePath = path.join(__dirname, 'screens', filename);
  let content = fs.readFileSync(filePath, 'utf8');
  let modified = false;
  let changes = 0;

  fs.writeFileSync(filePath + '.backup-auto-update', content);

  if (!content.includes("import CustomIcon from")) {
    const themeImportMatch = content.match(/import .+ from ['"]\.\.\/utils\/ThemeContext['"];/);
    if (themeImportMatch) {
      content = content.replace(themeImportMatch[0], themeImportMatch[0] + "\nimport CustomIcon from '../components/CustomIcon';");
      modified = true;
    }
  }

  const lines = content.split('\n');
  const newLines = [];

  for (let line of lines) {
    let originalLine = line;
    
    for (const emoji in emojiToIcon) {
      if (line.includes(`>${emoji}<`) && line.includes('<Text')) {
        const iconName = emojiToIcon[emoji];
        const indent = line.match(/^(\s*)/)[1];
        const sizeMatch = line.match(/fontSize:\s*(\d+)/);
        const size = sizeMatch ? sizeMatch[1] : '24';
        
        line = indent + `<CustomIcon name="${iconName}" size={${size}} />`;
        changes++;
        break;
      }
    }

    if (line !== originalLine) {
      modified = true;
    }
    
    newLines.push(line);
  }

  if (modified) {
    content = newLines.join('\n');
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`✓ ${filename} - ${changes} alterações`);
    totalModified++;
  }
});

console.log('\n' + '='.repeat(60));
console.log(`✓ Total: ${totalModified}/${telasParaAtualizar.length} telas atualizadas`);
console.log('='.repeat(60));
console.log('\n📋 Execute: npx expo start -c\n');