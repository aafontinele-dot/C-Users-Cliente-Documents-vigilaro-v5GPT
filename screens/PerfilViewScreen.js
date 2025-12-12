import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../utils/ThemeContext';
import CustomIcon from '../components/CustomIcon';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function PerfilViewScreen({ navigation }) {
  const { theme } = useTheme();
  const [perfil, setPerfil] = useState(null);
  const [briefing, setBriefing] = useState(null);

  useEffect(() => {
    carregarPerfil();
  }, []);

  const carregarPerfil = async () => {
    try {
      const perfilData = await AsyncStorage.getItem('perfilUsuario');
      const briefingData = await AsyncStorage.getItem('perfilBriefing');
      
      if (perfilData) {
        setPerfil(JSON.parse(perfilData));
      }
      
      if (briefingData) {
        setBriefing(JSON.parse(briefingData));
      }
    } catch (error) {
      console.error('Erro ao carregar perfil:', error);
    }
  };

  const redefinirPerfil = () => {
    Alert.alert(
      'Redefinir Perfil',
      'Isso apagará todos os dados do seu perfil e você precisará configurar novamente. Deseja continuar?',
      [
        {
          text: 'Cancelar',
          style: 'cancel'
        },
        {
          text: 'Sim, redefinir',
          style: 'destructive',
          onPress: async () => {
            try {
              await AsyncStorage.multiRemove([
                'perfilUsuario',
                'perfilBriefing',
                'termosAceitos'
              ]);
              
              Alert.alert('Perfil Redefinido', 'O app será reiniciado', [
                {
                  text: 'OK',
                  onPress: () => {
                    navigation.reset({
                      index: 0,
                      routes: [{ name: 'Termos' }]
                    });
                  }
                }
              ]);
            } catch (error) {
              Alert.alert('Erro', 'Não foi possível redefinir o perfil');
            }
          }
        }
      ]
    );
  };

  const editarPerfil = () => {
    Alert.alert(
      'Editar Perfil',
      'Esta funcionalidade permite editar seu perfil completo.',
      [
        {
          text: 'Cancelar',
          style: 'cancel'
        },
        {
          text: 'Editar',
          onPress: () => {
            navigation.navigate('PerfilWizard');
          }
        }
      ]
    );
  };

  if (!perfil) {
    return (
      <View style={[s.container, {backgroundColor: theme.background}]}>
        <LinearGradient colors={theme.primaryGradient} style={s.header}>
          <TouchableOpacity style={s.backBtn} onPress={() => navigation.goBack()}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <CustomIcon name="voltar" size={20} />
              <Text style={s.backText}> Voltar</Text>
            </View>
          </TouchableOpacity>
          <CustomIcon name="perfil" size={24} />
          <Text style={s.title}>Meu Perfil</Text>
        </LinearGradient>
        
        <View style={s.emptyContainer}>
          <Text style={[s.emptyText, {color: theme.textSecondary}]}>
            Carregando perfil...
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={[s.container, {backgroundColor: theme.background}]}>
      <LinearGradient colors={theme.primaryGradient} style={s.header}>
        <TouchableOpacity style={s.backBtn} onPress={() => navigation.goBack()}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <CustomIcon name="voltar" size={20} />
            <Text style={s.backText}> Voltar</Text>
          </View>
        </TouchableOpacity>
        <CustomIcon name="perfil" size={24} />
        <Text style={s.title}>Meu Perfil</Text>
      </LinearGradient>

      <ScrollView style={s.content}>
        
        {/* INFORMAÇÕES BÁSICAS */}
        <View style={[s.card, {backgroundColor: theme.cardBackground}]}>
          <Text style={[s.cardTitle, {color: theme.primary}]}>
            👋 Informações Básicas
          </Text>
          
          <View style={s.infoRow}>
            <Text style={[s.infoLabel, {color: theme.textSecondary}]}>Nome:</Text>
            <Text style={[s.infoValue, {color: theme.textPrimary}]}>
              {perfil.nome || 'Não informado'}
            </Text>
          </View>

          {perfil.email && (
            <View style={s.infoRow}>
              <Text style={[s.infoLabel, {color: theme.textSecondary}]}>Email:</Text>
              <Text style={[s.infoValue, {color: theme.textPrimary}]}>
                {perfil.email}
              </Text>
            </View>
          )}

          {perfil.telefone && (
            <View style={s.infoRow}>
              <Text style={[s.infoLabel, {color: theme.textSecondary}]}>Telefone:</Text>
              <Text style={[s.infoValue, {color: theme.textPrimary}]}>
                {perfil.telefone}
              </Text>
            </View>
          )}
        </View>

        {/* COMPOSIÇÃO FAMILIAR */}
        <View style={[s.card, {backgroundColor: theme.cardBackground}]}>
          <Text style={[s.cardTitle, {color: theme.primary}]}>
            👨‍👩‍👧‍👦 Composição Familiar
          </Text>
          
          {perfil.familia && perfil.familia.length > 0 ? (
            perfil.familia.map((membro, idx) => (
              <View key={idx} style={[s.membroCard, {backgroundColor: theme.background}]}>
                <Text style={s.membroEmoji}>
                  {membro.tipo === 'adulto' && '👤'}
                  {membro.tipo === 'crianca' && '🧒'}
                  {membro.tipo === 'bebe' && '👶'}
                  {membro.tipo === 'idoso' && '👴'}
                  {membro.tipo === 'pet' && '🐾'}
                </Text>
                <View style={s.membroInfo}>
                  <Text style={[s.membroNome, {color: theme.textPrimary}]}>
                    {membro.nome || 'Sem nome'}
                  </Text>
                  {membro.idade && (
                    <Text style={[s.membroIdade, {color: theme.textSecondary}]}>
                      {membro.idade} anos
                    </Text>
                  )}
                </View>
              </View>
            ))
          ) : (
            <Text style={[s.emptyText, {color: theme.textSecondary}]}>
              Nenhum membro cadastrado
            </Text>
          )}
        </View>

        {/* AMBIENTES */}
        <View style={[s.card, {backgroundColor: theme.cardBackground}]}>
          <Text style={[s.cardTitle, {color: theme.primary}]}>
            🏠 Ambientes Monitorados
          </Text>
          
          {perfil.ambientes && perfil.ambientes.length > 0 ? (
            <View style={s.tagsContainer}>
              {perfil.ambientes.map((amb, idx) => (
                <View key={idx} style={[s.tag, {backgroundColor: theme.info + '20', borderColor: theme.info}]}>
                  <Text style={[s.tagText, {color: theme.info}]}>
                    {amb.replace(/_/g, ' ').toUpperCase()}
                  </Text>
                </View>
              ))}
            </View>
          ) : (
            <Text style={[s.emptyText, {color: theme.textSecondary}]}>
              Nenhum ambiente cadastrado
            </Text>
          )}
        </View>

        {/* QUANTIDADES */}
        {perfil.quantidades && (
          <View style={[s.card, {backgroundColor: theme.cardBackground}]}>
            <Text style={[s.cardTitle, {color: theme.primary}]}>
              📊 Quantidades
            </Text>
            
            {perfil.quantidades.tomadas > 0 && (
              <View style={s.infoRow}>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                  <CustomIcon name="riscos-fisicos" size={20} />
                  <Text style={[s.infoLabel, {color: theme.textSecondary}]}> Tomadas:</Text>
                </View>
                <Text style={[s.infoValue, {color: theme.textPrimary}]}>
                  {perfil.quantidades.tomadas}
                </Text>
              </View>
            )}

            {perfil.quantidades.janelas > 0 && (
              <View style={s.infoRow}>
                <Text style={[s.infoLabel, {color: theme.textSecondary}]}>🪟 Janelas:</Text>
                <Text style={[s.infoValue, {color: theme.textPrimary}]}>
                  {perfil.quantidades.janelas}
                </Text>
              </View>
            )}

            {perfil.quantidades.escadas > 0 && (
              <View style={s.infoRow}>
                <Text style={[s.infoLabel, {color: theme.textSecondary}]}>🪜 Escadas:</Text>
                <Text style={[s.infoValue, {color: theme.textPrimary}]}>
                  {perfil.quantidades.escadas}
                </Text>
              </View>
            )}
          </View>
        )}

        {/* BRIEFING */}
        {briefing && (
          <View style={[s.card, {backgroundColor: theme.cardBackground}]}>
            <Text style={[s.cardTitle, {color: theme.primary}]}>
              🎯 Personalização Inteligente
            </Text>
            
            {briefing.prioridades && briefing.prioridades.length > 0 && (
              <>
                <Text style={[s.subTitle, {color: theme.textSecondary}]}>
                  Suas Prioridades:
                </Text>
                <View style={s.tagsContainer}>
                  {briefing.prioridades.map((prior, idx) => (
                    <View key={idx} style={[s.tag, {backgroundColor: theme.danger + '20', borderColor: theme.danger}]}>
                      <Text style={[s.tagText, {color: theme.danger}]}>
                        {prior.replace(/_/g, ' ').toUpperCase()}
                      </Text>
                    </View>
                  ))}
                </View>
              </>
            )}

            {briefing.moradia && (
              <View style={s.infoRow}>
                <Text style={[s.infoLabel, {color: theme.textSecondary}]}>🏘️ Moradia:</Text>
                <Text style={[s.infoValue, {color: theme.textPrimary}]}>
                  {briefing.moradia.replace(/_/g, ' ')}
                </Text>
              </View>
            )}
          </View>
        )}

        {/* BOTÕES DE AÇÃO */}
        <TouchableOpacity
          style={[s.btnEditar, {backgroundColor: theme.primary}]}
          onPress={editarPerfil}
        >
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <CustomIcon name="editar" size={20} />
            <Text style={s.btnText}> Editar Perfil</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={[s.btnRedefinir, {backgroundColor: theme.danger}]}
          onPress={redefinirPerfil}
        >
          <Text style={s.btnText}>🔄 Redefinir Tudo</Text>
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
  title: {fontSize: 28, fontWeight: 'bold', color: '#FFFFFF'},
  
  content: {flex: 1, padding: 20},
  
  emptyContainer: {flex: 1, justifyContent: 'center', alignItems: 'center', padding: 40},
  emptyText: {fontSize: 16, textAlign: 'center'},
  
  card: {padding: 20, borderRadius: 12, marginBottom: 20, elevation: 2},
  cardTitle: {fontSize: 18, fontWeight: 'bold', marginBottom: 15},
  subTitle: {fontSize: 14, fontWeight: '600', marginTop: 10, marginBottom: 10},
  
  infoRow: {flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#EEE'},
  infoLabel: {fontSize: 14, flex: 1},
  infoValue: {fontSize: 14, fontWeight: '600', flex: 1, textAlign: 'right'},
  
  membroCard: {flexDirection: 'row', padding: 12, borderRadius: 10, marginBottom: 10, alignItems: 'center'},
  membroEmoji: {fontSize: 32, marginRight: 15},
  membroInfo: {flex: 1},
  membroNome: {fontSize: 16, fontWeight: 'bold', marginBottom: 2},
  membroIdade: {fontSize: 13},
  
  tagsContainer: {flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 5},
  tag: {paddingHorizontal: 12, paddingVertical: 6, borderRadius: 15, borderWidth: 1},
  tagText: {fontSize: 12, fontWeight: 'bold'},
  
  btnEditar: {padding: 18, borderRadius: 12, alignItems: 'center', marginBottom: 15, elevation: 3},
  btnRedefinir: {padding: 18, borderRadius: 12, alignItems: 'center', marginBottom: 20, elevation: 3},
  btnText: {fontSize: 16, fontWeight: 'bold', color: '#FFFFFF'}
});

