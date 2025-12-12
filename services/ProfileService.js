/**
 * ProfileService.js
 * Serviço Unificado de Perfis - Vigilaro Care
 * 
 * Gerencia: Moradia + Perfis (Pessoas/Pets) + Contatos
 * Chave única: @vigilaro_data
 * 
 * "Prevenção Inteligente" - Quem sou, onde vivo, o que tenho onde vivo
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

const VIGILARO_DATA_KEY = '@vigilaro_data';

// Chaves antigas para migração
const LEGACY_KEYS = {
    perfis: '@perfis',
    userSecurityProfile: '@user_security_profile',
    briefingData: '@briefing_data',
    perfilUsuario: 'perfil_usuario',
    vitalContacts: '@vital_contacts',
};

/**
 * Estrutura padrão de dados do Vigilaro
 */
const getDefaultData = () => ({
    versao: 2, // Versão atualizada com novo modelo
    migrado: false,
    onboardingCompleto: false,

    // Metadados sobre a família/moradia
    meta: {
        totalMoradoresEsperados: 0, // Quantas pessoas moram na casa
        totalPetsEsperados: 0,      // Quantos pets
        dataCriacao: new Date().toISOString(),
        ultimaAtualizacao: new Date().toISOString(),
    },

    moradia: {
        tipo: null, // 'casa' | 'apartamento' | 'sobrado' | 'condominio'
        andares: 1,
        regiao: null, // 'urbana' | 'rural' | 'litoranea'

        // Estrutura física
        estrutura: {
            ambientes: [],       // ['cozinha', 'sala', 'quarto_casal', ...]
            caracteristicas: [], // ['escadas', 'piscina', 'varanda', ...]
            utilidades: null,    // 'gas_encanado' | 'botijao' | 'eletrico'
            completude: 0,       // 0-100%
        },

        // Riscos identificados
        riscos: {
            identificados: [],       // ['escada_sem_portao', 'piscina_sem_cerca', ...]
            equipamentosSeguranca: [], // ['extintor', 'detector_fumaca', ...]
            completude: 0,           // 0-100%
        },

        // Inventário da casa
        inventario: {
            produtosQuimicos: { local: null, acessivel: null },
            medicamentos: { local: null, controlados: null },
            ferramentas: { local: null },
            armas: { possui: null, guardada: null },
            completude: 0, // 0-100%
        },

        ultimaAtualizacao: null,
    },

    perfis: [],

    // Completude calculada
    completude: {
        familia: 0,    // % de perfis completos vs esperados
        estrutura: 0,  // % moradia.estrutura completa
        riscos: 0,     // % riscos identificados
        inventario: 0, // % inventário catalogado
        total: 0,      // Média ponderada
    },

    preferencias: {
        notificacoes: true,
        lembretesMedicacao: true,
        idioma: 'pt-BR',
    },

    historicoChecklists: [],

    dataCriacao: new Date().toISOString(),
    dataAtualizacao: new Date().toISOString(),
});

/**
 * Estrutura padrão de um perfil (pessoa ou pet)
 */
const getDefaultProfile = (tipo = 'humano') => ({
    id: Date.now().toString(),
    tipo, // 'humano' | 'pet'
    ativo: false, // Perfil principal para alertas

    // Dados Básicos
    nome: '',
    foto: null,
    dataNascimento: '', // DD/MM/AAAA
    genero: '',

    // Dados de Emergência (conceito ICE)
    tipoSanguineo: '',
    condicoesMedicas: [], // diabetes, hipertensão...
    alergias: [],
    medicamentosEmUso: [],
    necessidadesEspeciais: [], // mobilidade reduzida, visual, auditivo

    // Contatos de Emergência (por pessoa)
    contatos: [], // [{ nome, telefone, relacao }]

    // Pet específico
    especie: '', // cachorro, gato, pássaro...
    raca: '',
    porte: '', // pequeno, medio, grande
    castrado: false,

    // Metadados
    dataCriacao: new Date().toISOString(),
    dataAtualizacao: new Date().toISOString(),
});

class ProfileService {

