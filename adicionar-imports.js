const fs = require('fs');
const path = require('path');

const telas = [
  'HomeScreen.js',
  'HomeCompletaScreen.js',
  'ModoEmergenciaScreen.js',
  'PerfilViewScreen.js'
];

telas.forEach(filename => {
  const filePath = path.join(__dirname, 'screens', filename);
  let content = fs.readFileSync(filePath, 'utf8');
  
  if (!content.includes("import CustomIcon from")) {
    const lines = content.split('\n');
    // Encontrar última linha de import
    let lastImportIndex = -1;
    for (let i = 0; i < lines.length; i++) {
      if (lines[i].startsWith('import ')) {
        lastImportIndex = i;
      }
    }
    
    if (lastImportIndex !== -1) {
      lines.splice(lastImportIndex + 1, 0, "import CustomIcon from '../components/CustomIcon';");
      content = lines.join('\n');
      fs.writeFileSync(filePath, content, 'utf8');
      console.log('✓ ' + filename);
    }
  }
});

console.log('\nPronto! Execute: npx expo start -c');