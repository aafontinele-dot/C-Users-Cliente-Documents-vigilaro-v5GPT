/**
 * gmail-reader.js
 * Script para ler newsletters de acidentes domesticos do Gmail
 * e processar para base de dados do Vigilaro Care
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');
const { google } = require('googleapis');

// Configuracao
const PROJECT_ROOT = path.join(__dirname, '..');
const CREDENTIALS_PATH = path.join(PROJECT_ROOT, 'credentials.json');
const TOKEN_PATH = path.join(PROJECT_ROOT, 'token.json');
const OUTPUT_PATH = path.join(PROJECT_ROOT, 'data', 'casosReais.js');

// Escopos necessarios - apenas leitura
const SCOPES = ['https://www.googleapis.com/auth/gmail.readonly'];

// Query para buscar emails de acidentes
const SEARCH_QUERY = 'subject:(acidente OR segurança OR prevenção) after:2024/01/01';

/**
 * Carrega credenciais e autoriza
 */
async function authorize() {
    console.log('🔐 Carregando credenciais...');

    const credentials = JSON.parse(fs.readFileSync(CREDENTIALS_PATH));
    const { client_id, client_secret, redirect_uris } = credentials.installed;

    const oAuth2Client = new google.auth.OAuth2(
        client_id,
        client_secret,
        redirect_uris[0]
    );

    // Verificar se ja temos token salvo
    if (fs.existsSync(TOKEN_PATH)) {
        const token = JSON.parse(fs.readFileSync(TOKEN_PATH));
        oAuth2Client.setCredentials(token);
        console.log('✅ Token existente carregado');
        return oAuth2Client;
    }

    // Se nao, obter novo token
    return await getNewToken(oAuth2Client);
}

/**
 * Obtem novo token via autorizacao do usuario
 */
async function getNewToken(oAuth2Client) {
    const authUrl = oAuth2Client.generateAuthUrl({
        access_type: 'offline',
        scope: SCOPES,
    });

    console.log('\n🌐 Autorize o acesso visitando esta URL:\n');
    console.log(authUrl);
    console.log('\n');

    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
    });

    return new Promise((resolve, reject) => {
        rl.question('📋 Cole o codigo de autorizacao aqui: ', async (code) => {
            rl.close();
            try {
                const { tokens } = await oAuth2Client.getToken(code);
                oAuth2Client.setCredentials(tokens);

                // Salvar token para uso futuro
                fs.writeFileSync(TOKEN_PATH, JSON.stringify(tokens));
                console.log('✅ Token salvo em', TOKEN_PATH);

                resolve(oAuth2Client);
            } catch (err) {
                reject('Erro ao obter token: ' + err);
            }
        });
    });
}

/**
 * Lista mensagens que correspondem a query
 */
async function listMessages(auth) {
    const gmail = google.gmail({ version: 'v1', auth });

    console.log('\n🔍 Buscando emails com query:', SEARCH_QUERY);

    let allMessages = [];
    let pageToken = null;

    do {
        const res = await gmail.users.messages.list({
            userId: 'me',
            q: SEARCH_QUERY,
            maxResults: 100,
            pageToken: pageToken
        });

        if (res.data.messages) {
            allMessages = allMessages.concat(res.data.messages);
            console.log(`📧 Encontrados: ${allMessages.length} emails...`);
        }

        pageToken = res.data.nextPageToken;
    } while (pageToken);

    console.log(`\n✅ Total de emails encontrados: ${allMessages.length}`);
    return allMessages;
}

/**
 * Obtem detalhes de uma mensagem
 */
async function getMessage(auth, messageId) {
    const gmail = google.gmail({ version: 'v1', auth });

    const res = await gmail.users.messages.get({
        userId: 'me',
        id: messageId,
        format: 'full'
    });

    return res.data;
}

/**
 * Extrai texto do corpo do email
 */
function extractBody(message) {
    let body = '';

    if (message.payload.body && message.payload.body.data) {
        body = Buffer.from(message.payload.body.data, 'base64').toString('utf-8');
    } else if (message.payload.parts) {
        for (const part of message.payload.parts) {
            if (part.mimeType === 'text/plain' && part.body && part.body.data) {
                body += Buffer.from(part.body.data, 'base64').toString('utf-8');
            } else if (part.mimeType === 'text/html' && part.body && part.body.data) {
                // Remover tags HTML basicas
                let html = Buffer.from(part.body.data, 'base64').toString('utf-8');
                body += html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ');
            }
        }
    }

    return body.substring(0, 2000); // Limitar tamanho
}

