@echo off
chcp 65001 >nul
echo =========================================
echo   Instalando Sistema de Ícones Custom
echo   Vigilaro Care v4
echo =========================================
echo.

echo [1/4] Criando pasta components...
if not exist "components" mkdir components
echo ✓ Pasta components criada!
echo.

echo [2/4] Criando metro.config.js...
(
echo const { getDefaultConfig } = require('expo/metro-config'^);
echo.
echo module.exports = (^(^) =^> {
echo   const config = getDefaultConfig(__dirname^);
echo.
echo   const { transformer, resolver } = config;
echo.
echo   config.transformer = {
echo     ...transformer,
echo     babelTransformerPath: require.resolve('react-native-svg-transformer'^),
echo   };
echo.
echo   config.resolver = {
echo     ...resolver,
echo     assetExts: resolver.assetExts.filter(^(ext^) =^> ext !== 'svg'^),
echo     sourceExts: [...resolver.sourceExts, 'svg'],
echo   };
echo.
echo   return config;
echo }^)(^);
) > metro.config.js
echo ✓ metro.config.js criado!
echo.

echo [3/4] Instalando react-native-svg-transformer...
call npm install --save-dev react-native-svg-transformer
echo ✓ Dependência instalada!
echo.

echo [4/4] Criando CustomIcon.js...
echo Aguarde, criando arquivo grande...
powershell -Command "& {Set-Content -Path 'components\CustomIcon-template.js' -Value @'
import React from 'react';
import { View } from 'react-native';

// INSTRUÇÕES:
// 1. Este é um template do CustomIcon
// 2. Abra este arquivo no VS Code ou editor
// 3. Substitua pelo código completo do CustomIcon.js fornecido
// 4. Ou use o comando: node criar-custom-icon.js

export default function CustomIcon({ name, size = 24, color = '#000', style }) {
  // Template - substituir pelo código completo
  return (
    <View style={[{ width: size, height: size }, style]}>
      {/* Ícones serão importados aqui */}
    </View>
  );
}
'@}"
echo ✓ Template criado em components\CustomIcon-template.js
echo.

echo =========================================
echo   Instalação concluída! 
echo =========================================
echo.
echo PRÓXIMOS PASSOS:
echo 1. Abra components\CustomIcon-template.js no editor
echo 2. Substitua pelo código completo do CustomIcon.js
echo 3. Renomeie para CustomIcon.js
echo 4. Execute: npx expo start -c
echo.
echo Ou execute: node criar-custom-icon.js (será criado)
echo.
pause