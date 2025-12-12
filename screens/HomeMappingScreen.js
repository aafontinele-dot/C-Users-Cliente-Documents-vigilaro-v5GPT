import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    StatusBar,
    Alert
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';

// Ambientes e itens organizados por categoria
const HOME_CATEGORIES = [
    {
        id: 'areas_internas',
        label: '🏠 Áreas Internas',
        items: [
            { id: 'kitchen', label: 'Cozinha', icon: 'stove', type: 'material' },
            { id: 'living_room', label: 'Sala', icon: 'sofa-outline', type: 'material' },
            { id: 'bedroom_master', label: 'Quarto Casal', icon: 'bed-outline', type: 'ion' },
            { id: 'bedroom_single', label: 'Quarto Solteiro', icon: 'bed-outline', type: 'ion' },
            { id: 'bedroom_kids', label: 'Quarto Infantil', icon: 'happy-outline', type: 'ion' },
            { id: 'bedroom_teen', label: 'Quarto Adolescente', icon: 'game-controller-outline', type: 'ion' },
            { id: 'bedroom_guest', label: 'Quarto Hóspedes', icon: 'people-outline', type: 'ion' },
            { id: 'bedroom_pcd', label: 'Quarto PCD', icon: 'accessibility-outline', type: 'ion' },
            { id: 'bathroom', label: 'Banheiro', icon: 'water-outline', type: 'ion' },
            { id: 'laundry', label: 'Lavanderia', icon: 'water', type: 'material' },
            { id: 'office', label: 'Escritório', icon: 'desktop-outline', type: 'ion' },
            { id: 'stairs', label: 'Escadas', icon: 'stairs', type: 'material' },
            { id: 'hallway', label: 'Corredores', icon: 'arrow-forward-outline', type: 'ion' },
        ],
    },
    {
        id: 'areas_externas',
        label: '🌳 Áreas Externas',
        items: [
            { id: 'garden', label: 'Quintal/Jardim', icon: 'flower-outline', type: 'ion' },
            { id: 'garage', label: 'Garagem', icon: 'car-sport-outline', type: 'ion' },
            { id: 'balcony', label: 'Varanda/Sacada', icon: 'balcony', type: 'material' },
            { id: 'pool', label: 'Piscina', icon: 'pool', type: 'material' },
            { id: 'barbecue', label: 'Churrasqueira', icon: 'flame-outline', type: 'ion' },
            { id: 'playground', label: 'Parquinho', icon: 'happy-outline', type: 'ion' },
            { id: 'rooftop', label: 'Terraço/Laje', icon: 'sunny-outline', type: 'ion' },
            { id: 'storage', label: 'Depósito/Galpão', icon: 'cube-outline', type: 'ion' },
        ],
    },
    {
        id: 'equipamentos',
        label: '⚙️ Equipamentos',
        items: [
            { id: 'gas', label: 'Gás/Botijão', icon: 'gas-cylinder', type: 'material' },
            { id: 'stove', label: 'Fogão', icon: 'stove', type: 'material' },
            { id: 'fireplace', label: 'Lareira', icon: 'fire', type: 'material' },
            { id: 'heater', label: 'Aquecedor', icon: 'thermometer-outline', type: 'ion' },
            { id: 'air_conditioner', label: 'Ar Cond.', icon: 'snow-outline', type: 'ion' },
            { id: 'water_heater', label: 'Aquec. Água', icon: 'water-outline', type: 'ion' },
            { id: 'generator', label: 'Gerador', icon: 'flash-outline', type: 'ion' },
        ],
    },
    {
        id: 'seguranca_incendio',
        label: '🔥 Segurança Contra Incêndio',
        items: [
            { id: 'fire_extinguisher', label: 'Extintor', icon: 'fire-extinguisher', type: 'material' },
            { id: 'smoke_detector', label: 'Det. Fumaça', icon: 'smoke-detector', type: 'material' },
            { id: 'fire_blanket', label: 'Manta Corta-Fogo', icon: 'shield-outline', type: 'ion' },
            { id: 'fire_escape', label: 'Saída Emerg.', icon: 'exit-outline', type: 'ion' },
            { id: 'fire_check_regular', label: 'Verifico Equip.', icon: 'checkmark-circle-outline', type: 'ion', isQuestion: true },
        ],
    },
    {
        id: 'riscos',
        label: '⚠️ Fatores de Risco',
        items: [
            { id: 'bathtub', label: 'Banheira', icon: 'water-outline', type: 'ion' },
            { id: 'glass_doors', label: 'Portas Vidro', icon: 'door-sliding', type: 'material' },
            { id: 'windows', label: 'Janelas s/ Rede', icon: 'window-open-variant', type: 'material' },
            { id: 'rugs', label: 'Tapetes Soltos', icon: 'rug', type: 'material' },
            { id: 'outlets', label: 'Tomadas Baixas', icon: 'power-socket', type: 'material' },
            { id: 'corners', label: 'Móveis c/ Quina', icon: 'table-furniture', type: 'material' },
            { id: 'cleaning_products', label: 'Prod. Limpeza', icon: 'flask-outline', type: 'ion' },
            { id: 'medicines', label: 'Remédios', icon: 'medkit-outline', type: 'ion' },
        ],
    },
];

