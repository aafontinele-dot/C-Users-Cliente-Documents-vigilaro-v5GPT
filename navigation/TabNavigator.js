// navigation/TabNavigator.js

import React from "react";
import { View, Text } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator } from "@react-navigation/stack";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Colors } from "../utils/Theme";

// TELAS PRINCIPAIS

import HomeScreen from '../screens/HomeScreen';
import HomeAuditScreen from '../screens/HomeAuditScreen';
import UrgentContactsScreen from '../screens/UrgentContactsScreen';
import MedicationsScreen from '../screens/MedicationsScreen';
import BriefingWizardScreen from '../screens/BriefingWizardScreen';


import EmergenciaScreen from "../screens/EmergenciaScreen";
import EmergenciaModernoScreen from "../screens/EmergenciaModernoScreen";
import PerfisScreen from "../screens/PerfisScreen";

// MENUS (NÍVEL 2)
import EmergenciasMenu from "../screens/menus/EmergenciasMenuScreen";
import RiscosMenu from "../screens/menus/RiscosMenuScreen";
import SegurancaIdadeMenu from "../screens/menus/SegurancaIdadeMenuScreen";
import ChecklistsMenu from "../screens/ChecklistsMenu";
import FerramentasMenu from "../screens/menus/FerramentasMenuScreen";


// TELAS DE NAVEGAÇÃO
import SegurancaPorIdadeScreen from "../screens/SegurancaPorIdadeScreen";
import GuiaSegurancaScreen from "../screens/GuiaSegurancaScreen";
import DetalhesSegurancaScreen from "../screens/DetalhesSegurancaScreen";
import ChecklistScreen from "../screens/ChecklistScreen";
import MedicationListScreen from "../screens/MedicationListScreen";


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

import AssistentePrevencaoIAScreen from '../screens/AssistentePrevencaoIAScreen';
import MapeamentoRiscosScreen from '../screens/MapeamentoRiscosScreen';
import FerramentasTrabalhoScreen from '../screens/FerramentasTrabalhoScreen';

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
            case "Verificar":
              iconName = focused ? "checkbox" : "checkbox-outline";
              break;
            case "Aprender":
              iconName = focused ? "book" : "book-outline";
              break;
            case "Perfil":
              iconName = focused ? "people" : "people-outline";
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
        component={HomeScreen}
        options={{
          tabBarLabel: 'Início',
        }}
      />

      <Tab.Screen
        name="Verificar"
        component={require('../screens/VerificarScreen').default}
        options={{ tabBarLabel: 'Verificar' }}
      />

      {/* SOS Central Button */}
      <Tab.Screen
        name="SOS"
        component={require('../screens/SOSEmergencyModeScreen').default}
        options={{
          tabBarLabel: '',
          tabBarIcon: ({ focused }) => (
            <View style={{
              position: 'absolute',
              top: -30,
              width: 70,
              height: 70,
              borderRadius: 35,
              backgroundColor: '#DC2626',
              justifyContent: 'center',
              alignItems: 'center',
              shadowColor: '#DC2626',
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.5,
              shadowRadius: 10,
              elevation: 10,
              borderWidth: 4,
              borderColor: '#FFF',
            }}>
              <Text style={{
                color: '#FFF',
                fontSize: 18,
                fontWeight: 'bold',
                letterSpacing: 1,
              }}>SOS</Text>
            </View>
          ),
        }}
        listeners={({ navigation }) => ({
          tabPress: (e) => {
            e.preventDefault();
            navigation.navigate('SOSEmergencyMode');
          },
        })}
      />

      <Tab.Screen
        name="Aprender"
        component={KnowledgeHubScreen}
        options={{ tabBarLabel: 'Aprender' }}
      />

      <Tab.Screen
        name="Scanner"
        component={require('../screens/ScannerScreen').default}
        options={{
          tabBarLabel: 'Scanner IA',
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons name={focused ? "camera" : "camera-outline"} size={size} color={color} />
          ),
        }}
      />

    </Tab.Navigator>
  );
}
