import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { useTheme } from '../utils/ThemeContext';
import CustomIcon from '../components/CustomIcon';

export default function DispositivoDetailScreen({ route, navigation }) {
  const { dispositivo } = route.params;
  const { theme } = useTheme();
  const styles = getStyles(theme);

  const getNivelColor = (nivel) => {
    switch (nivel) {
      case 'Essencial':
        return '#D32F2F';
      case 'Recomendado':
        return '#FF9800';
      case 'Opcional':
        return '#4CAF50';
      default:
        return '#757575';
    }
  };

  const renderSection = (title, icon, items) => {
    if (!items || items.length === 0) return null;

    return (
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{icon} {title}</Text>
        {items.map((item, index) => (
          <View key={index} style={styles.itemContainer}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.itemText}>{item}</Text>
          </View>
        ))}
      </View>
    );
  };

  const renderInfoBox = (title, content) => {
    if (!content) return null;

    return (
      <View style={styles.infoBox}>
        <Text style={styles.infoBoxTitle}>{title}</Text>
        <Text style={styles.infoBoxText}>{content}</Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.emoji}>{dispositivo.emoji}</Text>
          <Text style={styles.title}>{dispositivo.nome}</Text>
          <View style={[styles.badge, { backgroundColor: getNivelColor(dispositivo.nivelImportancia) }]}>
            <Text style={styles.badgeText}>{dispositivo.nivelImportancia}</Text>
          </View>
          <Text style={styles.categoria}>{dispositivo.categoria}</Text>
        </View>

        <View style={styles.content}>
          {dispositivo.descricao && (
            <View style={styles.descriptionCard}>
              <Text style={styles.description}>{dispositivo.descricao}</Text>
            </View>
          )}

          {renderSection('Para que serve?', '🎯', dispositivo.paraQueServe)}

          {dispositivo.tipos && dispositivo.tipos.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>📦 Tipos Disponíveis</Text>
              {dispositivo.tipos.map((tipo, index) => (
                <View key={index} style={styles.typeCard}>
                  <Text style={styles.typeText}>• {tipo}</Text>
                </View>
              ))}
            </View>
          )}

          {renderSection('Como Instalar', '🔧', dispositivo.comoInstalar)}

          {renderSection('Onde Usar', '📍', dispositivo.ondeUsar)}

          {dispositivo.faixaPreco && (
            <View style={styles.priceCard}>
              <Text style={styles.priceTitle}>💰 Faixa de Preço</Text>
              <Text style={styles.priceText}>{dispositivo.faixaPreco}</Text>
            </View>
          )}

          {dispositivo.ondeComprar && dispositivo.ondeComprar.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>🛒 Onde Comprar</Text>
              <View style={styles.storesContainer}>
                {dispositivo.ondeComprar.map((loja, index) => (
                  <View key={index} style={styles.storeChip}>
                    <Text style={styles.storeText}>{loja}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {renderSection('💡 Dicas Importantes', '💡', dispositivo.dicas)}

          {dispositivo.cuidados && dispositivo.cuidados.length > 0 && (
            <View style={styles.warningSection}>
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <CustomIcon name="alerta" size={20} />
                <Text style={styles.warningSectionTitle}> Cuidados e Manutenção</Text>
              </View>
              {dispositivo.cuidados.map((cuidado, index) => (
                <View key={index} style={styles.warningItem}>
                  <Text style={styles.warningBullet}>•</Text>
                  <Text style={styles.warningText}>{cuidado}</Text>
                </View>
              ))}
            </View>
          )}

          <View style={styles.finalCard}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <CustomIcon name="check" size={20} />
              <Text style={styles.finalTitle}> Lembre-se</Text>
            </View>
            <Text style={styles.finalText}>
              Dispositivos de segurança são fundamentais, mas NUNCA substituem a supervisão de adultos responsáveis. 
              Mantenha-os sempre em bom estado e verifique regularmente sua eficácia.
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <CustomIcon name="voltar" size={20} />
            <Text style={styles.backButtonText}> Voltar</Text>
          </View>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const getStyles = (theme) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    backgroundColor: '#9C27B0',
    padding: 24,
    alignItems: 'center',
  },
  emoji: {
    fontSize: 64,
    marginBottom: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 12,
  },
  badge: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 16,
    marginBottom: 8,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  categoria: {
    fontSize: 16,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  content: {
    padding: 16,
  },
  descriptionCard: {
    backgroundColor: '#F3E5F5',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#9C27B0',
  },
  description: {
    fontSize: 16,
    color: '#4A148C',
    lineHeight: 24,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.text,
    marginBottom: 12,
  },
  itemContainer: {
    flexDirection: 'row',
    marginBottom: 8,
    paddingLeft: 8,
  },
  bullet: {
    fontSize: 16,
    color: '#9C27B0',
    marginRight: 8,
    fontWeight: 'bold',
  },
  itemText: {
    flex: 1,
    fontSize: 15,
    color: theme.text,
    lineHeight: 22,
  },
  typeCard: {
    backgroundColor: theme.card,
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#9C27B0',
  },
  typeText: {
    fontSize: 15,
    color: theme.text,
  },
  priceCard: {
    backgroundColor: '#E8F5E9',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
  },
  priceTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 8,
  },
  priceText: {
    fontSize: 16,
    color: '#1B5E20',
    fontWeight: '600',
  },
  storesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
  },
  storeChip: {
    backgroundColor: '#F3E5F5',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#9C27B0',
  },
  storeText: {
    fontSize: 14,
    color: '#6A1B9A',
    fontWeight: '500',
  },
  warningSection: {
    backgroundColor: '#FFF3E0',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#FF9800',
  },
  warningSectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#E65100',
    marginBottom: 12,
  },
  warningItem: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  warningBullet: {
    fontSize: 16,
    color: '#F57C00',
    marginRight: 8,
    fontWeight: 'bold',
  },
  warningText: {
    flex: 1,
    fontSize: 14,
    color: '#E65100',
    lineHeight: 20,
  },
  infoBox: {
    backgroundColor: theme.card,
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#9C27B0',
  },
  infoBoxTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#6A1B9A',
    marginBottom: 8,
  },
  infoBoxText: {
    fontSize: 15,
    color: theme.text,
    lineHeight: 22,
  },
  finalCard: {
    backgroundColor: '#E3F2FD',
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
    marginBottom: 80,
  },
  finalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1565C0',
    marginBottom: 8,
  },
  finalText: {
    fontSize: 14,
    color: '#0D47A1',
    lineHeight: 20,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: theme.background,
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: theme.border,
  },
  backButton: {
    backgroundColor: '#9C27B0',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  backButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

