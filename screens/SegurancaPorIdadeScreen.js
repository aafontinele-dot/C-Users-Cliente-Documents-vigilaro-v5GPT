import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Colors, Spacing, Typography, BorderRadius, Shadows } from "../utils/Theme";

const FAIXAS = [
  {
    id: "bebe_0_6",
    titulo: "Bebês (0–6 meses)",
    descricao: "Sono seguro, banho e prevenção de quedas.",
    icone: "happy-outline",
    cor: Colors.primary,
    conteudo: [
      { titulo: "Sono Seguro", texto: "Sempre de barriga para cima. Berço livre de almofadas, protetores e pelúcias (risco de sufocamento).", tipo: "perigo" },
      { titulo: "Banho", texto: "Teste a temperatura da água. Nunca deixe o bebê sozinho, nem por um segundo.", tipo: "perigo" },
      { titulo: "Quedas", texto: "Nunca deixe o bebê sozinho em trocadores, camas ou sofás. Uma virada inesperada pode causar queda.", tipo: "perigo" },
      { titulo: "Queimaduras", texto: "Não cozinhe ou beba líquidos quentes com o bebê no colo.", tipo: "dica" },
    ]
  },
  {
    id: "bebe_7_12",
    titulo: "Bebês (7–12 meses)",
    descricao: "Fase de engatinhar: tomadas, objetos pequenos e cozinha.",
    icone: "walk-outline",
    cor: "#4ECDC4",
    conteudo: [
      { titulo: "Engasgo", texto: "Cuidado com moedas, botões e brinquedos pequenos. Se passa num rolo de papel higiênico, é perigoso.", tipo: "perigo" },
      { titulo: "Cozinha Proibida", texto: "Use portões (babygate) para impedir acesso. É o local mais perigoso da casa.", tipo: "perigo" },
      { titulo: "Andadores", texto: "Não use! Eles dão velocidade excessiva e causam acidentes graves em escadas.", tipo: "perigo" },
      { titulo: "Tomadas", texto: "Use protetores em todas as tomadas baixas.", tipo: "dica" },
    ]
  },
  {
    id: "crianca_1_3",
    titulo: "Crianças (1–3 anos)",
    descricao: "Curiosidade intensa: intoxicação e janelas.",
    icone: "bicycle-outline",
    cor: Colors.secondary,
    conteudo: [
      { titulo: "Janelas e Sacadas", texto: "Redes de proteção são obrigatórias. Verifique a validade da rede.", tipo: "perigo" },
      { titulo: "Intoxicação", texto: "Remédios e produtos de limpeza devem estar no alto e trancados. Crianças confundem pílulas com doces.", tipo: "perigo" },
      { titulo: "Afogamento", texto: "Baldes, vasos sanitários e piscinas são riscos fatais. Mantenha tampas fechadas e baldes vazios.", tipo: "perigo" },
    ]
  },
  {
    id: "crianca_4_12",
    titulo: "Crianças (4–12 anos)",
    descricao: "Brincadeiras, trânsito e internet.",
    icone: "football-outline",
    cor: "#FFD166",
    conteudo: [
      { titulo: "Brinquedos", texto: "Verifique o selo do Inmetro. Evite brinquedos com pontas ou baterias soltas.", tipo: "dica" },
      { titulo: "Trânsito", texto: "Ensine a atravessar na faixa. Uso obrigatório de cadeirinha/assento de elevação no carro.", tipo: "dica" },
      { titulo: "Bicicleta", texto: "Sempre com capacete e em locais seguros (parques, ciclovias).", tipo: "dica" },
    ]
  },
  {
    id: "adolescente",
    titulo: "Adolescentes",
    descricao: "Prevenção de riscos por ousadia e saúde mental.",
    icone: "headset-outline",
    cor: Colors.info,
    conteudo: [
      { titulo: "Comportamento de Risco", texto: "Diálogo aberto sobre desafios virais, álcool e direção.", tipo: "dica" },
      { titulo: "Eletrônicos", texto: "Cuidado com carregadores de celular na cama (risco de incêndio/choque).", tipo: "perigo" },
      { titulo: "Saúde Mental", texto: "Fique atento a isolamento excessivo ou mudanças bruscas de humor.", tipo: "dica" },
    ]
  },
  {
    id: "adulto",
    titulo: "Adultos",
    descricao: "Manutenção da casa e prevenção no trabalho.",
    icone: "briefcase-outline",
    cor: Colors.textPrimary,
    conteudo: [
      { titulo: "Manutenção", texto: "Use EPIs (luvas, óculos) para reparos. Não improvise escadas.", tipo: "dica" },
      { titulo: "Incêndio", texto: "Cuidado com velas, ferros de passar e panelas no fogo. Tenha um extintor.", tipo: "perigo" },
      { titulo: "Elétrica", texto: "Evite benjamins (Ts) e sobrecarga de tomadas.", tipo: "perigo" },
    ]
  },
  {
    id: "idoso",
    titulo: "Idosos",
    descricao: "Prevenção de quedas e autonomia segura.",
    icone: "glasses-outline",
    cor: Colors.warning,
    conteudo: [
      { titulo: "Quedas", texto: "Remova tapetes soltos. Instale barras de apoio no box e vaso sanitário.", tipo: "perigo" },
      { titulo: "Iluminação", texto: "Luzes noturnas no trajeto quarto-banheiro são essenciais.", tipo: "dica" },
      { titulo: "Medicamentos", texto: "Organize caixas de remédios. Cuidado com automedicação e validade.", tipo: "dica" },
      { titulo: "Pets", texto: "Cuidado com animais pequenos que podem causar tropeços.", tipo: "dica" },
    ]
  },
  {
    id: "pcd",
    titulo: "Pessoas com Deficiência",
    descricao: "Acessibilidade e rotas de fuga.",
    icone: "accessibility-outline",
    cor: "#8B5CF6",
    conteudo: [
      { titulo: "Circulação", texto: "Corredores livres e portas largas (min 80cm) para cadeiras de rodas.", tipo: "dica" },
      { titulo: "Banheiro", texto: "Barras de apoio, banco articulado no banho e pia acessível.", tipo: "dica" },
      { titulo: "Emergência", texto: "Planeje rotas de fuga sem degraus. Tenha alarmes visuais (para surdos) ou sonoros.", tipo: "perigo" },
    ]
  },
  {
    id: "gestante",
    titulo: "Gestantes",
    descricao: "Equilíbrio e segurança química.",
    icone: "heart-outline",
    cor: "#EC4899",
    conteudo: [
      { titulo: "Equilíbrio", texto: "Cuidado com escadas e pisos molhados. O centro de gravidade muda.", tipo: "perigo" },
      { titulo: "Químicos", texto: "Evite produtos de limpeza fortes e tintas com cheiro forte.", tipo: "dica" },
      { titulo: "Carro", texto: "Cinto de segurança sempre abaixo da barriga.", tipo: "dica" },
    ]
  },
];

