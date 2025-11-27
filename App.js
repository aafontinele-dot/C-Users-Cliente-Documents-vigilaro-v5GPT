// App.js
import React, { useState, useEffect, useCallback, useRef } from "react";
import { View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { SafeAreaProvider } from "react-native-safe-area-context";
import * as SplashScreen from "expo-splash-screen";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ThemeProvider } from "./utils/ThemeContext";

// TELAS DE ONBOARDING / INÍCIO
import BoasVindasScreen from "./screens/BoasVindasScreen";
import PerfilWizardScreen from "./screens/PerfilWizardScreen";
import KitEmergenciaScreen from './screens/KitEmergenciaScreen';
import KitPrimeirosSocorrosScreen from './screens/KitPrimeirosSocorrosScreen';
import ContactsScreen from './screens/ContactsScreen';
import MedicationsScreen from './screens/MedicationsScreen';
import BriefingWizardScreen from './screens/BriefingWizardScreen';
import EmergenciaPetScreen from './screens/EmergenciaPetScreen';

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
import TermsModal from "./components/TermsModal";
import AchievementToast from "./components/AchievementToast";
import GamificationService from "./services/GamificationService";
import AssistantFAB from "./components/AssistantFAB";

// Manter o splash screen visível enquanto carregamos recursos
SplashScreen.preventAutoHideAsync();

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
      try {
        // Verificar se já existe perfil E briefing criado
        const perfis = await AsyncStorage.getItem("@perfis");
        const briefing = await AsyncStorage.getItem("@briefing_data");

        const hasProfile = perfis && JSON.parse(perfis).length > 0;
        const hasBriefing = briefing && JSON.parse(briefing).tipo;

        if (hasProfile && hasBriefing) {
          setInitialRoute("MainTabs");
        } else {
          setInitialRoute("BoasVindas");
        }

        // Manter splash por 7 segundos conforme solicitado
        await new Promise(resolve => setTimeout(resolve, 7000));
      } catch (e) {
        console.warn(e);
      } finally {
        setAppIsReady(true);
      }
    }

    prepare();

    // Configurar listener de gamificação
    GamificationService.setToastListener((data) => {
      setToastData(data);
      setToastVisible(true);
    });
  }, []);

  const onLayoutRootView = useCallback(async () => {
    if (appIsReady) {
      await SplashScreen.hideAsync();
    }
  }, [appIsReady]);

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
    "Briefing",
    "Home", // Inside MainTabs
    "Scanner", // Inside MainTabs or Stack
    "SOSEmergencyMode",
    "AddPerfil",
    "AssistentePrevencaoIAScreen",
    "TermsModal"
  ];

  const showFAB = !hiddenRoutes.includes(currentRoute);

  if (!appIsReady) {
    return null;
  }

  return (
    <ThemeProvider>
      <SafeAreaProvider>
        <View style={{ flex: 1 }} onLayout={onLayoutRootView}>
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

              {/* Tela de criação de perfil */}
              <Stack.Screen name="AddPerfil" component={AddPerfilScreen} />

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
              <Stack.Screen name="SegurancaIdadeMenu" component={require('./screens/menus/SegurancaIdadeMenuScreen').default} />
              <Stack.Screen name="AgeGroupDetail" component={require('./screens/AgeGroupDetailScreen').default} />
              <Stack.Screen name="KitEmergencia" component={require('./screens/KitEmergenciaScreen').default} />
              <Stack.Screen name="KitPrimeirosSocorros" component={KitPrimeirosSocorrosScreen} />
              <Stack.Screen name="Contacts" component={ContactsScreen} />
              <Stack.Screen name="Medications" component={MedicationsScreen} />
              <Stack.Screen name="BriefingWizard" component={BriefingWizardScreen} />
              <Stack.Screen name="EmergenciaPet" component={EmergenciaPetScreen} />
              <Stack.Screen name="SOSEmergencyMode" component={require('./screens/SOSEmergencyModeScreen').default} />
              <Stack.Screen name="FerramentasMenu" component={require('./screens/menus/FerramentasMenuScreen').default} />

              {/* Scanner IA (Full Screen) */}
              <Stack.Screen name="Scanner" component={ScannerScreen} />
              <Stack.Screen name="ChatScreen" component={require('./screens/ChatScreen').default} />

              {/* Conteúdo Específico */}
              <Stack.Screen name="UtensiliosDomesticos" component={require('./screens/UtensiliosDomesticosScreen').default} />
              <Stack.Screen name="PrimeirosSocorros" component={require('./screens/PrimeirosSocorrosScreen').default} />
              <Stack.Screen name="RiscosFisicos" component={require('./screens/RiscosFisicosScreen').default} />
              <Stack.Screen name="ProdutosPerigosos" component={require('./screens/ProdutosPerigososScreen').default} />
              <Stack.Screen name="AssistentePrevencaoIAScreen" component={require('./screens/AssistentePrevencaoIAScreen').default} />
              <Stack.Screen name="PlantasToxicas" component={require('./screens/PlantasToxicasScreen').default} />
              <Stack.Screen name="AnimaisPeconhentos" component={require('./screens/AnimaisPeconhentosScreen').default} />
              <Stack.Screen name="AreasExternas" component={require('./screens/AreasExternasScreen').default} />
              <Stack.Screen name="ManutencaoGeral" component={require('./screens/ManutencaoGeralScreen').default} />

              {/* Detalhes de Conteúdo */}
              <Stack.Screen name="PlantaDetail" component={require('./screens/PlantaDetailScreen').default} />
              <Stack.Screen name="AnimaisDetail" component={require('./screens/AnimaisDetailScreen').default} />
              <Stack.Screen name="ProdutoDetail" component={require('./screens/ProdutoDetailScreen').default} />
              <Stack.Screen name="ChecklistAuditScreen" component={require('./screens/ChecklistAuditScreen').default} />
            </Stack.Navigator>

            {/* Global FAB */}
            {showFAB && (
              <View style={{ position: 'absolute', bottom: 0, right: 0 }}>
                <AssistantFAB onPress={() => {
                  if (navigationRef.current) {
                    navigationRef.current.navigate('AssistentePrevencaoIAScreen');
                  }
                }} />
              </View>
            )}
          </NavigationContainer>
        </View>
      </SafeAreaProvider>
    </ThemeProvider>
  );
}
