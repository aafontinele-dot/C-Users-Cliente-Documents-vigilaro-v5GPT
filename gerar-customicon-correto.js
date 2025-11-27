const fs = require('fs');
const path = require('path');

console.log('🔧 Gerando CustomIcon.js correto...\n');

const code = `import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// Mapeamento de ícones usando emojis + cores
const iconMap = {
  // Actions
  'adicionar': { emoji: '➕', color: '#4CAF50' },
  'alerta': { emoji: '⚠️', color: '#FF9800' },
  'avancar': { emoji: '▶️', color: '#2196F3' },
  'buscar': { emoji: '🔍', color: '#757575' },
  'check': { emoji: '✅', color: '#4CAF50' },
  'compartilhar': { emoji: '📤', color: '#2196F3' },
  'configuracoes': { emoji: '⚙️', color: '#757575' },
  'editar': { emoji: '✏️', color: '#2196F3' },
  'excluir': { emoji: '🗑️', color: '#F44336' },
  'fechar': { emoji: '❌', color: '#F44336' },
  'filtro': { emoji: '🔽', color: '#757575' },
  'info': { emoji: 'ℹ️', color: '#2196F3' },
  'notificacao': { emoji: '🔔', color: '#FF9800' },
  'salvar': { emoji: '💾', color: '#4CAF50' },
  'voltar': { emoji: '◀️', color: '#757575' },
  
  // Navigation
  'home': { emoji: '🏠', color: '#6200EE' },
  'emergencia': { emoji: '🚨', color: '#F44336' },
  'checklists': { emoji: '📋', color: '#FF9800' },
  'educacao': { emoji: '📚', color: '#9C27B0' },
  'perfil': { emoji: '👤', color: '#2196F3' },
  
  // Emergencia
  'ambulancia': { emoji: '🚑', color: '#F44336' },
  'bombeiro': { emoji: '🚒', color: '#FF5722' },
  'hospital': { emoji: '🏥', color: '#F44336' },
  'kit-primeiros-socorros': { emoji: '⛑️', color: '#F44336' },
  'policia': { emoji: '🚓', color: '#2196F3' },
  'telefone-emergencia': { emoji: '📞', color: '#E91E63' },
  
  // Education
  'animais-peconhentos': { emoji: '🐍', color: '#F44336' },
  'educacao-seguranca': { emoji: '🎓', color: '#9C27B0' },
  'itens-protecao': { emoji: '🛡️', color: '#00BCD4' },
  'plantas-toxicas': { emoji: '🌿', color: '#4CAF50' },
  'primeiros-socorros': { emoji: '🚑', color: '#F44336' },
  'produtos-perigosos': { emoji: '☠️', color: '#FF9800' },
  'riscos-fisicos': { emoji: '⚡', color: '#F44336' },
  'seguranca-idade': { emoji: '👶', color: '#2196F3' },
  
  // Status
  'sucesso': { emoji: '✅', color: '#4CAF50' },
  'erro': { emoji: '❌', color: '#F44336' },
  'aviso': { emoji: '⚠️', color: '#FF9800' },
  'carregando': { emoji: '⏳', color: '#757575' },
  'online': { emoji: '🟢', color: '#4CAF50' },
  'offline': { emoji: '🔴', color: '#F44336' },
  'wifi-on': { emoji: '📶', color: '#4CAF50' },
  'wifi-off': { emoji: '📵', color: '#F44336' },
  'dados-moveis': { emoji: '📱', color: '#2196F3' },
  
  // Checklists
  'area-lazer': { emoji: '🏖️', color: '#00BCD4' },
  'area-tecnica': { emoji: '🔧', color: '#FF9800' },
  'banheiro': { emoji: '🚿', color: '#2196F3' },
  'caixa-dagua': { emoji: '💧', color: '#2196F3' },
  'corredores': { emoji: '🚪', color: '#757575' },
  'cozinha': { emoji: '🍳', color: '#FF9800' },
  'deposito': { emoji: '📦', color: '#795548' },
  'garagem': { emoji: '🚗', color: '#607D8B' },
  'jardim': { emoji: '🌳', color: '#4CAF50' },
  'lavanderia': { emoji: '🧺', color: '#9C27B0' },
  'oficina': { emoji: '🔨', color: '#FF9800' },
  'paineis-eletricos': { emoji: '⚡', color: '#FFC107' },
  'piscina': { emoji: '🏊', color: '#00BCD4' },
  'quarto-bebe': { emoji: '👶', color: '#FF9800' },
  'quarto-geral': { emoji: '🛏️', color: '#9C27B0' },
  'quarto-idoso': { emoji: '👴', color: '#795548' },
  'quarto-pcd': { emoji: '♿', color: '#00BCD4' },
  'sala': { emoji: '🛋️', color: '#795548' },
  'varanda': { emoji: '🪴', color: '#4CAF50' },
  
  // Perfil
  'adolescente': { emoji: '🧒', color: '#2196F3' },
  'adulto': { emoji: '🧑', color: '#9C27B0' },
  'bebe': { emoji: '👶', color: '#FF9800' },
  'crianca': { emoji: '👧', color: '#4CAF50' },
  'idoso': { emoji: '👴', color: '#795548' },
  'pcd': { emoji: '♿', color: '#00BCD4' },
  'pet': { emoji: '🐕', color: '#FF5722' },
};

export default function CustomIcon({ name, size = 24, color, style, showBackground = true }) {
  const iconData = iconMap[name];
  
  if (!iconData) {
    console.warn(\`Ícone "\${name}" não encontrado\`);
    return (
      <View style={[styles.container, { width: size, height: size }, style]}>
        <Text style={{ fontSize: size * 0.6 }}>❓</Text>
      </View>
    );
  }
  
  const finalColor = color || iconData.color;
  const fontSize = size * 0.6;
  const containerSize = size;
  
  return (
    <View 
      style={[
        styles.container,
        { 
          width: containerSize, 
          height: containerSize,
          backgroundColor: showBackground ? \`\${finalColor}15\` : 'transparent',
          borderRadius: showBackground ? containerSize / 6 : 0,
        },
        style
      ]}
    >
      <Text style={[styles.emoji, { fontSize }]}>
        {iconData.emoji}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  emoji: {
    textAlign: 'center',
  },
});

export const availableIcons = Object.keys(iconMap);
`;

const filePath = path.join(__dirname, 'components', 'CustomIcon.js');

// Backup
const backupPath = filePath + '.backup-erro';
if (fs.existsSync(filePath)) {
  fs.copyFileSync(filePath, backupPath);
  console.log('✓ Backup criado: CustomIcon.js.backup-erro');
}

// Salvar novo arquivo
fs.writeFileSync(filePath, code, 'utf8');

console.log('✓ CustomIcon.js gerado com sucesso!');
console.log('✓ Total de ícones: ' + Object.keys(code.match(/emoji:/g) || []).length);
console.log('\n📋 PRÓXIMO PASSO:');
console.log('   npx expo start -c\n');