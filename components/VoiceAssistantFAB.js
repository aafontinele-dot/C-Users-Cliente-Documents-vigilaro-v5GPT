/**
 * VoiceAssistantFAB.js
 * Botão Flutuante para Assistente de Voz
 * Vigilaro Care V5
 * 
 * MODOS:
 * - Toque: Modo básico (Whisper + GPT + OpenAI TTS Neural)
 * - Long-press (2s): Modo Premium Realtime (WebSocket streaming)
 */

import React, { useState, useEffect, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Modal,
    Animated,
    Vibration,
    ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Audio } from 'expo-av';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Shadows, Colors } from '../utils/Theme';
import OpenAIService from '../services/OpenAIService';
import VoiceService from '../services/VoiceService';
import RealtimeVoiceModal from './RealtimeVoiceModal';
import SubscriptionService from '../services/SubscriptionService';
import UsageLimitsService from '../services/UsageLimitsService';

const STATES = {
    IDLE: 'idle',
    LISTENING: 'listening',
    PROCESSING: 'processing',
    SPEAKING: 'speaking',
};

const LONG_PRESS_TIME = 2000; // 2 segundos para modo Premium

export default function VoiceAssistantFAB({ style, isPremium = false }) {
    const insets = useSafeAreaInsets();
    const [state, setState] = useState(STATES.IDLE);
    const [showModal, setShowModal] = useState(false);
    const [showRealtimeModal, setShowRealtimeModal] = useState(false);
    const [showLimitModal, setShowLimitModal] = useState(false);
    const [limitMessage, setLimitMessage] = useState(null);
    const [transcript, setTranscript] = useState('');
    const [response, setResponse] = useState('');
    const [conversationHistory, setConversationHistory] = useState([]);
    const [userIsPremium, setUserIsPremium] = useState(isPremium);

    const pulseAnim = useRef(new Animated.Value(1)).current;
    const recordingRef = useRef(null);
    const longPressTimer = useRef(null);
    const pressStartTime = useRef(null);

    // Verificar status Premium ao montar
    useEffect(() => {
        checkPremiumStatus();
    }, []);

    const checkPremiumStatus = async () => {
        try {
            const premium = await SubscriptionService.isPremium();
            setUserIsPremium(premium || isPremium);
        } catch (e) {
            setUserIsPremium(isPremium);
        }
    };

    // Animação de escuta
    useEffect(() => {
        if (state === STATES.LISTENING) {
            const pulse = Animated.loop(
                Animated.sequence([
                    Animated.timing(pulseAnim, {
                        toValue: 1.3,
                        duration: 400,
                        useNativeDriver: true,
                    }),
                    Animated.timing(pulseAnim, {
                        toValue: 1,
                        duration: 400,
                        useNativeDriver: true,
                    }),
                ])
            );
            pulse.start();
            return () => pulse.stop();
        } else {
            pulseAnim.setValue(1);
        }
    }, [state]);

    // Long-press para ativar modo Premium Realtime
    const handlePressIn = () => {
        pressStartTime.current = Date.now();

        // Timer para long-press (modo Premium)
        if (userIsPremium) {
            longPressTimer.current = setTimeout(() => {
                Vibration.vibrate([0, 50, 50, 50]); // Feedback de ativação Premium
                setShowRealtimeModal(true);
                pressStartTime.current = null;
            }, LONG_PRESS_TIME);
        }
    };

    const handlePressOut = async () => {
        // Cancelar timer de long-press
        if (longPressTimer.current) {
            clearTimeout(longPressTimer.current);
            longPressTimer.current = null;
        }

        // Se foi um toque curto (não long-press), usar modo básico
        if (pressStartTime.current) {
            const elapsed = Date.now() - pressStartTime.current;
            pressStartTime.current = null;

            if (elapsed < LONG_PRESS_TIME) {
                await handleFABPress();
            }
        }
    };

    // Toggle: toque para iniciar/parar (modo básico)
    const handleFABPress = async () => {
        if (state === STATES.IDLE) {
            await startListening();
        } else if (state === STATES.LISTENING) {
            await stopListening();
        } else if (state === STATES.SPEAKING) {
            cancel();
        }
    };

    // Iniciar gravação
    const startListening = async () => {
        try {
            // Verificar limite de uso (FREE: 20/mês)
            const canUse = await UsageLimitsService.canUse('voiceAssistant');
            if (!canUse.allowed) {
                const msg = UsageLimitsService.getLimitMessage('voiceAssistant');
                setLimitMessage(msg);
                setShowLimitModal(true);
                Vibration.vibrate(50);
                return;
            }

            // Solicitar permissão
            const { status } = await Audio.requestPermissionsAsync();
            if (status !== 'granted') {
                alert('Permissão de microfone necessária');
                return;
            }

            // Configurar áudio
            await Audio.setAudioModeAsync({
                allowsRecordingIOS: true,
                playsInSilentModeIOS: true,
            });

            // Iniciar gravação
            const { recording } = await Audio.Recording.createAsync(
                Audio.RecordingOptionsPresets.HIGH_QUALITY
            );

            recordingRef.current = recording;
            setState(STATES.LISTENING);
            setShowModal(true);
            setTranscript('');
            setResponse('');

            Vibration.vibrate(50);

        } catch (error) {
            console.error('Erro ao iniciar gravação:', error);
            alert('Erro ao acessar microfone');
        }
    };

    // Parar gravação e processar
    const stopListening = async () => {
        if (!recordingRef.current || state !== STATES.LISTENING) return;

        try {
            setState(STATES.PROCESSING);
            Vibration.vibrate(30);

            await recordingRef.current.stopAndUnloadAsync();
            const uri = recordingRef.current.getURI();
            recordingRef.current = null;

            // Transcrever
            setTranscript('Transcrevendo...');
            const text = await OpenAIService.transcribeAudio(uri);

            if (!text || text.trim() === '') {
                setTranscript('Não entendi. Tente novamente.');
                setState(STATES.IDLE);
                setTimeout(() => setShowModal(false), 1500);
                return;
            }

            setTranscript(text);

            // Processar com IA (resposta curta para velocidade)
            const aiResponse = await OpenAIService.sendMessage(
                text + " (responda de forma breve e direta)",
                conversationHistory
            );
            setResponse(aiResponse);

            // Atualizar histórico
            setConversationHistory(prev => [
                ...prev.slice(-4), // Manter só últimas 2 trocas para velocidade
                { role: 'user', content: text },
                { role: 'assistant', content: aiResponse }
            ]);

            // Falar resposta com OpenAI TTS Neural (voz mais natural!)
            setState(STATES.SPEAKING);

            // Registrar uso (sucesso!)
            await UsageLimitsService.recordUsage('voiceAssistant');

            try {
                // Gerar áudio neural via OpenAI
                const audioData = await OpenAIService.generateSpeech(aiResponse);

                // Tocar áudio
                await VoiceService.playAudio(audioData);

                // Aguardar término do áudio (polling simples)
                const checkFinished = setInterval(() => {
                    if (!VoiceService.isSpeaking) {
                        clearInterval(checkFinished);
                        setState(STATES.IDLE);
                        setTimeout(() => setShowModal(false), 1000);
                    }
                }, 500);

            } catch (ttsError) {
                console.warn('OpenAI TTS falhou, usando fallback expo-speech:', ttsError);
                // Fallback para expo-speech se OpenAI falhar
                const Speech = require('expo-speech');
                Speech.speak(aiResponse, {
                    language: 'pt-BR',
                    rate: 1.0,
                    onDone: () => {
                        setState(STATES.IDLE);
                        setTimeout(() => setShowModal(false), 1000);
                    },
                    onError: () => {
                        setState(STATES.IDLE);
                        setShowModal(false);
                    }
                });
            }

        } catch (error) {
            console.error('Erro ao processar:', error);
            setResponse('Desculpe, tive um problema. Tente novamente.');
            setState(STATES.IDLE);
            setTimeout(() => setShowModal(false), 1500);
        }
    };

    // Cancelar
    const cancel = async () => {
        if (recordingRef.current) {
            try {
                await recordingRef.current.stopAndUnloadAsync();
            } catch (e) { }
            recordingRef.current = null;
        }
        // Parar VoiceService (OpenAI TTS) e fallback Speech
        await VoiceService.stopSpeaking();
        setState(STATES.IDLE);
        setShowModal(false);
    };

    // Renderizar estado do modal
    const renderModalContent = () => {
        switch (state) {
            case STATES.LISTENING:
                return (
                    <View style={styles.modalContent} accessible={true} accessibilityLabel="Ouvindo. Toque para enviar.">
                        <Animated.View style={[styles.micCircle, { transform: [{ scale: pulseAnim }] }]}>
                            <Ionicons name="mic" size={48} color="#FFF" />
                        </Animated.View>
                        <Text style={styles.statusText}>Ouvindo...</Text>
                        <Text style={styles.hintText}>Toque para enviar</Text>
                    </View>
                );

            case STATES.PROCESSING:
                return (
                    <View style={styles.modalContent} accessible={true} accessibilityLabel="Processando sua fala">
                        <ActivityIndicator size="large" color="#6366F1" />
                        <Text style={styles.statusText}>Processando...</Text>
                        {transcript && transcript !== 'Transcrevendo...' && (
                            <Text style={styles.transcriptText} accessibilityLiveRegion="polite">"{transcript}"</Text>
                        )}
                    </View>
                );

            case STATES.SPEAKING:
                return (
                    <View style={styles.modalContent}>
                        <View style={styles.speakingCircle} accessible={true} accessibilityLabel="Falando">
                            <Ionicons name="volume-high" size={48} color="#FFF" />
                        </View>
                        <Text style={styles.responseText} numberOfLines={5} accessibilityLiveRegion="polite">
                            {response}
                        </Text>
                        <TouchableOpacity
                            style={styles.stopButton}
                            onPress={cancel}
                            accessibilityRole="button"
                            accessibilityLabel="Parar leitura"
                        >
                            <Text style={styles.stopButtonText}>Parar</Text>
                        </TouchableOpacity>
                    </View>
                );

            default:
                return null;
        }
    };

    return (
        <>
            {/* FAB de Voz */}
            <TouchableOpacity
                style={[
                    styles.fab,
                    { bottom: 100 + insets.bottom },
                    state === STATES.LISTENING && styles.fabRecording,
                    style
                ]}
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
                activeOpacity={0.9}
                accessible={true}
                accessibilityRole="button"
                accessibilityLabel={
                    state === STATES.LISTENING ? "Parar de ouvir" :
                    state === STATES.SPEAKING ? "Parar de falar" :
                    "Assistente de Voz"
                }
                accessibilityHint={
                    userIsPremium
                    ? "Toque duas vezes para falar, ou pressione e segure para o modo de conversa em tempo real."
                    : "Toque duas vezes para falar com o assistente."
                }
                accessibilityState={{
                    busy: state === STATES.PROCESSING,
                    expanded: showModal
                }}
            >
                <LinearGradient
                    colors={state === STATES.LISTENING ? ['#DC2626', '#EF4444'] : ['#6366F1', '#8B5CF6']}
                    style={styles.gradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                >
                    <Ionicons
                        name={state === STATES.LISTENING ? "stop" : "mic-outline"}
                        size={26}
                        color="#FFF"
                    />
                </LinearGradient>
            </TouchableOpacity>

            {/* Modal de Interação */}
            <Modal
                visible={showModal}
                transparent
                animationType="fade"
                onRequestClose={cancel}
                accessibilityViewIsModal={true}
            >
                <TouchableOpacity
                    style={styles.modalOverlay}
                    activeOpacity={1}
                    onPress={state === STATES.LISTENING ? stopListening : cancel}
                    accessibilityLabel="Fechar modal"
                    accessibilityRole="button"
                >
                    <View style={styles.modalCard} accessible={true}>
                        <View style={styles.modalHeader}>
                            <View style={styles.headerIcon} accessible={true} accessibilityLabel="Ícone Vigilaro">
                                <Ionicons name="sparkles" size={20} color="#FFF" />
                            </View>
                            <Text style={styles.headerTitle} accessibilityRole="header">Vigilaro</Text>
                            <TouchableOpacity
                                onPress={cancel}
                                style={styles.closeButton}
                                accessibilityLabel="Fechar assistente"
                                accessibilityRole="button"
                            >
                                <Ionicons name="close" size={24} color="#6B7280" />
                            </TouchableOpacity>
                        </View>

                        {renderModalContent()}
                    </View>
                </TouchableOpacity>
            </Modal>

            {/* Modal de Voz em Tempo Real (Premium) */}
            <RealtimeVoiceModal
                visible={showRealtimeModal}
                onClose={() => setShowRealtimeModal(false)}
                isPremium={userIsPremium}
            />

            {/* Modal de Limite Atingido */}
            <Modal
                visible={showLimitModal}
                transparent
                animationType="fade"
                onRequestClose={() => setShowLimitModal(false)}
            >
                <View style={styles.limitOverlay}>
                    <View style={styles.limitCard}>
                        <Ionicons name="timer-outline" size={48} color="#F59E0B" />
                        <Text style={styles.limitTitle}>{limitMessage?.title || 'Limite Atingido'}</Text>
                        <Text style={styles.limitText}>{limitMessage?.message}</Text>

                        <TouchableOpacity
                            style={styles.upgradeButton}
                            onPress={() => {
                                setShowLimitModal(false);
                                // Navegar para upgrade (precisa do navigation prop)
                            }}
                        >
                            <LinearGradient
                                colors={['#6366F1', '#8B5CF6']}
                                style={styles.upgradeGradient}
                            >
                                <Text style={styles.upgradeText}>💎 Seja Premium</Text>
                            </LinearGradient>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.laterButton}
                            onPress={() => setShowLimitModal(false)}
                        >
                            <Text style={styles.laterText}>Depois</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </>
    );
}