    /**
     * Carrega todos os dados do Vigilaro
     * Se não existir, retorna estrutura padrão
     * Se existir dados antigos, faz migração
     */
    static async getData() {
        try {
            const dataJson = await AsyncStorage.getItem(VIGILARO_DATA_KEY);

            if (dataJson) {
                return JSON.parse(dataJson);
            }

            // Verificar se precisa migrar dados antigos
            const needsMigration = await this.checkNeedsMigration();

            if (needsMigration) {
                return await this.migrateFromLegacy();
            }

            return getDefaultData();
        } catch (error) {
            console.error('ProfileService.getData error:', error);
            return getDefaultData();
        }
    }

    /**
     * Salva todos os dados do Vigilaro
     */
    static async saveData(data) {
        try {
            data.dataAtualizacao = new Date().toISOString();
            await AsyncStorage.setItem(VIGILARO_DATA_KEY, JSON.stringify(data));
            return true;
        } catch (error) {
            console.error('ProfileService.saveData error:', error);
            return false;
        }
    }

    /**
     * Verifica se existem dados em chaves antigas
     */
    static async checkNeedsMigration() {
        try {
            for (const key of Object.values(LEGACY_KEYS)) {
                const value = await AsyncStorage.getItem(key);
                if (value) return true;
            }
            return false;
        } catch (error) {
            return false;
        }
    }

    /**
     * Migra dados das chaves antigas para a nova estrutura
     */
    static async migrateFromLegacy() {
        console.log('📦 ProfileService: Iniciando migração de dados antigos...');

        const newData = getDefaultData();

        try {
            // 1. Migrar perfis de @perfis
            const perfisJson = await AsyncStorage.getItem(LEGACY_KEYS.perfis);
            if (perfisJson) {
                const perfisAntigos = JSON.parse(perfisJson);
                newData.perfis = perfisAntigos.map(p => this.convertLegacyProfile(p));
                console.log(`✅ Migrados ${newData.perfis.length} perfis de @perfis`);
            }

            // 2. Migrar dados de @user_security_profile
            const securityJson = await AsyncStorage.getItem(LEGACY_KEYS.userSecurityProfile);
            if (securityJson) {
                const security = JSON.parse(securityJson);

                // Dados de moradia
                if (security.propertyType) {
                    newData.moradia.tipo = security.propertyType;
                }

                // Se tiver contatos de emergência globais, adicionar ao primeiro perfil ativo
                if (security.emergencyContacts && newData.perfis.length > 0) {
                    const primeiroHumano = newData.perfis.find(p => p.tipo === 'humano');
                    if (primeiroHumano) {
                        primeiroHumano.contatos = security.emergencyContacts.map(c => ({
                            nome: c.name,
                            telefone: c.phone,
                            relacao: c.relation || 'Emergência'
                        }));
                    }
                }

                // Marcar perfil como ativo
                if (security.name) {
                    const perfilAtivo = newData.perfis.find(p => p.nome === security.name);
                    if (perfilAtivo) perfilAtivo.ativo = true;
                }

                console.log('✅ Migrados dados de @user_security_profile');
            }

            // 3. Migrar dados de perfil_usuario (saúde/ambiente)
            const perfilUsuarioJson = await AsyncStorage.getItem(LEGACY_KEYS.perfilUsuario);
            if (perfilUsuarioJson) {
                const perfilUsuario = JSON.parse(perfilUsuarioJson);

                // Dados de ambiente vão para moradia
                if (perfilUsuario.ambiente) {
                    Object.assign(newData.moradia, perfilUsuario.ambiente);
                }

                // Dados de saúde vão para o primeiro perfil humano
                if (perfilUsuario.saude && newData.perfis.length > 0) {
                    const primeiroHumano = newData.perfis.find(p => p.tipo === 'humano');
                    if (primeiroHumano) {
                        if (perfilUsuario.saude.doencas) {
                            primeiroHumano.condicoesMedicas = perfilUsuario.saude.doencas.split(',').map(s => s.trim());
                        }
                        if (perfilUsuario.saude.medicacao) {
                            primeiroHumano.medicamentosEmUso = perfilUsuario.saude.medicacao.split(',').map(s => s.trim());
                        }
                        if (perfilUsuario.saude.limitacoes) {
                            primeiroHumano.necessidadesEspeciais.push(perfilUsuario.saude.limitacoes);
                        }
                    }
                }

                console.log('✅ Migrados dados de perfil_usuario');
            }

            // 4. Migrar contatos de @vital_contacts
            const contactsJson = await AsyncStorage.getItem(LEGACY_KEYS.vitalContacts);
            if (contactsJson) {
                const contacts = JSON.parse(contactsJson);

                // Adicionar ao primeiro perfil humano
                if (contacts.length > 0 && newData.perfis.length > 0) {
                    const primeiroHumano = newData.perfis.find(p => p.tipo === 'humano');
                    if (primeiroHumano) {
                        contacts.forEach(c => {
                            if (!primeiroHumano.contatos.find(existing => existing.telefone === c.phone)) {
                                primeiroHumano.contatos.push({
                                    nome: c.name,
                                    telefone: c.phone,
                                    relacao: c.relationship || c.role || 'Contato'
                                });
                            }
                        });
                    }
                }

                console.log(`✅ Migrados ${contacts.length} contatos de @vital_contacts`);
            }

            // Marcar migração como completa
            newData.migrado = true;
            newData.onboardingCompleto = newData.perfis.length > 0 && newData.moradia.tipo !== null;

            // Salvar dados migrados
            await this.saveData(newData);

            console.log('✅ Migração completa!');

            return newData;

        } catch (error) {
            console.error('❌ Erro na migração:', error);
            return newData;
        }
    }

