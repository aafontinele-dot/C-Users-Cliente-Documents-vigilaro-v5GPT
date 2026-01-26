import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Image,
  Alert,
  StatusBar,
  Linking,
  Modal,
  FlatList,
  Vibration,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import SystemStatusCard from '../components/SystemStatusCard';
import KitAlertsCard from '../components/KitAlertsCard';
// HubsGrid descartado - funcionalidade movida para CentralSegurancaScreen
// import HubsGrid from '../components/HubsGrid';
import MappingProgressCard from '../components/MappingProgressCard';
import PersonalizedDashboard from '../components/PersonalizedDashboard';
import { calculateScore, getScoreStatus } from '../utils/scoring';
import { ChecklistService } from '../services/ChecklistService';
import PanicButtonService from '../services/PanicButtonService';
import { useProfiles } from '../contexts/ProfileContext';

const { width } = Dimensions.get('window');

// Componente de Card de Emergência com função dupla
// Toque simples: Abre SOS | Segurar 3s: Ativa Pânico
function EmergencyCard({ navigation }) {
  const [isPressing, setIsPressing] = React.useState(false);
  const [progress, setProgress] = React.useState(0);
  const [isPanicActive, setIsPanicActive] = React.useState(false);

  const pressStartRef = React.useRef(null);
  const intervalRef = React.useRef(null);
  const PANIC_TIME = 3000;

  React.useEffect(() => {
    const unsubscribe = PanicButtonService.addListener((active) => {
      setIsPanicActive(active);
    });
    const status = PanicButtonService.getStatus();
    setIsPanicActive(status.isActive);
    return () => unsubscribe();
  }, []);

  const handlePressIn = () => {
    if (isPanicActive) return;

    setIsPressing(true);
    pressStartRef.current = Date.now();
    Vibration.vibrate(30);

    intervalRef.current = setInterval(() => {
      const elapsed = Date.now() - pressStartRef.current;
      const prog = Math.min(elapsed / PANIC_TIME, 1);
      setProgress(prog);

      if (prog >= 0.33 && prog < 0.34) Vibration.vibrate(20);
      if (prog >= 0.66 && prog < 0.67) Vibration.vibrate(20);

      if (prog >= 1) {
        clearInterval(intervalRef.current);
        activatePanic();
      }
    }, 50);
  };

  const handlePressOut = () => {
    if (!isPressing) return;

    const elapsed = Date.now() - pressStartRef.current;

    if (intervalRef.current) clearInterval(intervalRef.current);

    // Se soltou antes de 3s, é toque simples → SOS
    if (elapsed < PANIC_TIME && !isPanicActive) {
      navigation.navigate('SOSEmergencyMode');
    }

    setIsPressing(false);
    setProgress(0);
  };

  const activatePanic = async () => {
    setIsPressing(false);
    setProgress(0);
    Vibration.vibrate([0, 100, 50, 100]);
    await PanicButtonService.activate();
  };

  const handleDeactivate = async () => {
    Vibration.vibrate(50);
    await PanicButtonService.deactivate();
  };

  return (
    <TouchableOpacity
      style={[
        styles.emergencyCard,
        isPanicActive && { backgroundColor: '#16A34A' }
      ]}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={isPanicActive ? handleDeactivate : undefined}
      activeOpacity={0.9}
      accessibilityRole="button"
      accessibilityLabel={
        isPanicActive
          ? 'Modo Proteção Ativo. Toque para desativar.'
          : 'Chamadas em Emergências. Segure para pânico silencioso.'
      }
      accessibilityHint={
        isPanicActive
          ? 'Toque duas vezes para desativar o modo de pânico.'
          : 'Toque duas vezes para ver números de emergência. Toque e segure por 3 segundos para ativar pânico silencioso.'
      }
    >
      <View style={styles.emergencyIconContainer}>
        <MaterialCommunityIcons
          name={isPanicActive ? "shield-check" : "alarm-light"}
          size={32}
          color="#FFF"
        />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.emergencyTitle}>
          {isPressing
            ? `Pânico em ${Math.ceil((1 - progress) * 3)}s...`
            : isPanicActive
              ? 'Modo Proteção Ativo'
              : 'Chamadas em Emergências'}
        </Text>
        <Text style={styles.emergencySubtitle}>
          {isPanicActive
            ? 'Toque para desativar'
            : 'Segure 3s para pânico silencioso'}
        </Text>
      </View>
      {isPanicActive && (
        <View style={{ backgroundColor: '#FFF', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 }}>
          <Text style={{ color: '#16A34A', fontWeight: 'bold', fontSize: 12 }}>REC</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

export default function HomeScreen({ navigation }) {
  const [pontuacao, setPontuacao] = useState(85);
  const [scoreBreakdown, setScoreBreakdown] = useState(null);
  const [userName, setUserName] = useState('Usuário');
  const [dicaDoDia, setDicaDoDia] = useState(0);

  const [profiles, setProfiles] = useState([]);
  // Usar o contexto global para o perfil ativo (reatividade automática)
  const { primaryProfile, profiles: contextProfiles } = useProfiles();
  const currentProfile = primaryProfile; // Alias para compatibilidade
  const [homeMapping, setHomeMapping] = useState([]);
  const [showProfileSelector, setShowProfileSelector] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [familyMeta, setFamilyMeta] = useState({ totalMoradoresEsperados: 0, totalPetsEsperados: 0 });
  const [smartAlerts, setSmartAlerts] = useState([]);

  // Saudacao dinamica
  const getSaudacao = () => {
    const hora = new Date().getHours();
    if (hora < 12) return 'Bom dia';
    if (hora < 18) return 'Boa tarde';
    return 'Boa noite';
  };

  const dicasBase = [
    { titulo: "Produtos Químicos", texto: "Mantenha longe de crianças e pets.", icone: "flask" },
    { titulo: "Pisos Molhados", texto: "Seque imediatamente para evitar quedas.", icone: "water" },
  ];

  useFocusEffect(
    useCallback(() => {
      loadData();
      checkWelcomePopup();
    }, [])
  );

  const checkWelcomePopup = async () => {
    try {
      const lastWelcome = await AsyncStorage.getItem('@last_welcome_date');
      const today = new Date().toDateString();
      if (lastWelcome !== today) {
        // Mostrar popup uma vez por dia
        setTimeout(() => setShowWelcome(true), 500);
        await AsyncStorage.setItem('@last_welcome_date', today);
      }
    } catch (e) {
      console.log('Welcome popup check error:', e);
    }
  };

  const loadData = async () => {
    try {
      const profilesData = await AsyncStorage.getItem('@perfis');
      if (profilesData) {
        setProfiles(JSON.parse(profilesData));
      }

      // NOTA: Perfil ativo agora é gerenciado pelo ProfileContext (primaryProfile)
      // Removido código redundante que tentava setar currentProfile

      const mappingData = await AsyncStorage.getItem('@home_mapping');
      let mappedZonesCount = 0;
      if (mappingData) {
        const parsedMapping = JSON.parse(mappingData);
        setHomeMapping(parsedMapping);
        mappedZonesCount = parsedMapping.length;
      }

      const profileData = await AsyncStorage.getItem('@user_security_profile');
      let userProfile = null;
      let emergencyContactsCount = 0;

      if (profileData) {
        userProfile = JSON.parse(profileData);
        setUserName(userProfile.nome || 'Usuário');
        if (userProfile.emergencyContacts) {
          emergencyContactsCount += userProfile.emergencyContacts.length;
        }
      }

      const manualContactsData = await AsyncStorage.getItem('@vital_contacts');
      if (manualContactsData) {
        const manualContacts = JSON.parse(manualContactsData);
        emergencyContactsCount += manualContacts.length;
      }

      const kitData = await AsyncStorage.getItem('@kit_emergencia_state');
      let kitCompleteness = 0;
      let hasEmergencyKit = false;
      if (kitData) {
        const checkedItems = JSON.parse(kitData);
        const totalKitItems = 8;
        if (checkedItems.length > 0) {
          hasEmergencyKit = true;
          kitCompleteness = Math.round((checkedItems.length / totalKitItems) * 100);
        }
      }

      const checklistState = await ChecklistService.getAllState();
      let totalChecklists = 0;
      let completedChecklists = 0;

      let totalCheckedItems = 0;
      Object.values(checklistState).forEach(area => {
        totalCheckedItems += Object.values(area).filter(v => v === true).length;
      });

      const targetChecklistItems = 50;
      completedChecklists = Math.min(totalCheckedItems, targetChecklistItems);
      totalChecklists = targetChecklistItems;

      const scoreData = {
        totalChecklists,
        completedChecklists,
        hasProfile: !!userProfile,
        profileCompleteness: userProfile ? 100 : 0, // Simplified
        emergencyContacts: emergencyContactsCount,
        hasEmergencyKit,
        kitCompleteness,
        safetyDevices: 0, // Placeholder
        educationModulesCompleted: 0, // Placeholder
        totalEducationModules: 10,
        hasActiveAlerts: true, // Default to true for encouragement
        mappedZones: mappedZonesCount
      };

      const calculated = calculateScore(scoreData);
      setPontuacao(calculated);

      // Usar novo sistema de completude do ProfileService
      try {
        const progresso = await ProfileService.getProgressoResumo();
        setScoreBreakdown({
          familia: progresso.familia.percentual,
          estrutura: progresso.estrutura.percentual,
          riscos: progresso.riscos.percentual,
          inventario: progresso.inventario.percentual,
          // Dados para exibição "X de Y"
          familiaAtual: progresso.familia.atual,
          familiaEsperado: progresso.familia.esperado,
          // Manter compatibilidade com display antigo
          perfil: progresso.familia.percentual,
          checklists: totalChecklists > 0 ? Math.round((completedChecklists / totalChecklists) * 100) : 0,
          contatos: Math.min(emergencyContactsCount, 3) * 33,
          kit: kitCompleteness,
          ambientes: progresso.estrutura.percentual,
        });
        // Salvar meta para referência
        const meta = await ProfileService.getMeta();
        setFamilyMeta(meta);

        // Carregar alertas de risco inteligentes
        const alertas = await ProfileService.analisarRiscos();
        setSmartAlerts(alertas || []);
      } catch (err) {
        // Fallback para calculo antigo
        setScoreBreakdown({
          familia: userProfile ? 100 : 0,
          estrutura: Math.min(mappedZonesCount, 3) * 33,
          riscos: 0,
          inventario: 0,
          perfil: userProfile ? 100 : 0,
          checklists: totalChecklists > 0 ? Math.round((completedChecklists / totalChecklists) * 100) : 0,
          contatos: Math.min(emergencyContactsCount, 3) * 33,
          kit: kitCompleteness,
          ambientes: Math.min(mappedZonesCount, 3) * 33,
        });
      }

    } catch (e) {
      console.error(e);
    }
  };

  const selectProfile = (profile) => {
    setCurrentProfile(profile);
    setShowProfileSelector(false);

  };

  const getProfileIcon = (profile) => {
    if (!profile) return 'home';
    if (profile.tipo === 'pet') return 'paw';

    if (profile.pcd) return 'accessibility'; // Assuming pcd flag exists or added later
    if (profile.faixaEtariaId === 'bebe') return 'happy';
    if (profile.faixaEtariaId === 'crianca') return 'happy-outline';
    if (profile.genero === 'feminino') return 'woman';

    return 'man'; // Default
  };

  const getContextRisks = () => {
    let risks = [];

    if (homeMapping.includes('pool')) {
      risks.push({ title: 'Atenção à Piscina', desc: 'Mantenha o portão sempre fechado.', color: '#D32F2F', icon: 'water' });
    }

    if (currentProfile) {
      if (currentProfile.tipo === 'pet') {
        if (homeMapping.includes('balcony')) risks.push({ title: 'Redes de Proteção', desc: 'Verifique se as redes da varanda estão intactas.', color: '#FFA000', icon: 'grid' });
        if (homeMapping.includes('garden')) risks.push({ title: 'Plantas Tóxicas', desc: 'Confira se há plantas perigosas no jardim.', color: '#388E3C', icon: 'leaf' });
      } else {
        if (currentProfile.faixaEtariaId === 'bebe') {
          if (homeMapping.includes('stairs')) risks.push({ title: 'Portões de Escada', desc: 'Essenciais para evitar quedas graves.', color: '#D32F2F', icon: 'alert-circle' });
          if (homeMapping.includes('medicines')) risks.push({ title: 'Remédios', desc: 'Mantenha em armários altos e trancados.', color: '#2196F3', icon: 'medkit' });
        }
        if (currentProfile.faixaEtariaId === 'idoso') {
          if (homeMapping.includes('stairs')) risks.push({ title: 'Corrimão e Luz', desc: 'Escadas devem ser bem iluminadas.', color: '#FFA000', icon: 'sunny' });
          if (homeMapping.includes('bathtub')) risks.push({ title: 'Barras de Apoio', desc: 'Instale barras no banheiro.', color: '#2196F3', icon: 'body' });
        }
      }
    }

    return risks;
  };

  const contextRisks = getContextRisks();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF" />

      {/* NEW HEADER: COMMAND CENTER (Smart & Premium) */}
      <View style={styles.header}>
        {/* Left: Logo + Tagline */}
        <View style={styles.headerLeft}>
          <Image
            source={require('../assets/logo-final.png')}
            style={{ width: 120, height: 36, resizeMode: 'contain' }}
          />
          <Text style={styles.tagline}>Prevenção Inteligente</Text>
        </View>

        {/* Right: Smart Profile Selector - abre tela de seleção */}
        <TouchableOpacity
          style={styles.smartSelector}
          onPress={() => navigation.navigate('QuemProteger')}
          accessibilityRole="button"
          accessibilityLabel={`Perfil selecionado: ${currentProfile ? currentProfile.nome : "Minha Família"}. Toque para alterar.`}
          accessibilityHint="Abre a lista de perfis para seleção"
        >
          <View style={[styles.smartAvatar, { backgroundColor: currentProfile ? (currentProfile.tipo === 'pet' ? Colors.secondary : Colors.primary) : Colors.primary }]}>
            <Ionicons
              name={getProfileIcon(currentProfile)}
              size={20}
              color="#FFF"
            />
          </View>
          <Text style={[styles.selectorValue, { marginLeft: 8 }]} numberOfLines={1}>
            {currentProfile ? currentProfile.nome.split(' ')[0] : "Minha Família"}
          </Text>
          <Ionicons name="chevron-down" size={16} color={Colors.textSecondary} style={{ marginLeft: 4 }} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>

        {/* HUBS GRID removido - acesso via card Central de Segurança */}

        {/* PERSONALIZED DASHBOARD - WOW Effect */}
        <PersonalizedDashboard navigation={navigation} />

        {/* GUIDED MAPPING PROGRESS - movido para Configure Seu Perfil 
        <MappingProgressCard />
        */}

        {/* SMART ALERTS - Alertas Inteligentes Personalizados */}
        {smartAlerts.length > 0 && (
          <View style={styles.contextSection}>
            <Text style={styles.sectionTitle}>Alertas Personalizados</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ paddingLeft: 20 }}>
              {smartAlerts.slice(0, 5).map((alert, index) => {
                const colorMap = {
                  'CRITICO': '#D32F2F',
                  'ALTO': '#F57C00',
                  'MEDIO': '#FBC02D',
                  'INFO': '#1976D2',
                };
                const bgColorMap = {
                  'CRITICO': '#FFEBEE',
                  'ALTO': '#FFF3E0',
                  'MEDIO': '#FFFDE7',
                  'INFO': '#E3F2FD',
                };
                const alertColor = colorMap[alert.nivel] || '#757575';
                const bgColor = bgColorMap[alert.nivel] || '#F5F5F5';

                return (
                  <TouchableOpacity
                    key={index}
                    style={[styles.smartAlertCard, { backgroundColor: bgColor, borderLeftColor: alertColor }]}
                    onPress={() => navigation.navigate('ProfileRiskSummary')}
                    activeOpacity={0.8}
                    accessibilityRole="button"
                    accessibilityLabel={`Alerta ${alert.nivel}: ${alert.titulo}. ${alert.descricao}`}
                  >
                    <View style={[styles.smartAlertIconBox, { backgroundColor: alertColor + '20' }]}>
                      <Ionicons name={alert.icon || 'alert-circle-outline'} size={20} color={alertColor} />
                    </View>
                    <View style={{ marginLeft: 10, flex: 1 }}>
                      <Text style={[styles.smartAlertTitle, { color: alertColor }]}>{alert.titulo}</Text>
                      <Text style={styles.smartAlertDesc} numberOfLines={2}>{alert.descricao}</Text>
                      {alert.perfisAfetados?.length > 0 && (
                        <Text style={styles.smartAlertProfiles}>
                          {alert.perfisAfetados.slice(0, 2).join(', ')}
                          {alert.perfisAfetados.length > 2 ? ` +${alert.perfisAfetados.length - 2}` : ''}
                        </Text>
                      )}
                    </View>
                    <Ionicons name="chevron-forward" size={16} color="#BDBDBD" />
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>
        )}

        {/* Security Score Card - Com Breakdown Visual */}
        <TouchableOpacity
          style={[styles.card, { marginTop: 16 }]}
          onPress={() => navigation.navigate('ProfileRiskSummary')}
          activeOpacity={0.8}
          accessibilityRole="button"
          accessibilityLabel={`Nível de Preparo: ${getScoreStatus(pontuacao).text}, Pontuação ${pontuacao}. Toque para detalhes.`}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <View style={styles.scoreCircle}>
              <View style={styles.scoreCircleInner}>
                <Text style={styles.scoreNumber}>{pontuacao}</Text>
              </View>
              <View style={[styles.progressRing, {
                borderLeftColor: getScoreStatus(pontuacao).color,
                borderTopColor: getScoreStatus(pontuacao).color,
                borderBottomColor: getScoreStatus(pontuacao).color
              }]} />
            </View>

            <View style={{ flex: 1, marginLeft: 20 }}>
              <Text style={styles.cardLabel}>Nível de Preparo</Text>
              <Text style={[styles.cardValue, { color: getScoreStatus(pontuacao).color }]}>
                {getScoreStatus(pontuacao).text}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#9E9E9E" />
          </View>

          {/* Mini Hub Cards - Navegação Rápida */}
          {scoreBreakdown && (
            <View style={styles.hubCardsContainer}>
              {/* QUEM - Proteger */}
              <TouchableOpacity
                style={styles.miniHubCard}
                onPress={() => navigation.navigate('QuemProteger')}
                activeOpacity={0.8}
                accessibilityRole="button"
                accessibilityLabel={`Quem Proteger: ${scoreBreakdown.familia || 0}% completo`}
              >
                <LinearGradient
                  colors={['#667eea', '#764ba2']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.miniHubGradient}
                >
                  <Ionicons name="people" size={22} color="#FFF" />
                  <Text style={styles.miniHubTitle}>QUEM</Text>
                  <Text style={styles.miniHubPercent}>{scoreBreakdown.familia || 0}%</Text>
                  <View style={styles.miniHubBarBg}>
                    <View style={[styles.miniHubBarFill, { width: `${Math.min(scoreBreakdown.familia || 0, 100)}%` }]} />
                  </View>
                </LinearGradient>
              </TouchableOpacity>

              {/* ONDE - Proteger */}
              <TouchableOpacity
                style={styles.miniHubCard}
                onPress={() => navigation.navigate('OndeProteger')}
                activeOpacity={0.8}
                accessibilityRole="button"
                accessibilityLabel={`Onde Proteger: ${scoreBreakdown.estrutura || 0}% completo`}
              >
                <LinearGradient
                  colors={['#11998e', '#38ef7d']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.miniHubGradient}
                >
                  <Ionicons name="home" size={22} color="#FFF" />
                  <Text style={styles.miniHubTitle}>ONDE</Text>
                  <Text style={styles.miniHubPercent}>{scoreBreakdown.estrutura || 0}%</Text>
                  <View style={styles.miniHubBarBg}>
                    <View style={[styles.miniHubBarFill, { width: `${Math.min(scoreBreakdown.estrutura || 0, 100)}%` }]} />
                  </View>
                </LinearGradient>
              </TouchableOpacity>

              {/* O QUÊ - Prevenir */}
              <TouchableOpacity
                style={styles.miniHubCard}
                onPress={() => navigation.navigate('RiscosMenu')}
                activeOpacity={0.8}
                accessibilityRole="button"
                accessibilityLabel={`O Que Prevenir: ${scoreBreakdown.riscos || 0}% completo`}
              >
                <LinearGradient
                  colors={['#F2994A', '#F2C94C']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.miniHubGradient}
                >
                  <Ionicons name="warning" size={22} color="#FFF" />
                  <Text style={styles.miniHubTitle}>O QUÊ</Text>
                  <Text style={styles.miniHubPercent}>{scoreBreakdown.riscos || 0}%</Text>
                  <View style={styles.miniHubBarBg}>
                    <View style={[styles.miniHubBarFill, { width: `${Math.min(scoreBreakdown.riscos || 0, 100)}%` }]} />
                  </View>
                </LinearGradient>
              </TouchableOpacity>

              {/* COMO - Preparar */}
              <TouchableOpacity
                style={styles.miniHubCard}
                onPress={() => navigation.navigate('KitsHub')}
                activeOpacity={0.8}
                accessibilityRole="button"
                accessibilityLabel={`Como Preparar: ${scoreBreakdown.inventario || 0}% completo`}
              >
                <LinearGradient
                  colors={['#56ab2f', '#a8e063']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.miniHubGradient}
                >
                  <Ionicons name="construct" size={22} color="#FFF" />
                  <Text style={styles.miniHubTitle}>COMO</Text>
                  <Text style={styles.miniHubPercent}>{scoreBreakdown.inventario || 0}%</Text>
                  <View style={styles.miniHubBarBg}>
                    <View style={[styles.miniHubBarFill, { width: `${Math.min(scoreBreakdown.inventario || 0, 100)}%` }]} />
                  </View>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          )}
        </TouchableOpacity>

        {/* System Status Card (New Compact Version) */}
        <SystemStatusCard />

        {/* Kit Alerts - GUARDADO PARA USAR DEPOIS (backup em KitAlertsCard.js.backup-gaveta)
        <KitAlertsCard />
        */}

        {/* Acesso Rápido */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contatos de Emergência</Text>
          <View style={styles.quickAccessGrid}>
            <TouchableOpacity
              style={[styles.quickCard, { backgroundColor: '#FFEBEE' }]}
              onPress={() => navigation.navigate('UrgentContacts')}
              accessibilityRole="button"
              accessibilityLabel="SOS Família. Contatos de emergência."
            >
              <View style={[styles.iconCircle, { backgroundColor: '#FFCDD2' }]}>
                <Ionicons name="people" size={28} color="#D32F2F" />
              </View>
              <Text style={styles.quickTitle}>SOS Família</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.quickCard, { backgroundColor: '#FFEBEE' }]}
              onPress={() => navigation.navigate('EmergenciaPet')}
              accessibilityRole="button"
              accessibilityLabel="SOS Pet. Emergência veterinária."
            >
              <View style={[styles.iconCircle, { backgroundColor: '#FFCDD2' }]}>
                <Ionicons name="paw" size={28} color="#D32F2F" />
              </View>
              <Text style={styles.quickTitle}>SOS Pet</Text>
            </TouchableOpacity>
          </View>

          {/* Chamadas de Emergência - REMOVIDO (redundante com SOS no TabBar)
          <Text style={[styles.sectionTitle, { marginTop: 16 }]}>📞 Chamadas de Emergência</Text>
          ... cards 192, 193, 190 ...
          */}

          {/* Primeiros Socorros - Full Width - EMERGÊNCIA */}
          <TouchableOpacity
            style={styles.firstAidCard}
            onPress={() => navigation.navigate('PrimeirosSocorrosEmergencia')}
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel="Primeiros Socorros. Aja enquanto espera o socorro."
          >
            <LinearGradient
              colors={['#C62828', '#E53935']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.firstAidGradient}
            >
              <View style={styles.firstAidIcon}>
                <Ionicons name="medkit" size={24} color="#FFF" />
              </View>
              <View style={styles.firstAidContent}>
                <Text style={styles.firstAidTitle}>Primeiros Socorros</Text>
                <Text style={styles.firstAidSubtitle}>Aja enquanto espera o socorro</Text>
              </View>
            </LinearGradient>
          </TouchableOpacity>

          {/* Segunda linha: Central de Segurança + Configure Perfil */}
          <View style={[styles.quickAccessGrid, { marginTop: 12 }]}>
            <TouchableOpacity
              style={[styles.quickCard, { backgroundColor: '#EDE7F6' }]}
              onPress={() => navigation.navigate('CentralSeguranca')}
              accessibilityRole="button"
              accessibilityLabel="Central de Segurança."
            >
              <View style={[styles.iconCircle, { backgroundColor: '#D1C4E9' }]}>
                <Ionicons name="shield-checkmark" size={28} color="#5E35B1" />
              </View>
              <Text style={styles.quickTitle}>Central de Segurança</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.quickCard, { backgroundColor: '#E8F5E9' }]}
              onPress={() => navigation.navigate('MapeamentoRiscos')}
              accessibilityRole="button"
              accessibilityLabel="Inspeção Completa. Mapeamento de riscos."
            >
              <View style={[styles.iconCircle, { backgroundColor: '#C8E6C9' }]}>
                <Ionicons name="search" size={28} color="#2E7D32" />
              </View>
              <Text style={styles.quickTitle}>Inspeção Completa</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Menu Completo */}
        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => navigation.navigate('HomeCompleta')}
          accessibilityRole="button"
          accessibilityLabel="Menu Central de Prevenção. Ver todas as opções."
        >
          <Ionicons name="grid-outline" size={24} color={Colors.primary} style={{ marginRight: 12 }} />
          <Text style={styles.menuText}>Central de Prevenção</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* PROFILE SELECTOR DROPDOWN */}
      <Modal
        visible={showProfileSelector}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowProfileSelector(false)}
      >
        <TouchableOpacity
          style={styles.dropdownOverlay}
          activeOpacity={1}
          onPress={() => setShowProfileSelector(false)}
        >
          <View style={styles.dropdownContainer}>
            {/* Header do Dropdown */}
            <View style={styles.dropdownHeader}>
              <Text style={styles.dropdownTitle}>Perfil Ativo</Text>
              <TouchableOpacity onPress={() => setShowProfileSelector(false)}>
                <Ionicons name="close" size={20} color="#666" />
              </TouchableOpacity>
            </View>

            {/* Opção Visão Geral */}
            <TouchableOpacity
              style={[styles.dropdownItem, !currentProfile && styles.dropdownItemActive]}
              onPress={() => selectProfile(null)}
            >
              <View style={[styles.dropdownAvatar, { backgroundColor: Colors.primary }]}>
                <Ionicons name="home" size={18} color="#FFF" />
              </View>
              <Text style={[styles.dropdownName, !currentProfile && styles.dropdownNameActive]}>Visão Geral</Text>
              {!currentProfile && <Ionicons name="checkmark" size={18} color={Colors.primary} />}
            </TouchableOpacity>

            {/* Lista de Perfis */}
            {profiles.map(item => {
              // Definir ícone baseado no tipo/idade
              let iconName = 'person';
              if (item.tipo === 'pet') iconName = 'paw';
              else if (item.idade && parseInt(item.idade) <= 12) iconName = 'happy';
              else if (item.idade && parseInt(item.idade) >= 60) iconName = 'accessibility';
              else if (item.sexo === 'F') iconName = 'woman';
              else if (item.sexo === 'M') iconName = 'man';

              return (
                <TouchableOpacity
                  key={item.id}
                  style={[styles.dropdownItem, currentProfile?.id === item.id && styles.dropdownItemActive]}
                  onPress={() => selectProfile(item)}
                >
                  {item.foto ? (
                    <Image source={{ uri: item.foto }} style={styles.dropdownPhoto} />
                  ) : (
                    <View style={[styles.dropdownAvatar, { backgroundColor: item.tipo === 'pet' ? Colors.secondary : Colors.info }]}>
                      <Ionicons name={iconName} size={18} color="#FFF" />
                    </View>
                  )}
                  <Text style={[styles.dropdownName, currentProfile?.id === item.id && styles.dropdownNameActive]}>
                    {item.nome}
                  </Text>
                  {currentProfile?.id === item.id && <Ionicons name="checkmark" size={18} color={Colors.primary} />}
                </TouchableOpacity>
              );
            })}

            {/* Botão Gerenciar Perfis - UNIFICADO */}
            <TouchableOpacity
              style={styles.dropdownEditBtn}
              onPress={() => {
                setShowProfileSelector(false);
                navigation.navigate('QuemProteger');
              }}
            >
              <Ionicons name="settings-outline" size={18} color={Colors.primary} />
              <Text style={styles.dropdownEditText}>Gerenciar / Quem Proteger</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* MODAL BOAS-VINDAS - Saudação Emocional */}
      <Modal
        visible={showWelcome}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowWelcome(false)}
      >
        <TouchableOpacity
          style={styles.welcomeOverlay}
          activeOpacity={1}
          onPress={() => setShowWelcome(false)}
        >
          <View style={styles.welcomeCard}>
            <LinearGradient
              colors={[Colors.primary, '#42A5F5']}
              style={styles.welcomeGradient}
            >
              <MaterialCommunityIcons name="shield-home" size={56} color="#FFF" />
              <Text style={styles.welcomeTitle}>{getSaudacao()}!</Text>
              <Text style={styles.welcomeMessage}>
                Existimos para proteger você e sua família!
              </Text>
              <TouchableOpacity
                style={styles.welcomeButton}
                onPress={() => setShowWelcome(false)}
              >
                <Text style={styles.welcomeButtonText}>Continuar</Text>
              </TouchableOpacity>
            </LinearGradient>
          </View>
        </TouchableOpacity>
      </Modal>

    </SafeAreaView >
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F7',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  headerLeft: {
    flex: 1,
    justifyContent: 'center',
  },
  tagline: {
    fontSize: 11,
    color: Colors.primary,
    fontWeight: '600',
    marginTop: 2,
    letterSpacing: 0.5,
  },
  smartSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F2F2F7',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E5E5EA',
  },
  smartAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.sm,
  },
  selectorLabel: {
    fontSize: 12,
    color: '#8E8E93',
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  selectorValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.textPrimary,
  },
  mappingCta: {
    margin: 20,
    borderRadius: 20,
    ...Shadows.md,
  },
  mappingGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    borderRadius: 20,
  },
  mappingTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFF',
  },
  mappingDesc: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
  },
  contextSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1C1C1E',
    marginBottom: 12,
    marginLeft: 20,
  },
  riskCard: {
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 16,
    marginRight: 12,
    width: width * 0.7,
    flexDirection: 'row',
    alignItems: 'center',
    borderLeftWidth: 4,
    ...Shadows.sm,
  },
  riskTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  riskDesc: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 18,
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 14,
    marginHorizontal: 20,
    marginBottom: 20,
    ...Shadows.sm,
  },
  scoreCircle: {
    width: 80,
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  scoreCircleInner: {
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 4,
    borderColor: '#E5E5EA',
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressRing: {
    position: 'absolute',
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 4,
    borderColor: 'transparent',
    transform: [{ rotate: '-45deg' }],
  },
  scoreNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#4CAF50',
  },
  cardLabel: {
    fontSize: 14,
    color: '#8E8E93',
    fontWeight: '600',
    marginBottom: 4,
  },
  cardValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1C1C1E',
    marginBottom: 4,
  },
  cardDesc: {
    fontSize: 14,
    color: '#8E8E93',
    lineHeight: 18,
  },
  // Breakdown Progress Bars - Premium Style
  breakdownContainer: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  breakdownRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  breakdownIconBox: {
    width: 32,
    height: 32,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  breakdownLabel: {
    fontSize: 13,
    color: '#424242',
    fontWeight: '600',
    marginBottom: 4,
  },
  breakdownBarBg: {
    height: 6,
    backgroundColor: '#E8E8E8',
    borderRadius: 3,
    overflow: 'hidden',
  },
  breakdownBarFill: {
    height: '100%',
    borderRadius: 3,
  },
  breakdownPercent: {
    fontSize: 13,
    fontWeight: '700',
    marginLeft: 12,
    minWidth: 36,
    textAlign: 'right',
  },
  // Mini Hub Cards - Navegação Rápida
  hubCardsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  miniHubCard: {
    width: '48%',
    marginBottom: 10,
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  miniHubGradient: {
    paddingVertical: 14,
    paddingHorizontal: 12,
    alignItems: 'center',
    minHeight: 95,
    justifyContent: 'center',
  },
  miniHubTitle: {
    fontSize: 12,
    fontWeight: '800',
    color: '#FFF',
    letterSpacing: 1,
    marginTop: 4,
  },
  miniHubPercent: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFF',
    marginTop: 2,
  },
  miniHubBarBg: {
    width: '80%',
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 2,
    marginTop: 6,
    overflow: 'hidden',
  },
  miniHubBarFill: {
    height: '100%',
    backgroundColor: '#FFF',
    borderRadius: 2,
  },
  // Smart Alerts Premium Style
  smartAlertCard: {
    width: 280,
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 14,
    marginRight: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  smartAlertIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  smartAlertTitle: {
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 2,
  },
  smartAlertDesc: {
    fontSize: 11,
    color: '#616161',
    lineHeight: 15,
  },
  smartAlertProfiles: {
    fontSize: 10,
    color: '#9E9E9E',
    marginTop: 4,
    fontStyle: 'italic',
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#E8F5E9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  systemTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2E7D32',
  },
  systemSubtitle: {
    fontSize: 14,
    color: '#8E8E93',
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#F2F2F7',
  },
  statusItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#4CAF50',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  quickAccessGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  quickCard: {
    width: (width - 56) / 2,
    padding: 16,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.sm,
  },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  quickTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1C1C1E',
    textAlign: 'center',
  },
  emergencyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FF3B30',
    marginHorizontal: 20,
    marginBottom: 8,
    padding: 16,
    borderRadius: 20,
    ...Shadows.md,
    elevation: 6,
  },
  emergencyIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  emergencyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFF',
  },
  emergencySubtitle: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.9)',
    marginTop: 2,
  },
  firstAidCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#00897B',
    marginHorizontal: 20,
    marginBottom: 24,
    padding: 16,
    borderRadius: 20,
    ...Shadows.md,
    elevation: 6,
  },
  firstAidIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  firstAidTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFF',
  },
  firstAidSubtitle: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.9)',
    marginTop: 2,
  },
  firstAidBadge: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  firstAidBadgeText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  menuButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    marginHorizontal: 20,
    padding: 16,
    borderRadius: 16,
    ...Shadows.sm,
  },
  menuText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#1C1C1E',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    maxHeight: '60%',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: 20,
    textAlign: 'center',
  },
  profileOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#F5F5F7',
    marginBottom: 12,
  },
  profileOptionSelected: {
    backgroundColor: '#E3F2FD',
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  optionAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  optionName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.textPrimary,
  },
  optionSub: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  emergencyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 20,
    marginBottom: 16,
    gap: 8,
  },
  emergencyButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emergencyNumber: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 4,
  },
  emergencyLabel: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '600',
    opacity: 0.9,
  },
  firstAidCard: {
    marginTop: 12,
    marginBottom: 12,
    borderRadius: 16,
    overflow: 'hidden',
  },
  firstAidGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 24,
    paddingHorizontal: 16,
  },
  firstAidIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  firstAidContent: {
    flex: 1,
  },
  firstAidTitle: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  firstAidSubtitle: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 14,
    marginTop: 2,
  },
  firstAidBadge: {
    backgroundColor: 'rgba(255,255,255,0.3)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  firstAidBadgeText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  // Welcome Modal Styles
  welcomeOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  welcomeCard: {
    borderRadius: 24,
    overflow: 'hidden',
    width: '100%',
    maxWidth: 320,
    ...Shadows.lg,
  },
  welcomeGradient: {
    alignItems: 'center',
    paddingVertical: 40,
    paddingHorizontal: 24,
  },
  welcomeTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFF',
    marginTop: 16,
  },
  welcomeMessage: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.95)',
    textAlign: 'center',
    marginTop: 12,
    lineHeight: 24,
  },
  welcomeButton: {
    backgroundColor: '#FFF',
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 30,
    marginTop: 28,
  },
  welcomeButtonText: {
    color: Colors.primary,
    fontSize: 16,
    fontWeight: 'bold',
  },
  // Dropdown de Perfis - Estilo Compacto
  dropdownOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  dropdownContainer: {
    position: 'absolute',
    top: 100,
    right: 16,
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 8,
    minWidth: 200,
    maxWidth: 260,
    ...Shadows.lg,
    elevation: 8,
  },
  dropdownHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
    marginBottom: 4,
  },
  dropdownTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#666',
  },
  dropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
    gap: 10,
  },
  dropdownItemActive: {
    backgroundColor: Colors.primary + '15',
  },
  dropdownAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dropdownPhoto: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  dropdownName: {
    flex: 1,
    fontSize: 15,
    color: '#333',
    fontWeight: '500',
  },
  dropdownNameActive: {
    color: Colors.primary,
    fontWeight: '600',
  },
  dropdownEditBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    marginTop: 4,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    gap: 6,
  },
  dropdownEditText: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '500',
  },
});

