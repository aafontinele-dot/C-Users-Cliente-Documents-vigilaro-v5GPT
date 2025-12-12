import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../utils/ThemeContext';
import CustomIcon from '../components/CustomIcon';

export default function BrinquedosPerigososScreen({ navigation }) {
  const { theme } = useTheme();
  const [categoriaSelecionada, setCategoriaSelecionada] = useState(null);

  const categorias = [
    {
      id: 1,
      nome: '0-12 meses (Bebês)',
      emoji: '👶',
      cor: '#FFC107',
      dicas: [
        'NUNCA brinquedos com peças menores que 5cm',
        'Evitar cordões, fitas ou correntes (estrangulamento)',
        'Brinquedos macios, sem pontas',
        'Material atóxico (livre de BPA)',
        'Mordedores devem ser de silicone seguro',
        'SEM pilhas ou baterias acessíveis',
        'Chocalhos bem fechados (nada solto)',
        'Evitar pelúcias grandes (sufocamento)',
        'Brinquedos laváveis',
        'Verificar selo do Inmetro'
      ]
    },
    {
      id: 2,
      nome: '1-3 anos (Primeira Infância)',
      emoji: '🧒',
      cor: '#FF9800',
      dicas: [
        'Peças maiores que a boca da criança',
        'Evitar brinquedos com ímãs pequenos (fatal se engolidos)',
        'SEM cordões maiores que 15cm',
        'Brinquedos de encaixe: peças grandes',
        'Evitar brinquedos com pontas afiadas',
        'Carrinhos sem partes soltas',
        'Bonecas: olhos bem fixados',
        'Blocos de montar grandes',
        'Evitar balões de látex (asfixia)',
        'Instrumentos musicais sem partes pequenas',
        'Livros de pano ou plástico grosso'
      ]
    },
    {
      id: 3,
      nome: '4-5 anos (Pré-escolar)',
      emoji: '🎨',
      cor: '#9C27B0',
      dicas: [
        'Brinquedos de montar: peças maiores',
        'Massinha atóxica (nunca caseira sem supervisão)',
        'Lápis de cor: atóxicos',
        'Tintas: selo "atóxico"',
        'Tesoura com ponta arredondada',
        'Bicicleta/patinete: capacete obrigatório',
        'Cuidado com brinquedos eletrônicos (pilhas)',
        'Fantasias sem partes soltas',
        'Bolas maiores que a boca',
        'Evitar jogos com peças muito pequenas'
      ]
    },
    {
      id: 4,
      nome: '6-9 anos (Escolar)',
      emoji: '🎮',
      cor: '#2196F3',
      dicas: [
        'Jogos de tabuleiro: verificar idade recomendada',
        'Kits científicos: supervisão adulta',
        'Bicicleta: capacete + proteções',
        'Skate/patins: equipamentos completos',
        'Brinquedos elétricos: aterrados',
        'Dardos: apenas com ventosa',
        'Arco e flecha: apenas brinquedos seguros',
        'Evitar armas de fogo de brinquedo realistas',
        'Jogos eletrônicos: tempo limitado',
        'Ímãs de neodímio: PROIBIDOS'
      ]
    },
    {
      id: 5,
      nome: '10+ anos (Pré-adolescente)',
      emoji: '🛹',
      cor: '#00BCD4',
      dicas: [
        'Kits de química: supervisão obrigatória',
        'Drones: áreas abertas e seguras',
        'Hoverboard: capacete e proteções',
        'Videogames: controle de tempo',
        'Paintball: equipamento profissional',
        'Patinete elétrico: capacete obrigatório',
        'Ferramentas de hobby: supervisão',
        'Esportes radicais: equipamentos certificados'
      ]
    }
  ];

  const riscosGerais = [
    'Peças pequenas causam asfixia (menores de 3 anos)',
    'Ímãs de neodímio: EXTREMAMENTE PERIGOSOS se engolidos',
    'Cordões longos: risco de estrangulamento',
    'Pilhas de botão: fatais se engolidas',
    'Brinquedos pontiagudos: perfurações',
    'Brinquedos barulhentos: perda auditiva (acima de 85dB)',
    'Produtos falsificados: sem testes de segurança',
    'Brinquedos muito pesados: lesões',
    'Tintas e materiais com chumbo: intoxicação',
    'Balões de látex: asfixia (menores de 8 anos)'
  ];

  const comoVerificar = [
    'Selo do Inmetro: OBRIGATÓRIO no Brasil',
    'Indicação de faixa etária',
    'Instruções em português',
    'Identificação do fabricante',
    'Certificado de segurança',
    'Verificar se há recall do produto',
    'Ler avaliações de outros pais',
    'Testar manualmente: peças soltas, pontas',
    'Cheirar: odor químico forte = alerta',
    'Comprar de lojas confiáveis'
  ];

  if (!categoriaSelecionada) {
    return (
      <View style={[s.container, { backgroundColor: theme.background }]}>
        <LinearGradient colors={['#FFC107', '#FFD54F']} style={s.header}>
          <TouchableOpacity style={s.backBtn} onPress={() => navigation.goBack()}>
            <Text style={s.backText}>Voltar</Text>
          </TouchableOpacity>
          <Text style={s.headerEmoji}>🧸</Text>
          <Text style={s.title}>Brinquedos Perigosos</Text>
          <Text style={s.subtitle}>Guia de segurança por idade</Text>
        </LinearGradient>

        <ScrollView style={s.content}>

          <View style={[s.alertCard, { backgroundColor: theme.danger }]}>
            <CustomIcon name="alerta" size={48} color="#FF9800" />
            <Text style={s.alertText}>
              Brinquedos inadequados são uma das principais causas de acidentes com crianças. Escolha com atenção!
            </Text>
          </View>

          <Text style={[s.sectionTitle, { color: theme.textPrimary }]}>Por Faixa Etária:</Text>

          {categorias.map(cat => (
            <TouchableOpacity
              key={cat.id}
              style={[s.categoriaCard, { backgroundColor: theme.cardBackground }]}
              onPress={() => setCategoriaSelecionada(cat)}
            >
              <View style={[s.categoriaIconBox, { backgroundColor: cat.cor + '20' }]}>
                <Text style={s.categoriaEmoji}>{cat.emoji}</Text>
              </View>
              <View style={s.categoriaInfo}>
                <Text style={[s.categoriaNome, { color: theme.textPrimary }]}>{cat.nome}</Text>
                <Text style={[s.categoriaDicas, { color: theme.textSecondary }]}>
                  {cat.dicas.length} orientações
                </Text>
              </View>
              <CustomIcon name="avancar" size={24} />
            </TouchableOpacity>
          ))}

          <View style={[s.secaoCard, { backgroundColor: theme.cardBackground }]}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <CustomIcon name="alerta" size={20} />
              <Text style={[s.secaoTitulo, { color: theme.danger }]}> Riscos Gerais</Text>
            </View>
            {riscosGerais.map((risco, idx) => (
              <View key={idx} style={s.itemRow}>
                <Text style={[s.bullet, { color: theme.danger }]}>•</Text>
                <Text style={[s.itemTexto, { color: theme.textSecondary }]}>{risco}</Text>
              </View>
            ))}
          </View>

          <View style={[s.secaoCard, { backgroundColor: theme.cardBackground }]}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <CustomIcon name="check" size={20} />
              <Text style={[s.secaoTitulo, { color: theme.success }]}> Como Verificar Segurança</Text>
            </View>
            {comoVerificar.map((item, idx) => (
              <View key={idx} style={s.itemRow}>
                <Text style={[s.bullet, { color: theme.success }]}>•</Text>
                <Text style={[s.itemTexto, { color: theme.textSecondary }]}>{item}</Text>
              </View>
            ))}
          </View>

          <View style={[s.inmetroBo, { backgroundColor: theme.prioridadeBg, borderLeftColor: theme.primary }]}>
            <Text style={s.inmetroIcon}>🏷️</Text>
            <View style={s.inmetroContent}>
              <Text style={[s.inmetroTitle, { color: theme.primary }]}>Selo do Inmetro</Text>
              <Text style={[s.inmetroText, { color: theme.textSecondary }]}>
                OBRIGATÓRIO em brinquedos no Brasil!{'\n'}
                Garante testes de segurança.{'\n'}
                SEM selo = ILEGAL = PERIGO
              </Text>
            </View>
          </View>

        </ScrollView>
      </View>
    );
  }

  return (
    <View style={[s.container, { backgroundColor: theme.background }]}>
      <LinearGradient colors={[categoriaSelecionada.cor || '#6366F1', (categoriaSelecionada.cor || '#6366F1') + 'DD']} style={s.header}>
        <TouchableOpacity style={s.backBtn} onPress={() => setCategoriaSelecionada(null)}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <CustomIcon name="voltar" size={20} />
            <Text style={s.backText}> Voltar</Text>
          </View>
        </TouchableOpacity>
        <Text style={s.headerEmoji}>{categoriaSelecionada.emoji}</Text>
        <Text style={s.title}>{categoriaSelecionada.nome}</Text>
        <Text style={s.subtitle}>{categoriaSelecionada.dicas.length} orientações</Text>
      </LinearGradient>

      <ScrollView style={s.content}>
        {categoriaSelecionada.dicas.map((dica, idx) => (
          <View key={idx} style={[s.dicaCard, { backgroundColor: theme.cardBackground }]}>
            <View style={[s.dicaNumero, { backgroundColor: categoriaSelecionada.cor }]}>
              <Text style={s.dicaNumeroTexto}>{idx + 1}</Text>
            </View>
            <Text style={[s.dicaTexto, { color: theme.textPrimary }]}>{dica}</Text>
          </View>
        ))}

        <View style={[s.avisoBox, { backgroundColor: theme.lembreteBg, borderColor: theme.lembreteBorder }]}>
          <Text style={s.avisoIcon}>💡</Text>
          <View style={s.avisoContent}>
            <Text style={[s.avisoTitle, { color: theme.badgeWarningText }]}>Dica Importante</Text>
            <Text style={[s.avisoTexto, { color: theme.textSecondary }]}>
              SEMPRE supervisione crianças brincando, independente da idade. A indicação etária é um guia, mas não substitui a vigilância.
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingTop: 60, paddingBottom: 30, alignItems: 'center', paddingHorizontal: 20 },
  backBtn: { alignSelf: 'flex-start', backgroundColor: 'rgba(255,255,255,0.3)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, marginBottom: 15 },
  backText: { color: '#FFFFFF', fontSize: 14, fontWeight: 'bold' },
  headerEmoji: { fontSize: 64, marginBottom: 15 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 5, textAlign: 'center' },
  subtitle: { fontSize: 14, color: '#FFFFFF', opacity: 0.9 },

  content: { flex: 1, padding: 20 },

  alertCard: { padding: 20, borderRadius: 12, marginBottom: 20, flexDirection: 'row', alignItems: 'center', elevation: 4 },
  alertIcon: { fontSize: 32, marginRight: 15, color: '#FFFFFF' },
  alertText: { flex: 1, fontSize: 14, color: '#FFFFFF', lineHeight: 22, fontWeight: 'bold' },

  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 15 },

  categoriaCard: { flexDirection: 'row', padding: 18, borderRadius: 12, marginBottom: 12, elevation: 2, alignItems: 'center' },
  categoriaIconBox: { width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  categoriaEmoji: { fontSize: 32 },
  categoriaInfo: { flex: 1 },
  categoriaNome: { fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
  categoriaDicas: { fontSize: 13 },
  categoriaSeta: { fontSize: 24, fontWeight: 'bold' },

  secaoCard: { padding: 20, borderRadius: 12, marginBottom: 20, elevation: 2 },
  secaoTitulo: { fontSize: 18, fontWeight: 'bold', marginBottom: 15 },
  itemRow: { flexDirection: 'row', marginBottom: 10, alignItems: 'flex-start' },
  bullet: { fontSize: 20, marginRight: 10, marginTop: -2 },
  itemTexto: { flex: 1, fontSize: 14, lineHeight: 22 },

  inmetroBo: { flexDirection: 'row', padding: 20, borderRadius: 12, marginBottom: 30, borderLeftWidth: 4 },
  inmetroIcon: { fontSize: 32, marginRight: 15 },
  inmetroContent: { flex: 1 },
  inmetroTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 10 },
  inmetroText: { fontSize: 14, lineHeight: 22 },

  dicaCard: { flexDirection: 'row', padding: 16, borderRadius: 12, marginBottom: 12, elevation: 2, alignItems: 'flex-start' },
  dicaNumero: { width: 32, height: 32, borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginRight: 12, marginTop: 2 },
  dicaNumeroTexto: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  dicaTexto: { flex: 1, fontSize: 14, lineHeight: 22 },

  avisoBox: { padding: 18, borderRadius: 12, marginTop: 20, marginBottom: 30, borderWidth: 2, flexDirection: 'row' },
  avisoIcon: { fontSize: 28, marginRight: 12 },
  avisoContent: { flex: 1 },
  avisoTitle: { fontSize: 15, fontWeight: 'bold', marginBottom: 8 },
  avisoTexto: { fontSize: 13, lineHeight: 20 }
});

