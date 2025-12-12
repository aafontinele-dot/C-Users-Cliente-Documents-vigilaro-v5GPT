

import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    ScrollView,
    StatusBar,
    Alert,
    KeyboardAvoidingView,
    Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from 'expo-linear-gradient';
import ProfileService from "../services/ProfileService";
import { Colors, Spacing, Typography, BorderRadius, Shadows } from "../utils/Theme";
import GamificationService from "../services/GamificationService";

const ESPECIES = [
    { id: "Cachorro", label: "Cachorro", icon: "paw-outline" },
    { id: "Gato", label: "Gato", icon: "logo-octocat" },
    { id: "Outro", label: "Outro", icon: "egg-outline" },
];

export default function AddPetScreen({ navigation, route }) {
    const perfilEditar = route.params?.perfil;
    const isEditing = !!perfilEditar;

    const [nome, setNome] = useState(perfilEditar?.nome || "");
    const [sexo, setSexo] = useState(perfilEditar?.sexo || "Macho");
    const [especie, setEspecie] = useState(
        perfilEditar ? ESPECIES.find(e => e.id === perfilEditar.especie) : null
    );
    const [raca, setRaca] = useState(perfilEditar?.raca || "");
    const [idade, setIdade] = useState(perfilEditar?.idade || "");
    const [peso, setPeso] = useState(perfilEditar?.peso || "");
    const [chipId, setChipId] = useState(perfilEditar?.chipId || "");
    const [veterinario, setVeterinario] = useState(perfilEditar?.veterinario || "");
    const [vacinasEmDia, setVacinasEmDia] = useState(perfilEditar?.vacinasEmDia || false);
    const [observacoes, setObservacoes] = useState(perfilEditar?.observacoes || "");

    const salvarPet = async () => {
        if (!nome.trim() || !especie) {
            Alert.alert("Atenção", "Preencha o nome e selecione a espécie.");
            return;
        }

        try {
            const novoPet = {
                id: isEditing ? perfilEditar.id : Date.now().toString(),
                tipo: "pet",
                nome: nome.trim(),
                sexo: sexo,
                especie: especie.id,
                raca: raca.trim(),
                idade: idade.trim(),
                peso: peso.trim(),
                chipId: chipId.trim(),
                veterinario: veterinario.trim(),
                vacinasEmDia: vacinasEmDia,
                observacoes: observacoes.trim(),
                dataCriacao: isEditing ? perfilEditar.dataCriacao : new Date().toISOString(),
                dataAtualizacao: new Date().toISOString(),
            };

            // Usar ProfileService ao inves de chave direta
            if (isEditing) {
                await ProfileService.updatePerfil(novoPet.id, novoPet);
            } else {
                await ProfileService.addPerfil(novoPet, 'pet');
                await GamificationService.addPoints('PROFILE_COMPLETE');
                await GamificationService.unlockBadge("perfil_completo");
            }

            Alert.alert(
                "Sucesso",
                isEditing ? "Pet atualizado com sucesso!" : "Pet salvo com sucesso!",
                [{ text: "OK", onPress: () => navigation.goBack() }]
            );
        } catch (error) {
            console.log("Erro ao salvar pet:", error);
            Alert.alert("Erro", "Nao foi possivel salvar o pet.");
        }
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#F57C00" />

            {/* Header */}
            <LinearGradient
                colors={['#F57C00', '#FF9800']} // Orange Gradient
                style={styles.header}
            >
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                >
                    <Ionicons name="arrow-back" size={24} color="#FFF" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>{isEditing ? "Editar Pet" : "Novo Pet"}</Text>
                <View style={{ width: 40 }} />
            </LinearGradient>

            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={{ flex: 1 }}
            >
                <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                    {!isEditing && (
                        <View style={styles.introBox}>
                            <View style={styles.introIconContainer}>
                                <Ionicons name="paw" size={28} color={Colors.secondary} />
                            </View>
                            <View style={{ flex: 1 }}>
                                <Text style={styles.introTitle}>Perfil de Pet</Text>
                                <Text style={styles.introText}>
                                    Mantenha os dados do seu amigo sempre à mão para emergências.
                                </Text>
                            </View>
                        </View>
                    )}

                    {/* Nome */}
                    <Text style={styles.label}>Nome do Pet</Text>
                    <View style={styles.inputCard}>
                        <Ionicons name="pricetag-outline" size={20} color={Colors.textTertiary} style={styles.inputIcon} />
                        <TextInput
                            style={styles.input}
                            placeholder="Ex: Rex"
                            placeholderTextColor={Colors.textTertiary}
                            value={nome}
                            onChangeText={setNome}
                        />
                    </View>

                    {/* Sexo */}
                    <Text style={styles.label}>Sexo</Text>
                    <View style={styles.row}>
                        <TouchableOpacity
                            style={[styles.optionCard, sexo === 'Macho' && styles.optionCardSelected]}
                            onPress={() => setSexo('Macho')}
                        >
                            <Ionicons name="male" size={24} color={sexo === 'Macho' ? Colors.secondary : Colors.textSecondary} />
                            <Text style={[styles.optionText, sexo === 'Macho' && styles.optionTextSelected]}>Macho</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.optionCard, sexo === 'Fêmea' && styles.optionCardSelected]}
                            onPress={() => setSexo('Fêmea')}
                        >
                            <Ionicons name="female" size={24} color={sexo === 'Fêmea' ? Colors.secondary : Colors.textSecondary} />
                            <Text style={[styles.optionText, sexo === 'Fêmea' && styles.optionTextSelected]}>Fêmea</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Espécie */}
                    <Text style={styles.label}>Espécie</Text>
                    <View style={styles.grid}>
                        {ESPECIES.map((item) => (
                            <TouchableOpacity
                                key={item.id}
                                style={[
                                    styles.optionCard,
                                    especie?.id === item.id && styles.optionCardSelected,
                                ]}
                                onPress={() => setEspecie(item)}
                                activeOpacity={0.7}
                            >
                                <Ionicons
                                    name={item.icon}
                                    size={28}
                                    color={especie?.id === item.id ? Colors.secondary : Colors.textSecondary}
                                />
                                <Text
                                    style={[
                                        styles.optionText,
                                        especie?.id === item.id && styles.optionTextSelected
                                    ]}
                                >
                                    {item.label}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    {/* Detalhes Físicos */}
                    <View style={styles.row}>
                        <View style={styles.col}>
                            <Text style={styles.label}>Raça (Opcional)</Text>
                            <View style={styles.inputCard}>
                                <TextInput
                                    style={styles.input}
                                    placeholder="Ex: Labrador"
                                    placeholderTextColor={Colors.textTertiary}
                                    value={raca}
                                    onChangeText={setRaca}
                                />
                            </View>
                        </View>
                        <View style={styles.col}>
                            <Text style={styles.label}>Idade (anos)</Text>
                            <View style={styles.inputCard}>
                                <TextInput
                                    style={styles.input}
                                    placeholder="Ex: 5"
                                    placeholderTextColor={Colors.textTertiary}
                                    value={idade}
                                    onChangeText={setIdade}
                                    keyboardType="numeric"
                                />
                            </View>
                        </View>
                    </View>

                    <Text style={styles.label}>Peso (kg) (Opcional)</Text>
                    <View style={styles.inputCard}>
                        <Ionicons name="scale-outline" size={20} color={Colors.textTertiary} style={styles.inputIcon} />
                        <TextInput
                            style={styles.input}
                            placeholder="Ex: 12.5"
                            placeholderTextColor={Colors.textTertiary}
                            value={peso}
                            onChangeText={setPeso}
                            keyboardType="numeric"
                        />
                    </View>

                    {/* Saúde e Identificação */}
                    <View style={styles.sectionDivider}>
                        <Text style={styles.sectionHeader}>Saúde e Identificação</Text>
                    </View>

                    <Text style={styles.label}>Chip ID / Tag (Opcional)</Text>
                    <View style={styles.inputCard}>
                        <Ionicons name="qr-code-outline" size={20} color={Colors.textTertiary} style={styles.inputIcon} />
                        <TextInput
                            style={styles.input}
                            placeholder="Número do microchip ou plaquinha"
                            placeholderTextColor={Colors.textTertiary}
                            value={chipId}
                            onChangeText={setChipId}
                        />
                    </View>

                    <Text style={styles.label}>Veterinário (Nome/Tel)</Text>
                    <View style={styles.inputCard}>
                        <Ionicons name="medkit-outline" size={20} color={Colors.textTertiary} style={styles.inputIcon} />
                        <TextInput
                            style={styles.input}
                            placeholder="Ex: Dr. Silva (11) 99999-9999"
                            placeholderTextColor={Colors.textTertiary}
                            value={veterinario}
                            onChangeText={setVeterinario}
                        />
                    </View>

                    <Text style={styles.label}>Vacinas</Text>
                    <TouchableOpacity
                        style={[styles.toggleCard, vacinasEmDia && styles.toggleCardActive]}
                        onPress={() => setVacinasEmDia(!vacinasEmDia)}
                        activeOpacity={0.7}
                    >
                        <View style={styles.toggleInfo}>
                            <View style={[styles.iconBox, { backgroundColor: vacinasEmDia ? Colors.secondary + '20' : Colors.surfaceVariant }]}>
                                <Ionicons
                                    name="shield-checkmark-outline"
                                    size={24}
                                    color={vacinasEmDia ? Colors.secondary : Colors.textSecondary}
                                />
                            </View>
                            <View style={{ flex: 1 }}>
                                <Text style={styles.toggleTitle}>Vacinas em dia</Text>
                                <Text style={styles.toggleSubtitle}>Todas as doses obrigatórias foram aplicadas?</Text>
                            </View>
                        </View>
                        <Ionicons
                            name={vacinasEmDia ? "checkbox" : "square-outline"}
                            size={24}
                            color={vacinasEmDia ? Colors.secondary : Colors.textTertiary}
                        />
                    </TouchableOpacity>

                    <Text style={styles.label}>Observações Médicas / Alergias</Text>
                    <View style={[styles.inputCard, styles.textAreaCard]}>
                        <TextInput
                            style={styles.textArea}
                            placeholder="Ex: Alérgico a frango, toma remédio X..."
                            placeholderTextColor={Colors.textTertiary}
                            value={observacoes}
                            onChangeText={setObservacoes}
                            multiline
                            numberOfLines={3}
                        />
                    </View>

                    <TouchableOpacity onPress={salvarPet} activeOpacity={0.8}>
                        <LinearGradient
                            colors={['#FF9800', '#F57C00']}
                            style={styles.saveButton}
                        >
                            <Text style={styles.saveButtonText}>{isEditing ? "Salvar Alterações" : "Salvar Pet"}</Text>
                            <Ionicons name="checkmark-circle-outline" size={24} color="#FFF" />
                        </LinearGradient>
                    </TouchableOpacity>

                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    header: {
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.xl,
        paddingTop: 60,
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
        ...Shadows.md,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    backButton: {
        padding: Spacing.sm,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#FFF',
        flex: 1,
        textAlign: 'center',
    },
    content: {
        padding: Spacing.lg,
        paddingBottom: 100,
    },
    introBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFF3E0',
        padding: Spacing.md,
        borderRadius: BorderRadius.md,
        marginBottom: Spacing.lg,
        gap: Spacing.md,
        borderWidth: 1,
        borderColor: '#FFE0B2',
    },
    introIconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#FFF',
        justifyContent: 'center',
        alignItems: 'center',
    },
    introTitle: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
    },
    introText: {
        fontSize: Typography.sizes.sm,
        color: Colors.textSecondary,
        flexWrap: 'wrap',
    },
    sectionDivider: {
        marginTop: Spacing.xl,
        marginBottom: Spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: Colors.surfaceVariant,
        paddingBottom: Spacing.xs,
    },
    sectionHeader: {
        fontSize: Typography.sizes.lg,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.secondary,
    },
    label: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
        marginTop: Spacing.md,
        marginBottom: Spacing.xs,
    },
    inputCard: {
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.md,
        paddingHorizontal: Spacing.md,
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: Colors.surfaceVariant,
        ...Shadows.sm,
        height: 56,
    },
    inputIcon: {
        marginRight: Spacing.sm,
    },
    input: {
        flex: 1,
        fontSize: Typography.sizes.md,
        color: Colors.textPrimary,
        height: '100%',
    },
    textAreaCard: {
        height: 'auto',
        paddingVertical: Spacing.sm,
        alignItems: 'flex-start',
    },
    textArea: {
        flex: 1,
        height: 80,
        textAlignVertical: "top",
        fontSize: Typography.sizes.md,
        color: Colors.textPrimary,
    },
    grid: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: Spacing.sm,
    },
    optionCard: {
        width: "48%",
        backgroundColor: Colors.surface,
        padding: Spacing.md,
        borderRadius: BorderRadius.md,
        borderWidth: 1,
        borderColor: Colors.surfaceVariant,
        alignItems: "center",
        justifyContent: "center",
        gap: Spacing.xs,
        ...Shadows.sm,
    },
    optionCardSelected: {
        borderColor: Colors.secondary,
        backgroundColor: '#FFF3E0',
        borderWidth: 2,
    },
    optionText: {
        fontSize: Typography.sizes.sm,
        color: Colors.textSecondary,
        textAlign: "center",
        fontFamily: Typography.fontFamily.medium,
    },
    optionTextSelected: {
        color: Colors.secondary,
        fontFamily: Typography.fontFamily.bold,
    },
    row: {
        flexDirection: "row",
        gap: Spacing.md,
    },
    col: {
        flex: 1,
    },
    toggleCard: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: Colors.surface,
        padding: Spacing.md,
        borderRadius: BorderRadius.md,
        borderWidth: 1,
        borderColor: Colors.surfaceVariant,
        ...Shadows.sm,
    },
    toggleCardActive: {
        borderColor: Colors.secondary,
        backgroundColor: '#FFF3E0',
        borderWidth: 2,
    },
    toggleInfo: {
        flexDirection: "row",
        alignItems: "center",
        gap: Spacing.md,
        flex: 1,
    },
    iconBox: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    toggleTitle: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
    },
    toggleSubtitle: {
        fontSize: Typography.sizes.xs,
        color: Colors.textSecondary,
        marginTop: 2,
    },
    saveButton: {
        flexDirection: 'row',
        alignItems: "center",
        justifyContent: 'center',
        padding: Spacing.md,
        borderRadius: BorderRadius.md,
        marginTop: Spacing.xl,
        marginBottom: Spacing.xl,
        gap: Spacing.sm,
        ...Shadows.md,
    },
    saveButtonText: {
        color: "#FFF",
        fontSize: Typography.sizes.lg,
        fontFamily: Typography.fontFamily.bold,
    },
});


