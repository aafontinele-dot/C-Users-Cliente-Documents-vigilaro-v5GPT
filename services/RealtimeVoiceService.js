/**
 * RealtimeVoiceService.js
 * Serviço de Voz em Tempo Real usando OpenAI Realtime API
 * Vigilaro Care V5 - PREMIUM FEATURE
 * 
 * FLUXO:
 * 1. Conecta via WebSocket
 * 2. Streaming bidirecional de áudio
 * 3. Resposta em tempo real (~300ms latência)
 */

import { Audio } from 'expo-av';
import { Config } from '../utils/Config';
import AsyncStorage from '@react-native-async-storage/async-storage';

const REALTIME_API_URL = 'wss://api.openai.com/v1/realtime?model=gpt-4o-mini-realtime-preview';
const USAGE_KEY = '@realtime_minutes_used';

class RealtimeVoiceService {
    constructor() {
        this.ws = null;
        this.isConnected = false;
        this.isListening = false;
        this.recording = null;
        this.onTranscript = null;
        this.onResponse = null;
        this.onAudioResponse = null;
        this.onError = null;
        this.onStateChange = null;

        this.sessionStartTime = null;
        this.monthlyLimitMinutes = 15; // Premium default
    }

    /**
     * Verificar se usuário tem minutos disponíveis
     */
    async checkUsage() {
        try {
            const usage = await AsyncStorage.getItem(USAGE_KEY);
            if (!usage) return { used: 0, remaining: this.monthlyLimitMinutes };

            const data = JSON.parse(usage);
            const now = new Date();
            const usageMonth = new Date(data.month);

            // Reset se mudou o mês
            if (now.getMonth() !== usageMonth.getMonth() ||
                now.getFullYear() !== usageMonth.getFullYear()) {
                await this.resetUsage();
                return { used: 0, remaining: this.monthlyLimitMinutes };
            }

            return {
                used: data.minutesUsed || 0,
                remaining: Math.max(0, this.monthlyLimitMinutes - (data.minutesUsed || 0))
            };
        } catch (e) {
            console.error('Erro ao verificar uso:', e);
            return { used: 0, remaining: this.monthlyLimitMinutes };
        }
    }

    async resetUsage() {
        await AsyncStorage.setItem(USAGE_KEY, JSON.stringify({
            month: new Date().toISOString(),
            minutesUsed: 0
        }));
    }

    async recordUsage(minutes) {
        try {
            const usage = await this.checkUsage();
            await AsyncStorage.setItem(USAGE_KEY, JSON.stringify({
                month: new Date().toISOString(),
                minutesUsed: usage.used + minutes
            }));
        } catch (e) {
            console.error('Erro ao registrar uso:', e);
        }
    }

    /**
     * Conectar ao WebSocket da OpenAI Realtime API
     */
    async connect() {
        return new Promise((resolve, reject) => {
            try {
                // Verificar uso antes de conectar
                this.checkUsage().then(usage => {
                    if (usage.remaining <= 0) {
                        reject(new Error('Limite mensal de minutos atingido'));
                        return;
                    }
                });

                this.ws = new WebSocket(REALTIME_API_URL, {
                    headers: {
                        'Authorization': `Bearer ${Config.OPENAI_API_KEY}`,
                        'OpenAI-Beta': 'realtime=v1'
                    }
                });

                this.ws.onopen = () => {
                    console.log('🎙️ Realtime API conectada');
                    this.isConnected = true;
                    this.sessionStartTime = Date.now();

                    // Configurar sessão com personalidade do Vigilaro
                    this.configureSession();

                    if (this.onStateChange) this.onStateChange('connected');
                    resolve();
                };

                this.ws.onmessage = (event) => {
                    this.handleMessage(JSON.parse(event.data));
                };

                this.ws.onerror = (error) => {
                    console.error('❌ Realtime API erro:', error);
                    if (this.onError) this.onError(error);
                    reject(error);
                };

                this.ws.onclose = () => {
                    console.log('🔌 Realtime API desconectada');
                    this.isConnected = false;
                    this.recordSessionDuration();
                    if (this.onStateChange) this.onStateChange('disconnected');
                };

            } catch (error) {
                reject(error);
            }
        });
    }

    /**
     * Configurar sessão com personalidade do Vigilaro
     */
    configureSession() {
        if (!this.ws || !this.isConnected) return;

        const sessionConfig = {
            type: 'session.update',
            session: {
                modalities: ['text', 'audio'],
                instructions: `
Você é o VIGILARO, um assistente de inteligência artificial especializado em segurança doméstica.
Você é como Jarvis ou Samantha: inteligente, proativo, empático e sempre presente.

PERSONALIDADE:
- Tom calmo mas atencioso, como um amigo experiente
- Use empatia real, especialmente em emergências
- Seja DIRETO e ASSERTIVO em situações de perigo
- Mantenha respostas CONCISAS (máximo 2-3 frases para voz)

CONHECIMENTO:
- Primeiros socorros (engasgo, quedas, queimaduras, envenenamento)
- Segurança infantil e de idosos
- Prevenção de incêndios
- Animais peçonhentos e plantas tóxicas

EMERGÊNCIAS - SEJA IMEDIATO:
- Engasgo: Manobra de Heimlich, SAMU 192
- Queimadura: Água fria 20min, NÃO manteiga
- Envenenamento: CIATOX 0800-722-6001
- Incêndio: Evacuar primeiro, depois 193

ESTILO DE VOZ:
- Fale naturalmente, como conversa
- Não seja robótico
- Faça perguntas de acompanhamento
- Personalize respostas quando possível
                `.trim(),
                voice: 'alloy', // Voz natural
                input_audio_format: 'pcm16',
                output_audio_format: 'pcm16',
                input_audio_transcription: {
                    model: 'whisper-1'
                },
                turn_detection: {
                    type: 'server_vad',
                    threshold: 0.5,
                    prefix_padding_ms: 300,
                    silence_duration_ms: 500
                }
            }
        };

        this.ws.send(JSON.stringify(sessionConfig));
    }

