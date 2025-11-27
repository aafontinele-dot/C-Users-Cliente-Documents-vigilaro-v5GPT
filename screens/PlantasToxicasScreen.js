import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Spacing, Shadows, BorderRadius } from '../utils/Theme';
import { plantasCiatox } from '../data/plantas_ciatox';

export default function PlantasToxicasScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [searchText, setSearchText] = useState('');

  const plantasFiltradas = plantasCiatox.filter(planta =>
    planta.nomePopular.toLowerCase().includes(searchText.toLowerCase()) ||
    planta.nomeCientifico.toLowerCase().includes(searchText.toLowerCase())
  );

  const getToxicidadeColor = (nivel) => {
    switch (nivel) {
      case 'Muito Alto': return '#D32F2F';
      case 'Alto': return '#F44336';
      case 'Médio': return '#FF9800';
      case 'Baixo': return '#4CAF50';
      default: return '#999';
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Plantas Tóxicas</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#666" />
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar planta..."
          value={searchText}
          onChangeText={setSearchText}
        />
      </View>

      {/* Info Card */}
      <View style={styles.infoCard}>
        <Ionicons name="warning" size={24} color="#F44336" />
        <Text style={styles.infoText}>
          <Text style={{ fontWeight: 'bold' }}>Atenção:</Text> Mantenha estas plantas fora do alcance de crianças e pets
        </Text>
      </View>

      {/* Lista de Plantas */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.resultadoText}>
          {plantasFiltradas.length} plantas encontradas
        </Text>

        {plantasFiltradas.map((planta) => (
          <TouchableOpacity
            key={planta.id}
            style={styles.plantaCard}
            onPress={() => navigation.navigate('PlantaDetail', { planta })}
            activeOpacity={0.7}
          >
            <View style={styles.plantaImagemBox}>
              <Text style={styles.plantaEmoji}>{planta.emoji}</Text>
            </View>

            <View style={styles.plantaInfo}>
              <Text style={styles.plantaNome}>{planta.nomePopular}</Text>
              <Text style={styles.plantaCientifico}>{planta.nomeCientifico}</Text>
              <Text style={styles.plantaSintomas} numberOfLines={2}>
                {planta.descricao}
              </Text>
              <View style={styles.toxicidadeContainer}>
                <View style={[styles.toxicidadeBadge, { backgroundColor: getToxicidadeColor(planta.nivelPerigo) + '20' }]}>
                  <View style={[styles.toxicidadeDot, { backgroundColor: getToxicidadeColor(planta.nivelPerigo) }]} />
                  <Text style={[styles.toxicidadeText, { color: getToxicidadeColor(planta.nivelPerigo) }]}>
                    Risco: {planta.nivelPerigo}
                  </Text>
                </View>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={24} color="#999" />
          </TouchableOpacity>
        ))}

        {plantasFiltradas.length === 0 && (
          <View style={styles.emptyContainer}>
            <Ionicons name="leaf-outline" size={64} color="#ccc" />
            <Text style={styles.emptyText}>Nenhuma planta encontrada</Text>
          </View>
        )}

        {/* Card de Primeiros Socorros */}
        <View style={styles.primeirosSocorrosCard}>
          <Text style={styles.psTitle}>🚨 Em caso de intoxicação:</Text>
          <Text style={styles.psItem}>1. Lave a boca com água corrente</Text>
          <Text style={styles.psItem}>2. NÃO provoque vômito</Text>
          <Text style={styles.psItem}>3. Leve a planta para identificação</Text>
          <Text style={styles.psItem}>4. Ligue: <Text style={styles.psNumero}>0800 722 6001</Text> (CIATOX)</Text>
          <Text style={styles.psItem}>5. Procure atendimento médico</Text>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 10,
  },
  backBtn: {
    marginRight: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.textPrimary,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginTop: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 12,
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    color: '#333',
  },
  infoCard: {
    flexDirection: 'row',
    backgroundColor: '#FFEBEE',
    marginHorizontal: 20,
    marginTop: 15,
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#EF5350',
  },
  infoText: {
    flex: 1,
    marginLeft: 12,
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  resultadoText: {
    fontSize: 13,
    color: '#666',
    marginBottom: 15,
  },
  plantaCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
  },
  plantaImagemBox: {
    width: 80,
    height: 80,
    borderRadius: 12,
    marginRight: 15,
    backgroundColor: '#E8F5E9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  plantaEmoji: {
    fontSize: 48,
  },
  plantaInfo: {
    flex: 1,
  },
  plantaNome: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  plantaCientifico: {
    fontSize: 12,
    fontStyle: 'italic',
    color: '#666',
    marginBottom: 6,
  },
  plantaSintomas: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
    lineHeight: 16,
  },
  toxicidadeContainer: {
    flexDirection: 'row',
  },
  toxicidadeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  toxicidadeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  toxicidadeText: {
    fontSize: 11,
    fontWeight: '600',
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 60,
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
    marginTop: 15,
  },
  primeirosSocorrosCard: {
    backgroundColor: '#FFEBEE',
    padding: 20,
    borderRadius: 12,
    marginTop: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#F44336',
  },
  psTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#C62828',
    marginBottom: 15,
  },
  psItem: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
    lineHeight: 20,
  },
  psNumero: {
    fontWeight: 'bold',
    color: '#F44336',
  },
});
