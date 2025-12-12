import React, { useState } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  StyleSheet, 
  TouchableOpacity, 
  TextInput,
  Share,
  Alert
} from 'react-native';
import { useTheme } from '../utils/ThemeContext';
import CustomIcon from '../components/CustomIcon';

export default function CompartilharAlertaScreen() {
  const { theme } = useTheme();
  const [selectedType, setSelectedType] = useState('perigo');
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [localizacao, setLocalizacao] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const alertTypes = [
    { id: 'perigo', name: 'Perigo', icon: '⚠️', color: '#F44336' },
    { id: 'urgente', name: 'Urgente', icon: '🚨', color: '#FF5722' },
    { id: 'informacao', name: 'Informação', icon: 'ℹ️', color: '#2196F3' },
    { id: 'cuidado', name: 'Cuidado', icon: '⚡', color: '#FF9800' },
  ];

  const shareAlert = async () => {
    if (!titulo.trim() || !descricao.trim()) {
      Alert.alert('Atenção', 'Preencha pelo menos o título e descrição do alerta');
      return;
    }

    const selectedTypeInfo = alertTypes.find(t => t.id === selectedType);
    
    const message = `
🚨 ALERTA VIGILARO CARE ${selectedTypeInfo.icon}

${selectedTypeInfo.name.toUpperCase()}: ${titulo}

📝 Descrição:
${descricao}

${localizacao ? `📍 Localização: ${localizacao}` : ''}

⚠️ Compartilhado via Vigilaro Care - App de Segurança Doméstica
    `.trim();

    try {
      await Share.share({
        message: message,
        title: `Alerta: ${titulo}`,
      });
      
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        setTitulo('');
        setDescricao('');
        setLocalizacao('');
      }, 2000);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível compartilhar o alerta');
    }
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerIcon}>📢</Text>
        <Text style={styles.headerTitle}>COMPARTILHAR ALERTA</Text>
        <Text style={styles.headerSubtitle}>
          Avise familiares e amigos sobre perigos ou situações importantes
        </Text>
      </View>

      {/* Tipo de Alerta */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          Tipo de Alerta
        </Text>
        
        <View style={styles.typeContainer}>
          {alertTypes.map((type) => (
            <TouchableOpacity
              key={type.id}
              style={[
                styles.typeButton,
                selectedType === type.id && { 
                  backgroundColor: type.color,
                  borderColor: type.color 
                }
              ]}
              onPress={() => setSelectedType(type.id)}
              activeOpacity={0.7}
            >
              <Text style={styles.typeIcon}>{type.icon}</Text>
              <Text style={[
                styles.typeName,
                selectedType === type.id && styles.typeNameSelected
              ]}>
                {type.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Formulário */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          Informações do Alerta
        </Text>

        {/* Título */}
        <View style={styles.inputContainer}>
          <Text style={[styles.label, { color: theme.text }]}>
            Título do Alerta *
          </Text>
          <TextInput
            style={[styles.input, { 
              backgroundColor: theme.cardBackground,
              color: theme.text,
              borderColor: theme.border || '#ddd'
            }]}
            placeholder="Ex: Produto perigoso encontrado"
            placeholderTextColor={theme.textSecondary}
            value={titulo}
            onChangeText={setTitulo}
            maxLength={50}
          />
          <Text style={styles.charCount}>{titulo.length}/50</Text>
        </View>

        {/* Descrição */}
        <View style={styles.inputContainer}>
          <Text style={[styles.label, { color: theme.text }]}>
            Descrição *
          </Text>
          <TextInput
            style={[styles.textArea, { 
              backgroundColor: theme.cardBackground,
              color: theme.text,
              borderColor: theme.border || '#ddd'
            }]}
            placeholder="Descreva a situação, perigo ou informação importante..."
            placeholderTextColor={theme.textSecondary}
            value={descricao}
            onChangeText={setDescricao}
            multiline
            numberOfLines={4}
            maxLength={300}
          />
          <Text style={styles.charCount}>{descricao.length}/300</Text>
        </View>

        {/* Localização */}
        <View style={styles.inputContainer}>
          <Text style={[styles.label, { color: theme.text }]}>
            Localização (Opcional)
          </Text>
          <TextInput
            style={[styles.input, { 
              backgroundColor: theme.cardBackground,
              color: theme.text,
              borderColor: theme.border || '#ddd'
            }]}
            placeholder="Ex: Parque Municipal, Rua X..."
            placeholderTextColor={theme.textSecondary}
            value={localizacao}
            onChangeText={setLocalizacao}
            maxLength={100}
          />
        </View>
      </View>

      {/* Dicas */}
      <View style={styles.tipsCard}>
        <Text style={styles.tipsTitle}>💡 Dicas para um bom alerta:</Text>
        <Text style={styles.tipText}>• Seja claro e objetivo</Text>
        <Text style={styles.tipText}>• Inclua detalhes importantes</Text>
        <Text style={styles.tipText}>• Especifique a localização se relevante</Text>
        <Text style={styles.tipText}>• Use o tipo correto de alerta</Text>
      </View>

      {/* Botão Compartilhar */}
      <TouchableOpacity
        style={[
          styles.shareButton,
          (!titulo.trim() || !descricao.trim()) && styles.shareButtonDisabled
        ]}
        onPress={shareAlert}
        disabled={!titulo.trim() || !descricao.trim()}
        activeOpacity={0.8}
      >
        <CustomIcon name="compartilhar" size={48} color="Colors.primary" />
        <Text style={styles.shareButtonText}>COMPARTILHAR ALERTA</Text>
      </TouchableOpacity>

      {/* Mensagem de Sucesso */}
      {showSuccess && (
        <View style={styles.successMessage}>
          <CustomIcon name="check" size={48} color="Colors.success" />
          <Text style={styles.successText}>Alerta compartilhado com sucesso!</Text>
        </View>
      )}

      {/* Aviso de Responsabilidade */}
      <View style={styles.disclaimerCard}>
        <Text style={styles.disclaimerTitle}>⚖️ Importante:</Text>
        <Text style={styles.disclaimerText}>
          Compartilhe apenas informações verdadeiras e relevantes. 
          O uso indevido pode gerar pânico desnecessário.
        </Text>
      </View>

      {/* Exemplos */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          📝 Exemplos de Alertas
        </Text>

        <View style={styles.exampleCard}>
          <View style={styles.exampleHeader}>
            <CustomIcon name="alerta" size={48} color="#FF9800" />
            <Text style={styles.exampleType}>PERIGO</Text>
          </View>
          <Text style={styles.exampleTitle}>
            Produto de limpeza perigoso
          </Text>
          <Text style={styles.exampleDescription}>
            Encontrei produto de limpeza sem tampa em área acessível às crianças. 
            Risco de intoxicação. Local: área de serviço.
          </Text>
        </View>

        <View style={styles.exampleCard}>
          <View style={styles.exampleHeader}>
            <CustomIcon name="info" size={48} color="Colors.primary" />
            <Text style={styles.exampleType}>INFORMAÇÃO</Text>
          </View>
          <Text style={styles.exampleTitle}>
            Novo número de emergência
          </Text>
          <Text style={styles.exampleDescription}>
            Centro de Saúde da região agora tem atendimento 24h. 
            Novo telefone: (00) 1234-5678.
          </Text>
        </View>
      </View>

      <View style={styles.footer} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    backgroundColor: '#4CAF50', // Verde
    padding: 20,
    alignItems: 'center',
  },
  headerIcon: {
    fontSize: 48,
    marginBottom: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF', // Branco em fundo verde - CONTRASTE CORRETO
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#FFFFFF', // Branco em fundo verde - CONTRASTE CORRETO
    textAlign: 'center',
    lineHeight: 20,
  },
  section: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  typeContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  typeButton: {
    flex: 1,
    minWidth: '45%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#ddd',
    backgroundColor: '#F5F5F5',
  },
  typeIcon: {
    fontSize: 24,
    marginRight: 8,
  },
  typeName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333', // Texto escuro em fundo claro - CONTRASTE CORRETO
  },
  typeNameSelected: {
    color: '#FFFFFF', // Branco quando selecionado - CONTRASTE CORRETO
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  textArea: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  charCount: {
    fontSize: 12,
    color: '#999',
    textAlign: 'right',
    marginTop: 4,
  },
  tipsCard: {
    backgroundColor: '#E3F2FD', // Azul claro
    margin: 16,
    marginTop: 0,
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0D47A1', // Azul escuro - CONTRASTE CORRETO
    marginBottom: 8,
  },
  tipText: {
    fontSize: 14,
    color: '#1565C0', // Azul médio - CONTRASTE CORRETO
    marginBottom: 4,
    lineHeight: 20,
  },
  shareButton: {
    backgroundColor: '#4CAF50',
    margin: 16,
    marginTop: 0,
    padding: 16,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  shareButtonDisabled: {
    backgroundColor: '#ccc',
    elevation: 0,
  },
  shareButtonIcon: {
    fontSize: 24,
    marginRight: 8,
  },
  shareButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF', // Branco em fundo verde - CONTRASTE CORRETO
  },
  successMessage: {
    backgroundColor: '#4CAF50',
    margin: 16,
    marginTop: 0,
    padding: 16,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  successIcon: {
    fontSize: 24,
    marginRight: 8,
  },
  successText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF', // Branco em fundo verde - CONTRASTE CORRETO
  },
  disclaimerCard: {
    backgroundColor: '#FFF3E0', // Laranja claro
    margin: 16,
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#FF9800',
  },
  disclaimerTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#E65100', // Laranja escuro - CONTRASTE CORRETO
    marginBottom: 8,
  },
  disclaimerText: {
    fontSize: 13,
    color: '#4E342E', // Marrom escuro - CONTRASTE CORRETO
    lineHeight: 18,
  },
  exampleCard: {
    backgroundColor: '#F5F5F5',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#999',
  },
  exampleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  exampleIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  exampleType: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#666', // Cinza médio - CONTRASTE CORRETO
  },
  exampleTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333', // Texto escuro - CONTRASTE CORRETO
    marginBottom: 8,
  },
  exampleDescription: {
    fontSize: 14,
    color: '#666', // Cinza médio - CONTRASTE CORRETO
    lineHeight: 20,
  },
  footer: {
    height: 32,
  },
});