    /**
     * Processar mensagens do WebSocket
     */
    handleMessage(message) {
        switch (message.type) {
            case 'conversation.item.input_audio_transcription.completed':
                // Usuário terminou de falar - mostrar transcrição
                if (this.onTranscript) {
                    this.onTranscript(message.transcript);
                }
                break;

            case 'response.audio_transcript.delta':
                // Resposta de texto em streaming
                if (this.onResponse) {
                    this.onResponse(message.delta, false);
                }
                break;

            case 'response.audio_transcript.done':
                // Resposta de texto completa
                if (this.onResponse) {
                    this.onResponse(message.transcript, true);
                }
                break;

            case 'response.audio.delta':
                // Áudio de resposta em streaming
                if (this.onAudioResponse) {
                    this.onAudioResponse(message.delta);
                }
                break;

            case 'input_audio_buffer.speech_started':
                if (this.onStateChange) this.onStateChange('listening');
                break;

            case 'input_audio_buffer.speech_stopped':
                if (this.onStateChange) this.onStateChange('processing');
                break;

            case 'response.done':
                if (this.onStateChange) this.onStateChange('idle');
                break;

            case 'error':
                console.error('API Error:', message.error);
                if (this.onError) this.onError(message.error);
                break;
        }
    }

    /**
     * Enviar áudio para o servidor
     */
    sendAudio(audioData) {
        if (!this.ws || !this.isConnected) return;

        const message = {
            type: 'input_audio_buffer.append',
            audio: audioData // Base64 encoded PCM16
        };

        this.ws.send(JSON.stringify(message));
    }

    /**
     * Iniciar captura de áudio
     */
    async startListening() {
        try {
            const { status } = await Audio.requestPermissionsAsync();
            if (status !== 'granted') {
                throw new Error('Permissão de microfone negada');
            }

            await Audio.setAudioModeAsync({
                allowsRecordingIOS: true,
                playsInSilentModeIOS: true,
                staysActiveInBackground: true,
            });

            // Configuração para PCM16 que a API espera
            const recordingOptions = {
                android: {
                    extension: '.wav',
                    outputFormat: Audio.AndroidOutputFormat.DEFAULT,
                    audioEncoder: Audio.AndroidAudioEncoder.DEFAULT,
                    sampleRate: 24000,
                    numberOfChannels: 1,
                    bitRate: 384000,
                },
                ios: {
                    extension: '.wav',
                    outputFormat: Audio.IOSOutputFormat.LINEARPCM,
                    audioQuality: Audio.IOSAudioQuality.HIGH,
                    sampleRate: 24000,
                    numberOfChannels: 1,
                    bitRate: 384000,
                    linearPCMBitDepth: 16,
                    linearPCMIsBigEndian: false,
                    linearPCMIsFloat: false,
                },
                web: {}
            };

            const { recording } = await Audio.Recording.createAsync(recordingOptions);
            this.recording = recording;
            this.isListening = true;

            if (this.onStateChange) this.onStateChange('listening');

            // Stream de áudio (simplificado - na prática precisaria de chunks)
            console.log('🎤 Gravação iniciada');

        } catch (error) {
            console.error('Erro ao iniciar gravação:', error);
            if (this.onError) this.onError(error);
        }
    }

    /**
     * Parar captura e enviar áudio final
     */
    async stopListening() {
        if (!this.recording) return;

        try {
            await this.recording.stopAndUnloadAsync();
            const uri = this.recording.getURI();
            this.recording = null;
            this.isListening = false;

            // Ler arquivo e converter para base64
            const response = await fetch(uri);
            const blob = await response.blob();
            const reader = new FileReader();

            reader.onloadend = () => {
                const base64Audio = reader.result.split(',')[1];
                this.sendAudio(base64Audio);

                // Commit o buffer para processar
                if (this.ws && this.isConnected) {
                    this.ws.send(JSON.stringify({ type: 'input_audio_buffer.commit' }));
                }
            };

            reader.readAsDataURL(blob);

        } catch (error) {
            console.error('Erro ao parar gravação:', error);
            if (this.onError) this.onError(error);
        }
    }

    /**
     * Registrar duração da sessão
     */
    recordSessionDuration() {
        if (this.sessionStartTime) {
            const durationMs = Date.now() - this.sessionStartTime;
            const durationMinutes = Math.ceil(durationMs / 60000);
            this.recordUsage(durationMinutes);
            this.sessionStartTime = null;
        }
    }

    /**
     * Desconectar
     */
    disconnect() {
        if (this.recording) {
            this.recording.stopAndUnloadAsync().catch(() => { });
            this.recording = null;
        }

        if (this.ws) {
            this.recordSessionDuration();
            this.ws.close();
            this.ws = null;
        }

        this.isConnected = false;
        this.isListening = false;
    }

    /**
     * Enviar mensagem de texto (para debug/fallback)
     */
    sendTextMessage(text) {
        if (!this.ws || !this.isConnected) return;

        const message = {
            type: 'conversation.item.create',
            item: {
                type: 'message',
                role: 'user',
                content: [{
                    type: 'input_text',
                    text: text
                }]
            }
        };

        this.ws.send(JSON.stringify(message));
        this.ws.send(JSON.stringify({ type: 'response.create' }));
    }
}

export default new RealtimeVoiceService();
