import AsyncStorage from '@react-native-async-storage/async-storage';

const XP_KEY = '@vigilaro_xp';
const HISTORY_KEY = '@vigilaro_xp_history';

const LEVELS = [
    { level: 1, name: 'Iniciante', minXP: 0, maxXP: 200 },
    { level: 2, name: 'Atento', minXP: 201, maxXP: 500 },
    { level: 3, name: 'Protetor', minXP: 501, maxXP: 1000 },
    { level: 4, name: 'Guardião', minXP: 1001, maxXP: 2000 },
    { level: 5, name: 'Mestre da Segurança', minXP: 2001, maxXP: 999999 },
];

const ACTIONS = {
    CHECKLIST_COMPLETE: { xp: 50, label: 'Checklist Completo' },
    READ_GUIDE: { xp: 20, label: 'Leitura de Guia' },
    USE_SCANNER: { xp: 30, label: 'Scanner IA' },
    PROFILE_COMPLETE: { xp: 100, label: 'Perfil Completo' },
    VACCINE_SCAN: { xp: 50, label: 'Vacina Escaneada' },
};

class GamificationService {
    constructor() {
        this.listeners = [];
        this.currentXP = 0;
        this.history = [];
        this.toastListener = null;
        this.init();
    }

    async init() {
        try {
            const xp = await AsyncStorage.getItem(XP_KEY);
            const history = await AsyncStorage.getItem(HISTORY_KEY);

            this.currentXP = xp ? parseInt(xp, 10) : 0;
            this.history = history ? JSON.parse(history) : [];
            this.notifyListeners();
        } catch (e) {
            console.error('Erro ao carregar gamificação:', e);
        }
    }

    getLevel(xp = this.currentXP) {
        return LEVELS.find(l => xp >= l.minXP && xp <= l.maxXP) || LEVELS[LEVELS.length - 1];
    }

    getNextLevel(xp = this.currentXP) {
        const currentLevel = this.getLevel(xp);
        return LEVELS.find(l => l.level === currentLevel.level + 1);
    }

    getProgress() {
        const currentLevel = this.getLevel();
        const nextLevel = this.getNextLevel();

        if (!nextLevel) return 1; // Max level

        const range = currentLevel.maxXP - currentLevel.minXP;
        const progress = this.currentXP - currentLevel.minXP;

        // Ajuste para evitar divisão por zero ou números estranhos no nível 1
        if (range <= 0) return 1;

        return Math.min(Math.max(progress / range, 0), 1);
    }

    setToastListener(listener) {
        this.toastListener = listener;
    }

    async addPoints(actionKey) {
        const action = ACTIONS[actionKey];
        if (!action) return null;

        const oldLevel = this.getLevel();
        this.currentXP += action.xp;
        const newLevel = this.getLevel();

        const historyItem = {
            id: Date.now().toString(),
            action: action.label,
            xp: action.xp,
            date: new Date().toISOString(),
        };

        this.history.unshift(historyItem); // Add to start

        await this.save();
        this.notifyListeners();

        const result = {
            xpGained: action.xp,
            newTotal: this.currentXP,
            levelUp: newLevel.level > oldLevel.level,
            newLevel: newLevel,
            actionLabel: action.label
        };

        if (this.toastListener) {
            this.toastListener(result);
        }

        return result;
    }

    async unlockBadge(badgeId) {
        // Placeholder for badge logic to prevent crashes
        console.log(`Badge unlocked: ${badgeId}`);
        return true;
    }

    async save() {
        try {
            await AsyncStorage.setItem(XP_KEY, this.currentXP.toString());
            await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(this.history));
        } catch (e) {
            console.error('Erro ao salvar gamificação:', e);
        }
    }

    subscribe(listener) {
        this.listeners.push(listener);
        listener({ xp: this.currentXP, level: this.getLevel() }); // Initial callback
        return () => {
            this.listeners = this.listeners.filter(l => l !== listener);
        };
    }

    notifyListeners() {
        const state = { xp: this.currentXP, level: this.getLevel(), history: this.history };
        this.listeners.forEach(l => l(state));
    }

    getActions() {
        return ACTIONS;
    }
}

export default new GamificationService();