    /**
     * Converte um perfil antigo para o novo formato
     */
    static convertLegacyProfile(oldProfile) {
        const newProfile = getDefaultProfile(oldProfile.tipo || 'humano');

        // Mapear campos comuns
        newProfile.id = oldProfile.id || Date.now().toString();
        newProfile.nome = oldProfile.nome || oldProfile.name || '';
        newProfile.foto = oldProfile.foto || null;
        newProfile.dataNascimento = oldProfile.birthDate || oldProfile.dataNascimento || '';
        newProfile.genero = oldProfile.gender || oldProfile.genero || '';

        // Campos de saúde
        if (oldProfile.condicoesMedicas) {
            newProfile.condicoesMedicas = typeof oldProfile.condicoesMedicas === 'string'
                ? oldProfile.condicoesMedicas.split(',').map(s => s.trim())
                : oldProfile.condicoesMedicas;
        }
        if (oldProfile.medicalConditions) {
            newProfile.condicoesMedicas = oldProfile.medicalConditions;
        }

        if (oldProfile.alergias || oldProfile.allergies) {
            newProfile.alergias = oldProfile.alergias || oldProfile.allergies || [];
        }

        newProfile.tipoSanguineo = oldProfile.tipoSanguineo || '';

        // Mobilidade e necessidades
        if (oldProfile.mobilidadeReduzida || oldProfile.accessibilityNeeds) {
            newProfile.necessidadesEspeciais = Array.isArray(oldProfile.accessibilityNeeds)
                ? oldProfile.accessibilityNeeds
                : oldProfile.mobilidadeReduzida ? ['Mobilidade reduzida'] : [];
        }

        // Contatos
        if (oldProfile.contatoEmergencia) {
            newProfile.contatos.push({
                nome: 'Contato de Emergência',
                telefone: oldProfile.contatoEmergencia,
                relacao: 'Emergência'
            });
        }
        if (oldProfile.emergencyContacts) {
            newProfile.contatos = oldProfile.emergencyContacts.map(c => ({
                nome: c.name,
                telefone: c.phone,
                relacao: c.relation || 'Emergência'
            }));
        }

        // Pet específico
        if (oldProfile.tipo === 'pet') {
            newProfile.especie = oldProfile.especie || oldProfile.species || '';
            newProfile.raca = oldProfile.raca || oldProfile.breed || '';
            newProfile.porte = oldProfile.porte || '';
            newProfile.castrado = oldProfile.castrado || false;
        }

        // Metadados
        newProfile.dataCriacao = oldProfile.dataCriacao || oldProfile.createdAt || new Date().toISOString();
        newProfile.dataAtualizacao = new Date().toISOString();

        return newProfile;
    }

    // ==========================================
    // MÉTODOS DE ACESSO RÁPIDO
    // ==========================================

    /**
     * Retorna a moradia
     */
    static async getMoradia() {
        const data = await this.getData();
        return data.moradia;
    }

