/**
 * Config.js
 * Central de configuração do Vigilaro Care
 */

export const Config = {
    // Defina como false para usar a API real (requer chave válida)
    USE_MOCK_VISION: false,

    // Chave da API OpenAI (Necessária para o Scanner Inteligente)
    OPENAI_API_KEY: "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", // SUBSTITUA POR SUA CHAVE DA OPENAI

    // Endpoint da API OpenAI
    OPENAI_API_URL: "https://api.openai.com/v1/chat/completions",

    // Configurações Legadas (Google Cloud)
    GOOGLE_CLOUD_VISION_URL: "https://vision.googleapis.com/v1/images:annotate",
    VISION_API_KEY: "", // Não usado mais
};
