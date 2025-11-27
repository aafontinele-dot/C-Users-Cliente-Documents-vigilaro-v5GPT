const fs = require('fs');
const path = require('path');

console.log('🎨 Substituindo emojis por ícones customizados...\n');

// Mapeamento de telas e seus respectivos ícones
const screenIconMap = {
  'AnimaisPeconhentosScreen.js': {
    iconName: 'animais-peconhentos',
    oldImport: "import { useTheme } from '../utils/ThemeContext';",
    newImport: "import { useTheme } from '../utils/ThemeContext';\nimport CustomIcon from '../components/CustomIcon';",
    replacements: [
      {
        old: '<Text style={styles.headerIcon}>🐍</Text>',
        new: '<CustomIcon name="animais-peconhentos" size={48} color="#F44336" />'
      }
    ]
  },
  'PlantasToxicasScreen.js': {
    iconName: 'plantas-toxicas',
    oldImport: "import { useTheme } from '../utils/ThemeContext';",
    newImport: "import { useTheme } from '../utils/ThemeContext';\nimport CustomIcon from '../components/CustomIcon';",
    replacements: [
      {
        old: '<Text style={styles.headerIcon}>🌿</Text>',
        new: '<CustomIcon name="plantas-toxicas" size={48} color="#4CAF50" />'
      }
    ]
  },
  'ProdutosPerigososScreen.js': {
    iconName: 'produtos-perigosos',
    oldImport: "import { useTheme } from '../utils/ThemeContext';",
    newImport: "import { useTheme } from '../utils/ThemeContext';\nimport CustomIcon from '../components/CustomIcon';",
    replacements: [
      {
        old: '<Text style={styles.headerIcon}>⚠️</Text>',
        new: '<CustomIcon name="produtos-perigosos" size={48} color="#FF9800" />'
      }
    ]
  },
  'RiscosFisicosScreen.js': {
    iconName: 'riscos-fisicos',
    oldImport: "import { useTheme } from '../utils/ThemeContext';",
    newImport: "import { useTheme } from '../utils/ThemeContext';\nimport CustomIcon from '../components/CustomIcon';",
    replacements: [
      {
        old: '<Text style={styles.headerIcon}>⚡</Text>',
        new: '<CustomIcon name="riscos-fisicos" size={48} color="#F44336" />'
      }
    ]
  },
  'PrimeirosOcorrosScreen.js': {
    iconName: 'primeiros-socorros',
    oldImport: "import { useTheme } from '../utils/ThemeContext';",
    newImport: "import { useTheme } from '../utils/ThemeContext';\nimport CustomIcon from '../components/CustomIcon';",
    replacements: [
      {
        old: '<Text style={styles.headerIcon}>🏥</Text>',
        new: '<CustomIcon name="primeiros-socorros" size={48} color="#F44336" />'
      }
    ]
  },
  'SegurancaPorIdadeScreen.js': {
    iconName: 'seguranca-idade',
    oldImport: "import { useTheme } from '../utils/ThemeContext';",
    newImport: "import { useTheme } from '../utils/ThemeContext';\nimport CustomIcon from '../components/CustomIcon';",
    replacements: [
      {
        old: '<Text style={styles.headerIcon}>👶</Text>',
        new: '<CustomIcon name="seguranca-idade" size={48} color="#2196F3" />'
      }
    ]
  },
  'EducacaoSegurancaScreen.js': {
    iconName: 'educacao-seguranca',
    oldImport: "import { useTheme } from '../utils/ThemeContext';",
    newImport: "import { useTheme } from '../utils/ThemeContext';\nimport CustomIcon from '../components/CustomIcon';",
    replacements: [
      {
        old: '<Text style={styles.headerIcon}>📚</Text>',
        new: '<CustomIcon name="educacao-seguranca" size={48} color="#9C27B0" />'
      }
    ]
  },
  'DispositivosSegurancaScreen.js': {
    iconName: 'itens-protecao',
    oldImport: "import { useTheme } from '../utils/ThemeContext';",
    newImport: "import { useTheme } from '../utils/ThemeContext';\nimport CustomIcon from '../components/CustomIcon';",
    replacements: [
      {
        old: '<Text style={styles.headerIcon}>🛡️</Text>',
        new: '<CustomIcon name="itens-protecao" size={48} color="#00BCD4" />'
      }
    ]
  },
};

let totalModified = 0;
let totalErrors = 0;

Object.keys(screenIconMap).forEach(filename => {
  const filePath = path.join(__dirname, 'screens', filename);
  
  if (!fs.existsSync(filePath)) {
    console.log(`⏭️  Pulando ${filename} (arquivo não encontrado)`);
    return;
  }

  try {
    let content = fs.readFileSync(filePath, 'utf8');
    const config = screenIconMap[filename];
    let modified = false;

    // Verificar se já tem o import do CustomIcon
    if (!content.includes('CustomIcon')) {
      // Adicionar import do CustomIcon
      content = content.replace(config.oldImport, config.newImport);
      modified = true;
    }

    // Fazer as substituições
    config.replacements.forEach(replacement => {
      if (content.includes(replacement.old)) {
        content = content.replace(replacement.old, replacement.new);
        modified = true;
      }
    });

    if (modified) {
      // Fazer backup
      fs.writeFileSync(filePath + '.backup-icons', fs.readFileSync(filePath));
      
      // Salvar arquivo modificado
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`✓ ${filename} atualizado (ícone: ${config.iconName})`);
      totalModified++;
    } else {
      console.log(`⏭️  ${filename} (sem modificações necessárias)`);
    }

  } catch (error) {
    console.error(`✗ Erro em ${filename}:`, error.message);
    totalErrors++;
  }
});

console.log('\n' + '='.repeat(50));
console.log(`✓ Arquivos modificados: ${totalModified}`);
console.log(`✗ Erros: ${totalErrors}`);
console.log('='.repeat(50));

if (totalModified > 0) {
  console.log('\n📋 PRÓXIMOS PASSOS:');
  console.log('1. Backups criados com extensão .backup-icons');
  console.log('2. Reinicie o servidor: npx expo start -c');
  console.log('3. Verifique as telas no app');
  console.log('\n💡 Se algo der errado, os backups estão disponíveis!\n');
}