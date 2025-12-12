import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { riscosFisicos } from '../data/riscos_fisicos';

export default function RiscosFisicosScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const renderItem = ({ item }) => {
    const isExpanded = expandedId === item.id;

    return (
      <TouchableOpacity
        style={[styles.card, isExpanded && styles.cardExpanded]}
        onPress={() => toggleExpand(item.id)}
        activeOpacity={0.9}
      >
        <View style={styles.cardHeader}>
          <View style={[styles.iconBox, { backgroundColor: isExpanded ? '#FEF3C7' : '#FFFBEB' }]}>
            <Text style={{ fontSize: 32 }}>{item.emoji}</Text>
          </View>
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>{item.nome}</Text>
            <Text style={styles.cardRisk}>Risco: {item.risco}</Text>
          </View>
          <View style={[styles.chevronBox, isExpanded && { backgroundColor: Colors.warning }]}>
            <Ionicons
              name={isExpanded ? "chevron-up" : "chevron-down"}
              size={20}
              color={isExpanded ? "#FFF" : Colors.textTertiary}
            />
          </View>
        </View>

        {isExpanded && (
          <View style={styles.cardBody}>
            <Text style={styles.description}>{item.descricao}</Text>

            {/* PREVENÇÃO */}
            <View style={styles.sectionContainer}>
              <View style={styles.sectionHeader}>
                <Ionicons name="shield-checkmark" size={20} color={Colors.success} />
                <Text style={[styles.sectionLabel, { color: Colors.success }]}>COMO PREVENIR</Text>
              </View>
              {item.prevencao.map((tip, index) => (
                <View key={index} style={styles.stepRow}>
                  <Ionicons name="checkmark-circle-outline" size={18} color={Colors.success} style={{ marginTop: 2 }} />
                  <Text style={styles.stepText}>{tip}</Text>
                </View>
              ))}
            </View>

            {/* PRIMEIROS SOCORROS */}
            <View style={styles.alertBox}>
              <View style={styles.alertHeader}>
                <Ionicons name="medkit" size={20} color="#FFF" />
                <Text style={styles.alertTitle}>EM CASO DE ACIDENTE</Text>
              </View>
              <Text style={styles.alertText}>{item.primeirosSocorros}</Text>
            </View>
          </View>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#F59E0B', '#D97706']}
        style={[styles.header, { paddingTop: insets.top + 10 }]}
      >
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Riscos Físicos</Text>
        <Text style={styles.headerSubtitle}>Eletricidade, Fogo e Acidentes</Text>
      </LinearGradient>

      <FlatList
        data={riscosFisicos}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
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
  card: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xl,
    marginBottom: Spacing.md,
    ...Shadows.sm,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  cardExpanded: {
    borderColor: Colors.warning + '40',
    ...Shadows.md,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
  },
  iconBox: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: Typography.sizes.lg,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  cardRisk: {
    fontSize: Typography.sizes.sm,
    color: '#D97706',
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  chevronBox: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardBody: {
    padding: Spacing.lg,
    paddingTop: 0,
    backgroundColor: Colors.surface,
  },
  description: {
    fontSize: 15,
    color: Colors.textSecondary,
    marginBottom: Spacing.md,
    lineHeight: 22,
    fontStyle: 'italic',
  },
  sectionContainer: {
    marginTop: Spacing.sm,
    backgroundColor: Colors.background,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 8,
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  stepText: {
    fontSize: 15,
    color: Colors.textPrimary,
    marginLeft: 8,
    flex: 1,
    lineHeight: 22,
  },
  alertBox: {
    backgroundColor: '#DC2626',
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginTop: Spacing.sm,
  },
  alertHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  alertTitle: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  alertText: {
    color: '#FFF',
    fontSize: 14,
    lineHeight: 20,
  },
});

