# 📋 GUIA DE IMPLEMENTAÇÃO DOS DISCLAIMERS
## Vigilaro Care V5

---

## 🎯 OBJETIVO

Implementar disclaimers jurídicos aprimorados e em conformidade com:
- LGPD (Lei 13.709/2018)
- Código de Defesa do Consumidor
- Marco Civil da Internet
- Boas práticas de compliance digital

---

## 📁 ARQUIVOS ENVOLVIDOS

### 1. Novo arquivo de disclaimers:
```
/utils/disclaimers.js
```
(Copiar o conteúdo de DISCLAIMERS_JURIDICOS_VIGILARO_CARE_V5.js)

### 2. Tela a ser atualizada:
```
/screens/TermosCondicoesScreen.js
```

### 3. Armazenamento local:
```
AsyncStorage
```
(Para salvar aceite do usuário)

---

## 🔧 PASSO 1: CRIAR ARQUIVO DE DISCLAIMERS

### 1.1 Criar pasta utils (se não existir):
```bash
cd C:\vigilaro-v5
mkdir utils
```

### 1.2 Criar arquivo disclaimers.js:
```
C:\vigilaro-v5\utils\disclaimers.js
```

### 1.3 Copiar conteúdo do arquivo:
```
DISCLAIMERS_JURIDICOS_VIGILARO_CARE_V5.js
```

---

## 🔧 PASSO 2: ATUALIZAR TermosCondicoesScreen.js

### Código completo sugerido:

```javascript
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { 
  TERMOS_USO, 
  TERMOS_RESUMO, 
  TERMOS_METADATA 
} from '../utils/disclaimers';

export default function TermosCondicoesScreen({ navigation, route }) {
  const [aceiteTermos, setAceiteTermos] = useState(false);
  const [mostrarCompleto, setMostrarCompleto] = useState(false);
  const { onAccept } = route.params || {};

  const handleAceitar = async () => {
    if (!aceiteTermos) {
      Alert.alert(
        'Atenção',
        'Por favor, marque a caixa indicando que leu e aceita os Termos de Uso.',
        [{ text: 'OK' }]
      );
      return;
    }

    try {
      // Salvar aceite com timestamp
      const aceiteData = {
        aceito: true,
        data: new Date().toISOString(),
        versao: TERMOS_METADATA.versao,
      };
      
      await AsyncStorage.setItem(
        '@vigilaro_termos_aceite',
        JSON.stringify(aceiteData)
      );

      Alert.alert(
        'Termos Aceitos',
        'Obrigado por aceitar os Termos de Uso. Você pode consultá-los a qualquer momento nas Configurações.',
        [
          {
            text: 'OK',
            onPress: () => {
              if (onAccept) {
                onAccept();
              }
              navigation.goBack();
            },
          },
        ]
      );
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível salvar o aceite dos termos.');
    }
  };

  const toggleMostrarCompleto = () => {
    setMostrarCompleto(!mostrarCompleto);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>← Voltar</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Termos de Uso</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Conteúdo */}
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Versão e data */}
        <View style={styles.versionInfo}>
          <Text style={styles.versionText}>
            Versão {TERMOS_METADATA.versao} • {TERMOS_METADATA.dataVigencia}
          </Text>
        </View>

        {/* Alerta de emergência */}
        <View style={styles.emergencyAlert}>
          <Text style={styles.emergencyIcon}>🚨</Text>
          <View style={styles.emergencyContent}>
            <Text style={styles.emergencyTitle}>IMPORTANTE</Text>
            <Text style={styles.emergencyText}>
              Este app NÃO substitui serviços de emergência.{'\n'}
              Em caso de emergência, ligue 192 (SAMU) ou 193 (Bombeiros).
            </Text>
          </View>
        </View>

        {/* Botão para alternar versão */}
        <TouchableOpacity
          style={styles.toggleButton}
          onPress={toggleMostrarCompleto}
        >
          <Text style={styles.toggleButtonText}>
            {mostrarCompleto ? '📜 Ver Resumo' : '📄 Ver Termos Completos'}
          </Text>
        </TouchableOpacity>

        {/* Conteúdo dos termos */}
        <View style={styles.termosContainer}>
          <Text style={styles.termosText}>
            {mostrarCompleto ? TERMOS_USO : TERMOS_RESUMO}
          </Text>
        </View>

        {/* Checkbox de aceite */}
        <TouchableOpacity
          style={styles.checkboxContainer}
          onPress={() => setAceiteTermos(!aceiteTermos)}
        >
          <View style={[styles.checkbox, aceiteTermos && styles.checkboxChecked]}>
            {aceiteTermos && <Text style={styles.checkmark}>✓</Text>}
          </View>
          <Text style={styles.checkboxLabel}>
            Li e aceito os Termos de Uso e Política de Privacidade
          </Text>
        </TouchableOpacity>

        {/* Botão de aceitar */}
        <TouchableOpacity
          style={[
            styles.aceitarButton,
            !aceiteTermos && styles.aceitarButtonDisabled,
          ]}
          onPress={handleAceitar}
          disabled={!aceiteTermos}
        >
          <Text style={styles.aceitarButtonText}>
            Aceitar e Continuar
          </Text>
        </TouchableOpacity>

        {/* Contato */}
        <View style={styles.contatoContainer}>
          <Text style={styles.contatoText}>
            Dúvidas sobre os Termos?{'\n'}
            Entre em contato: contato@vigilaro.care
          </Text>
        </View>

        {/* Espaço final */}
        <View style={styles.bottomSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    elevation: 2,
  },
  backButton: {
    padding: 8,
  },
  backButtonText: {
    fontSize: 16,
    color: '#1976D2',
    fontWeight: '600',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  placeholder: {
    width: 60,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
  },
  versionInfo: {
    alignItems: 'center',
    marginBottom: 16,
  },
  versionText: {
    fontSize: 12,
    color: '#666',
    fontStyle: 'italic',
  },
  emergencyAlert: {
    flexDirection: 'row',
    backgroundColor: '#FFE5E5',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#F44336',
  },
  emergencyIcon: {
    fontSize: 32,
    marginRight: 12,
  },
  emergencyContent: {
    flex: 1,
  },
  emergencyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#D32F2F',
    marginBottom: 4,
  },
  emergencyText: {
    fontSize: 14,
    color: '#B71C1C',
    lineHeight: 20,
  },
  toggleButton: {
    backgroundColor: '#1976D2',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    marginBottom: 16,
  },
  toggleButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  termosContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    elevation: 2,
    maxHeight: 400,
  },
  termosText: {
    fontSize: 14,
    lineHeight: 22,
    color: '#333',
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    paddingHorizontal: 4,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: '#1976D2',
    borderRadius: 6,
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#1976D2',
  },
  checkmark: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  checkboxLabel: {
    flex: 1,
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
  },
  aceitarButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    elevation: 3,
    marginBottom: 20,
  },
  aceitarButtonDisabled: {
    backgroundColor: '#ccc',
    elevation: 0,
  },
  aceitarButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  contatoContainer: {
    backgroundColor: '#E3F2FD',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 20,
  },
  contatoText: {
    fontSize: 13,
    color: '#1565C0',
    textAlign: 'center',
    lineHeight: 20,
  },
  bottomSpacer: {
    height: 40,
  },
});
```

