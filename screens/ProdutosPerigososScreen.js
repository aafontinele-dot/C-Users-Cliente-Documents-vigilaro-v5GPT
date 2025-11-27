import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput, Linking } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { produtosPerigosos } from '../data/produtos_perigosos';

export default function ProdutosPerigososScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState('');

  const filteredData = produtosPerigosos.filter(item =>
    item.nome.toLowerCase().includes(search.toLowerCase()) ||
    item.categoria.toLowerCase().includes(search.toLowerCase())
  );

  const handleCallEmergency = () => {
    Linking.openURL('tel:08007226001');
  };

  const renderHeader = () => (
    <View style={styles.listHeader}>
      {/* Emergency Card */}
      <View style={styles.emergencyCard}>
        <View style={styles.emergencyInfo}>
          <Ionicons name="warning" size={32} color="#FFF" />
          <View style={{ marginLeft: 12, flex: 1 }}>
            <Text style={styles.emergencyTitle}>Intoxicação?</Text>
            <Text style={styles.emergencyText}>Ligue para o CIATOX</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.callButton} onPress={handleCallEmergency}>
          <Text style={styles.callButtonText}>0800 722 6001</Text>
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color={Colors.textSecondary} style={{ marginRight: 8 }} />
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar produto (ex: Água Sanitária)"
          value={search}
          onChangeText={setSearch}
        />
      </View>
    </View>
  );

  const getDangerColor = (level) => {
    switch (level) {
      case 'Extremo': return '#DC2626'; // Red 600
      case 'Muito Alto': return '#EA580C'; // Orange 600
      case 'Alto': return '#D97706'; // Amber 600
      default: return '#059669'; // Emerald 600
    }
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('ProdutoDetail', { produto: item })}
      activeOpacity={0.9}
    >
      <View style={styles.iconBox}>
        <Text style={{ fontSize: 24 }}>{item.emoji}</Text>
      </View>
      <View style={styles.cardContent}>
        <View style={styles.cardHeaderRow}>
          <Text style={styles.cardTitle}>{item.nome}</Text>
          <View style={[styles.badge, { backgroundColor: getDangerColor(item.nivelPerigo) + '20' }]}>
            <Text style={[styles.badgeText, { color: getDangerColor(item.nivelPerigo) }]}>{item.nivelPerigo}</Text>
          </View>
        </View>
        <Text style={styles.cardCategory}>{item.categoria}</Text>
        <Text style={styles.cardDesc} numberOfLines={2}>{item.descricao}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={Colors.textTertiary} />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#F97316', '#EA580C']}
        style={[styles.header, { paddingTop: insets.top + 10 }]}
      >
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Produtos Perigosos</Text>
        <Text style={styles.headerSubtitle}>Guia de Prevenção e Riscos</Text>
      </LinearGradient>

      <FlatList
        data={filteredData}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    ...Shadows.md,
  },
  backBtn: {
    marginBottom: Spacing.md,
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
  },
  listContent: {
    padding: Spacing.lg,
  },
  listHeader: {
    marginBottom: Spacing.md,
  },
  emergencyCard: {
    backgroundColor: '#DC2626',
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.lg,
    ...Shadows.md,
  },
  emergencyInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  emergencyTitle: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  emergencyText: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 12,
  },
  callButton: {
    backgroundColor: '#FFF',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  callButtonText: {
    color: '#DC2626',
    fontWeight: 'bold',
    fontSize: 14,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.md,
    height: 48,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: Colors.textPrimary,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.md,
    ...Shadows.sm,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  cardContent: {
    flex: 1,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    flex: 1,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    marginLeft: 8,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  cardCategory: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 4,
    fontWeight: '500',
  },
  cardDesc: {
    fontSize: 12,
    color: Colors.textTertiary,
    lineHeight: 16,
  },
});