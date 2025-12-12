import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  SafeAreaView,
  Linking,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTheme } from '../utils/ThemeContext';
import CustomIcon from '../components/CustomIcon';

export default function ContatosEmergenciaScreen({ navigation }) {
  const { theme } = useTheme();
  const [contatos, setContatos] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [editando, setEditando] = useState(null);
  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');
  const [tipo, setTipo] = useState('Familiar');

  const TIPOS = ['Familiar', 'Médico', 'Vizinho', 'Amigo', 'Outro'];

  useEffect(() => {
    carregarContatos();
  }, []);

  const carregarContatos = async () => {
    try {
      const dados = await AsyncStorage.getItem('contatos_emergencia');
      if (dados) {
        setContatos(JSON.parse(dados));
      }
    } catch (error) {
      console.log('Erro ao carregar contatos:', error);
    }
  };

  const salvarContatos = async (novosContatos) => {
    try {
      await AsyncStorage.setItem('contatos_emergencia', JSON.stringify(novosContatos));
      setContatos(novosContatos);
    } catch (error) {
      console.log('Erro ao salvar contatos:', error);
    }
  };

  const adicionarContato = () => {
    if (!nome.trim()) {
      Alert.alert('Erro', 'Por favor, informe o nome.');
      return;
    }

    if (!telefone.trim()) {
      Alert.alert('Erro', 'Por favor, informe o telefone.');
      return;
    }

    const novoContato = {
      id: editando?.id || Date.now().toString(),
      nome: nome.trim(),
      telefone: telefone.trim(),
      tipo,
      dataCriacao: editando?.dataCriacao || new Date().toISOString(),
    };

    let novosContatos;
    if (editando) {
      novosContatos = contatos.map((c) => (c.id === editando.id ? novoContato : c));
    } else {
      novosContatos = [...contatos, novoContato];
    }

    salvarContatos(novosContatos);
    limparFormulario();
  };

  const editarContato = (contato) => {
    setEditando(contato);
    setNome(contato.nome);
    setTelefone(contato.telefone);
    setTipo(contato.tipo);
    setModalVisible(true);
  };

  const excluirContato = (id) => {
    Alert.alert(
      'Excluir Contato',
      'Tem certeza que deseja excluir este contato?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: () => {
            const novosContatos = contatos.filter((c) => c.id !== id);
            salvarContatos(novosContatos);
          },
        },
      ]
    );
  };

  const limparFormulario = () => {
    setNome('');
    setTelefone('');
    setTipo('Familiar');
    setEditando(null);
    setModalVisible(false);
  };

  const ligarContato = (telefone) => {
    Linking.openURL(`tel:${telefone}`);
  };

  const getTipoColor = (tipo) => {
    switch (tipo) {
      case 'Familiar':
        return '#2196F3';
      case 'Médico':
        return '#4CAF50';
      case 'Vizinho':
        return '#FF9800';
      case 'Amigo':
        return '#9C27B0';
      default:
        return '#757575';
    }
  };

  const getTipoEmoji = (tipo) => {
    switch (tipo) {
      case 'Familiar':
        return '👨‍👩‍👧‍👦';
      case 'Médico':
        return '👨‍⚕️';
      case 'Vizinho':
        return '🏘️';
      case 'Amigo':
        return '👥';
      default:
        return '📞';
    }
  };

  const styles = getStyles(theme);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>👥 Contatos de Emergência</Text>
          <Text style={styles.headerSubtitle}>
            Adicione contatos importantes da sua rede de apoio
          </Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>💡 Para que serve?</Text>
          <Text style={styles.infoText}>
            Tenha sempre à mão os contatos de pessoas importantes: médicos de confiança, 
            familiares próximos, vizinhos que podem ajudar em emergências.
          </Text>
        </View>

        {modalVisible && (
          <View style={styles.formCard}>
            <Text style={styles.formTitle}>
              {editando ? '✏️ Editar Contato' : '➕ Novo Contato'}
            </Text>

            <View style={styles.field}>
              <Text style={styles.label}>Nome *</Text>
              <TextInput
                style={styles.input}
                placeholder="Ex: Dr. João Silva"
                placeholderTextColor={theme.subText}
                value={nome}
                onChangeText={setNome}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Telefone *</Text>
              <TextInput
                style={styles.input}
                placeholder="Ex: (41) 99999-9999"
                placeholderTextColor={theme.subText}
                value={telefone}
                onChangeText={setTelefone}
                keyboardType="phone-pad"
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Tipo *</Text>
              <View style={styles.tiposContainer}>
                {TIPOS.map((t) => (
                  <TouchableOpacity
                    key={t}
                    style={[
                      styles.tipoButton,
                      tipo === t && { backgroundColor: getTipoColor(t) },
                    ]}
                    onPress={() => setTipo(t)}
                  >
                    <Text
                      style={[
                        styles.tipoButtonText,
                        tipo === t && { color: '#FFFFFF' },
                      ]}
                    >
                      {getTipoEmoji(t)} {t}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.formButtons}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={limparFormulario}
              >
                <Text style={styles.cancelButtonText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.saveButton}
                onPress={adicionarContato}
              >
                <Text style={styles.saveButtonText}>
                  {editando ? 'Atualizar' : 'Salvar'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        <View style={styles.content}>
          {!modalVisible && (
            <TouchableOpacity
              style={styles.addButton}
              onPress={() => setModalVisible(true)}
            >
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <CustomIcon name="adicionar" size={20} />
                <Text style={styles.addButtonText}> Adicionar Contato</Text>
              </View>
            </TouchableOpacity>
          )}

          {contatos.length > 0 ? (
            <>
              <Text style={styles.sectionTitle}>
                📋 Meus Contatos ({contatos.length})
              </Text>
              {contatos.map((contato) => (
                <View
                  key={contato.id}
                  style={[
                    styles.contatoCard,
                    { borderLeftColor: getTipoColor(contato.tipo) },
                  ]}
                >
                  <TouchableOpacity
                    style={styles.contatoInfo}
                    onPress={() => ligarContato(contato.telefone)}
                  >
                    <Text style={styles.contatoEmoji}>
                      {getTipoEmoji(contato.tipo)}
                    </Text>
                    <View style={styles.contatoTextos}>
                      <Text style={styles.contatoNome}>{contato.nome}</Text>
                      <Text style={styles.contatoTelefone}>{contato.telefone}</Text>
                      <View
                        style={[
                          styles.contatoBadge,
                          { backgroundColor: getTipoColor(contato.tipo) },
                        ]}
                      >
                        <Text style={styles.contatoBadgeText}>{contato.tipo}</Text>
                      </View>
                    </View>
                    <CustomIcon name="telefone-emergencia" size={48} color="#E91E63" />
                  </TouchableOpacity>
                  <View style={styles.contatoActions}>
                    <TouchableOpacity
                      style={styles.actionButton}
                      onPress={() => editarContato(contato)}
                    >
                      <CustomIcon name="editar" size={48} color="Colors.primary" />
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[styles.actionButton, styles.deleteButton]}
                      onPress={() => excluirContato(contato.id)}
                    >
                      <CustomIcon name="excluir" size={48} color="#F44336" />
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
            </>
          ) : (
            !modalVisible && (
              <View style={styles.emptyState}>
                <CustomIcon name="home" size={48} color="Colors.primary" />
                <Text style={styles.emptyStateTitle}>
                  Nenhum contato cadastrado
                </Text>
                <Text style={styles.emptyStateText}>
                  Adicione contatos importantes para ter acesso rápido em emergências.
                </Text>
              </View>
            )
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const getStyles = (theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
    },
    scrollView: {
      flex: 1,
    },
    header: {
      backgroundColor: '#F44336',
      padding: 20,
      paddingTop: 10,
    },
    headerTitle: {
      fontSize: 28,
      fontWeight: 'bold',
      color: '#FFFFFF',
      marginBottom: 8,
    },
    headerSubtitle: {
      fontSize: 16,
      color: '#FFFFFF',
      opacity: 0.9,
    },
    infoCard: {
      margin: 16,
      padding: 16,
      backgroundColor: '#FFEBEE',
      borderRadius: 12,
      borderLeftWidth: 4,
      borderLeftColor: '#F44336',
    },
    infoTitle: {
      fontSize: 16,
      fontWeight: 'bold',
      color: '#C62828',
      marginBottom: 8,
    },
    infoText: {
      fontSize: 14,
      color: '#C62828',
      lineHeight: 20,
    },
    formCard: {
      margin: 16,
      padding: 16,
      backgroundColor: theme.card,
      borderRadius: 12,
      elevation: 4,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.2,
      shadowRadius: 4,
    },
    formTitle: {
      fontSize: 20,
      fontWeight: 'bold',
      color: theme.text,
      marginBottom: 16,
    },
    field: {
      marginBottom: 16,
    },
    label: {
      fontSize: 14,
      fontWeight: 'bold',
      color: theme.text,
      marginBottom: 8,
    },
    input: {
      backgroundColor: theme.background,
      borderRadius: 8,
      padding: 12,
      fontSize: 16,
      color: theme.text,
      borderWidth: 1,
      borderColor: theme.border,
    },
    tiposContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
    },
    tipoButton: {
      paddingHorizontal: 12,
      paddingVertical: 8,
      borderRadius: 20,
      backgroundColor: theme.background,
      borderWidth: 1,
      borderColor: theme.border,
    },
    tipoButtonText: {
      fontSize: 14,
      color: theme.text,
      fontWeight: '600',
    },
    formButtons: {
      flexDirection: 'row',
      gap: 12,
      marginTop: 8,
    },
    cancelButton: {
      flex: 1,
      backgroundColor: '#757575',
      padding: 14,
      borderRadius: 8,
      alignItems: 'center',
    },
    cancelButtonText: {
      color: '#FFFFFF',
      fontSize: 16,
      fontWeight: 'bold',
    },
    saveButton: {
      flex: 1,
      backgroundColor: '#F44336',
      padding: 14,
      borderRadius: 8,
      alignItems: 'center',
    },
    saveButtonText: {
      color: '#FFFFFF',
      fontSize: 16,
      fontWeight: 'bold',
    },
    content: {
      padding: 16,
    },
    addButton: {
      backgroundColor: '#F44336',
      padding: 16,
      borderRadius: 12,
      alignItems: 'center',
      marginBottom: 24,
    },
    addButtonText: {
      color: '#FFFFFF',
      fontSize: 16,
      fontWeight: 'bold',
    },
    sectionTitle: {
      fontSize: 20,
      fontWeight: 'bold',
      color: theme.text,
      marginBottom: 16,
    },
    contatoCard: {
      backgroundColor: theme.card,
      borderRadius: 12,
      padding: 16,
      marginBottom: 12,
      borderLeftWidth: 4,
      elevation: 2,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    contatoInfo: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 12,
    },
    contatoEmoji: {
      fontSize: 40,
      marginRight: 12,
    },
    contatoTextos: {
      flex: 1,
    },
    contatoNome: {
      fontSize: 16,
      fontWeight: 'bold',
      color: theme.text,
      marginBottom: 4,
    },
    contatoTelefone: {
      fontSize: 16,
      color: '#2196F3',
      fontWeight: '600',
      marginBottom: 6,
    },
    contatoBadge: {
      alignSelf: 'flex-start',
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 12,
    },
    contatoBadgeText: {
      color: '#FFFFFF',
      fontSize: 11,
      fontWeight: 'bold',
    },
    phoneIcon: {
      fontSize: 24,
    },
    contatoActions: {
      flexDirection: 'row',
      gap: 8,
    },
    actionButton: {
      flex: 1,
      backgroundColor: '#E3F2FD',
      padding: 12,
      borderRadius: 8,
      alignItems: 'center',
    },
    deleteButton: {
      backgroundColor: '#FFEBEE',
    },
    actionButtonText: {
      fontSize: 18,
    },
    emptyState: {
      alignItems: 'center',
      padding: 32,
      marginTop: 32,
    },
    emptyStateEmoji: {
      fontSize: 64,
      marginBottom: 16,
    },
    emptyStateTitle: {
      fontSize: 20,
      fontWeight: 'bold',
      color: theme.text,
      marginBottom: 8,
      textAlign: 'center',
    },
    emptyStateText: {
      fontSize: 16,
      color: theme.subText,
      textAlign: 'center',
      lineHeight: 24,
    },
  });

