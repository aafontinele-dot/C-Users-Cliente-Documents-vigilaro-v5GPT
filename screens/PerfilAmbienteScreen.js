/**
 * PerfilAmbienteScreen.js
 * Etapa 3 do perfil inteligente - Ambiente Doméstico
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

export default function PerfilAmbienteScreen({ navigation }) {
  const [tipoMoradia, setTipoMoradia] = useState('');
  const [andares, setAndares] = useState('');
  const [temEscadas, setTemEscadas] = useState(false);
  const [temVaranda, setTemVaranda] = useState(false);
  const [temPiscina, setTemPiscina] = useState(false);
  const [temAlarmes, setTemAlarmes] = useState(false);
  const [temExtintores, setTemExtintores] = useState(false);

  const salvarAmbiente = async () => {
    if (!tipoMoradia) {
      Alert.alert('Atenção', 'Informe o tipo de moradia.');
      return;
    }

    const ambiente = {
      tipoMoradia,
      andares,
      temEscadas,
      temVaranda,
      temPiscina,
      temAlarmes,
      temExtintores,
      atualizadoEm: new Date().toISOString(),
    };

    try {
      const perfilExistente = await AsyncStorage.getItem('perfil_usuario');
      const perfil = perfilExistente ? JSON.parse(perfilExistente) : {};
      const perfilAtualizado = { ...perfil, ambiente };

      await AsyncStorage.setItem('perfil_usuario', JSON.stringify(perfilAtualizado));
      Alert.alert('Ambiente registrado!', 'As informações sobre seu lar foram salvas com sucesso.');
      navigation.replace('DashboardModernizado');
    } catch (error) {
      console.error('Erro ao salvar ambiente:', error);
      Alert.alert('Erro', 'Não foi possível salvar as informações do ambiente.');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Sobre sua moradia 🏠</Text>
      <Text style={styles.subtitulo}>
        Essas informações ajudam o Vigilaro Care a identificar riscos domésticos e sugerir medidas preventivas específicas.
      </Text>

      <Text style={styles.label}>Tipo de moradia</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: Casa, Apartamento, Sobrado..."
        value={tipoMoradia}
        onChangeText={setTipoMoradia}
      />

      <Text style={styles.label}>Número de andares</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: 1, 2..."
        value={andares}
        onChangeText={setAndares}
        keyboardType="numeric"
      />

      <Text style={styles.label}>Selecione o que existe no ambiente:</Text>

      <TouchableOpacity
        style={[styles.botaoOpcao, temEscadas && styles.opcaoSelecionada]}
        onPress={() => setTemEscadas(!temEscadas)}
      >
        <Text style={styles.textoOpcao}>Escadas</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.botaoOpcao, temVaranda && styles.opcaoSelecionada]}
        onPress={() => setTemVaranda(!temVaranda)}
      >
        <Text style={styles.textoOpcao}>Varanda</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.botaoOpcao, temPiscina && styles.opcaoSelecionada]}
        onPress={() => setTemPiscina(!temPiscina)}
      >
        <Text style={styles.textoOpcao}>Piscina</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.botaoOpcao, temAlarmes && styles.opcaoSelecionada]}
        onPress={() => setTemAlarmes(!temAlarmes)}
      >
        <Text style={styles.textoOpcao}>Alarmes ou detectores de fumaça</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.botaoOpcao, temExtintores && styles.opcaoSelecionada]}
        onPress={() => setTemExtintores(!temExtintores)}
      >
        <Text style={styles.textoOpcao}>Extintores de incêndio</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botaoSalvar} onPress={salvarAmbiente}>
        <Text style={styles.textoBotaoSalvar}>Finalizar</Text>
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
