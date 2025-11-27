const fs = require('fs');
const path = require('path');

console.log('🎨 Atualizando TODAS as telas com CustomIcon...\n');

const screensDir = path.join(__dirname, 'screens');
const files = fs.readdirSync(screensDir).filter(f => f.endsWith('.js') && !f.includes('backup'));

// Mapeamento de emojis comuns para ícones
const emojiToIcon = {
  '🏠': { name: 'home', color: '#6200EE' },
  '📋': { name: 'checklists', color: '#FF9800' },
  '🐍': { name: 'animais-peconhentos', color: '#F44336' },
  '🌿': { name: 'plantas-toxicas', color: '#4CAF50' },
  '☠️': { name: 'produtos-perigosos', color: '#FF9800' },
  '🧴': { name: 'produtos-perigosos', color: '#FF9800' },
  '🚑': { name: 'primeiros-socorros', color: '#F44336' },
  '🚨': { name: 'emergencia', color: '#F44336' },
  '⚠️': { name: 'alerta', color: '#FF9800' },
  '⚡': { name: 'riscos-fisicos', color: '#F44336' },
  '👶': { name: 'bebe', color: '#FF9800' },
  '📚': { name: 'educacao', color: '#9C27B0' },
  '🎓': { name: 'educacao-seguranca', color: '#9C27B0' },
  '🛡️': { name: 'itens-protecao', color: '#00BCD4' },
  '📤': { name: 'compartilhar', color: '#2196F3' },
  '📱': { name: 'home', color: '#2196F3' },
  '✅': { name: 'check', color: '#4CAF50' },
  '❌': { name: 'fechar', color: '#F44336' },
  '🔍': { name: 'buscar', color: '#757575' },
  '➕': { name: 'adicionar', color: '#4CAF50' },
  '✏️': { name: 'editar', color: '#2196F3' },
  '🗑️': { name: 'excluir', color: '#F44336' },
  '⚙️': { name: 'configuracoes', color: '#757575' },
  '🔔': { name: 'notificacao', color: '#FF9800' },
  '💾': { name: 'salvar', color: '#4CAF50' },
  '◀️': { name: 'voltar', color: '#757575' },
  '▶️': { name: 'avancar', color: '#2196F3' },
  'ℹ️': { name: 'info', color: '#2196F3' },
  '🏥': { name: 'hospital', color: '#F44336' },
  '🚒': { name: 'bombeiro', color: '#FF5722' },
  '🚓': { name: 'policia', color: '#2196F3' },
  '📞': { name: 'telefone-emergencia', color: '#E91E63' },
};

let totalModified = 0;
let filesModified = 0;

files.forEach(filename => {
  const filePath = path.join(screensDir, filename);
  let content = fs.readFileSync(filePath, 'utf8');
  let modified = false;
  let fileChanges = 0;

  const hasCustomIcon = content.includes('CustomIcon');
  
  const lines = content.split('\n');
  const newLines = [];
  
  for (let i = 0; i < lines.length; i++) {
    let line = lines[i];
    
    for (const emoji in emojiToIcon) {
      if (line.includes(`>${emoji}<`) && line.includes('<Text')) {
        const iconData = emojiToIcon[emoji];
        const indent = line.match(/^(\s*)/)[1];
        const sizeMatch = line.match(/fontSize:\s*(\d+)/);
        const size = sizeMatch ? sizeMatch[1] : '48';
        
        line = indent + `<CustomIcon name="${iconData.name}" size={${size}} color="${iconData.color}" />`;
        fileChanges++;
        modified = true;
        break;
      }
    }
    
    newLines.push(line);
  }
  
  if (modified) {
    content = newLines.join('\n');
    
    if (!hasCustomIcon) {
      const themeImportMatch = content.match(/import .+ from ['"]\.\.\/utils\/ThemeContext['"];/);
      
      if (themeImportMatch) {
        const themeImport = themeImportMatch[0];
        const newImport = themeImport + "\nimport CustomIcon from '../components/CustomIcon';";
        content = content.replace(themeImport, newImport);
      }
    }
    
    fs.writeFileSync(filePath + '.backup-icons-auto', fs.readFileSync(filePath));
    fs.writeFileSync(filePath, content, 'utf8');
    
    console.log(`✓ ${filename} - ${fileChanges} ícones atualizados`);
    totalModified += fileChanges;
    filesModified++;
  }
});

console.log('\n' + '='.repeat(50));
console.log(`✓ Arquivos modificados: ${filesModified}/${files.length}`);
console.log(`📊 Total de ícones substituídos: ${totalModified}`);
console.log('='.repeat(50));

if (filesModified > 0) {
  console.log('\n📋 PRÓXIMOS PASSOS:');
  console.log('1. Backups criados com .backup-icons-auto');
  console.log('2. Reinicie: npx expo start -c');
  console.log('3. Teste todas as telas no app\n');
} else {
  console.log('\nℹ️  Nenhum emoji encontrado para substituir.\n');
}