import * as Speech from 'expo-speech';
import { Audio } from 'expo-av';

class VoiceService {
    constructor() {
        this.recording = null;
        this.sound = null;
        this.isSpeaking = false;
    }

    // --- Legacy TTS (Expo Speech) - Fallback ---
    async speak(text) {
        try {
            const isSpeaking = await Speech.isSpeakingAsync();
            if (isSpeaking) {
                await Speech.stop();
            }

            Speech.speak(text, {
                language: 'pt-BR',
                pitch: 1.0,
                rate: 0.9,
                onDone: () => { this.isSpeaking = false; },
                onStopped: () => { this.isSpeaking = false; },
                onError: (e) => { console.error("TTS Error", e); this.isSpeaking = false; }
            });
            this.isSpeaking = true;
        } catch (e) {
            console.error("Erro ao falar:", e);
        }
    }

    // --- OpenAI TTS Playback ---
    async playAudio(base64Uri) {
        try {
            // Parar som anterior se houver
            if (this.sound) {
                await this.sound.unloadAsync();
            }
            if (await Speech.isSpeakingAsync()) {
                await Speech.stop();
            }

            // Configurar áudio para tocar mesmo no silencioso
            await Audio.setAudioModeAsync({
                playsInSilentModeIOS: true,
                staysActiveInBackground: false,
                shouldDuckAndroid: true,
            });

            const { sound } = await Audio.Sound.createAsync(
                { uri: base64Uri },
                { shouldPlay: true }
            );

            this.sound = sound;
            this.isSpeaking = true;

            sound.setOnPlaybackStatusUpdate((status) => {
                if (status.didJustFinish) {
                    this.isSpeaking = false;
                    sound.unloadAsync();
                }
            });

        } catch (error) {
            console.error("Erro ao reproduzir áudio natural:", error);
            this.isSpeaking = false;
        }
    }

    async stopSpeaking() {
        // Stop Expo Speech
        if (await Speech.isSpeakingAsync()) {
            await Speech.stop();
        }
        // Stop Sound Object
        if (this.sound) {
            await this.sound.stopAsync();
            await this.sound.unloadAsync();
            this.sound = null;
        }
        this.isSpeaking = false;
    }

    // --- Recording Logic (Whisper Compatible) ---

    async startRecording() {
        try {
            const permission = await Audio.requestPermissionsAsync();
            if (permission.status !== 'granted') return null;

            await Audio.setAudioModeAsync({
                allowsRecordingIOS: true,
                playsInSilentModeIOS: true,
            });

            // Usar preset de alta qualidade (m4a/caf) que o Whisper aceita
            const { recording } = await Audio.Recording.createAsync(
                Audio.RecordingOptionsPresets.HIGH_QUALITY
            );

            this.recording = recording;
            return true;
        } catch (err) {
            console.error('Failed to start recording', err);
            return false;
        }
    }

    async stopRecording() {
        if (!this.recording) return null;

        await this.recording.stopAndUnloadAsync();
        const uri = this.recording.getURI();
        this.recording = null;
        return uri;
    }
}

export default new VoiceService();