---

## 🔧 PASSO 3: ADICIONAR VERIFICAÇÃO NO App.js

### Adicionar verificação de aceite na inicialização:

```javascript
// No App.js, adicionar import
import AsyncStorage from '@react-native-async-storage/async-storage';

// Adicionar estado
const [termosAceitos, setTermosAceitos] = useState(null);

// Adicionar useEffect para verificar aceite
useEffect(() => {
  verificarAceiteTermos();
}, []);

const verificarAceiteTermos = async () => {
  try {
    const aceite = await AsyncStorage.getItem('@vigilaro_termos_aceite');
    setTermosAceitos(aceite !== null);
  } catch (error) {
    console.error('Erro ao verificar termos:', error);
    setTermosAceitos(false);
  }
};

// Adicionar condição na navegação
{termosAceitos === false && (
  // Mostrar tela de termos obrigatoriamente
)}
```

---

## 🔧 PASSO 4: ADICIONAR MENU EM CONFIGURAÇÕES

### Criar link para revisar termos:

```javascript
// Em ConfiguracoesScreen.js ou similar
<TouchableOpacity
  style={styles.menuItem}
  onPress={() => navigation.navigate('TermosCondicoes')}
>
  <Text style={styles.menuItemText}>📜 Termos de Uso</Text>
  <Text style={styles.menuItemArrow}>›</Text>
</TouchableOpacity>
```

---

## ✅ CHECKLIST DE IMPLEMENTAÇÃO

### Obrigatório:
- [ ] Criar arquivo `/utils/disclaimers.js`
- [ ] Atualizar `TermosCondicoesScreen.js`
- [ ] Adicionar verificação de aceite no `App.js`
- [ ] Testar aceite e salvamento no AsyncStorage
- [ ] Testar navegação de volta após aceite
- [ ] Adicionar link em Configurações

### Recomendado:
- [ ] Preencher campo `[CIDADE/UF]` no foro (item 9.2)
- [ ] Atualizar data de vigência
- [ ] Adicionar botão "Exportar PDF" (opcional)
- [ ] Versionar termos para futuras atualizações
- [ ] Criar sistema de notificação de mudanças
- [ ] Adicionar analytics do aceite (opcional)

### Antes de publicar:
- [ ] Revisar todos os textos (ortografia)
- [ ] Testar em dispositivos Android e iOS
- [ ] Validar com advogado (se possível)
- [ ] Testar scroll completo dos termos
- [ ] Verificar responsividade em tablets
- [ ] Testar modo escuro (se houver)

