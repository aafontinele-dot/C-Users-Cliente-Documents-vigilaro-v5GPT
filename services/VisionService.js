/**
 * VisionService.js
 * Serviço de análise de imagens com IA (OpenAI GPT-4o)
 */

import { Config } from "../utils/Config";

// Respostas simuladas para o modo Mock
const MOCK_RESPONSES = [
    {
        risco: "Alto",
        titulo: "Escada sem Proteção",
        descricao: "Detectamos uma escada sem portão de segurança no topo ou na base.",
        acao: "Instale portões de segurança (baby gates) imediatamente para evitar quedas graves.",
        cor: "#EF4444", // Red
    },
    {
        risco: "Médio",
        titulo: "Produtos Químicos Expostos",
        descricao: "Garrafas que parecem ser produtos de limpeza estão ao alcance de crianças.",
        acao: "Mova estes produtos para armários altos e trancados.",
        cor: "#F59E0B", // Amber
    },
    {
        risco: "Baixo",
        titulo: "Ambiente Seguro",
        descricao: "Não detectamos riscos imediatos nesta imagem.",
        acao: "Continue mantendo o ambiente organizado.",
        cor: "#10B981", // Green
    }
];

export const VisionService = {
    /**
     * Analisa uma imagem em busca de riscos usando OpenAI GPT-4o.
     * @param {string} imageBase64 - String Base64 da imagem capturada
     * @returns {Promise<Object>} - Objeto com o resultado da análise
     */
    analyzeImage: async (imageBase64) => {
        // Simula tempo de processamento se estiver em mock
        if (Config.USE_MOCK_VISION) {
            await new Promise((resolve) => setTimeout(resolve, 2000));
            return VisionService._getMockAnalysis();
        }

        if (!Config.OPENAI_API_KEY || Config.OPENAI_API_KEY === "sk-...") {
            console.warn("VisionService: Sem chave OpenAI válida. Usando Mock.");
            alert("Configure sua API Key da OpenAI no arquivo Utils/Config.js");
            return VisionService._getMockAnalysis();
        }

        try {
            const response = await fetch(Config.OPENAI_API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${Config.OPENAI_API_KEY}`
                },
                body: JSON.stringify({
                    model: "gpt-4o",
                    messages: [
                        {
                            role: "system",
                            content: `Você é o "Vigilaro AI", um especialista mundial em segurança doméstica preventiva.
                            Analise esta imagem com extrema atenção aos detalhes em busca de riscos para: Crianças, Idosos e Pets.
                            
                            Identifique riscos como:
                            - Fios elétricos soltos ou desencapados.
                            - Tapetes dobrados ou sem antiderrapante (risco de queda).
                            - Produtos de limpeza/remédios ao alcance de crianças.
                            - Quinas de móveis pontiagudas.
                            - Janelas sem rede de proteção.
                            - Objetos pequenos no chão (risco de engasgo).
                            - Panelas com cabo para fora no fogão.
                            
                            Responda APENAS com um JSON válido (sem markdown) neste formato:
                            {
                                "risco": "Alto" | "Médio" | "Baixo",
                                "titulo": "Título curto e direto (ex: Fio Desencapado)",
                                "descricao": "Explicação clara do porquê é perigoso.",
                                "acao": "Ação prática e imediata para resolver.",
                                "cor": "#EF4444" (Alto) | "#F59E0B" (Médio) | "#3B82F6" (Baixo) | "#10B981" (Seguro)
                            }
                            
                            Se a imagem não tiver riscos visíveis, retorne risco "Baixo", cor "#10B981" e uma dica geral de prevenção no campo "acao".`
                        },
                        {
                            role: "user",
                            content: [
                                { type: "text", text: "Analise esta imagem em busca de riscos." },
                                { type: "image_url", image_url: { url: `data:image/jpeg;base64,${imageBase64}` } }
                            ]
                        }
                    ],
                    max_tokens: 300
                })
            });

            const data = await response.json();

            if (data.choices && data.choices.length > 0) {
                const content = data.choices[0].message.content;
                // Limpar markdown se houver (```json ... ```)
                const jsonStr = content.replace(/```json/g, '').replace(/```/g, '').trim();
                return JSON.parse(jsonStr);
            } else {
                console.error("OpenAI Response Error:", data);
                throw new Error("Resposta inválida da OpenAI");
            }

        } catch (error) {
            console.error("Erro na API Vision (OpenAI):", error);
            return VisionService._getMockAnalysis();
        }
    },

    /**
     * Analisa uma foto de cartão de vacina.
     * @param {string} imageBase64 
     * @returns {Promise<Object>}
     */
    analyzeVaccineCard: async (imageBase64) => {
        if (Config.USE_MOCK_VISION) {
            await new Promise((resolve) => setTimeout(resolve, 2000));
            return {
                vaccines: [
                    { name: "V10 (Múltipla)", date: "2024-05-10", nextDue: "2025-05-10" },
                    { name: "Antirrábica", date: "2024-06-15", nextDue: "2025-06-15" }
                ]
            };
        }

        if (!Config.OPENAI_API_KEY || Config.OPENAI_API_KEY === "sk-...") {
            console.warn("VisionService: Sem chave OpenAI válida. Usando Mock.");
            return {
                vaccines: [
                    { name: "V10 (Múltipla)", date: "2024-05-10", nextDue: "2025-05-10" },
                    { name: "Antirrábica", date: "2024-06-15", nextDue: "2025-06-15" }
                ]
            };
        }

        try {
            const response = await fetch(Config.OPENAI_API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${Config.OPENAI_API_KEY}`
                },
                body: JSON.stringify({
                    model: "gpt-4o",
                    messages: [
                        {
                            role: "system",
                            content: `Você é uma IA especializada em ler cartões de vacinação (humanos e pets).
                            Extraia os dados da imagem fornecida.
                            
                            Retorne APENAS um JSON válido neste formato:
                            {
                                "vaccines": [
                                    { "name": "Nome da Vacina", "date": "YYYY-MM-DD", "nextDue": "YYYY-MM-DD" (se houver) }
                                ]
                            }
                            
                            Se não conseguir ler nada, retorne { "vaccines": [] }.`
                        },
                        {
                            role: "user",
                            content: [
                                { type: "text", text: "Extraia as vacinas desta imagem." },
                                { type: "image_url", image_url: { url: `data:image/jpeg;base64,${imageBase64}` } }
                            ]
                        }
                    ],
                    max_tokens: 500
                })
            });

            const data = await response.json();
            if (data.choices && data.choices.length > 0) {
                const content = data.choices[0].message.content;
                const jsonStr = content.replace(/```json/g, '').replace(/```/g, '').trim();
                return JSON.parse(jsonStr);
            }
            throw new Error("Resposta inválida da IA");
        } catch (error) {
            console.error("Erro Vision Vaccine:", error);
            return { vaccines: [] };
        }
    },

    _getMockAnalysis: () => {
        const randomIndex = Math.floor(Math.random() * MOCK_RESPONSES.length);
        return MOCK_RESPONSES[randomIndex];
    },
};
