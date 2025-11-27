import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "@checklist_state";

export const ChecklistService = {
    // Salva o estado de um item específico
    saveItemState: async (areaId, itemTitulo, isChecked) => {
        try {
            const currentData = await ChecklistService.getAllState();

            if (!currentData[areaId]) {
                currentData[areaId] = {};
            }

            currentData[areaId][itemTitulo] = isChecked;

            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(currentData));
            return true;
        } catch (error) {
            console.error("Erro ao salvar item:", error);
            return false;
        }
    },

    // Recupera todo o estado do checklist
    getAllState: async () => {
        try {
            const json = await AsyncStorage.getItem(STORAGE_KEY);
            return json ? JSON.parse(json) : {};
        } catch (error) {
            console.error("Erro ao ler checklist:", error);
            return {};
        }
    },

    // Calcula o progresso de uma área específica
    getAreaProgress: async (areaId, totalItems) => {
        const allState = await ChecklistService.getAllState();
        const areaState = allState[areaId] || {};

        const checkedCount = Object.values(areaState).filter(val => val === true).length;
        const percentage = totalItems > 0 ? Math.round((checkedCount / totalItems) * 100) : 0;

        return {
            checked: checkedCount,
            total: totalItems,
            percentage
        };
    },

    // Obter checklist filtrado pelo briefing
    getFilteredChecklist: (fullChecklist, briefing) => {
        if (!briefing) return fullChecklist; // Se não tem briefing, mostra tudo (ou padrão)

        return fullChecklist.map(area => {
            // Filtra itens dentro da área
            const filteredItems = area.itens.filter(item => {
                // Se o item não tem tags, exibe sempre
                if (!item.tags || item.tags.length === 0) return true;

                // Verifica se alguma tag do item bate com o briefing
                const hasMatchingFeature = item.tags.some(tag =>
                    briefing.caracteristicas.includes(tag) || briefing.tipo === tag
                );

                return hasMatchingFeature;
            });

            return { ...area, itens: filteredItems };
        }).filter(area => area.itens.length > 0); // Remove áreas vazias
    },

    // Calcula a pontuação global de segurança da casa
    getGlobalSafetyScore: async (allAreasDefinition) => {
        const allState = await ChecklistService.getAllState();
        let totalItems = 0;
        let totalChecked = 0;

        allAreasDefinition.forEach(area => {
            const areaState = allState[area.id] || {};
            area.itens.forEach(item => {
                totalItems++;
                if (areaState[item.titulo]) {
                    totalChecked++;
                }
            });
        });

        const percentage = totalItems > 0 ? Math.round((totalChecked / totalItems) * 100) : 0;
        return percentage;
    },

    // Reseta todo o checklist (para nova auditoria)
    resetChecklist: async () => {
        try {
            await AsyncStorage.removeItem(STORAGE_KEY);
            return true;
        } catch (error) {
            return false;
        }
    }
};
