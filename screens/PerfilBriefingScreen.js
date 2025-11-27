/**
 * PerfilBriefingScreen.js
 * Tela inicial de criação de perfil inteligente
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
  StatusBar,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function PerfilBriefingScreen({ navigation }) {
  const [nome, setNome] = useState('');
  const [idade, setIdade] = useState('');
  const [genero, setGenero] = useState('');
  const [temCriancas, setTemCriancas] = useState(false);
  const [temIdosos, setTemIdosos] = useState(false);
  const [temPets, setTemPets] = useState(false);

  const salvarPerfil = async () => {
    if (!nome || !idade || !genero) {
      Alert.alert('Campos obrigatórios', 'Por favor, preencha todas as informações básicas.');
      return;
    }

    const perfil = {
      nome,
      idade,
      genero,
      temCriancas,
      temIdosos,
      temPets,
      criadoEm: new Date().toISOString(),
    };

    try {
      await AsyncStorage.setItem('perfil_usuario', JSON.stringify(perfil));
      Alert.alert('Perfil salvo!', 'Suas preferências iniciais foram registradas.');
      navigation.replace('DashboardModernizado');
    } catch (error) {
      console.error('Erro ao salvar perfil:', error);
      Alert.alert('Erro', 'Não foi possível salvar seu perfil. Tente novamente.');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f7f7f7" />
      <Text style={styles.titulo}>Vamos te conhecer melhor 🧡</Text>
      <Text style={styles.subtitulo}>
        Suas respostas ajudam o Vigilaro Care a personalizar recomendações de segurança e saúde no lar.
      </Text>

      <Text style={styles.label}>Nome</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite seu nome"
        value={nome}
        onChangeText={setNome}
      />

      <Text style={styles.label}>Idade</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: 35"
        value={idade}
        onChangeText={setIdade}
        keyboardType="numeric"
      />

      <Text style={styles.label}>Gênero</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: Feminino, Masculino, Outro"
        value={genero}
        onChangeText={setGenero}
      />

      <Text style={styles.label}>Quem vive com você?</Text>

      <TouchableOpacity
        style={[styles.botaoOpcao, temCriancas && styles.opcaoSelecionada]}
        onPress={() => setTemCriancas(!temCriancas)}
      >
        <Text style={styles.textoOpcao}>Crianças</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.botaoOpcao, temIdosos && styles.opcaoSelecionada]}
        onPress={() => setTemIdosos(!temIdosos)}
      >
        <Text style={styles.textoOpcao}>Idosos</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.botaoOpcao, temPets && styles.opcaoSelecionada]}
        onPress={() => setTemPets(!temPets)}
      >
        <Text style={styles.textoOpcao}>Pets</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botaoSalvar} onPress={salvarPerfil}>
        <Text style={styles.textoBotaoSalvar}>Continuar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#f7f7f7',
    padding: 20,
    justifyContent: 'flex-start',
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
  botaoOpcao: {
    borderWidth: 1,
    borderColor: '#bbb',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 20,
    marginVertical: 6,
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  opcaoSelecionada: {
    backgroundColor: '#d1e7ff',
    borderColor: '#007bff',
  },
  textoOpcao: {
    fontSize: 16,
    color: '#333',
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