export default function SegurancaPorIdadeScreen({ navigation }) {
  const abrirFaixa = (item) => {
    navigation.navigate("DetalhesSeguranca", {
      titulo: item.titulo,
      descricao: item.descricao,
      conteudo: item.conteudo,
      cor: item.cor,
      icone: item.icone,
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Segurança por Idade</Text>
          <Text style={styles.headerSubtitle}>
            Escolha uma faixa etária para ver recomendações.
          </Text>
        </View>
      </View>

      <FlatList
        data={FAIXAS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.card, { borderLeftColor: item.cor }]}
            onPress={() => abrirFaixa(item)}
            activeOpacity={0.7}
          >
            <View style={[styles.iconContainer, { backgroundColor: item.cor + '20' }]}>
              <Ionicons
                name={item.icone}
                size={24}
                color={item.cor}
              />
            </View>

            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>{item.titulo}</Text>
              <Text style={styles.cardDescription} numberOfLines={2}>
                {item.descricao}
              </Text>
            </View>

            <Ionicons
              name="chevron-forward"
              size={20}
              color={Colors.textTertiary}
            />
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.surfaceVariant,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.sm,
  },
  headerContent: {
    flex: 1,
  },
  headerTitle: {
    fontSize: Typography.sizes.lg,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.textPrimary,
  },
  headerSubtitle: {
    fontSize: Typography.sizes.sm,
    fontFamily: Typography.fontFamily.regular,
    color: Colors.textSecondary,
  },
  listContent: {
    padding: Spacing.md,
    paddingBottom: Spacing.xl,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.md,
    borderLeftWidth: 4,
    ...Shadows.sm,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  cardContent: {
    flex: 1,
    marginRight: Spacing.sm,
  },
  cardTitle: {
    fontSize: Typography.sizes.md,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  cardDescription: {
    fontSize: Typography.sizes.sm,
    fontFamily: Typography.fontFamily.regular,
    color: Colors.textSecondary,
    lineHeight: 18,
  },
});