/**
 * Extrai assunto do email
 */
function extractSubject(message) {
    const headers = message.payload.headers || [];
    const subjectHeader = headers.find(h => h.name.toLowerCase() === 'subject');
    return subjectHeader ? subjectHeader.value : 'Sem assunto';
}

/**
 * Extrai data do email
 */
function extractDate(message) {
    const headers = message.payload.headers || [];
    const dateHeader = headers.find(h => h.name.toLowerCase() === 'date');
    if (dateHeader) {
        const date = new Date(dateHeader.value);
        return date.toISOString().split('T')[0]; // YYYY-MM-DD
    }
    return null;
}

/**
 * Processa emails e salva dados
 */
async function processEmails(auth) {
    const messages = await listMessages(auth);

    if (messages.length === 0) {
        console.log('❌ Nenhum email encontrado com a query especificada');
        return;
    }

    console.log('\n📖 Processando emails (isso pode demorar)...\n');

    const casos = [];
    let processed = 0;

    // Limitar a 200 emails para primeira execucao
    const maxEmails = Math.min(messages.length, 200);

    for (let i = 0; i < maxEmails; i++) {
        try {
            const msg = await getMessage(auth, messages[i].id);
            const subject = extractSubject(msg);
            const date = extractDate(msg);
            const body = extractBody(msg);

            // Filtrar apenas emails relevantes (contem palavras-chave)
            const keywords = ['acidente', 'queda', 'queimadura', 'afogamento', 'intoxicacao',
                'engasgo', 'crianca', 'idoso', 'domestico', 'residencial', 'casa'];

            const isRelevant = keywords.some(kw =>
                subject.toLowerCase().includes(kw) ||
                body.toLowerCase().includes(kw)
            );

            if (isRelevant) {
                casos.push({
                    id: messages[i].id.substring(0, 8),
                    data: date,
                    titulo: subject.substring(0, 150),
                    resumo: body.substring(0, 500),
                    fonte: 'Google Alerts'
                });
            }

            processed++;
            if (processed % 20 === 0) {
                console.log(`   Processados: ${processed}/${maxEmails} (${casos.length} relevantes)`);
            }

            // Pequeno delay para nao sobrecarregar API
            await new Promise(r => setTimeout(r, 100));

        } catch (err) {
            console.log(`   Erro no email ${i}: ${err.message}`);
        }
    }

    console.log(`\n✅ Processamento concluido!`);
    console.log(`   Total processados: ${processed}`);
    console.log(`   Casos relevantes: ${casos.length}`);

    // Salvar resultados
    if (casos.length > 0) {
        // Criar diretorio data se nao existir
        const dataDir = path.join(PROJECT_ROOT, 'data');
        if (!fs.existsSync(dataDir)) {
            fs.mkdirSync(dataDir, { recursive: true });
        }

        // Salvar como arquivo JS exportavel
        const content = `/**
 * casosReais.js
 * Base de dados de casos reais de acidentes domesticos
 * Gerado automaticamente em ${new Date().toISOString()}
 * Total de casos: ${casos.length}
 */

export const CASOS_REAIS = ${JSON.stringify(casos, null, 2)};

export const ESTATISTICAS = {
    totalCasos: ${casos.length},
    dataGeracao: "${new Date().toISOString()}",
    fonte: "Google Alerts - Newsletters 2024-2025"
};
`;

        fs.writeFileSync(OUTPUT_PATH, content);
        console.log(`\n💾 Dados salvos em: ${OUTPUT_PATH}`);

        // Tambem salvar JSON puro para backup
        const jsonPath = path.join(dataDir, 'casosReais.json');
        fs.writeFileSync(jsonPath, JSON.stringify(casos, null, 2));
        console.log(`💾 Backup JSON em: ${jsonPath}`);
    }

    return casos;
}

// Executar
async function main() {
    console.log('═══════════════════════════════════════════');
    console.log('   VIGILARO CARE - Gmail Newsletter Reader');
    console.log('═══════════════════════════════════════════\n');

    try {
        const auth = await authorize();
        await processEmails(auth);

        console.log('\n═══════════════════════════════════════════');
        console.log('   ✅ CONCLUIDO COM SUCESSO!');
        console.log('═══════════════════════════════════════════\n');
    } catch (err) {
        console.error('❌ Erro:', err);
    }
}

main();