    /**
     * Salva dados da moradia
     */
    static async saveMoradia(moradiaData) {
        const data = await this.getData();
        data.moradia = { ...data.moradia, ...moradiaData, ultimaAtualizacao: new Date().toISOString() };
        return await this.saveData(data);
    }

    /**
     * Retorna todos os perfis
     */
    static async getPerfis() {
        const data = await this.getData();
        return data.perfis;
    }

    /**
     * Retorna apenas perfis humanos
     */
    static async getPerfisHumanos() {
        const perfis = await this.getPerfis();
        return perfis.filter(p => p.tipo === 'humano');
    }

    /**
     * Retorna apenas pets
     */
    static async getPets() {
        const perfis = await this.getPerfis();
        return perfis.filter(p => p.tipo === 'pet');
    }

    /**
     * Retorna o perfil ativo
     */
    static async getPerfilAtivo() {
        const perfis = await this.getPerfis();
        return perfis.find(p => p.ativo) || perfis[0] || null;
    }

    /**
     * Define o perfil ativo
     */
    static async setPerfilAtivo(perfilId) {
        const data = await this.getData();
        data.perfis = data.perfis.map(p => ({ ...p, ativo: p.id === perfilId }));
        return await this.saveData(data);
    }

    /**
     * Adiciona um novo perfil
     */
    static async addPerfil(perfilData, tipo = 'humano') {
        const data = await this.getData();
        const novoPerfil = { ...getDefaultProfile(tipo), ...perfilData };

        // Se for o primeiro perfil, marcar como ativo
        if (data.perfis.length === 0) {
            novoPerfil.ativo = true;
        }

        data.perfis.push(novoPerfil);
        await this.saveData(data);
        return novoPerfil;
    }

    /**
     * Atualiza um perfil existente
     */
    static async updatePerfil(perfilId, updates) {
        const data = await this.getData();
        const index = data.perfis.findIndex(p => p.id === perfilId);

        if (index !== -1) {
            data.perfis[index] = {
                ...data.perfis[index],
                ...updates,
                dataAtualizacao: new Date().toISOString()
            };
            await this.saveData(data);
            return data.perfis[index];
        }

        return null;
    }

    /**
     * Remove um perfil
     */
    static async removePerfil(perfilId) {
        const data = await this.getData();
        data.perfis = data.perfis.filter(p => p.id !== perfilId);

        // Se removeu o perfil ativo, ativar o primeiro disponível
        if (!data.perfis.find(p => p.ativo) && data.perfis.length > 0) {
            data.perfis[0].ativo = true;
        }

        return await this.saveData(data);
    }

    /**
     * Verifica se o onboarding foi completo
     */
    static async isOnboardingCompleto() {
        const data = await this.getData();
        return data.onboardingCompleto;
    }

    /**
     * Marca onboarding como completo
     */
    static async setOnboardingCompleto() {
        const data = await this.getData();
        data.onboardingCompleto = true;
        return await this.saveData(data);
    }

    /**
     * Calcula idade a partir da data de nascimento
     */
    static calcularIdade(dataNascimento) {
        if (!dataNascimento) return null;

        const parts = dataNascimento.split('/');
        if (parts.length !== 3) return null;

        const birthDate = new Date(parts[2], parts[1] - 1, parts[0]);
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();

        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }

        return age;
    }

    /**
     * Determina faixa etária baseado na idade
     */
    static getFaixaEtaria(dataNascimento) {
        const idade = this.calcularIdade(dataNascimento);
        if (idade === null) return null;

        if (idade < 1) return { id: 'bebe', label: 'Bebê (0-1 ano)', risco: 'alto' };
        if (idade < 3) return { id: 'bebe', label: 'Bebê (1-3 anos)', risco: 'alto' };
        if (idade < 6) return { id: 'crianca_pequena', label: 'Criança pequena (3-6 anos)', risco: 'alto' };
        if (idade < 12) return { id: 'crianca', label: 'Criança (6-12 anos)', risco: 'medio' };
        if (idade < 18) return { id: 'adolescente', label: 'Adolescente (12-18 anos)', risco: 'baixo' };
        if (idade < 60) return { id: 'adulto', label: 'Adulto (18-60 anos)', risco: 'baixo' };
        if (idade < 80) return { id: 'idoso', label: 'Idoso (60-80 anos)', risco: 'medio' };
        return { id: 'idoso_avancado', label: 'Idoso (80+ anos)', risco: 'alto' };
    }

    // ==========================================
    // PREVENÇÃO INTELIGENTE
    // ==========================================

    /**
     * Analisa riscos baseado em moradia + perfis
     */
    static async analisarRiscos() {
        const data = await this.getData();
        const riscos = [];

        const { moradia, perfis } = data;

        // Analisar cada combinação de risco

        // 1. Piscina + Crianças pequenas
        if (moradia.caracteristicas.includes('piscina')) {
            const criancasPequenas = perfis.filter(p => {
                const idade = this.calcularIdade(p.dataNascimento);
                return p.tipo === 'humano' && idade !== null && idade < 6;
            });

            if (criancasPequenas.length > 0) {
                riscos.push({
                    nivel: 'CRITICO',
                    titulo: 'Piscina + Crianças Pequenas',
                    descricao: `${criancasPequenas.length} criança(s) pequena(s) em casa com piscina`,
                    recomendacao: 'Verifique: grades de proteção, alarme de piscina, supervisão constante',
                    perfisAfetados: criancasPequenas.map(p => p.nome),
                });
            }
        }

        // 2. Escadas + Idosos ou crianças
        if (moradia.caracteristicas.includes('escadas') || moradia.andares > 1) {
            const vulneraveis = perfis.filter(p => {
                const idade = this.calcularIdade(p.dataNascimento);
                return p.tipo === 'humano' && idade !== null && (idade < 5 || idade > 65);
            });

            if (vulneraveis.length > 0) {
                riscos.push({
                    nivel: 'ALTO',
                    titulo: 'Escadas + Pessoas Vulneráveis',
                    descricao: 'Risco de queda para crianças pequenas e idosos',
                    recomendacao: 'Verifique: portões de segurança, corrimãos, iluminação',
                    perfisAfetados: vulneraveis.map(p => p.nome),
                });
            }
        }

        // 3. Jardim + Pets
        if (moradia.caracteristicas.includes('jardim')) {
            const pets = perfis.filter(p => p.tipo === 'pet');

            if (pets.length > 0) {
                riscos.push({
                    nivel: 'MEDIO',
                    titulo: 'Jardim + Pets',
                    descricao: 'Possíveis plantas tóxicas para animais',
                    recomendacao: 'Verifique: plantas tóxicas, cercamento, produtos químicos de jardinagem',
                    perfisAfetados: pets.map(p => p.nome),
                });
            }
        }

        // 4. Gás + Idosos
        if (moradia.utilidades === 'gas_encanado' || moradia.utilidades === 'botijao') {
            const idosos = perfis.filter(p => {
                const idade = this.calcularIdade(p.dataNascimento);
                return p.tipo === 'humano' && idade !== null && idade > 65;
            });

            if (idosos.length > 0) {
                riscos.push({
                    nivel: 'ALTO',
                    titulo: 'Gás + Idosos',
                    descricao: 'Risco de esquecimento de fogão ligado',
                    recomendacao: 'Considere: detector de gás, fogão com desligamento automático, timer',
                    perfisAfetados: idosos.map(p => p.nome),
                });
            }
        }

        // 5. Varanda/Sacada + Crianças
        if (moradia.caracteristicas.includes('varanda')) {
            const criancas = perfis.filter(p => {
                const idade = this.calcularIdade(p.dataNascimento);
                return p.tipo === 'humano' && idade !== null && idade < 12;
            });

            if (criancas.length > 0) {
                riscos.push({
                    nivel: 'ALTO',
                    titulo: 'Varanda/Sacada + Crianças',
                    descricao: 'Risco de queda de altura',
                    recomendacao: 'Verifique: redes de proteção, altura do guarda-corpo, móveis que permitam escalar',
                    perfisAfetados: criancas.map(p => p.nome),
                    icon: 'resize-outline',
                });
            }
        }

        // 6. Lareira/Churrasqueira + Crianças pequenas
        if (moradia.caracteristicas?.includes('lareira') || moradia.caracteristicas?.includes('churrasqueira')) {
            const criancasPequenas = perfis.filter(p => {
                const idade = this.calcularIdade(p.dataNascimento);
                return p.tipo === 'humano' && idade !== null && idade < 6;
            });

            if (criancasPequenas.length > 0) {
                riscos.push({
                    nivel: 'ALTO',
                    titulo: 'Fogo Aberto + Crianças',
                    descricao: 'Risco de queimaduras por lareira ou churrasqueira',
                    recomendacao: 'Mantenha supervisão, use grades de proteção, ensine sobre perigo',
                    perfisAfetados: criancasPequenas.map(p => p.nome),
                    icon: 'flame-outline',
                });
            }
        }

        // 7. Bebês (0-2 anos) em casa = alertas especiais
        const bebes = perfis.filter(p => {
            const idade = this.calcularIdade(p.dataNascimento);
            return p.tipo === 'humano' && idade !== null && idade < 2;
        });

        if (bebes.length > 0) {
            riscos.push({
                nivel: 'INFO',
                titulo: 'Cuidados com Bebês',
                descricao: `${bebes.length} bebê(s) em casa - atenção redobrada`,
                recomendacao: 'Verifique: tomadas protegidas, cantos de móveis, objetos pequenos',
                perfisAfetados: bebes.map(p => p.nome),
                icon: 'happy-outline',
            });
        }

        // 8. Idosos sozinhos (se só tem 1 morador idoso)
        const idososSozinhos = perfis.filter(p => {
            const idade = this.calcularIdade(p.dataNascimento);
            return p.tipo === 'humano' && idade !== null && idade > 70;
        });

        if (idososSozinhos.length > 0 && perfis.filter(p => p.tipo === 'humano').length === 1) {
            riscos.push({
                nivel: 'MEDIO',
                titulo: 'Idoso Morando Sozinho',
                descricao: 'Atenção especial para emergências',
                recomendacao: 'Considere: botão de pânico, contatos de emergência atualizados, visitas regulares',
                perfisAfetados: idososSozinhos.map(p => p.nome),
                icon: 'heart-outline',
            });
        }

        // 9. Pets + Produtos de limpeza acessíveis
        const pets = perfis.filter(p => p.tipo === 'pet');
        if (pets.length > 0) {
            riscos.push({
                nivel: 'INFO',
                titulo: 'Pets em Casa',
                descricao: `${pets.length} pet(s) cadastrado(s)`,
                recomendacao: 'Mantenha: produtos tóxicos guardados, plantas seguras, chocolate inacessível',
                perfisAfetados: pets.map(p => p.nome),
                icon: 'paw-outline',
            });
        }

        return riscos;
    }

    /**
     * Limpa chaves antigas após confirmar migração (usar com cuidado)
     */
    static async cleanupLegacyKeys() {
        try {
            for (const key of Object.values(LEGACY_KEYS)) {
                await AsyncStorage.removeItem(key);
            }
            console.log('✅ Chaves antigas removidas');
            return true;
        } catch (error) {
            console.error('Erro ao limpar chaves antigas:', error);
            return false;
        }
    }

    // =============================================
    // RESET GERAL (DANGER ZONE)
    // =============================================

    /**
     * Reseta TODO o app para o estado inicial
     * Apaga perfis, moradia, riscos, tudo.
     */
    static async resetAllData() {
        try {
            console.warn('⚠️ ProfileService: RESETANDO TUDO...');
            await AsyncStorage.removeItem(VIGILARO_DATA_KEY);
            await this.cleanupLegacyKeys();

            // Re-inicializa com dados padrão
            const defaultData = getDefaultData();
            await this.saveData(defaultData);

            return true;
        } catch (error) {
            console.error('Erro ao resetar dados:', error);
            return false;
        }
    }

    // =============================================
    // NOVAS FUNÇÕES: Meta e Completude
    // =============================================

    /**
     * Retorna os metadados da família
     */
    static async getMeta() {
        const data = await this.getData();
        return data.meta || { totalMoradoresEsperados: 0, totalPetsEsperados: 0 };
    }

    /**
     * Atualiza os metadados (quantos moradores/pets esperados)
     */
    static async setMeta(metaUpdates) {
        const data = await this.getData();
        data.meta = { ...data.meta, ...metaUpdates, ultimaAtualizacao: new Date().toISOString() };
        await this.saveData(data);
        return data.meta;
    }

    /**
     * Calcula completude de um perfil individual (0-100%)
     */
    static calcularCompletudePerfil(perfil) {
        if (!perfil) return 0;
        let pontos = 0;
        const total = 5; // 5 campos principais

        if (perfil.nome) pontos++;
        if (perfil.dataNascimento) pontos++;
        if (perfil.tipo) pontos++;
        if (perfil.condicoesEspeciais?.length > 0 || perfil.condicoesEspeciais === null) pontos++; // Respondeu
        if (perfil.alergias?.length > 0 || perfil.alergias === null) pontos++; // Respondeu

        return Math.round((pontos / total) * 100);
    }

    /**
     * Calcula completude geral de todos os dados
     */
    static async calcularCompletude() {
        const data = await this.getData();
        const moradia = data.moradia || {};
        const perfis = data.perfis || [];
        const meta = data.meta || { totalMoradoresEsperados: 0, totalPetsEsperados: 0 };

        // 1. Completude da FAMÍLIA (perfis cadastrados vs esperados)
        const totalEsperado = (meta.totalMoradoresEsperados || 1) + (meta.totalPetsEsperados || 0);
        const totalCadastrado = perfis.length;
        const completudePorPerfil = perfis.map(p => this.calcularCompletudePerfil(p));
        const mediaCompletudePerfis = completudePorPerfil.length > 0
            ? completudePorPerfil.reduce((a, b) => a + b, 0) / completudePorPerfil.length
            : 0;

        const familia = totalEsperado > 0
            ? Math.round((totalCadastrado / totalEsperado) * 50 + (mediaCompletudePerfis * 0.5))
            : (perfis.length > 0 ? 50 : 0);

        // 2. Completude da ESTRUTURA
        let estrutura = 0;
        const est = moradia.estrutura || moradia; // Compatibilidade com modelo antigo
        if (moradia.tipo) estrutura += 25;
        if (moradia.regiao) estrutura += 25;
        if ((est.ambientes || moradia.ambientes)?.length > 0) estrutura += 25;
        if ((est.caracteristicas || moradia.caracteristicas)?.length > 0) estrutura += 25;

        // 3. Completude de RISCOS
        let riscos = 0;
        const rsc = moradia.riscos || {};
        if ((rsc.identificados || moradia.riscosMapeados)?.length >= 0) riscos += 50; // Mesmo 0 = respondido
        if ((rsc.equipamentosSeguranca || moradia.seguranca)?.length > 0) riscos += 50;

        // 4. Completude do INVENTÁRIO
        let inventario = 0;
        const inv = moradia.inventario || {};
        const camposInventario = ['produtosQuimicos', 'medicamentos', 'ferramentas', 'armas'];
        const preenchidos = camposInventario.filter(c => inv[c]?.local !== null).length;
        inventario = Math.round((preenchidos / camposInventario.length) * 100);

        // TOTAL (média ponderada)
        const total = Math.round(
            familia * 0.30 +    // 30% peso família
            estrutura * 0.25 + // 25% peso estrutura
            riscos * 0.25 +    // 25% peso riscos
            inventario * 0.20  // 20% peso inventário
        );

        const completude = { familia, estrutura, riscos, inventario, total };

        // Salvar completude calculada
        data.completude = completude;
        await this.saveData(data);

        return completude;
    }

    /**
     * Retorna completude atual (sem recalcular)
     */
    static async getCompletude() {
        const data = await this.getData();
        return data.completude || { familia: 0, estrutura: 0, riscos: 0, inventario: 0, total: 0 };
    }

    /**
     * Retorna resumo de progresso para exibição no dashboard
     */
    static async getProgressoResumo() {
        const data = await this.getData();
        const completude = await this.calcularCompletude();
        const meta = data.meta || {};
        const perfis = data.perfis || [];

        return {
            familia: {
                label: 'Família',
                atual: perfis.length,
                esperado: (meta.totalMoradoresEsperados || 1) + (meta.totalPetsEsperados || 0),
                percentual: completude.familia,
            },
            estrutura: {
                label: 'Estrutura',
                percentual: completude.estrutura,
            },
            riscos: {
                label: 'Riscos',
                percentual: completude.riscos,
            },
            inventario: {
                label: 'Inventário',
                percentual: completude.inventario,
            },
            total: completude.total,
        };
    }
}

export default ProfileService;
export { getDefaultData, getDefaultProfile, VIGILARO_DATA_KEY };
