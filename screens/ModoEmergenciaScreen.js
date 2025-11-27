import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, StatusBar, Linking } from 'react-native';
import CustomIcon from '../components/CustomIcon';

const ModoEmergenciaScreen = ({ navigation }) => {
  const [mostrarInfo, setMostrarInfo] = useState(false);

  const ligarEmergencia = (numero) => {
    Linking.openURL(`tel:${numero}`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#E53935" />

      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.exitButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.exitIcon}>✚</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.homeButton}
          onPress={() => navigation.navigate('Home')}
        >
          <CustomIcon name="home" size={24} />
          <Text style={styles.homeText}>Sair do Modo Emergencia</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.banner}>
        <Text style={styles.bannerTitle}>MODO DE</Text>
        <Text style={styles.bannerTitle}>EMERGENCIA ATIVO</Text>
        
        <View style={styles.locationRow}>
          <Text style={styles.locationIcon}>📍</Text>
          <Text style={styles.locationText}>123 Main Street, Sao Paulo, SP, Brazil</Text>
        </View>

        <View style={styles.timeRow}>
          <Text style={styles.timeIcon}>🕐</Text>
          <Text style={styles.timeText}>{new Date().toLocaleString('pt-BR')}</Text>
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <TouchableOpacity 
          style={styles.inicioButton}
          onPress={() => navigation.navigate('Home')}
        >
          <CustomIcon name="home" size={24} />
          <Text style={styles.inicioText}>Inicio</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.emergencyCallButton} activeOpacity={0.8}>
          <Text style={styles.emergencyIcon}>📍</Text>
          <Text style={styles.emergencyTitle}>CHAMAR SERVICOS DE</Text>
          <Text style={styles.emergencyTitle}>EMERGENCIA</Text>
          <Text style={styles.emergencyNumbers}>SAMU: 192 | Bombeiros: 193 | Policia: 190</Text>
        </TouchableOpacity>

        <View style={styles.actionsRow}>
          <TouchableOpacity 
            style={styles.actionCard}
            onPress={() => navigation.navigate('EmergenciaScreen')}
          >
            <CustomIcon name="hospital" size={24} />
            <Text style={styles.actionTitle}>SOS Familia</Text>
            <Text style={styles.actionSubtitle}>Instrucoes passo a passo</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.actionCard}
            onPress={() => navigation.navigate('ContatosEmergencia')}
          >
            <CustomIcon name="telefone-emergencia" size={24} />
            <Text style={styles.actionTitle}>Contatos de Emergencia</Text>
            <Text style={styles.actionSubtitle}>Ligar para familia e amigos</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity 
          style={styles.medicalCard}
          onPress={() => setMostrarInfo(!mostrarInfo)}
        >
          <View style={styles.medicalHeader}>
            <CustomIcon name="hospital" size={24} />
            <Text style={styles.medicalTitle}>Medical Information</Text>
          </View>

          {mostrarInfo && (
            <View style={styles.medicalInfo}>
              <View style={styles.infoRow}>
                <CustomIcon name="alerta" size={24} />
                <View style={styles.infoContent}>
                  <Text style={styles.infoLabel}>Allergies</Text>
                  <Text style={styles.infoText}>Penicilina, Frutos do Mar, Amendoim</Text>
                </View>
              </View>

              <View style={styles.infoRow}>
                <Text style={styles.infoIcon}>💊</Text>
                <View style={styles.infoContent}>
                  <Text style={styles.infoLabel}>Current Medications</Text>
                  <Text style={styles.infoText}>Lisinopril 10mg, Metformina 500mg, Aspirina 81mg</Text>
                </View>
              </View>

              <View style={styles.infoRow}>
                <Text style={styles.infoIcon}>🩺</Text>
                <View style={styles.infoContent}>
                  <Text style={styles.infoLabel}>Medical Conditions</Text>
                  <Text style={styles.infoText}>Diabetes Tipo 2, Hipertensao, Asma</Text>
                </View>
              </View>

              <View style={styles.infoRow}>
                <Text style={styles.infoIcon}>🩸</Text>
                <View style={styles.infoContent}>
                  <Text style={styles.infoLabel}>Blood Type</Text>
                  <Text style={styles.infoText}>O+</Text>
                </View>
              </View>
            </View>
          )}
        </TouchableOpacity>

        <TouchableOpacity style={styles.quickActionsButton}>
          <Text style={styles.quickActionsText}>Mostrar Acoes Rapidas</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E53935',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  exitButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    transform: [{ rotate: '45deg' }],
  },
  exitIcon: {
    fontSize: 24,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  homeButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  homeIcon: {
    fontSize: 18,
    marginRight: 8,
  },
  homeText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  banner: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  bannerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
  },
  locationIcon: {
    fontSize: 16,
    marginRight: 6,
  },
  locationText: {
    color: '#FFFFFF',
    fontSize: 13,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  timeIcon: {
    fontSize: 16,
    marginRight: 6,
  },
  timeText: {
    color: '#FFFFFF',
    fontSize: 13,
  },
  scrollView: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  inicioButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1565C0',
    marginHorizontal: 20,
    marginTop: 20,
    paddingVertical: 14,
    borderRadius: 12,
  },
  inicioIcon: {
    fontSize: 18,
    marginRight: 8,
  },
  inicioText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  emergencyCallButton: {
    backgroundColor: '#E53935',
    marginHorizontal: 20,
    marginTop: 16,
    paddingVertical: 24,
    borderRadius: 16,
    alignItems: 'center',
    elevation: 8,
  },
  emergencyIcon: {
    fontSize: 40,
    marginBottom: 8,
  },
  emergencyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  emergencyNumbers: {
    fontSize: 14,
    color: '#FFFFFF',
    marginTop: 12,
    fontWeight: '600',
  },
  actionsRow: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginTop: 16,
    justifyContent: 'space-between',
  },
  actionCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    alignItems: 'center',
    marginHorizontal: 6,
  },
  actionIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  actionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#212121',
    textAlign: 'center',
    marginBottom: 4,
  },
  actionSubtitle: {
    fontSize: 11,
    color: '#757575',
    textAlign: 'center',
  },
  medicalCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginTop: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    overflow: 'hidden',
  },
  medicalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  medicalIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  medicalTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#212121',
  },
  medicalInfo: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  infoIcon: {
    fontSize: 20,
    marginRight: 12,
    marginTop: 2,
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#212121',
    marginBottom: 4,
  },
  infoText: {
    fontSize: 13,
    color: '#757575',
    lineHeight: 18,
  },
  quickActionsButton: {
    marginHorizontal: 20,
    marginTop: 16,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    alignItems: 'center',
  },
  quickActionsText: {
    fontSize: 14,
    color: '#757575',
    fontWeight: '600',
  },
});

export default ModoEmergenciaScreen;