// navigation/TabNavigator.js

import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator } from "@react-navigation/stack";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Colors } from "../utils/Theme";

// TELAS PRINCIPAIS
import DashboardModernizado from "../screens/DashboardModernizado";
import DashboardInteligenteScreen from "../screens/DashboardInteligenteScreen";
import EmergenciaScreen from "../screens/EmergenciaScreen";
import EmergenciaModernoScreen from "../screens/EmergenciaModernoScreen";
import PerfisScreen from "../screens/PerfisScreen";

// MENUS (NÍVEL 2)
import EmergenciasMenu from "../screens/menus/EmergenciasMenuScreen";
import RiscosMenu from "../screens/menus/RiscosMenuScreen";
import SegurancaIdadeMenu from "../screens/menus/SegurancaIdadeMenuScreen";
import ChecklistsMenu from "../screens/ChecklistsMenu";
import FerramentasMenu from "../screens/menus/FerramentasMenuScreen";
import PerfilMenu from "../screens/PerfilMenu";

// TELAS DE NAVEGAÇÃO
import SegurancaPorIdadeScreen from "../screens/SegurancaPorIdadeScreen";
import GuiaSegurancaScreen from "../screens/GuiaSegurancaScreen";
import DetalhesSegurancaScreen from "../screens/DetalhesSegurancaScreen";
import ChecklistScreen from "../screens/ChecklistScreen";
import MedicationListScreen from "../screens/MedicationListScreen";
import EmConstrucaoScreen from "../screens/EmConstrucaoScreen";

// PERFIS
import AddPerfilScreen from "../screens/AddPerfilScreen";
import AddPetScreen from "../screens/AddPetScreen";
import PerfilDetalhesScreen from "../screens/PerfilDetalhesScreen";

// OUTROS
import AddMedicationScreen from "../screens/AddMedicationScreen";
import ProtocoloDetalhesScreen from "../screens/ProtocoloDetalhesScreen";
import ConquistasScreen from "../screens/ConquistasScreen";
import ChecklistAuditScreen from "../screens/ChecklistAuditScreen";
import BriefingScreen from "../screens/BriefingScreen";
import KnowledgeHubScreen from "../screens/KnowledgeHubScreen";
import NotificacoesInteligentesScreen from "../screens/NotificacoesInteligentesScreen";
import CiatoxDetailScreen from '../screens/CiatoxDetailScreen';
import PlantasToxicasScreen from '../screens/PlantasToxicasScreen';
import AnimaisPeconhentosScreen from '../screens/AnimaisPeconhentosScreen';
import PrimeirosSocorrosCompletosScreen from '../screens/PrimeirosSocorrosCompletosScreen';
import AssistentePrevencaoIAScreen from '../screens/AssistentePrevencaoIAScreen';
import MapeamentoRiscosScreen from '../screens/MapeamentoRiscosScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

/* ---------------- STACK DO PERFIL ---------------- */
function PerfilStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="PerfisScreen" component={PerfisScreen} />
      <Stack.Screen name="AddPerfilScreen" component={AddPerfilScreen} />
      <Stack.Screen name="AddPetScreen" component={AddPetScreen} />
      <Stack.Screen name="PerfilDetalhesScreen" component={PerfilDetalhesScreen} />
    </Stack.Navigator>
  );
}

/* ---------------- TABS ---------------- */
export default function TabNavigator() {
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.textTertiary,
        tabBarShowLabel: true,
        tabBarStyle: {
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          borderTopWidth: 0,
          elevation: 8,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.1,
          shadowRadius: 8,
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          paddingBottom: Math.max(insets.bottom, 10),
          paddingTop: 10,
          height: 60 + Math.max(insets.bottom, 10),
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
        },
        tabBarIcon: ({ color, size, focused }) => {
          let iconName;

          switch (route.name) {
            case "Home":
              iconName = focused ? "home" : "home-outline";
              break;
            case "Aprender":
              iconName = focused ? "book" : "book-outline";
              break;
            case "Checklists":
              iconName = focused ? "checkbox" : "checkbox-outline";
              break;
            case "SOS":
              iconName = focused ? "medical" : "medical-outline";
              break;
            case "Perfil":
              iconName = focused ? "person" : "person-outline";
              break;
            default:
              iconName = "ellipse";
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >

      <Tab.Screen
        name="Home"
        component={DashboardModernizado}
        options={{ tabBarLabel: 'Início' }}
      />

      <Tab.Screen
        name="Aprender"
        component={GuiaSegurancaScreen}
        options={{ tabBarLabel: 'Conhecimento' }}
      />

      <Tab.Screen
        name="Checklists"
        component={ChecklistScreen}
        options={{ tabBarLabel: 'Checklists' }}
      />

      <Tab.Screen
        name="SOS"
        component={EmergenciaModernoScreen}
        options={{ tabBarLabel: 'SOS' }}
      />

      <Tab.Screen
        name="Perfil"
        component={PerfilStack}
        options={{ tabBarLabel: 'Perfil' }}
      />

    </Tab.Navigator>
  );
}