// Flatten para compatibilidade com código existente
const HOME_ITEMS = HOME_CATEGORIES.flatMap(cat => cat.items);

export default function HomeMappingScreen({ navigation }) {
    const [selectedItems, setSelectedItems] = useState([]);

    useEffect(() => {
        loadMapping();
    }, []);

    const loadMapping = async () => {
        try {
            const stored = await AsyncStorage.getItem('@home_mapping');
            if (stored) {
                setSelectedItems(JSON.parse(stored));
            }
        } catch (e) {
            console.error("Error loading mapping:", e);
        }
    };

    const toggleItem = (id) => {
        if (selectedItems.includes(id)) {
            setSelectedItems(selectedItems.filter(item => item !== id));
        } else {
            setSelectedItems([...selectedItems, id]);
        }
    };

    const saveMapping = async () => {
        try {
            await AsyncStorage.setItem('@home_mapping', JSON.stringify(selectedItems));
            Alert.alert(
                "Mapeamento Salvo!",
                "Agora o Vigilaro vai personalizar seus alertas de segurança.",
                [{ text: "Entendi", onPress: () => navigation.canGoBack() ? navigation.goBack() : navigation.navigate('MainTabs') }]
            );
        } catch (e) {
            Alert.alert("Erro", "Não foi possível salvar o mapeamento.");
        }
    };

    return (
        <SafeAreaView style={styles.container} edges={['bottom']}>

            <LinearGradient
                colors={[Colors.primary, Colors.primaryDark]}
                style={styles.header}
            >
                <TouchableOpacity onPress={() => navigation.canGoBack() ? navigation.goBack() : navigation.navigate('MainTabs')} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#FFF" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Seu ambiente Doméstico</Text>
                <Text style={styles.headerSubtitle}>Toque no que você tem em casa</Text>
            </LinearGradient>

            <ScrollView contentContainerStyle={styles.content}>
                {HOME_CATEGORIES.map((category) => (
                    <View key={category.id} style={styles.categorySection}>
                        <Text style={styles.categoryTitle}>{category.label}</Text>
                        <View style={styles.grid}>
                            {category.items.map((item) => {
                                const isSelected = selectedItems.includes(item.id);
                                return (
                                    <TouchableOpacity
                                        key={item.id}
                                        style={[styles.card, isSelected && styles.cardSelected]}
                                        onPress={() => toggleItem(item.id)}
                                        activeOpacity={0.7}
                                    >
                                        <View style={[styles.iconCircle, isSelected && styles.iconCircleSelected]}>
                                            {item.type === 'material' ? (
                                                <MaterialCommunityIcons
                                                    name={item.icon}
                                                    size={22}
                                                    color={isSelected ? '#FFF' : Colors.primary}
                                                />
                                            ) : (
                                                <Ionicons
                                                    name={item.icon}
                                                    size={22}
                                                    color={isSelected ? '#FFF' : Colors.primary}
                                                />
                                            )}
                                        </View>
                                        <Text style={[styles.cardLabel, isSelected && styles.cardLabelSelected]} numberOfLines={2} adjustsFontSizeToFit minimumFontScale={0.8}>
                                            {item.label}
                                        </Text>
                                        {isSelected && (
                                            <View style={styles.checkBadge}>
                                                <Ionicons name="checkmark" size={10} color="#FFF" />
                                            </View>
                                        )}
                                    </TouchableOpacity>
                                );
                            })}
                        </View>
                    </View>
                ))}

                <TouchableOpacity style={styles.saveButton} onPress={saveMapping}>
                    <Text style={styles.saveButtonText}>Salvar e Proteger</Text>
                    <Ionicons name="shield-checkmark" size={24} color="#FFF" />
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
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
    },
    backButton: {
        marginBottom: Spacing.md,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#FFF',
    },
    headerSubtitle: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.9)',
        marginTop: 4,
    },
    content: {
        padding: Spacing.md,
        paddingBottom: 150,
    },
    categorySection: {
        marginBottom: Spacing.lg,
    },
    categoryTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: Colors.textPrimary,
        marginBottom: Spacing.sm,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: Spacing.sm,
    },
    card: {
        width: '23%',
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.md,
        padding: Spacing.sm,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 2,
        borderColor: 'transparent',
        ...Shadows.sm,
        position: 'relative',
        minHeight: 90,
    },
    cardSelected: {
        borderColor: Colors.primary,
        backgroundColor: '#E3F2FD',
    },
    iconCircle: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#E3F2FD',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: Spacing.xs,
    },
    iconCircleSelected: {
        backgroundColor: Colors.primary,
    },
    cardLabel: {
        fontSize: 14, // Reduced font size
        fontWeight: '600',
        color: Colors.textPrimary,
        textAlign: 'center',
    },
    cardLabelSelected: {
        color: Colors.primary,
        fontWeight: 'bold',
    },
    checkBadge: {
        position: 'absolute',
        top: 8,
        right: 8,
        width: 20,
        height: 20,
        borderRadius: 10,
        backgroundColor: Colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    saveButton: {
        backgroundColor: Colors.secondary, // Orange for action
        padding: 16,
        borderRadius: BorderRadius.md,
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 8,
        marginTop: Spacing.xl,
        ...Shadows.md,
    },
    saveButtonText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 18,
    },
});



