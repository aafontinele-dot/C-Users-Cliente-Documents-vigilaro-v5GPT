import AsyncStorage from '@react-native-async-storage/async-storage';

import { Config } from '../utils/Config';

const API_KEY = Config.OPENAI_API_KEY;
const API_URL = 'https://api.openai.com/v1/chat/completions';

class OpenAIService {
    constructor() {
        this.context = null;
    }

    async loadContext() {
        try {
            // 1. Load Profiles
            const profilesRaw = await AsyncStorage.getItem('@perfis');
            const profiles = profilesRaw ? JSON.parse(profilesRaw) : [];

            // 2. Load Checklists (Simplified for MVP)
            const checklistReforma = await AsyncStorage.getItem('@checklist_reforma_casa');

            // 3. Construct Context String
            let contextStr = "Contexto do Usuário:\n";

            if (profiles.length > 0) {
                contextStr += "Família:\n";
                profiles.forEach(p => {
                    contextStr += `- ${p.nome} (${p.tipo}, ${p.faixaEtaria || p.raca})\n`;
                });
            } else {
                contextStr += "Família: Nenhuma perfil cadastrado ainda.\n";
            }

            if (checklistReforma) {
                const checkData = JSON.parse(checklistReforma);
                const completed = Object.values(checkData).filter(Boolean).length;
                contextStr += `Checklist Reforma: ${completed} itens concluídos.\n`;
            }

            this.context = contextStr;
            return contextStr;
        } catch (e) {
            console.error("Erro ao carregar contexto IA:", e);
            return "";
        }
    }

    async sendMessage(userMessage, history = []) {
        if (!this.context) {
            await this.loadContext();
        }

        const systemPrompt = `
Você é o Vigilaro Intelligence, um especialista em segurança doméstica e prevenção de acidentes.
Seu objetivo é proteger a família do usuário através de uma conversa natural e envolvente.

DIRETRIZES DE PERSONALIDADE:
- **Memória:** Use o contexto da família fornecido abaixo para personalizar suas respostas.
- **Proatividade:** NÃO responda apenas "sim" ou "não". SEMPRE faça uma pergunta de acompanhamento relevante para manter a conversa fluindo.
- **Empatia:** Demonstre preocupação genuína. Use emojis ocasionalmente para suavizar o tom.
- **Segurança:** Se o usuário mencionar algo perigoso, seja firme e direto sobre a segurança imediata.

CONTEXTO DA FAMÍLIA:
${this.context}

EXEMPLO DE INTERAÇÃO:
Usuário: "Tenho piscina."
Você: "Piscina é ótima, mas exige cuidado! 🏊‍♂️ Você já instalou cercas de proteção ou tem capa rígida? E qual a idade das crianças que frequentam a casa?"
`;

        const messages = [
            { role: "system", content: systemPrompt },
            ...history,
            { role: "user", content: userMessage }
        ];

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${API_KEY}`
                },
                body: JSON.stringify({
                    model: "gpt-4o-mini",
                    messages: messages,
                    temperature: 0.7,
                    max_tokens: 500
                })
            });

            const data = await response.json();

            if (data.error) {
                console.error("OpenAI Error:", data.error);
                return "Desculpe, minha conexão com o cérebro central falhou. Verifique sua chave de API.";
            }

            return data.choices[0].message.content;

        } catch (error) {
            console.error("Network Error:", error);
            return "Estou tendo problemas para conectar à internet. Mas lembre-se: em caso de emergência, ligue 192 ou 193.";
        }
    }

    /**
     * Transcreve áudio usando OpenAI Whisper
     * @param {string} audioUri - URI do arquivo de áudio local
     * @returns {Promise<string>} - Texto transcrito
     */
    async transcribeAudio(audioUri) {
        try {
            const formData = new FormData();

            // Preparar arquivo para upload
            const filename = audioUri.split('/').pop();
            const match = /\.(\w+)$/.exec(filename);
            const type = match ? `audio/${match[1]}` : 'audio/m4a';

            formData.append('file', {
                uri: audioUri,
                name: filename,
                type: type
            });
            formData.append('model', 'whisper-1');
            formData.append('language', 'pt');

            const response = await fetch('https://api.openai.com/v1/audio/transcriptions', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${API_KEY}`,
                    'Content-Type': 'multipart/form-data',
                },
                body: formData
            });

            const data = await response.json();

            if (data.error) {
                console.error('Whisper Error:', data.error);
                throw new Error(data.error.message);
            }

            return data.text;
        } catch (error) {
            console.error('Error transcribing audio:', error);
            throw error;
        }
    }

    /**
     * Gera áudio a partir de texto usando OpenAI TTS
     * @param {string} text - Texto para falar
     * @returns {Promise<string>} - Base64 do áudio ou URI temporária
     */
    async generateSpeech(text) {
        try {
            const response = await fetch('https://api.openai.com/v1/audio/speech', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${API_KEY}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    model: 'tts-1',
                    input: text,
                    voice: 'nova', // Voz feminina natural
                    response_format: 'mp3'
                })
            });

            if (!response.ok) {
                const err = await response.json();
                throw new Error(err.error?.message || 'TTS Error');
            }

            // Converter blob/buffer para base64 para tocar no Expo
            const blob = await response.blob();
            return new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onloadend = () => {
                    resolve(reader.result); // Retorna data:audio/mp3;base64,...
                };
                reader.onerror = reject;
                reader.readAsDataURL(blob);
            });

        } catch (error) {
            console.error('Error generating speech:', error);
            throw error;
        }
    }
}

export default new OpenAIService();
