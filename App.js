// App.js
import React, { useState, useEffect, useCallback, useRef } from "react";
import { View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { SafeAreaProvider } from "react-native-safe-area-context";
import * as SplashScreen from "expo-splash-screen";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ThemeProvider } from "./utils/ThemeContext";
import { ProfileProvider } from "./contexts/ProfileContext";

// TELAS DE ONBOARDING / INÍCIO
import BoasVindasScreen from "./screens/BoasVindasScreen";
import PerfilWizardScreen from "./screens/PerfilWizardScreen";
import TeoriaFogoScreen from './screens/TeoriaFogoScreen';
import KitEmergenciaScreen from './screens/KitEmergenciaScreen';
import KitPrimeirosSocorrosScreen from './screens/KitPrimeirosSocorrosScreen';
import KitRemediosScreen from './screens/KitRemediosScreen';

import MedicationsScreen from './screens/MedicationsScreen';
import BriefingWizardScreen from './screens/BriefingWizardScreen';
import MoradiaConfigScreen from './screens/MoradiaConfigScreen';
import SobreScreen from './screens/SobreScreen';
import HomeAuditScreen from './screens/HomeAuditScreen';
import HomeCompletaScreen from './screens/HomeCompletaScreen';
import EmergenciaPetScreen from './screens/EmergenciaPetScreen';
import CustomSplashScreen from './screens/CustomSplashScreen';

// NAVEGAÇÃO PRINCIPAL (TABS)
import TabNavigator from "./navigation/TabNavigator";

// TELAS ADICIONAIS
import AddPerfilScreen from "./screens/AddPerfilScreen";
import SituacoesTemporariasScreen from "./screens/SituacoesTemporariasScreen";
import ModoSituacaoAtivaScreen from "./screens/ModoSituacaoAtivaScreen";
import EncerrarSituacaoScreen from "./screens/EncerrarSituacaoScreen";

// FLUXO DE REFORMA
import RenovationTypeScreen from "./screens/RenovationFlow/RenovationTypeScreen";
import ChecklistReformaScreen from "./screens/ChecklistReformaScreen";

// FLUXO DE VISITAS
import VisitTypeScreen from "./screens/VisitFlow/VisitTypeScreen";
import VisitRiskFormScreen from "./screens/VisitFlow/VisitRiskFormScreen";
import ChecklistVisitScreen from "./screens/ChecklistVisitScreen";

// SCANNER & GAMIFICATION & TERMS
import ScannerScreen from "./screens/ScannerScreen";
import TermosCondicoesScreen from "./screens/TermosCondicoesScreen";
import TermsModal from "./components/TermsModal";
import AchievementToast from "./components/AchievementToast";
import GamificationService from "./services/GamificationService";
import EmergencyFAB from "./components/EmergencyFAB";
import VoiceAssistantFAB from "./components/VoiceAssistantFAB";
import SubscriptionService from "./services/SubscriptionService";
import UsageLimitsService from "./services/UsageLimitsService";
import ProfileService from "./services/ProfileService";

// Manter o splash screen visível enquanto carregamos recursos
SplashScreen.preventAutoHideAsync();

import EletrodomesticosScreen from "./screens/EletrodomesticosScreen";

const Stack = createStackNavigator();

