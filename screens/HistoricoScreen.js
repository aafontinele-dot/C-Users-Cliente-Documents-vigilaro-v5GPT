import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../utils/ThemeContext';
import CustomIcon from '../components/CustomIcon';

export default function HistoricoScreen({ navigation }) {
  const { theme } = useTheme();

  return (
    <View style={[s.container, {backgroundColor: theme.background}]}>
      <LinearGradient colors={theme.primaryGradient} style={s.header}>
        <TouchableOpacity style={s.backBtn} onPress={() => navigation.goBack()}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <CustomIcon name="voltar" size={20} />
            <Text style={s.backText}> Voltar</Text>
          </View>
        </TouchableOpacity>
        <Text style={s.headerEmoji}>📊</Text>
        <Text style={s.title}>Histórico</Text>
        <Text style={s.subtitle}>Acompanhe sua jornada</Text>
      </LinearGradient>

      <ScrollView style={s.content} showsVerticalScrollIndicator={false}>
        <View style={[s.emptyCard, {backgroundColor: theme.cardBackground}]}>
          <CustomIcon name="checklists" size={48} color="#FF9800" />
          <Text style={[s.emptyTitle, {color: theme.textPrimary}]}>Ainda sem histórico</Text>
          <Text style={[s.emptyTexto, {color: theme.textSecondary}]}>
            Complete checklists e use as funcionalidades do app para começar a construir seu histórico de prevenção.
          </Text>
        </View>

        <View style={[s.infoCard, {backgroundColor: theme.prioridadeBg, borderLeftColor: theme.primary}]}>
          <Text style={s.infoIcon}>💡</Text>
          <View style={s.infoContent}>
            <Text style={[s.infoTitle, {color: theme.primary}]}>Método Prevenção 3D</Text>
            <Text style={[s.infoTexto, {color: theme.textSecondary}]}>
              Aqui você poderá acompanhar:
              {'\n'}• Checklists completados
              {'\n'}• Riscos identificados e corrigidos
              {'\n'}• Evolução da segurança da sua casa
              {'\n'}• Alertas compartilhados
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={[s.ctaCard, {backgroundColor: theme.primary}]}
          onPress={() => navigation.navigate('Checklist')}
        >
          <Text style={s.ctaEmoji}>🚀</Text>
          <Text style={s.ctaTitle}>Começar Agora</Text>
          <Text style={s.ctaTexto}>
            Faça seu primeiro checklist e comece a construir uma casa mais segura!
          </Text>
        </TouchableOpacity>

        <View style={{height: 40}} />
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  container: {flex: 1},
  header: {paddingTop: 60, paddingBottom: 30, alignItems: 'center', paddingHorizontal: 20},
  backBtn: {alignSelf: 'flex-start', backgroundColor: 'rgba(255,255,255,0.3)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, marginBottom: 15},
  backText: {color: '#FFFFFF', fontSize: 14, fontWeight: 'bold'},
  headerEmoji: {fontSize: 64, marginBottom: 15},
  title: {fontSize: 28, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 5},
  subtitle: {fontSize: 14, color: '#FFFFFF', opacity: 0.9},

  content: {flex: 1, padding: 20},

  emptyCard: {padding: 40, borderRadius: 12, alignItems: 'center', marginBottom: 20, elevation: 2},
  emptyEmoji: {fontSize: 64, marginBottom: 15},
  emptyTitle: {fontSize: 20, fontWeight: 'bold', marginBottom: 10},
  emptyTexto: {fontSize: 14, textAlign: 'center', lineHeight: 22},

  infoCard: {flexDirection: 'row', padding: 20, borderRadius: 12, marginBottom: 20, borderLeftWidth: 4},
  infoIcon: {fontSize: 28, marginRight: 15},
  infoContent: {flex: 1},
  infoTitle: {fontSize: 16, fontWeight: 'bold', marginBottom: 10},
  infoTexto: {fontSize: 13, lineHeight: 22},

  ctaCard: {padding: 30, borderRadius: 12, alignItems: 'center', elevation: 3},
  ctaEmoji: {fontSize: 48, marginBottom: 15},
  ctaTitle: {fontSize: 20, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 10},
  ctaTexto: {fontSize: 14, color: '#FFFFFF', textAlign: 'center', lineHeight: 20}
});

