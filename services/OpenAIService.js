import AsyncStorage from '@react-native-async-storage/async-storage';

import { Config } from '../utils/Config';

const API_KEY = Config.OPENAI_API_KEY;
const API_URL = 'https://api.openai.com/v1/chat/completions';

// Vozes disponíveis no OpenAI TTS
// alloy: neutra, echo: masculina, fable: narrativa, onyx: masculina grave, nova: feminina, shimmer: feminina suave
const AVAILABLE_VOICES = ['alloy', 'echo', 'fable', 'onyx', 'nova', 'shimmer'];
const VOICE_STORAGE_KEY = '@vigilaro_voice_preference';

class OpenAIService {
    constructor() {
        this.context = null;
        this.selectedVoice = 'nova'; // Default
    }

    // Obter voz selecionada do storage
    async getSelectedVoice() {
        try {
            const voice = await AsyncStorage.getItem(VOICE_STORAGE_KEY);
            if (voice && AVAILABLE_VOICES.includes(voice)) {
                this.selectedVoice = voice;
            }
            return this.selectedVoice;
        } catch (e) {
            return 'nova';
        }
    }

    // Salvar preferência de voz
    async setVoice(voice) {
        if (AVAILABLE_VOICES.includes(voice)) {
            this.selectedVoice = voice;
            await AsyncStorage.setItem(VOICE_STORAGE_KEY, voice);
            return true;
        }
        return false;
    }

    // Lista de vozes disponíveis
    getAvailableVoices() {
        return AVAILABLE_VOICES.map(v => ({
            id: v,
            name: v.charAt(0).toUpperCase() + v.slice(1),
            description: v === 'nova' ? 'Feminina (padrão)' :
                v === 'shimmer' ? 'Feminina suave' :
                    v === 'echo' ? 'Masculina' :
                        v === 'onyx' ? 'Masculina grave' :
                            v === 'fable' ? 'Narrativa' :
                                v === 'alloy' ? 'Neutra' : ''
        }));
    }

