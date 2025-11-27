const fs = require('fs');
const path = require('path');

console.log('🎨 Criando CustomIcon.js (versão Expo)...\n');

const code = `import React from 'react';
import { Image, View } from 'react-native';
import { SvgUri } from 'react-native-svg';

// Mapeamento de ícones por categoria
const iconPaths = {
  // Actions
  'adicionar': require('../assets/icons/actions/adicionar.svg'),
  'alerta': require('../assets/icons/actions/alerta.svg'),
  'avancar': require('../assets/icons/actions/avancar.svg'),
  'buscar': require('../assets/icons/actions/buscar.svg'),
  'check': require('../assets/icons/actions/check.svg'),
  'compartilhar': require('../assets/icons/actions/compartilhar.svg'),
  'configuracoes': require('../assets/icons/actions/configuracoes.svg'),
  'editar': require('../assets/icons/actions/editar.svg'),
  'excluir': require('../assets/icons/actions/excluir.svg'),
  'fechar': require('../assets/icons/actions/fechar.svg'),
  'filtro': require('../assets/icons/actions/filtro.svg'),
  'info': require('../assets/icons/actions/info.svg'),
  'notificacao': require('../assets/icons/actions/notificacao.svg'),
  'salvar': require('../assets/icons/actions/salvar.svg'),
  'voltar': require('../assets/icons/actions/voltar.svg'),
  
  // Navigation
  'home': require('../assets/icons/navigation/home.svg'),
  'emergencia': require('../assets/icons/navigation/emergencia.svg'),
  'checklists': require('../assets/icons/navigation/checklists.svg'),
  'educacao': require('../assets/icons/navigation/educacao.svg'),
  'perfil': require('../assets/icons/navigation/perfil.svg'),
  
  // Emergencia
  'ambulancia': require('../assets/icons/emergencia/ambulancia.svg'),
  'bombeiro': require('../assets/icons/emergencia/bombeiro.svg'),
  'hospital': require('../assets/icons/emergencia/hospital.svg'),
  'kit-primeiros-socorros': require('../assets/icons/emergencia/kit-primeiros-socorros.svg'),
  'policia': require('../assets/icons/emergencia/policia.svg'),
  'telefone-emergencia': require('../assets/icons/emergencia/telefone-emergencia.svg'),
  
  // Education
  'animais-peconhentos': require('../assets/icons/education/animais-peconhentos.svg'),
  'educacao-seguranca': require('../assets/icons/education/educacao-seguranca.svg'),
  'itens-protecao': require('../assets/icons/education/itens-protecao.svg'),
  'plantas-toxicas': require('../assets/icons/education/plantas-toxicas.svg'),
  'primeiros-socorros': require('../assets/icons/education/primeiros-socorros.svg'),
  'produtos-perigosos': require('../assets/icons/education/produtos-perigosos.svg'),
  'riscos-fisicos': require('../assets/icons/education/riscos-fisicos.svg'),
  'seguranca-idade': require('../assets/icons/education/seguranca-idade.svg'),
  
  // Status
  'sucesso': require('../assets/icons/status/sucesso.svg'),
  'erro': require('../assets/icons/status/erro.svg'),
  'aviso': require('../assets/icons/status/aviso.svg'),
  'carregando': require('../assets/icons/status/carregando.svg'),
  'online': require('../assets/icons/status/online.svg'),
  'offline': require('../assets/icons/status/offline.svg'),
  'wifi-on': require('../assets/icons/status/wifi-on.svg'),
  'wifi-off': require('../assets/icons/status/wifi-off.svg'),
  'dados-moveis': require('../assets/icons/status/dados-moveis.svg'),
};

export default function CustomIcon({ name, size = 24, color, style }) {
  const iconSource = iconPaths[name];
  
  if (!iconSource) {
    console.warn(\`Ícone "\${name}" não encontrado\`);
    return null;
  }
  
  return (
    <View style={[{ width: size, height: size }, style]}>
      <Image 
        source={iconSource} 
        style={{ width: size, height: size, tintColor: color }}
        resizeMode="contain"
      />
    </View>
  );
}

export const availableIcons = Object.keys(iconPaths);
`;

const componentsDir = path.join(__dirname, 'components');
if (!fs.existsSync(componentsDir)) {
  fs.mkdirSync(componentsDir);
}

fs.writeFileSync(path.join(componentsDir, 'CustomIcon.js'), code, 'utf8');

console.log('✓ CustomIcon.js criado!');
console.log('✓ Usando Image com tintColor (mais compatível)');
console.log('\n🎉 Execute: npx expo start -c\n');
