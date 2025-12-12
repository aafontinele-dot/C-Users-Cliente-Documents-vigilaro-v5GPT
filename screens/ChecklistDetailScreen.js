import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CustomIcon from '../components/CustomIcon';

const ChecklistDetailScreen = ({ route, navigation }) => {
  const { roomId, roomName, roomIcon, roomColor } = route.params || {};
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadChecklistItems();
  }, []);

  const loadChecklistItems = async () => {
    try {
      if (!roomId) {
        Alert.alert('Erro', 'Ambiente não encontrado');
        navigation.goBack();
        return;
      }

      const stored = await AsyncStorage.getItem('checklistItems');
      if (stored) {
        const allItems = JSON.parse(stored);
        const roomItems = allItems[roomId] || getDefaultItems(roomId);
        setItems(roomItems);
      } else {
        const defaultItems = getDefaultItems(roomId);
        setItems(defaultItems);
      }
    } catch (error) {
      console.error('Erro ao carregar checklist:', error);
      const defaultItems = getDefaultItems(roomId);
      setItems(defaultItems);
    } finally {
      setLoading(false);
    }
  };

  const getDefaultItems = (roomId) => {
    const defaultChecklists = {
      cozinha: [
        { id: '1', text: 'Facas guardadas em local seguro', checked: false, priority: 'high' },
        { id: '2', text: 'Produtos de limpeza trancados', checked: false, priority: 'high' },
        { id: '3', text: 'Fogão com travas de segurança', checked: false, priority: 'high' },
        { id: '4', text: 'Tomadas com protetores', checked: false, priority: 'medium' },
        { id: '5', text: 'Gavetas com travas', checked: false, priority: 'medium' },
        { id: '6', text: 'Lixeira com tampa', checked: false, priority: 'low' },
        { id: '7', text: 'Objetos cortantes longe do alcance', checked: false, priority: 'high' },
        { id: '8', text: 'Cabo de panelas virados para dentro', checked: false, priority: 'high' },
        { id: '9', text: 'Extintor acessível', checked: false, priority: 'medium' },
        { id: '10', text: 'Piso seco e sem obstáculos', checked: false, priority: 'medium' },
        { id: '11', text: 'Fósforos e isqueiros guardados', checked: false, priority: 'high' },
        { id: '12', text: 'Eletrodomésticos desligados quando não usar', checked: false, priority: 'medium' },
        { id: '13', text: 'Sacos plásticos fora do alcance', checked: false, priority: 'high' },
        { id: '14', text: 'Mesa sem toalha comprida', checked: false, priority: 'low' },
        { id: '15', text: 'Cadeirão com cinto de segurança', checked: false, priority: 'high' },
      ],
      sala: [
        { id: '1', text: 'Móveis com cantos arredondados', checked: false, priority: 'medium' },
        { id: '2', text: 'TV fixada na parede', checked: false, priority: 'high' },
        { id: '3', text: 'Tomadas protegidas', checked: false, priority: 'high' },
        { id: '4', text: 'Fios organizados e seguros', checked: false, priority: 'medium' },
        { id: '5', text: 'Tapetes antiderrapantes', checked: false, priority: 'medium' },
        { id: '6', text: 'Objetos pequenos fora do alcance', checked: false, priority: 'high' },
        { id: '7', text: 'Estantes fixadas na parede', checked: false, priority: 'high' },
        { id: '8', text: 'Porta com trava de segurança', checked: false, priority: 'low' },
        { id: '9', text: 'Janelas com redes de proteção', checked: false, priority: 'high' },
        { id: '10', text: 'Mesa de centro sem pontas', checked: false, priority: 'medium' },
        { id: '11', text: 'Cortinas sem cordas longas', checked: false, priority: 'medium' },
        { id: '12', text: 'Plantas tóxicas removidas', checked: false, priority: 'high' },
      ],
      quartos: [
        { id: '1', text: 'Berço com distância correta entre grades', checked: false, priority: 'high' },
        { id: '2', text: 'Colchão firme e do tamanho certo', checked: false, priority: 'high' },
        { id: '3', text: 'Sem travesseiros ou cobertores soltos (bebês)', checked: false, priority: 'high' },
        { id: '4', text: 'Brinquedos adequados para idade', checked: false, priority: 'medium' },
        { id: '5', text: 'Janelas com proteção', checked: false, priority: 'high' },
        { id: '6', text: 'Móveis fixados na parede', checked: false, priority: 'high' },
        { id: '7', text: 'Tomadas protegidas', checked: false, priority: 'high' },
        { id: '8', text: 'Porta com abertura para fora', checked: false, priority: 'low' },
        { id: '9', text: 'Produtos de higiene fora do alcance', checked: false, priority: 'medium' },
        { id: '10', text: 'Cordas de persiana curtas', checked: false, priority: 'high' },
        { id: '11', text: 'Monitor de bebê funcionando', checked: false, priority: 'medium' },
        { id: '12', text: 'Luz noturna instalada', checked: false, priority: 'low' },
        { id: '13', text: 'Roupas de cama adequadas', checked: false, priority: 'medium' },
        { id: '14', text: 'Gavetas com travas', checked: false, priority: 'medium' },
        { id: '15', text: 'Climatização adequada', checked: false, priority: 'low' },
        { id: '16', text: 'Armários trancados', checked: false, priority: 'medium' },
        { id: '17', text: 'Tapetes fixos ou antiderrapantes', checked: false, priority: 'medium' },
        { id: '18', text: 'Brinquedos organizados', checked: false, priority: 'low' },
      ],
      banheiro: [
        { id: '1', text: 'Medicamentos trancados', checked: false, priority: 'high' },
        { id: '2', text: 'Produtos de limpeza seguros', checked: false, priority: 'high' },
        { id: '3', text: 'Temperatura da água regulada', checked: false, priority: 'high' },
        { id: '4', text: 'Tapete antiderrapante no box', checked: false, priority: 'high' },
        { id: '5', text: 'Tampa do vaso sanitário travada', checked: false, priority: 'medium' },
        { id: '6', text: 'Lâminas de barbear guardadas', checked: false, priority: 'high' },
        { id: '7', text: 'Secador longe da água', checked: false, priority: 'high' },
        { id: '8', text: 'Tomadas com proteção', checked: false, priority: 'high' },
        { id: '9', text: 'Porta destrancável por fora', checked: false, priority: 'medium' },
        { id: '10', text: 'Produtos de higiene organizados', checked: false, priority: 'low' },
        { id: '11', text: 'Banheira com suporte antiderrapante', checked: false, priority: 'high' },
        { id: '12', text: 'Chuveiro com temperatura controlável', checked: false, priority: 'high' },
        { id: '13', text: 'Baldes vazios guardados', checked: false, priority: 'high' },
        { id: '14', text: 'Espelho bem fixado', checked: false, priority: 'medium' },
      ],
      area_externa: [
        { id: '1', text: 'Piscina com cerca de proteção', checked: false, priority: 'high' },
        { id: '2', text: 'Portão com trava automática', checked: false, priority: 'high' },
        { id: '3', text: 'Ferramentas guardadas', checked: false, priority: 'high' },
        { id: '4', text: 'Plantas tóxicas removidas', checked: false, priority: 'high' },
        { id: '5', text: 'Escadas com corrimão', checked: false, priority: 'high' },
        { id: '6', text: 'Iluminação adequada', checked: false, priority: 'medium' },
        { id: '7', text: 'Lixo em local seguro', checked: false, priority: 'medium' },
        { id: '8', text: 'Playground em bom estado', checked: false, priority: 'high' },
        { id: '9', text: 'Área de churrasqueira isolada', checked: false, priority: 'high' },
        { id: '10', text: 'Produtos químicos trancados', checked: false, priority: 'high' },
      ],
      garagem: [
        { id: '1', text: 'Portão com sensor de segurança', checked: false, priority: 'high' },
        { id: '2', text: 'Ferramentas organizadas e seguras', checked: false, priority: 'high' },
        { id: '3', text: 'Produtos químicos trancados', checked: false, priority: 'high' },
        { id: '4', text: 'Escadas bem fixadas', checked: false, priority: 'medium' },
        { id: '5', text: 'Iluminação adequada', checked: false, priority: 'medium' },
        { id: '6', text: 'Piso sem óleo ou obstáculos', checked: false, priority: 'high' },
        { id: '7', text: 'Bicicletas organizadas', checked: false, priority: 'low' },
        { id: '8', text: 'Extintor acessível', checked: false, priority: 'high' },
        { id: '9', text: 'Carro sempre trancado', checked: false, priority: 'medium' },
        { id: '10', text: 'Controles remotos seguros', checked: false, priority: 'low' },
      ],
    };

    return defaultChecklists[roomId] || [];
  };

  const toggleItem = async (itemId) => {
    try {
      const updatedItems = items.map((item) =>
        item.id === itemId ? { ...item, checked: !item.checked } : item
      );
      setItems(updatedItems);

      const stored = await AsyncStorage.getItem('checklistItems');
      const allItems = stored ? JSON.parse(stored) : {};
      allItems[roomId] = updatedItems;
      await AsyncStorage.setItem('checklistItems', JSON.stringify(allItems));
    } catch (error) {
      console.error('Erro ao salvar item:', error);
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return '#DC3545';
      case 'medium':
        return '#FF9800';
      case 'low':
        return '#4CAF50';
      default:
        return '#9E9E9E';
    }
  };

  const getPriorityLabel = (priority) => {
    switch (priority) {
      case 'high':
        return 'Alta';
      case 'medium':
        return 'Média';
      case 'low':
        return 'Baixa';
      default:
        return '';
    }
  };

  const completedCount = items.filter((item) => item.checked).length;
  const totalCount = items.length;
  const percentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#8B5CF6" />
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Carregando...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#8B5CF6" />
      
      {/* Header */}
      <View style={[styles.header, { backgroundColor: roomColor || '#8B5CF6' }]}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Text style={styles.headerIcon}>{roomIcon || '🏠'}</Text>
          <Text style={styles.headerTitle}>{roomName || 'Ambiente'}</Text>
        </View>
      </View>

      {/* Progress */}
      <View style={styles.progressContainer}>
        <View style={styles.progressInfo}>
          <Text style={styles.progressText}>
            {completedCount} de {totalCount} itens verificados
          </Text>
          <Text style={styles.progressPercentage}>{percentage}%</Text>
        </View>
        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              {
                width: `${percentage}%`,
                backgroundColor: percentage === 100 ? '#4CAF50' : roomColor || '#8B5CF6',
              },
            ]}
          />
        </View>
      </View>

      {/* Checklist Items */}
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.listContainer}>
          {items.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.checklistItem,
                item.checked && styles.checklistItemChecked,
              ]}
              onPress={() => toggleItem(item.id)}
              activeOpacity={0.7}
            >
              <View style={styles.itemLeft}>
                <View
                  style={[
                    styles.checkbox,
                    item.checked && styles.checkboxChecked,
                    { borderColor: getPriorityColor(item.priority) },
                    item.checked && { backgroundColor: getPriorityColor(item.priority) },
                  ]}
                >
                  {item.checked && (
                    <Ionicons name="checkmark" size={18} color="#FFF" />
                  )}
                </View>
                <View style={styles.itemTextContainer}>
                  <Text
                    style={[
                      styles.itemText,
                      item.checked && styles.itemTextChecked,
                    ]}
                  >
                    {item.text}
                  </Text>
                  <View style={styles.priorityBadge}>
                    <View
                      style={[
                        styles.priorityDot,
                        { backgroundColor: getPriorityColor(item.priority) },
                      ]}
                    />
                    <Text style={styles.priorityText}>
                      Prioridade {getPriorityLabel(item.priority)}
                    </Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: '#666',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  backButton: {
    marginRight: 16,
    padding: 8,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  headerIcon: {
    fontSize: 28,
    marginRight: 12,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFF',
  },
  progressContainer: {
    backgroundColor: '#FFF',
    padding: 20,
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  progressInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  progressText: {
    fontSize: 15,
    color: '#666',
    fontWeight: '500',
  },
  progressPercentage: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  progressBar: {
    height: 10,
    backgroundColor: '#E0E0E0',
    borderRadius: 5,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 5,
  },
  scrollView: {
    flex: 1,
  },
  listContainer: {
    padding: 16,
  },
  checklistItem: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  checklistItemChecked: {
    opacity: 0.6,
  },
  itemLeft: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    marginTop: 2,
  },
  checkboxChecked: {
    borderWidth: 0,
  },
  itemTextContainer: {
    flex: 1,
  },
  itemText: {
    fontSize: 15,
    color: '#333',
    lineHeight: 22,
    fontWeight: '500',
  },
  itemTextChecked: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
  priorityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  priorityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  priorityText: {
    fontSize: 12,
    color: '#666',
  },
  bottomPadding: {
    height: 32,
  },
});

export default ChecklistDetailScreen;