---

## 📱 FLUXO DO USUÁRIO

```
1. SplashScreen
   ↓
2. Verificar AsyncStorage
   ↓
   Termos aceitos? ─→ NÃO ─→ TermosCondicoesScreen (OBRIGATÓRIO)
   ↓                              ↓
   SIM                        Aceitar termos
   ↓                              ↓
3. HomeScreen              Salvar no AsyncStorage
                                  ↓
                              HomeScreen
```

---

## 🎨 CUSTOMIZAÇÕES VISUAIS

### Cores sugeridas:
```javascript
const COLORS = {
  primary: '#1976D2',      // Azul principal
  success: '#4CAF50',      // Verde (aceitar)
  danger: '#F44336',       // Vermelho (emergência)
  warning: '#FF9800',      // Laranja (avisos)
  background: '#f5f5f5',   // Cinza claro
  card: '#fff',            // Branco
  text: '#333',            // Cinza escuro
  textSecondary: '#666',   // Cinza médio
};
```

### Componentes destacados:
- **Alerta de emergência:** Fundo vermelho claro, ícone 🚨
- **Checkbox de aceite:** Animado, azul quando marcado
- **Botão aceitar:** Verde, desabilitado (cinza) quando não marcado
- **Versão completa/resumida:** Toggle button azul

---

## 🔒 SEGURANÇA E PRIVACIDADE

### O que o código faz:
✅ Armazena APENAS aceite local (timestamp + versão)
✅ NÃO envia dados para servidor
✅ NÃO coleta informações pessoais
✅ Conformidade com LGPD

### Dados armazenados:
```json
{
  "aceito": true,
  "data": "2025-11-06T14:30:00.000Z",
  "versao": "1.0"
}
```

---

## 📞 NÚMEROS DE EMERGÊNCIA

### Adicionar em destaque:
```
🚨 EMERGÊNCIAS:
• SAMU: 192
• Bombeiros: 193
• Polícia: 190
• CEATOX: 0800 722 6001
```

---

## 🐛 TROUBLESHOOTING

### Problema: Usuário não consegue aceitar
**Solução:** Verificar se checkbox está funcionando

### Problema: Termos não salvam
**Solução:** Verificar permissões do AsyncStorage

### Problema: Navegação quebrada
**Solução:** Verificar se route.params está correto

### Problema: Texto muito grande
**Solução:** Ajustar maxHeight no ScrollView

---

## 📊 MÉTRICAS RECOMENDADAS (OPCIONAL)

Se adicionar analytics:
- Taxa de aceite dos termos
- Tempo médio de leitura
- Quantos clicam em "Ver completo"
- Taxa de abandono na tela

---

## 🎯 PRÓXIMOS PASSOS

1. **Imediato:**
   - Implementar código acima
   - Testar funcionalidade

2. **Curto prazo:**
   - Validar juridicamente
   - Publicar versão 1.0

3. **Médio prazo:**
   - Sistema de versionamento de termos
   - Notificação de mudanças
   - Exportar PDF

4. **Longo prazo:**
   - Múltiplos idiomas
   - Acessibilidade (TalkBack)
   - Modo offline aprimorado

---

## ✅ CONFORMIDADE LEGAL

Este disclaimer cobre:

✅ **LGPD** (Lei 13.709/2018)
   - Transparência no tratamento de dados
   - Direitos do titular
   - Base legal para processamento

✅ **CDC** (Lei 8.078/1990)
   - Informação clara e precisa
   - Limitação de responsabilidade
   - Direito de arrependimento

✅ **Marco Civil** (Lei 12.965/2014)
   - Privacidade e dados pessoais
   - Transparência

✅ **Lei de Direitos Autorais** (Lei 9.610/1998)
   - Proteção do Método 3D®
   - Créditos ao autor

---

## 📄 DOCUMENTAÇÃO ADICIONAL

### Arquivos relacionados:
1. `disclaimers.js` - Termos completos
2. `TermosCondicoesScreen.js` - Interface
3. `App.js` - Verificação de aceite
4. `README_TERMOS.md` - Este guia

### Referências legais:
- LGPD: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm
- CDC: http://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm
- Marco Civil: http://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l12965.htm

---

**© 2025 Vigilaro Care**
**Implementação de disclaimers jurídicos - Nível Excelente**

---

## 💡 DICAS FINAIS

1. **Sempre mantenha backup** antes de modificar
2. **Teste em dispositivo real** (não apenas emulador)
3. **Peça feedback** de usuários beta
4. **Documente mudanças** nos termos
5. **Revise anualmente** ou quando houver mudanças legais

**Status:** ✅ Pronto para implementação
**Nível de complexidade:** Médio
**Tempo estimado:** 2-4 horas