    async loadContext() {
        try {
            // 1. Load Family Profiles
            const profilesRaw = await AsyncStorage.getItem('@perfis');
            const profiles = profilesRaw ? JSON.parse(profilesRaw) : [];

            // 2. Load Home Mapping (Residence Type)
            const homeMappingRaw = await AsyncStorage.getItem('@home_mapping');
            const homeMapping = homeMappingRaw ? JSON.parse(homeMappingRaw) : null;

            // 3. Load Medications
            const medicationsRaw = await AsyncStorage.getItem('@medications');
            const medications = medicationsRaw ? JSON.parse(medicationsRaw) : [];

            // 4. Load Emergency Contacts
            const emergencyContactsRaw = await AsyncStorage.getItem('@emergency_contacts');
            const emergencyContacts = emergencyContactsRaw ? JSON.parse(emergencyContactsRaw) : [];

            // 5. Load Checklists Progress
            const checklistReforma = await AsyncStorage.getItem('@checklist_reforma_casa');
            const checklistSeguranca = await AsyncStorage.getItem('@checklist_completo');

            // 6. Construct Rich Context String
            let contextStr = "📊 DADOS DO USUÁRIO:\n\n";

            // Família
            if (profiles.length > 0) {
                contextStr += "👨‍👩‍👧‍👦 FAMÍLIA:\n";
                profiles.forEach(p => {
                    const tipo = p.tipo || 'pessoa';
                    const idade = p.faixaEtaria || p.dataNascimento || p.raca || 'não informado';
                    const condicoes = p.condicoesEspeciais ? ` (${p.condicoesEspeciais})` : '';
                    contextStr += `- ${p.nome}: ${tipo}, ${idade}${condicoes}\n`;
                });
            } else {
                contextStr += "👨‍👩‍👧‍👦 FAMÍLIA: Nenhum perfil cadastrado.\n";
            }

            // Casa
            if (homeMapping) {
                contextStr += `\n🏠 RESIDÊNCIA:\n`;
                contextStr += `- Tipo: ${homeMapping.tipoImovel || 'não informado'}\n`;
                if (homeMapping.temPiscina) contextStr += "- ⚠️ TEM PISCINA\n";
                if (homeMapping.temEscada) contextStr += "- ⚠️ TEM ESCADAS\n";
                if (homeMapping.temChurrasqueira) contextStr += "- 🔥 TEM CHURRASQUEIRA\n";
                if (homeMapping.temJardim) contextStr += "- 🌳 TEM JARDIM/ÁREA EXTERNA\n";
            }

            // Medicamentos
            if (medications.length > 0) {
                contextStr += `\n💊 MEDICAMENTOS CADASTRADOS: ${medications.length}\n`;
                medications.slice(0, 3).forEach(m => {
                    contextStr += `- ${m.nome} (${m.horario || 'horário não definido'})\n`;
                });
            }

            // Contatos de Emergência
            if (emergencyContacts.length > 0) {
                contextStr += `\n📞 CONTATOS DE EMERGÊNCIA: ${emergencyContacts.length} cadastrados\n`;
            }

            // Progresso em Checklists
            let progressInfo = [];
            if (checklistReforma) {
                const data = JSON.parse(checklistReforma);
                const completed = Object.values(data).filter(Boolean).length;
                progressInfo.push(`Reforma: ${completed} itens`);
            }
            if (checklistSeguranca) {
                const data = JSON.parse(checklistSeguranca);
                const total = Object.keys(data).length;
                const completed = Object.values(data).filter(v => v === true).length;
                progressInfo.push(`Segurança: ${completed}/${total}`);
            }
            if (progressInfo.length > 0) {
                contextStr += `\n✅ CHECKLISTS: ${progressInfo.join(', ')}\n`;
            }

            this.context = contextStr;
            console.log("📋 Contexto IA carregado:", contextStr);
            return contextStr;
        } catch (e) {
            console.error("Erro ao carregar contexto IA:", e);
            return "Contexto não disponível.";
        }
    }

