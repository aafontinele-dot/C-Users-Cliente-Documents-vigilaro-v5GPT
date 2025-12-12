import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
} from 'react-native';

export default function ChecklistCategoriaDetail({ route, navigation }) {
  const { categoria } = route.params;

  const renderAmbiente = (ambiente, index) => (
    <TouchableOpacity
      key={index}
      style={[styles.ambienteItem, { borderLeftColor: categoria.cor }]}
      onPress={() =>
        navigation.navigate('ChecklistDetail', {
          ambiente: ambiente.nome,
        })
      }
    >
      <View style={styles.ambienteContent}>
        <Text style={styles.ambienteIcon}>{ambiente.icone}</Text>
        <Text style={styles.ambienteNome}>{ambiente.nome}</Text>
      </View>
      <Text style={styles.seta}>›</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={categoria.cor} />

      {/* Header colorido */}
      <View style={[styles.header, { backgroundColor: categoria.cor }]}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Text style={styles.headerIcon}>{categoria.icon}</Text>
          <Text style={styles.headerTitle}>{categoria.nome}</Text>
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Descrição */}
        <View style={styles.infoContainer}>
          <Text style={styles.infoText}>
            {categoria.ambientes.length} ambiente{categoria.ambientes.length !== 1 ? 's' : ''} nesta categoria
          </Text>
        </View>

        {/* Lista de Ambientes */}
        <View style={styles.listaContainer}>
          {categoria.ambientes.map((ambiente, index) => renderAmbiente(ambiente, index))}
        </View>

        <View style={styles.bottomSpace} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  header: {
    paddingTop: 16,
    paddingBottom: 20,
    paddingHorizontal: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  backButtonText: {
    fontSize: 28,
    color: '#FFFFFF',
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIcon: {
    fontSize: 32,
    marginRight: 12,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: '#FFFFFF',
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  infoContainer: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
    padding: 12,
    borderRadius: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
  },
  listaContainer: {
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  ambienteItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 16,
    marginBottom: 8,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  ambienteContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  ambienteIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  ambienteNome: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1F2937',
    flex: 1,
  },
  seta: {
    fontSize: 24,
    color: '#9CA3AF',
    marginLeft: 8,
  },
  bottomSpace: {
    height: 100,
  },
});


