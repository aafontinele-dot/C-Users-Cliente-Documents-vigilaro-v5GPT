/**
 * VoiceConfigScreen.js
 * Configuração da voz do assistente Vigilaro
 */

import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    StatusBar,
    ActivityIndicator,
    Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import OpenAIService from '../services/OpenAIService';
import VoiceService from '../services/VoiceService';
import { Colors } from '../utils/Theme';

const VOICE_DETAILS = {
    nova: {
        name: 'Nova',
        description: 'Feminina, amigável e natural',
        icon: 'woman',
        color: '#EC4899',
    },
    shimmer: {
        name: 'Shimmer',
        description: 'Feminina, suave e calma',
        icon: 'flower',
        color: '#8B5CF6',
    },
    alloy: {
        name: 'Alloy',
        description: 'Neutra, profissional',
        icon: 'person',
        color: '#6366F1',
    },
    echo: {
        name: 'Echo',
        description: 'Masculina, clara e articulada',
        icon: 'man',
        color: '#3B82F6',
    },
    fable: {
        name: 'Fable',
        description: 'Narrativa, expressiva',
        icon: 'book',
        color: '#10B981',
    },
    onyx: {
        name: 'Onyx',
        description: 'Masculina, grave e séria',
        icon: 'shield',
        color: '#1F2937',
    },
};

export default function VoiceConfigScreen({ navigation }) {
    const [selectedVoice, setSelectedVoice] = useState('nova');
    const [loading, setLoading] = useState(true);
    const [playing, setPlaying] = useState(null);

    useEffect(() => {
        loadCurrentVoice();
    }, []);

    const loadCurrentVoice = async () => {
        const voice = await OpenAIService.getSelectedVoice();
        setSelectedVoice(voice);
        setLoading(false);
    };

    const selectVoice = async (voiceId) => {
        await OpenAIService.setVoice(voiceId);
        setSelectedVoice(voiceId);
    };

    const previewVoice = async (voiceId) => {
        if (playing) return;

        setPlaying(voiceId);

        try {
            // Salvar voz temporariamente para teste
            const previousVoice = selectedVoice;
            await OpenAIService.setVoice(voiceId);

            const sampleText = "Olá! Eu sou o Vigilaro, seu assistente de segurança doméstica. Estou aqui para ajudar a proteger sua família.";
            const audioData = await OpenAIService.generateSpeech(sampleText);
            await VoiceService.playAudio(audioData);

            // Aguardar término
            const checkFinished = setInterval(() => {
                if (!VoiceService.isSpeaking) {
                    clearInterval(checkFinished);
                    setPlaying(null);
                    // Restaurar voz anterior se não selecionou
                    if (selectedVoice !== voiceId) {
                        OpenAIService.setVoice(previousVoice);
                    }
                }
            }, 300);

        } catch (error) {
            console.error('Erro ao reproduzir preview:', error);
            setPlaying(null);
        }
    };

    const stopPreview = async () => {
        await VoiceService.stopSpeaking();
        setPlaying(null);
    };

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#6366F1" />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#6366F1" />

            {/* Header */}
            <LinearGradient
                colors={['#6366F1', '#8B5CF6']}
                style={styles.header}
            >
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                >
                    <Ionicons name="arrow-back" size={24} color="#FFF" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Voz do Assistente</Text>
                <View style={{ width: 40 }} />
            </LinearGradient>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {/* Info Card */}
                <View style={styles.infoCard}>
                    <Ionicons name="musical-notes" size={24} color="#6366F1" />
                    <Text style={styles.infoText}>
                        Escolha a voz que o Vigilaro usará para conversar com você.
                        Toque em "Ouvir" para testar cada opção.
                    </Text>
                </View>

                {/* Voices List */}
                {Object.entries(VOICE_DETAILS).map(([id, voice]) => (
                    <TouchableOpacity
                        key={id}
                        style={[
                            styles.voiceCard,
                            selectedVoice === id && styles.voiceCardSelected
                        ]}
                        onPress={() => selectVoice(id)}
                    >
                        <View style={[styles.voiceIcon, { backgroundColor: voice.color }]}>
                            <Ionicons name={voice.icon} size={24} color="#FFF" />
                        </View>

                        <View style={styles.voiceInfo}>
                            <Text style={styles.voiceName}>{voice.name}</Text>
                            <Text style={styles.voiceDescription}>{voice.description}</Text>
                        </View>

                        <View style={styles.voiceActions}>
                            {/* Botão Ouvir/Parar */}
                            <TouchableOpacity
                                style={[
                                    styles.previewButton,
                                    playing === id && styles.previewButtonPlaying
                                ]}
                                onPress={() => playing === id ? stopPreview() : previewVoice(id)}
                            >
                                {playing === id ? (
                                    <>
                                        <Ionicons name="stop" size={16} color="#FFF" />
                                        <Text style={styles.previewTextPlaying}>Parar</Text>
                                    </>
                                ) : (
                                    <>
                                        <Ionicons name="play" size={16} color="#6366F1" />
                                        <Text style={styles.previewText}>Ouvir</Text>
                                    </>
                                )}
                            </TouchableOpacity>

                            {/* Indicador de seleção */}
                            {selectedVoice === id && (
                                <View style={styles.selectedBadge}>
                                    <Ionicons name="checkmark-circle" size={24} color="#10B981" />
                                </View>
                            )}
                        </View>
                    </TouchableOpacity>
                ))}

                {/* Footer Info */}
                <View style={styles.footer}>
                    <Text style={styles.footerText}>
                        🎙️ Vozes neurais da OpenAI - Qualidade premium
                    </Text>
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F3F4F6',
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F3F4F6',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 16,
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight + 16 : 50,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#FFF',
    },
    content: {
        flex: 1,
        padding: 16,
    },
    infoCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#EEF2FF',
        borderRadius: 12,
        padding: 16,
        marginBottom: 20,
        borderLeftWidth: 4,
        borderLeftColor: '#6366F1',
    },
    infoText: {
        flex: 1,
        marginLeft: 12,
        fontSize: 14,
        color: '#4B5563',
        lineHeight: 20,
    },
    voiceCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFF',
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
        borderWidth: 2,
        borderColor: 'transparent',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
    },
    voiceCardSelected: {
        borderColor: '#10B981',
        backgroundColor: '#F0FDF4',
    },
    voiceIcon: {
        width: 50,
        height: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
    },
    voiceInfo: {
        flex: 1,
        marginLeft: 14,
    },
    voiceName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#1F2937',
        marginBottom: 2,
    },
    voiceDescription: {
        fontSize: 13,
        color: '#6B7280',
    },
    voiceActions: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    previewButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: '#EEF2FF',
        marginRight: 8,
    },
    previewButtonPlaying: {
        backgroundColor: '#EF4444',
    },
    previewText: {
        marginLeft: 4,
        fontSize: 13,
        fontWeight: '600',
        color: '#6366F1',
    },
    previewTextPlaying: {
        marginLeft: 4,
        fontSize: 13,
        fontWeight: '600',
        color: '#FFF',
    },
    selectedBadge: {
        marginLeft: 4,
    },
    footer: {
        alignItems: 'center',
        paddingVertical: 24,
    },
    footerText: {
        fontSize: 13,
        color: '#9CA3AF',
    },
});
