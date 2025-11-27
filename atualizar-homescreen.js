const fs = require('fs');
const path = require('path');

console.log('🏠 Atualizando HomeScreen com ícones customizados...\n');

const filePath = path.join(__dirname, 'screens', 'HomeScreen.js');

// Fazer backup
const backupPath = filePath + '.backup-icons';
fs.copyFileSync(filePath, backupPath);
console.log('✓ Backup criado em HomeScreen.js.backup-icons');

let content = fs.readFileSync(filePath, 'utf8');

// Adicionar import do CustomIcon
const oldImport = "import { useTheme } from '../utils/ThemeContext';";
const newImport = "import { useTheme } from '../utils/ThemeContext';\nimport CustomIcon from '../components/CustomIcon';";

if (!content.includes('CustomIcon')) {
  content = content.replace(oldImport, newImport);
  console.log('✓ Import do CustomIcon adicionado');
}

// Mapeamento de substituições
const replacements = [
  {
    name: 'Header Home',
    old: '<Text style={s.headerEmoji}>🏠</Text>',
    new: '<CustomIcon name="home" size={64} color="#fff" />'
  },
  {
    name: 'Checklists',
    old: '<Text style={s.cardEmoji}>📋</Text>',
    new: '<CustomIcon name="checklists" size={48} color="#FF9800" />'
  },
  {
    name: 'Animais Peçonhentos',
    old: '<Text style={s.cardEmoji}>🐍</Text>',
    new: '<CustomIcon name="animais-peconhentos" size={48} color="#F44336" />'
  },
  {
    name: 'Plantas Tóxicas',
    old: '<Text style={s.cardEmoji}>🌿</Text>',
    new: '<CustomIcon name="plantas-toxicas" size={48} color="#4CAF50" />'
  },
  {
    name: 'Produtos Perigosos',
    old: '<Text style={s.cardEmoji}>🧴</Text>',
    new: '<CustomIcon name="produtos-perigosos" size={48} color="#FF9800" />'
  },
  {
    name: 'Primeiros Socorros',
    old: '<Text style={s.cardEmoji}>🚑</Text>',
    new: '<CustomIcon name="primeiros-socorros" size={48} color="#F44336" />'
  },
  {
    name: 'Emergências',
    old: '<Text style={s.cardEmoji}>🚨</Text>',
    new: '<CustomIcon name="emergencia" size={48} color="#F44336" />'
  },
  {
    name: 'Compartilhar (usando alerta)',
    old: '<Text style={s.cardEmoji}>📤</Text>',
    new: '<CustomIcon name="compartilhar" size={48} color="#2196F3" />'
  },
  {
    name: 'Ver Todos (usando home)',
    old: '<Text style={s.cardEmoji}>📱</Text>',
    new: '<CustomIcon name="home" size={48} color="#6200EE" />'
  }
];

let modified = 0;
replacements.forEach(replacement => {
  if (content.includes(replacement.old)) {
    content = content.replace(replacement.old, replacement.new);
    console.log(`✓ ${replacement.name} atualizado`);
    modified++;
  } else {
    console.log(`⏭️  ${replacement.name} (não encontrado)`);
  }
});

// Salvar arquivo
fs.writeFileSync(filePath, content, 'utf8');

console.log('\n' + '='.repeat(50));
console.log(`✓ HomeScreen.js atualizado com sucesso!`);
console.log(`📊 Total de ícones substituídos: ${modified}`);
console.log('='.repeat(50));
console.log('\n📋 PRÓXIMOS PASSOS:');
console.log('1. Reinicie o servidor: npx expo start -c');
console.log('2. Verifique a HomeScreen no app');
console.log('3. Se algo der errado, restaure: copy screens\\HomeScreen.js.backup-icons screens\\HomeScreen.js');
console.log('');