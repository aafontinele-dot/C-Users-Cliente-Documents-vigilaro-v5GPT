import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';
import Constants from 'expo-constants';

export default function SobreScreen({ navigation }) {
  const appVersion = Constants.expoConfig?.version || '1.0.0';

  const handleLink = (url) => {
    Linking.openURL(url);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Sobre</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

        {/* Brand Section */}
        <View style={styles.brandSection}>
          <Image
            source={require('../assets/logo-horizontal-new.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.appName}>Vigilaro Care</Text>
          <Text style={styles.version}>Versão {appVersion}</Text>
        </View>

        {/* Mission Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="heart" size={24} color="#FF5E5E" />
            <Text style={styles.cardTitle}>Nossa Missão</Text>
          </View>
          <Text style={styles.cardText}>
            Empoderar famílias para criar lares mais seguros e acolhedores.
            Acreditamos que a prevenção é a maior forma de amor e cuidado.
            O Vigilaro une tecnologia e empatia para proteger quem você mais ama.
          </Text>
        </View>

        {/* Links Section */}
        <Text style={styles.sectionTitle}>Informações Legais</Text>
        <View style={styles.menuGroup}>
          <TouchableOpacity style={styles.menuItem} onPress={() => handleLink('https://vigilaro.com/termos')}>
            <Text style={styles.menuText}>Termos de Uso</Text>
            <Ionicons name="chevron-forward" size={20} color={Colors.textTertiary} />
          </TouchableOpacity>
          <View style={styles.divider} />
          <TouchableOpacity style={styles.menuItem} onPress={() => handleLink('https://vigilaro.com/privacidade')}>
            <Text style={styles.menuText}>Política de Privacidade</Text>
            <Ionicons name="chevron-forward" size={20} color={Colors.textTertiary} />
          </TouchableOpacity>
        </View>

        {/* Credits / Contact */}
        <Text style={styles.sectionTitle}>Contato & Suporte</Text>
        <View style={styles.menuGroup}>
          <TouchableOpacity style={styles.menuItem} onPress={() => handleLink('mailto:suporte@vigilaro.com')}>
            <View style={styles.menuIconRow}>
              <Ionicons name="mail" size={20} color={Colors.primary} />
              <Text style={styles.menuText}>Fale Conosco</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={Colors.textTertiary} />
          </TouchableOpacity>
          <View style={styles.divider} />
          <TouchableOpacity style={styles.menuItem} onPress={() => handleLink('https://vigilaro.com')}>
            <View style={styles.menuIconRow}>
              <Ionicons name="globe" size={20} color={Colors.primary} />
              <Text style={styles.menuText}>Visite nosso site</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={Colors.textTertiary} />
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <Text style={styles.footerText}>
          Feito com ❤️ pela equipe Vigilaro
        </Text>
        <Text style={styles.copyright}>
          © 2025 Vigilaro Inc. Todos os direitos reservados.
        </Text>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7', // iOS System Gray 6
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
    backgroundColor: '#F2F2F7',
  },
  backButton: {
    padding: 4,
    marginRight: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  content: {
    padding: Spacing.lg,
    paddingTop: 0,
  },
  brandSection: {
    alignItems: 'center',
    marginBottom: 32,
    marginTop: 16,
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 16,
  },
  appName: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  version: {
    fontSize: 14,
    color: Colors.textTertiary,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 32,
    ...Shadows.sm,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 8,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  cardText: {
    fontSize: 15,
    color: Colors.textSecondary,
    lineHeight: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginBottom: 8,
    marginLeft: 16,
    textTransform: 'uppercase',
  },
  menuGroup: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginBottom: 32,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  menuIconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  menuText: {
    fontSize: 16,
    color: Colors.textPrimary,
  },
  divider: {
    height: 1,
    backgroundColor: '#F2F2F7',
    marginLeft: 16,
  },
  footerText: {
    textAlign: 'center',
    color: Colors.textSecondary,
    fontSize: 14,
    marginBottom: 4,
  },
  copyright: {
    textAlign: 'center',
    color: Colors.textTertiary,
    fontSize: 12,
    marginBottom: 40,
  },
});

