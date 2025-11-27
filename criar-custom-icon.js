const fs = require('fs');
const path = require('path');

console.log('🎨 Criando CustomIcon.js completo...\n');

const iconMappings = {
  actions: [
    'adicionar', 'alerta', 'avancar', 'buscar', 'check', 'compartilhar',
    'configuracoes', 'editar', 'excluir', 'fechar', 'filtro', 'info',
    'notificacao', 'salvar', 'voltar'
  ],
  checklists: [
    'area-lazer', 'area-tecnica', 'banheiro', 'caixa-dagua', 'corredores',
    'cozinha', 'deposito', 'garagem', 'jardim', 'lavanderia', 'oficina',
    'paineis-eletricos', 'piscina', 'quarto-bebe', 'quarto-geral',
    'quarto-idoso', 'quarto-pcd', 'sala', 'varanda'
  ],
  education: [
    'animais-peconhentos', 'educacao-seguranca', 'itens-protecao',
    'plantas-toxicas', 'primeiros-socorros', 'produtos-perigosos',
    'riscos-fisicos', 'seguranca-idade'
  ],
  emergencia: [
    'ambulancia', 'bombeiro', 'hospital', 'kit-primeiros-socorros',
    'policia', 'telefone-emergencia'
  ],
  navigation: [
    'checklists', 'educacao', 'emergencia', 'home', 'perfil'
  ],
  perfil: [
    'adolescente', 'adulto', 'bebe', 'crianca', 'idoso', 'pcd', 'pet'
  ],
  status: [
    'aviso', 'carregando', 'dados-moveis', 'erro', 'offline',
    'online', 'sucesso', 'wifi-off', 'wifi-on'
  ]
};

function toPascalCase(str) {
  return str
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join('');
}

let code = `import React from 'react';
import { View } from 'react-native';

// Importar todos os ícones SVG
`;

// Gerar imports
Object.keys(iconMappings).forEach(category => {
  code += `\n// ${category.charAt(0).toUpperCase() + category.slice(1)}\n`;
  iconMappings[category].forEach(icon => {
    const componentName = toPascalCase(icon) + 'Icon';
    code += `import ${componentName} from '../assets/icons/${category}/${icon}.svg';\n`;
  });
});

code += `\n// Mapa de ícones\nconst iconMap = {\n`;

// Gerar mapa
Object.keys(iconMappings).forEach(category => {
  code += `  // ${category.charAt(0).toUpperCase() + category.slice(1)}\n`;
  iconMappings[category].forEach(icon => {
    const componentName = toPascalCase(icon) + 'Icon';
    code += `  '${icon}': ${componentName},\n`;
  });
  code += `  \n`;
});

code += `};\n\n`;

code += `export default function CustomIcon({ name, size = 24, color = '#000', style }) {
  const IconComponent = iconMap[name];
  
  if (!IconComponent) {
    console.warn(\`Ícone "\${name}" não encontrado\`);
    return null;
  }
  
  return (
    <View style={[{ width: size, height: size }, style]}>
      <IconComponent width={size} height={size} fill={color} />
    </View>
  );
}

// Exportar lista de ícones disponíveis
export const availableIcons = Object.keys(iconMap);
`;

// Criar pasta components se não existir
const componentsDir = path.join(__dirname, 'components');
if (!fs.existsSync(componentsDir)) {
  fs.mkdirSync(componentsDir);
  console.log('✓ Pasta components criada');
}

// Salvar arquivo
const filePath = path.join(componentsDir, 'CustomIcon.js');
fs.writeFileSync(filePath, code, 'utf8');

console.log('✓ CustomIcon.js criado com sucesso!');
console.log(`📁 Localização: ${filePath}`);
console.log(`📊 Total de ícones: ${Object.values(iconMappings).flat().length}`);
console.log('\n🎉 Tudo pronto! Execute: npx expo start -c\n');