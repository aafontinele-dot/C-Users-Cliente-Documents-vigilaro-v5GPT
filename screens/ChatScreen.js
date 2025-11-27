import React, { useState, useRef, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    FlatList,
    KeyboardAvoidingView,
    Platform,
    ActivityIndicator,
    StatusBar
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';
import OpenAIService from '../services/OpenAIService';
import VoiceService from '../services/VoiceService';

export default function ChatScreen({ navigation }) {
    const [messages, setMessages] = useState([
        {
            id: 'welcome',
            role: 'assistant',
            content: 'Olá! Sou a Inteligência do Vigilaro. Analisei o perfil da sua família e sua casa. Como posso ajudar a proteger quem você ama hoje?'
        }
    ]);
    const [inputText, setInputText] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isRecording, setIsRecording] = useState(false);
    const [autoSpeak, setAutoSpeak] = useState(true); // Default to speaking
    const flatListRef = useRef(null);

    // Stop speaking when leaving screen
    useEffect(() => {
        return () => {
            VoiceService.stopSpeaking();
        };
    }, []);

    // Speak welcome message on mount
    useEffect(() => {
        const speakWelcome = async () => {
            if (autoSpeak && messages.length > 0) {
                const welcomeMsg = messages.find(m => m.id === 'welcome');
                if (welcomeMsg) {
                    try {
                        const audioData = await OpenAIService.generateSpeech(welcomeMsg.content);
                        await VoiceService.playAudio(audioData);
                    } catch (e) {
                        VoiceService.speak(welcomeMsg.content);
                    }
                }
            }
        };
        speakWelcome();
    }, []);

    const handleSend = async (textOverride = null) => {
        const textToSend = typeof textOverride === 'string' ? textOverride : inputText;
        if (!textToSend.trim()) return;

        const userMsg = {
            id: Date.now().toString(),
            role: 'user',
            content: textToSend.trim()
        };

        setMessages(prev => [...prev, userMsg]);
        setInputText('');
        setIsLoading(true);

        try {
            // Passar histórico para manter contexto (Memory)
            const history = messages.map(m => ({ role: m.role, content: m.content }));
            const response = await OpenAIService.sendMessage(userMsg.content, history);

            const aiMsg = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: response
            };
            setMessages(prev => [...prev, aiMsg]);

            if (autoSpeak) {
                try {
                    const audioData = await OpenAIService.generateSpeech(response);
                    await VoiceService.playAudio(audioData);
                } catch (e) {
                    VoiceService.speak(response);
                }
            }

        } catch (error) {
            const errorMsg = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: 'Desculpe, tive um problema de conexão. Tente novamente.'
            };
            setMessages(prev => [...prev, errorMsg]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleMicPress = async () => {
        if (isRecording) {
            // Stop Recording
            setIsRecording(false);
            setIsLoading(true);
            try {
                const uri = await VoiceService.stopRecording();
                if (uri) {
                    const text = await OpenAIService.transcribeAudio(uri);
                    if (text) {
                        handleSend(text);
                    }
                }
            } catch (error) {
                alert("Erro ao transcrever áudio.");
            } finally {
                setIsLoading(false);
            }
        } else {
            // Start Recording
            const started = await VoiceService.startRecording();
            if (started) {
                setIsRecording(true);
            }
        }
    };

    useEffect(() => {
        if (flatListRef.current) {
            flatListRef.current.scrollToEnd({ animated: true });
        }
    }, [messages]);

    const renderItem = ({ item }) => {
        const isUser = item.role === 'user';
        return (
            <View style={[
                styles.bubbleContainer,
                isUser ? styles.bubbleRight : styles.bubbleLeft
            ]}>
                {!isUser && (
                    <View style={styles.avatarContainer}>
                        <Ionicons name="sparkles" size={16} color="#FFF" />
                    </View>
                )}
                <View style={[
                    styles.bubble,
                    isUser ? styles.bubbleUser : styles.bubbleAI
                ]}>
                    <Text style={[
                        styles.messageText,
                        isUser ? styles.textUser : styles.textAI
                    ]}>
                        {item.content}
                    </Text>
                </View>
            </View>
        );
    };

    return (
        <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
            <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
                <View style={{ flex: 1 }}>
                    <Text style={styles.headerTitle}>Vigilaro Intelligence</Text>
                    <View style={styles.statusRow}>
                        <View style={styles.statusDot} />
                        <Text style={styles.headerSubtitle}>Online • Voz Ativa</Text>
                    </View>
                </View>
                <TouchableOpacity onPress={() => setAutoSpeak(!autoSpeak)} style={{ padding: 8 }}>
                    <Ionicons name={autoSpeak ? "volume-high" : "volume-mute"} size={24} color={Colors.primary} />
                </TouchableOpacity>
            </View>

            {/* Chat Area */}
            <FlatList
                ref={flatListRef}
                data={messages}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
            />

            {/* Input Area */}
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 10 : 0}
            >
                <View style={styles.inputContainer}>
                    <TouchableOpacity
                        style={[styles.attachButton, isRecording && styles.recordingButton]}
                        onPress={handleMicPress}
                    >
                        <Ionicons name={isRecording ? "stop" : "mic"} size={24} color={isRecording ? "#FFF" : Colors.textSecondary} />
                    </TouchableOpacity>

                    <TextInput
                        style={styles.input}
                        placeholder={isRecording ? "Gravando..." : "Pergunte sobre segurança..."}
                        placeholderTextColor={Colors.textTertiary}
                        value={inputText}
                        onChangeText={setInputText}
                        multiline
                        editable={!isRecording}
                    />

                    <TouchableOpacity
                        style={[styles.sendButton, !inputText.trim() && styles.sendButtonDisabled]}
                        onPress={handleSend}
                        disabled={!inputText.trim() || isLoading}
                    >
                        {isLoading ? (
                            <ActivityIndicator size="small" color="#FFF" />
                        ) : (
                            <Ionicons name="send" size={20} color="#FFF" />
                        )}
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: Spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: Colors.surfaceVariant,
        backgroundColor: Colors.surface,
    },
    backButton: {
        marginRight: Spacing.md,
        padding: 4,
    },
    headerTitle: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
    },
    statusRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    statusDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: Colors.success,
    },
    headerSubtitle: {
        fontSize: 10,
        color: Colors.textSecondary,
    },
    listContent: {
        padding: Spacing.md,
        paddingBottom: Spacing.xl,
    },
    bubbleContainer: {
        flexDirection: 'row',
        marginBottom: Spacing.md,
        alignItems: 'flex-end',
    },
    bubbleLeft: {
        justifyContent: 'flex-start',
    },
    bubbleRight: {
        justifyContent: 'flex-end',
    },
    avatarContainer: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: Colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 8,
        marginBottom: 4,
    },
    bubble: {
        maxWidth: '80%',
        padding: Spacing.md,
        borderRadius: 20,
        ...Shadows.sm,
    },
    bubbleUser: {
        backgroundColor: Colors.primary,
        borderBottomRightRadius: 4,
    },
    bubbleAI: {
        backgroundColor: Colors.surface,
        borderBottomLeftRadius: 4,
        borderWidth: 1,
        borderColor: Colors.surfaceVariant,
    },
    messageText: {
        fontSize: Typography.sizes.md,
        lineHeight: 22,
    },
    textUser: {
        color: '#FFF',
    },
    textAI: {
        color: Colors.textPrimary,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: Spacing.md,
        paddingBottom: Platform.OS === 'android' ? 24 : Spacing.md, // Extra padding for Android buttons
        backgroundColor: Colors.surface,
        borderTopWidth: 1,
        borderTopColor: Colors.surfaceVariant,
    },
    attachButton: {
        padding: 8,
        marginRight: 8,
        borderRadius: 20,
    },
    recordingButton: {
        backgroundColor: Colors.error,
    },
    input: {
        flex: 1,
        backgroundColor: Colors.background,
        borderRadius: 24,
        paddingHorizontal: 16,
        paddingVertical: 10,
        maxHeight: 100,
        fontSize: Typography.sizes.md,
        color: Colors.textPrimary,
        borderWidth: 1,
        borderColor: Colors.surfaceVariant,
    },
    sendButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: Colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 8,
        ...Shadows.sm,
    },
    sendButtonDisabled: {
        backgroundColor: Colors.textTertiary,
        elevation: 0,
    },
});