export default function App() {
  const [appIsReady, setAppIsReady] = useState(false);
  const [initialRoute, setInitialRoute] = useState("BoasVindas");
  const [toastData, setToastData] = useState(null);
  const [toastVisible, setToastVisible] = useState(false);

  // Navigation Ref for FAB
  const navigationRef = useRef();
  const [currentRoute, setCurrentRoute] = useState("BoasVindas");

  useEffect(() => {
    async function prepare() {
      console.log("🚀 [App.js] Iniciando sequência de boot com Timeout Blindado...");

      const bootSequence = async () => {
        try {
          console.log('🚀 App: bootSequence start');

          // Tentar usar o novo ProfileService
          let initialRouteDecided = false;

          try {
            const isOnboardingCompleto = await ProfileService.isOnboardingCompleto();
            console.log('📦 ProfileService.isOnboardingCompleto:', isOnboardingCompleto);

            if (isOnboardingCompleto) {
              setInitialRoute("MainTabs");
              initialRouteDecided = true;
            } else {
              // Verificar se tem moradia configurada
              const moradia = await ProfileService.getMoradia();
              console.log('🏠 ProfileService.getMoradia:', moradia?.tipo);

              if (moradia && moradia.tipo) {
                // Moradia OK, falta perfil
                setInitialRoute("BriefingWizard");
              } else {
                // Precisa configurar moradia primeiro
                setInitialRoute("MoradiaConfig");
              }
              initialRouteDecided = true;
            }
          } catch (profileError) {
            console.warn('⚠️ ProfileService error, using legacy fallback:', profileError.message);
          }

          // Fallback: usar sistema antigo se ProfileService falhar
          if (!initialRouteDecided) {
            console.log('🔄 Usando fallback legado...');
            const securityProfile = await AsyncStorage.getItem("@user_security_profile");
            if (securityProfile) {
              setInitialRoute("MainTabs");
            } else {
              setInitialRoute("BriefingWizard");
            }
          }

          console.log('✅ bootSequence finished');

        } catch (e) {
          console.warn('❌ bootSequence error:', e);
          throw e;
        }
      };

      // Timeout forçado
      const timeoutGuard = new Promise(resolve => {
        setTimeout(() => {
          console.error("⏰ TIMEOUT! Forcing App Start.");
          resolve();
        }, 4000); // 4 segundos máx
      });

      // Race
      try {
        await Promise.race([bootSequence(), timeoutGuard]);
      } catch (e) {
        console.error('❌ Falha fatal no boot:', e);
        setInitialRoute("BriefingWizard");
      } finally {
        console.log("🏁 Liberando App...");
        setAppIsReady(true);
        // Esconder a splash screen nativa assim que estiver pronto
        try {
          await SplashScreen.hideAsync();
        } catch (e) { console.warn("Splash hide error", e); }
      }
    }

    prepare();

    // Configurar listener de gamificação
    GamificationService.setToastListener((data) => {
      setToastData(data);
      setToastVisible(true);
    });

    // Inicializar SubscriptionService (RevenueCat)
    SubscriptionService.initialize();

    // Inicializar UsageLimitsService (controle de limites generosos)
    UsageLimitsService.initialize();
  }, []);

  // Removido onLayoutRootView pois já escondemos a splash no useEffect
  // const onLayoutRootView = useCallback(async () => {
  //   if (appIsReady) {
  //     await SplashScreen.hideAsync();
  //   }
  // }, [appIsReady]);

  const handleStateChange = () => {
    const state = navigationRef.current.getRootState();
    if (!state) return;

    let routeName = state.routes[state.index].name;
    let currentState = state;

    // Drill down to find the active leaf route
    while (currentState.routes[currentState.index].state) {
      currentState = currentState.routes[currentState.index].state;
      routeName = currentState.routes[currentState.index].name;
    }

    setCurrentRoute(routeName);
  };

  // Screens where FAB should be HIDDEN
  const hiddenRoutes = [
    "BoasVindas",
    "PerfilWizard",
    // "BriefingWizard", // Enabled FAB here
    "Briefing",
    "Home", // Inside MainTabs
    "Dashboard", // Explicitly hide on Dashboard
    "Scanner", // Inside MainTabs or Stack
    "SOSEmergencyMode",
    "AddPerfil",
    "AssistentePrevencaoIAScreen",
    "TermsModal"
  ];

  // Screens where Emergency FAB should be HIDDEN
  // VoiceAssistantFAB appears on all screens except these
  const hiddenEmergencyRoutes = [
    "BoasVindas",
    "PerfilWizard",
    "Briefing",
    "BriefingWizard",
    // "Home" removido - usuário quer chat na Home
    "Dashboard",  // Alias for Home
    "SOSEmergencyMode", // Already on emergency screen
    "EmergenciaPet",
    "EmergenciaModernoScreen",
    "TermsModal"
  ];

  const showFAB = !hiddenRoutes.includes(currentRoute);
  const showEmergencyFAB = !hiddenEmergencyRoutes.includes(currentRoute);

  // const [showCustomSplash, setShowCustomSplash] = useState(true);
  const [showCustomSplash, setShowCustomSplash] = useState(false); // DEBUG: Desativado para teste

  // DEBUG: Log para verificar se splash está sendo chamada
  console.log("🚀 showCustomSplash:", showCustomSplash);

  /* BLINDAGEM DE SPLASH: Desativado temporariamente
  if (showCustomSplash) {
    console.log("🎨 Renderizando CustomSplashScreen...");
    return <CustomSplashScreen onFinish={() => setShowCustomSplash(false)} />;
  }
  */

  if (!appIsReady) {
    return null;
  }

  return (
    <ProfileProvider>
      <ThemeProvider>
        <SafeAreaProvider>
          <View style={{ flex: 1 }}>
            <TermsModal />
            <AchievementToast
              visible={toastVisible}
              data={toastData}
              onHide={() => setToastVisible(false)}
            />
            <NavigationContainer
              ref={navigationRef}
              onStateChange={handleStateChange}
            >
              <Stack.Navigator
                initialRouteName={initialRoute}
                screenOptions={{ headerShown: false }}
              >
                {/* Fluxo inicial */}
                <Stack.Screen name="BoasVindas" component={BoasVindasScreen} />
                <Stack.Screen name="PerfilWizard" component={PerfilWizardScreen} />
                <Stack.Screen name="Briefing" component={require('./screens/BriefingScreen').default} />

                {/* App principal com tabs (Home, Scanner, Emergência, Perfil) */}
                <Stack.Screen name="MainTabs" component={TabNavigator} />

                {/* Onboarding Moradia */}
                <Stack.Screen name="MoradiaConfig" component={MoradiaConfigScreen} />

                {/* Tela de criação de perfil */}
                <Stack.Screen name="AddPerfil" component={AddPerfilScreen} />
                <Stack.Screen name="ProfileRiskSummary" component={require('./screens/ProfileRiskSummaryScreen').default} />

                {/* Situações Temporárias */}
                <Stack.Screen name="SituacoesTemporarias" component={SituacoesTemporariasScreen} />
                <Stack.Screen name="ModoSituacaoAtiva" component={ModoSituacaoAtivaScreen} />
                <Stack.Screen name="EncerrarSituacao" component={EncerrarSituacaoScreen} />

                {/* Fluxo de Reforma */}
                <Stack.Screen name="RenovationType" component={RenovationTypeScreen} />
                <Stack.Screen name="ChecklistReforma" component={ChecklistReformaScreen} />

                {/* Fluxo de Visitas */}
                <Stack.Screen name="VisitType" component={VisitTypeScreen} />
                <Stack.Screen name="VisitRiskForm" component={VisitRiskFormScreen} />
                <Stack.Screen name="ChecklistVisit" component={ChecklistVisitScreen} />

                {/* Menus de Nível 2 */}
                <Stack.Screen name="EmergenciasMenu" component={require('./screens/menus/EmergenciasMenuScreen').default} />
                <Stack.Screen name="RiscosMenu" component={require('./screens/menus/RiscosMenuScreen').default} />
                <Stack.Screen name="FasesVidaMenu" component={require('./screens/menus/SegurancaIdadeMenuScreen').default} />
                <Stack.Screen name="GestanteMenu" component={require('./screens/menus/GestanteMenuScreen').default} />
                <Stack.Screen name="LazerFeriasMenu" component={require('./screens/menus/LazerFeriasMenuScreen').default} />
                <Stack.Screen name="SegurancaFerias" component={require('./screens/SegurancaFeriasScreen').default} />
                <Stack.Screen name="AgeGroupDetail" component={require('./screens/AgeGroupDetailScreen').default} />
                <Stack.Screen name="KitEmergencia" component={require('./screens/KitEmergenciaScreen').default} />
                <Stack.Screen name="KitPrimeirosSocorros" component={KitPrimeirosSocorrosScreen} />
                <Stack.Screen name="KitRemedios" component={KitRemediosScreen} />
                <Stack.Screen name="KitEPIs" component={require('./screens/KitEPIsScreen').default} />
                <Stack.Screen name="KitFerramentas" component={require('./screens/KitFerramentasScreen').default} />
                <Stack.Screen name="UrgentContacts" component={require('./screens/UrgentContactsScreen').default} />
                <Stack.Screen name="Medications" component={MedicationsScreen} />
                <Stack.Screen name="BriefingWizard" component={BriefingWizardScreen} />
                <Stack.Screen name="Sobre" component={SobreScreen} />
                <Stack.Screen name="HomeAudit" component={HomeAuditScreen} />
                <Stack.Screen name="HomeCompleta" component={HomeCompletaScreen} />
                <Stack.Screen name="EmergenciaPet" component={EmergenciaPetScreen} />
                <Stack.Screen name="SOSEmergencyMode" component={require('./screens/SOSEmergencyModeScreen').default} />
                <Stack.Screen name="FerramentasMenu" component={require('./screens/menus/FerramentasMenuScreen').default} />
                <Stack.Screen name="ChecklistsMenu" component={require('./screens/ChecklistsMenu').default} />
                <Stack.Screen name="IntroSafetyMenu" component={require('./screens/IntroSafetyMenuScreen').default} />
                <Stack.Screen name="ConceitoDetailScreen" component={require('./screens/ConceitoDetailScreen').default} />

                {/* Novos Hubs - Nova Arquitetura */}
                <Stack.Screen name="QuemProteger" component={require('./screens/QuemProtegerScreen').default} />
                <Stack.Screen name="OndeProteger" component={require('./screens/OndeProtegerScreen').default} />
                <Stack.Screen name="SOSFamilia" component={require('./screens/SOSFamiliaScreen').default} />
                <Stack.Screen name="SOSPets" component={require('./screens/SOSPetsScreen').default} />
                <Stack.Screen name="KitsHub" component={require('./screens/KitsHubScreen').default} />
                <Stack.Screen name="CentralSeguranca" component={require('./screens/CentralSegurancaScreen').default} />

                {/* Scanner IA (Full Screen) */}
                <Stack.Screen name="Scanner" component={ScannerScreen} />
                <Stack.Screen name="ChatScreen" component={require('./screens/ChatScreen').default} />
                <Stack.Screen name="VaccinationCard" component={require('./screens/VaccinationCardScreen').default} />

                {/* Conteúdo Específico */}
                <Stack.Screen name="UtensiliosDomesticos" component={require('./screens/UtensiliosDomesticosScreen').default} />
                <Stack.Screen name="PrimeirosSocorros" component={require('./screens/PrimeirosSocorrosScreen').default} />
                <Stack.Screen name="PrimeirosSocorrosEmergencia" component={require('./screens/PrimeirosSocorrosEmergenciaScreen').default} />
                <Stack.Screen name="RiscosFisicos" component={require('./screens/RiscosFisicosScreen').default} />
                <Stack.Screen name="ProdutosPerigosos" component={require('./screens/ProdutosPerigososScreen').default} />
                <Stack.Screen name="MedicalID" component={require('./screens/MedicalIDScreen').default} />
                <Stack.Screen name="PetPregnancy" component={require('./screens/PetPregnancyScreen').default} />
                <Stack.Screen name="HomeMapping" component={require('./screens/HomeMappingScreen').default} />
                <Stack.Screen name="AssistentePrevencaoIAScreen" component={require('./screens/AssistentePrevencaoIAScreen').default} />
                <Stack.Screen name="PlantasToxicas" component={require('./screens/PlantasToxicasScreen').default} />
                <Stack.Screen name="AnimaisPeconhentos" component={require('./screens/AnimaisPeconhentosScreen').default} />
                <Stack.Screen name="AreasExternas" component={require('./screens/AreasExternasScreen').default} />
                <Stack.Screen name="AreasInternas" component={require('./screens/AreasInternasScreen').default} />
                <Stack.Screen name="ManutencaoGeral" component={require('./screens/ManutencaoGeralScreen').default} />
                <Stack.Screen name="PlanoIncendio" component={require('./screens/PlanoIncendioScreen').default} />
                <Stack.Screen name="TeoriaFogo" component={TeoriaFogoScreen} />
                <Stack.Screen name="Eletrodomesticos" component={EletrodomesticosScreen} />

                {/* Detalhes de Conteúdo */}
                <Stack.Screen name="PlantaDetail" component={require('./screens/PlantaDetailScreen').default} />
                <Stack.Screen name="AnimaisDetail" component={require('./screens/AnimaisDetailScreen').default} />
                <Stack.Screen name="ProdutoDetail" component={require('./screens/ProdutoDetailScreen').default} />
                <Stack.Screen name="ChecklistAuditScreen" component={require('./screens/ChecklistAuditScreen').default} />
                <Stack.Screen name="FerramentasTrabalho" component={require('./screens/FerramentasTrabalhoScreen').default} />
                <Stack.Screen name="Geofencing" component={require('./screens/GeofencingScreen').default} />
                <Stack.Screen name="GuiaSegurancaScreen" component={require('./screens/GuiaSegurancaScreen').default} />
                <Stack.Screen name="SeuPetSeguroScreen" component={require('./screens/SeuPetSeguroScreen').default} />
                <Stack.Screen name="KitsHubScreen" component={require('./screens/KitsHubScreen').default} />

                {/* Novas Telas de Segurança */}
                <Stack.Screen name="AlertasSazonais" component={require('./screens/AlertasSazonaisScreen').default} />
                <Stack.Screen name="EPIDomestico" component={require('./screens/EPIDomesticoScreen').default} />
                <Stack.Screen name="AcessoriosSeguranca" component={require('./screens/AcessoriosSegurancaScreen').default} />
                <Stack.Screen name="PetsMenu" component={require('./screens/menus/PetsMenuScreen').default} />
                <Stack.Screen name="EstatisticasAcidentes" component={require('./screens/EstatisticasAcidentesScreen').default} />
                <Stack.Screen name="VoiceConfig" component={require('./screens/VoiceConfigScreen').default} />

                {/* Rotas adicionadas na verificação final */}
                <Stack.Screen name="DispositivosSeguranca" component={require('./screens/DispositivosSegurancaScreen').default} />
                <Stack.Screen name="MapeamentoRiscos" component={require('./screens/MapeamentoRiscosScreen').default} />
                <Stack.Screen name="PlanoEmergencia" component={require('./screens/PlanoEmergenciaScreen').default} />
                <Stack.Screen name="BriefingScreen" component={require('./screens/BriefingScreen').default} />
                <Stack.Screen name="GuiaSeguranca" component={require('./screens/GuiaSegurancaScreen').default} />
                <Stack.Screen name="Relatorios" component={require('./screens/RelatoriosScreen').default} />
                <Stack.Screen name="Checklist" component={require('./screens/ChecklistScreen').default} />
                <Stack.Screen name="ProfileSelector" component={require('./screens/ProfileSelectorScreen').default} />

                <Stack.Screen name="UpgradePremium" component={require('./screens/UpgradePremiumScreen').default} options={{ presentation: 'modal' }} />
                <Stack.Screen name="TermosCondicoes" component={TermosCondicoesScreen} />
              </Stack.Navigator>

              {/* FAB Global: Assistente de Voz (aparece em todas as telas) */}
              {showEmergencyFAB && (
                <VoiceAssistantFAB />
              )}

              {/* FAB Global: SOS (aparece em todas EXCETO Home - Home já tem SOS no TabBar) */}
              {showEmergencyFAB && currentRoute !== 'Home' && currentRoute !== 'Dashboard' && (
                <EmergencyFAB />
              )}
            </NavigationContainer>
          </View>
        </SafeAreaProvider>
      </ThemeProvider>
    </ProfileProvider>
  );
}
