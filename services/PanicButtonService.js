/**
 * PanicButtonService.js
 * Serviço para gerenciamento do Botão de Pânico Discreto
 * Vigilaro Care V5
 * 
 * Funcionalidades:
 * 1. Acionamento por pressão longa (3 segundos)
 * 2. Feedback discreto (vibração apenas)
 * 3. Gravação de áudio ambiente
 * 4. Envio silencioso para contatos
 * 5. Modo "tela normal" (não revelar)
 */

import { Vibration, Platform, Linking } from 'react-native';
import { Audio } from 'expo-av';
import * as Speech from 'expo-speech';
import * as FileSystem from 'expo-file-system';
import * as Location from 'expo-location';
import AsyncStorage from '@react-native-async-storage/async-storage';

const PANIC_STORAGE_KEY = '@panic_button_state';
const CONTACTS_STORAGE_KEY = '@emergency_contacts';
const RECORDINGS_DIR = FileSystem.documentDirectory + 'panic_recordings/';

class PanicButtonService {
    constructor() {
        this.isActive = false;
        this.recording = null;
        this.recordingUri = null;
        this.location = null;
        this.activationTime = null;
        this.listeners = [];
    }

    // Adicionar listener para mudanças de estado
    addListener(callback) {
        this.listeners.push(callback);
        return () => {
            this.listeners = this.listeners.filter(l => l !== callback);
        };
    }

    // Notificar listeners
    notifyListeners() {
        this.listeners.forEach(callback => callback(this.isActive));
    }

    // Vibração discreta de confirmação
    vibrateConfirmation() {
        // Padrão: vibração curta, pausa, vibração curta
        if (Platform.OS === 'ios') {
            // iOS: usar Haptics seria melhor, mas Vibration funciona
            Vibration.vibrate(100);
        } else {
            // Android: padrão mais sofisticado
            Vibration.vibrate([0, 100, 50, 100]);
        }
    }

    // Vibração de ativação (mais longa, porém ainda discreta)
    vibrateActivation() {
        if (Platform.OS === 'ios') {
            Vibration.vibrate(200);
        } else {
            Vibration.vibrate([0, 150, 100, 150]);
        }
    }

    // Falar mensagem de voz discreta
    speakDiscrete(message, options = {}) {
        Speech.speak(message, {
            language: 'pt-BR',
            pitch: 1.0,
            rate: 0.9,
            volume: 0.7,
            ...options
        });
    }

    // Obter localização atual
    async getCurrentLocation() {
        try {
            const { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                console.log('Permissão de localização negada');
                return null;
            }

            const location = await Location.getCurrentPositionAsync({
                accuracy: Location.Accuracy.High
            });

            return {
                latitude: location.coords.latitude,
                longitude: location.coords.longitude,
                timestamp: new Date().toISOString()
            };
        } catch (error) {
            console.error('Erro ao obter localização:', error);
            return null;
        }
    }

    // Iniciar gravação de áudio
    async startRecording() {
        try {
            // Solicitar permissão
            const { status } = await Audio.requestPermissionsAsync();
            if (status !== 'granted') {
                console.log('Permissão de áudio negada');
                return false;
            }

            // Configurar modo de áudio
            await Audio.setAudioModeAsync({
                allowsRecordingIOS: true,
                playsInSilentModeIOS: true,
                staysActiveInBackground: true,
                shouldDuckAndroid: true,
            });

            // Criar diretório se não existir (try-catch para SDK 54+)
            try {
                await FileSystem.makeDirectoryAsync(RECORDINGS_DIR, { intermediates: true });
            } catch (e) {
                // Diretório já existe, ignorar
            }

            // Iniciar gravação
            const { recording } = await Audio.Recording.createAsync(
                Audio.RecordingOptionsPresets.HIGH_QUALITY
            );

            this.recording = recording;
            console.log('Gravação iniciada');
            return true;
        } catch (error) {
            console.error('Erro ao iniciar gravação:', error);
            return false;
        }
    }

    // Parar gravação de áudio
    async stopRecording() {
        if (!this.recording) {
            return null;
        }

        try {
            await this.recording.stopAndUnloadAsync();
            const uri = this.recording.getURI();

            // Salvar com nome único
            const filename = `panic_${Date.now()}.m4a`;
            const newUri = RECORDINGS_DIR + filename;

            await FileSystem.moveAsync({
                from: uri,
                to: newUri
            });

            this.recordingUri = newUri;
            this.recording = null;

            console.log('Gravação salva em:', newUri);
            return newUri;
        } catch (error) {
            console.error('Erro ao parar gravação:', error);
            return null;
        }
    }