const styles = StyleSheet.create({
    fab: {
        position: 'absolute',
        left: 20,
        zIndex: 9999,
        elevation: 10,
    },
    fabRecording: {
        // Estilo extra quando gravando
    },
    gradient: {
        width: 56,
        height: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        ...Shadows.lg,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.6)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalCard: {
        backgroundColor: '#FFF',
        borderRadius: 24,
        width: '85%',
        maxWidth: 340,
        padding: 24,
        ...Shadows.lg,
    },
    modalHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
    },
    headerIcon: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#6366F1',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1F2937',
        flex: 1,
    },
    closeButton: {
        padding: 4,
    },
    modalContent: {
        alignItems: 'center',
        paddingVertical: 16,
    },
    micCircle: {
        width: 90,
        height: 90,
        borderRadius: 45,
        backgroundColor: '#DC2626',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    speakingCircle: {
        width: 90,
        height: 90,
        borderRadius: 45,
        backgroundColor: '#6366F1',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    statusText: {
        fontSize: 18,
        fontWeight: '600',
        color: '#1F2937',
        marginBottom: 6,
    },
    hintText: {
        fontSize: 14,
        color: '#6B7280',
    },
    transcriptText: {
        fontSize: 14,
        color: '#6B7280',
        fontStyle: 'italic',
        marginTop: 10,
        textAlign: 'center',
    },
    responseText: {
        fontSize: 15,
        color: '#1F2937',
        textAlign: 'center',
        lineHeight: 22,
    },
    stopButton: {
        marginTop: 16,
        paddingHorizontal: 24,
        paddingVertical: 10,
        backgroundColor: '#F3F4F6',
        borderRadius: 20,
    },
    stopButtonText: {
        color: '#6B7280',
        fontWeight: '600',
    },
    // Limit Modal Styles
    limitOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.6)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    limitCard: {
        backgroundColor: '#FFF',
        borderRadius: 24,
        padding: 32,
        width: '85%',
        maxWidth: 340,
        alignItems: 'center',
        ...Shadows.lg,
    },
    limitTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#1F2937',
        marginTop: 16,
        marginBottom: 8,
    },
    limitText: {
        fontSize: 15,
        color: '#6B7280',
        textAlign: 'center',
        lineHeight: 22,
        marginBottom: 24,
    },
    upgradeButton: {
        width: '100%',
        marginBottom: 12,
    },
    upgradeGradient: {
        paddingVertical: 14,
        borderRadius: 16,
        alignItems: 'center',
    },
    upgradeText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: '600',
    },
    laterButton: {
        paddingVertical: 10,
    },
    laterText: {
        color: '#9CA3AF',
        fontSize: 14,
    },
});