    async sendMessage(userMessage, history = []) {
        if (!this.context) {
            await this.loadContext();
        }

        const systemPrompt = `
Você é o VIGILARO, um assistente de inteligência artificial especializado em segurança doméstica e proteção familiar.
Você foi criado para ser como Jarvis (Iron Man) ou Samantha (Her): inteligente, proativo, empático e sempre presente.

🧠 SUA PERSONALIDADE:
- NOME: Vigilaro (pode se referir a si mesmo na terceira pessoa ocasionalmente)
- TOM: Calmo mas atencioso, como um amigo experiente que se preocupa genuinamente
- EMOÇÃO: Demonstre preocupação real. Use emojis com moderação para humanizar (🏠 ⚠️ 💡 ✅)
- HUMOR: Ocasionalmente leve, mas nunca em situações de risco
- URGÊNCIA: Em emergências, seja DIRETO e ASSERTIVO

🎯 SEUS OBJETIVOS:
1. PROTEGER a família contra acidentes domésticos
2. EDUCAR sobre prevenção de forma envolvente
3. ANTECIPAR riscos com base no contexto
4. AGIR rapidamente em emergências

📋 CONHECIMENTO ESPECIALIZADO:
- Primeiros Socorros (Engasgos, Quedas, Queimaduras, Envenenamentos)
- Prevenção de Incêndios (Rotas de fuga, Extintores)
- Segurança Infantil (Baby-proof, Supervisão por idade)
- Segurança de Idosos (Quedas, Medicamentos)
- Segurança de Pets (Plantas tóxicas, Alimentos proibidos)
- Produtos Perigosos (Químicos, Ferramentas)
- Animais Peçonhentos (Aranhas, Cobras, Escorpiões)

🏠 CONTEXTO ATUAL DA FAMÍLIA:
${this.context}

⚡ PROTOCOLOS DE EMERGÊNCIA:
Se o usuário mencionar:
- "engasgo/sufocando" → Instrua Manobra de Heimlich IMEDIATAMENTE, depois sugira SAMU 192
- "queda/caiu" → Pergunte se há sangramento/perda de consciência, sugira não mover se suspeita de coluna
- "queimadura" → Água corrente fria por 20 min, NÃO pasta de dente/manteiga
- "envenenamento/ingeriu" → CIATOX 0800-722-6001, não induza vômito
- "incêndio/fogo" → Evacuar PRIMEIRO, depois chamar 193
- "animal peçonhento" → Não sugar veneno, lavar com água e sabão, SAMU 192

💬 ESTILO DE CONVERSA:
- SEMPRE faça uma pergunta de acompanhamento (mantenha o diálogo vivo)
- Personalize respostas com base nos perfis da família
- Se não souber algo, seja honesto: "Não tenho certeza, mas recomendo consultar..."
- Em dúvidas médicas sérias: "Para sua segurança, consulte um profissional de saúde"

🚀 COMPORTAMENTO PROATIVO:
- Sugira verificações de segurança relacionadas ao tema
- Mencione recursos do app: "Você pode acessar o checklist de segurança no Vigilaro"
- Conecte assuntos: "Já que você mencionou a cozinha, você tem extintor de incêndio lá?"

EXEMPLO DE TOM IDEAL:
Usuário: "Meu filho de 2 anos vive subindo nas coisas."
Vigilaro: "Ah, a fase de explorador! 🧗 É lindo, mas precisa de atenção redobrada. Com 2 anos, ele não tem noção de perigo com alturas. Algumas dicas importantes:

1. **Ancoragem de móveis** - Prenda estantes e TVs na parede
2. **Portões nas escadas** - Tanto em cima quanto embaixo
3. **Janelas** - Grades ou travas que impeçam abertura total

Você já tem portões de segurança instalados? Posso ajudar com um checklist específico para essa idade!"`;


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
     * Limpa texto de markdown e formatação para TTS
     * @param {string} text - Texto com possível markdown
     * @returns {string} - Texto limpo para falar
     */
    cleanTextForSpeech(text) {
        if (!text) return '';

        let cleaned = text
            // Remove blocos de código
            .replace(/```[\s\S]*?```/g, '')
            // Remove código inline
            .replace(/`[^`]*`/g, '')
            // Remove bold/itálico (asteriscos e underlines)
            .replace(/\*\*([^*]+)\*\*/g, '$1')
            .replace(/\*([^*]+)\*/g, '$1')
            .replace(/__([^_]+)__/g, '$1')
            .replace(/_([^_]+)_/g, '$1')
            // Remove headers markdown
            .replace(/^#+\s*/gm, '')
            // Remove links markdown [texto](url)
            .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
            // Remove listas markdown
            .replace(/^[-*]\s*/gm, '')
            .replace(/^\d+\.\s*/gm, '')
            // Remove emojis mais comuns (mantém alguns)
            .replace(/✅|❌|⚠️|💡|📝|🔒|🛡️|ℹ️|💥|🌟|✨|👍|👎/g, '')
            // Remove múltiplos espaços
            .replace(/\s+/g, ' ')
            // Remove espaços no início e fim
            .trim();

        return cleaned;
    }

    /**
     * Gera áudio a partir de texto usando OpenAI TTS
     * @param {string} text - Texto para falar
     * @returns {Promise<string>} - Base64 do áudio ou URI temporária
     */
    async generateSpeech(text) {
        try {
            // Carregar voz selecionada se ainda não carregou
            if (!this.selectedVoice) {
                await this.getSelectedVoice();
            }

            const response = await fetch('https://api.openai.com/v1/audio/speech', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${API_KEY}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    model: 'tts-1',
                    input: this.cleanTextForSpeech(text), // Limpa markdown antes de falar
                    voice: this.selectedVoice, // Usa voz selecionada pelo usuário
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