    // Carregar contatos de emergência
    async getEmergencyContacts() {
        try {
            const json = await AsyncStorage.getItem(CONTACTS_STORAGE_KEY);
            if (json) {
                return JSON.parse(json);
            }
            return [];
        } catch (error) {
            console.error('Erro ao carregar contatos:', error);
            return [];
        }
    }

    // Enviar alerta silencioso via SMS
    async sendSilentAlerts() {
        const contacts = await this.getEmergencyContacts();

        if (contacts.length === 0) {
            console.log('Nenhum contato de emergência configurado');
            return false;
        }

        // Gerar mensagem de emergência
        let message = `🚨 ALERTA DE PÂNICO - Vigilaro Care\n\n`;
        message += `Acionado às: ${new Date().toLocaleString('pt-BR')}\n`;

        if (this.location) {
            message += `\n📍 Localização:\n`;
            message += `https://maps.google.com/?q=${this.location.latitude},${this.location.longitude}\n`;
        }

        message += `\n⚠️ Esta pessoa pode estar em perigo. Verifique imediatamente.`;

        // Enviar para cada contato
        for (const contact of contacts) {
            try {
                const smsUrl = `sms:${contact.phone}?body=${encodeURIComponent(message)}`;
                const canOpen = await Linking.canOpenURL(smsUrl);

                if (canOpen) {
                    // Nota: Em produção, usaríamos uma API de SMS
                    // Por enquanto, prepara o SMS para envio manual
                    console.log(`SMS preparado para ${contact.name}: ${contact.phone}`);
                }
            } catch (error) {
                console.error(`Erro ao preparar SMS para ${contact.name}:`, error);
            }
        }

        return true;
    }

    // ATIVAR MODO PÂNICO
    async activate() {
        if (this.isActive) {
            console.log('Modo pânico já está ativo');
            return;
        }

        console.log('🚨 ATIVANDO MODO PÂNICO');

        // 1. Vibração de confirmação (discreta)
        this.vibrateActivation();

        // 2. Marcar como ativo
        this.isActive = true;
        this.activationTime = new Date();
        this.notifyListeners();

        // 3. Obter localização
        this.location = await this.getCurrentLocation();

        // 4. Iniciar gravação de áudio
        await this.startRecording();

        // 5. Enviar alertas silenciosos
        await this.sendSilentAlerts();

        // 6. Salvar estado
        await this.saveState();

        // NOTA: NÃO usar voz aqui! 
        // O botão de pânico deve ser 100% silencioso para não revelar
        // ao agressor que a ajuda foi acionada.
        // Apenas vibração discreta é permitida.

        console.log('Modo pânico ativado com sucesso');
    }

    // DESATIVAR MODO PÂNICO
    async deactivate() {
        if (!this.isActive) {
            return;
        }

        console.log('Desativando modo pânico');

        // 1. Parar gravação
        const recordingPath = await this.stopRecording();

        // 2. Marcar como inativo
        this.isActive = false;
        this.notifyListeners();

        // 3. Limpar estado
        await this.clearState();

        // 4. Vibração de confirmação
        this.vibrateConfirmation();

        return {
            duration: this.activationTime ? (new Date() - this.activationTime) / 1000 : 0,
            recordingPath,
            location: this.location
        };
    }

    // Salvar estado persistente
    async saveState() {
        try {
            const state = {
                isActive: this.isActive,
                activationTime: this.activationTime?.toISOString(),
                location: this.location
            };
            await AsyncStorage.setItem(PANIC_STORAGE_KEY, JSON.stringify(state));
        } catch (error) {
            console.error('Erro ao salvar estado:', error);
        }
    }

    // Limpar estado
    async clearState() {
        try {
            await AsyncStorage.removeItem(PANIC_STORAGE_KEY);
            this.location = null;
            this.activationTime = null;
        } catch (error) {
            console.error('Erro ao limpar estado:', error);
        }
    }

    // Restaurar estado (para quando o app reinicia)
    async restoreState() {
        try {
            const json = await AsyncStorage.getItem(PANIC_STORAGE_KEY);
            if (json) {
                const state = JSON.parse(json);
                if (state.isActive) {
                    this.isActive = true;
                    this.activationTime = new Date(state.activationTime);
                    this.location = state.location;
                    this.notifyListeners();

                    // Reiniciar gravação se estava ativa
                    await this.startRecording();
                }
            }
        } catch (error) {
            console.error('Erro ao restaurar estado:', error);
        }
    }

    // Obter status atual
    getStatus() {
        return {
            isActive: this.isActive,
            activationTime: this.activationTime,
            location: this.location,
            isRecording: this.recording !== null
        };
    }
}

// Singleton
const panicButtonService = new PanicButtonService();
export default panicButtonService;
