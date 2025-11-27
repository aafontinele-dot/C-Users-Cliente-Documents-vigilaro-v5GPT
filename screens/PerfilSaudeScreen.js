/**
 * PerfilSaudeScreen.js
 * Etapa 2 do perfil inteligente - Saúde e Rotina
 * Vigilaro Care V5
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function PerfilSaudeScreen({ navigation }) {
  const [doencas, setDoencas] = useState('');
  const [medicacao, setMedicacao] = useState('');
  const [frequenciaMedicacao, setFrequenciaMedicacao] = useState('');
  const [limitacoes, setLimitacoes] = useState('');
  const [habitos, setHabitos] = useState('');

  const salvarSaude = async () => {
    const saude = {
      doencas,
      medicacao,
      frequenciaMedicacao,
      limitacoes,
      habitos,
    };

    try {
      const perfilExistente = await AsyncStorage.getItem('perfil_usuario');
      const perfil = perfilExistente ? JSON.parse(perfilExistente) : {};
      const perfilAtualizado = { ...perfil, saude };

      await AsyncStorage.setItem('perfil_usuario', JSON.stringify(perfilAtualizado));
      Alert.alert('Informações salvas!', 'Sua rotina de saúde foi registrada.');
      navigation.replace('DashboardModernizado');
    } catch (error) {
      console.error('Erro ao salvar informações de saúde:', error);
      Alert.alert('Erro', 'Não foi possível salvar suas informações. Tente novamente.');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Sua saúde e rotina 🩺</Text>
      <Text style={styles.subtitulo}>
        Essas informações nos ajudam a lembrar horários de medicação e sugerir medidas preventivas.
      </Text>

      <Text style={styles.label}>Doenças ou condições crônicas</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: diabetes, hipertensão..."
        value={doencas}
        onChangeText={setDoencas}
        multiline
      />

      <Text style={styles.label}>Medicamentos de uso contínuo</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: Metformina, Losartana..."
        value={medicacao}
        onChangeText={setMedicacao}
        multiline
      />

      <Text style={styles.label}>Frequência de uso</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: 1 vez ao dia, 2x/dia..."
        value={frequenciaMedicacao}
        onChangeText={setFrequenciaMedicacao}
      />

      <Text style={styles.label}>Limitações físicas ou sensoriais</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: dificuldade de locomoção, visão reduzida..."
        value={limitacoes}
        onChangeText={setLimitacoes}
        multiline
      />

      <Text style={styles.label}>Hábitos gerais</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: pratica exercícios? dorme bem? fuma ou bebe?"
        value={habitos}
        onChangeText={setHabitos}
        multiline
      />

      <TouchableOpacity style={styles.botaoSalvar} onPress={salvarSaude}>
        <Text style={styles.textoBotaoSalvar}>Concluir</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#f7f7f7',
    padding: 20,
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 30,
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitulo: {
    fontSize: 16,
    color: '#555',
    marginBottom: 25,
    textAlign: 'center',
    lineHeight: 22,
  },
  label: {
    fontSize: 16,
    color: '#444',
    marginBottom: 5,
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 10,
    fontSize: 16,
  },
  botaoSalvar: {
    backgroundColor: '#007bff',
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 25,
  },
  textoBotaoSalvar: {
    fontSize: 18,
    color: '#fff',
    fontWeight: 'bold',
  },
});
