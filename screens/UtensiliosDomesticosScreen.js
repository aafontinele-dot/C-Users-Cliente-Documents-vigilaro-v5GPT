import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { utensiliosDomesticos } from '../data/utensilios_domesticos';

export default function UtensiliosDomesticosScreen({ navigation }) {
    const insets = useSafeAreaInsets();
    const [search, setSearch] = useState('');
    const [expandedId, setExpandedId] = useState(null);

    const filteredData = utensiliosDomesticos.filter(item =>
        item.nome.toLowerCase().includes(search.toLowerCase()) ||
        item.categoria.toLowerCase().includes(search.toLowerCase())
    );

    const toggleExpand = (id) => {
        setExpandedId(expandedId === id ? null : id);
    };

    const renderItem = ({ item }) => {
        const isExpanded = expandedId === item.id;

        return (
            <TouchableOpacity
                style={styles.card}
                onPress={() => toggleExpand(item.id)}
                activeOpacity={0.9}
            >
                <View style={styles.cardHeader}>
                    <View style={styles.iconBox}>
                        <Text style={{ fontSize: 24 }}>{item.emoji === 'blender' ? '🌪️' : item.emoji}</Text>
                    </View>
                    <View style={styles.cardContent}>
                        <Text style={styles.cardTitle}>{item.nome}</Text>
                        <Text style={styles.cardRisk}>Risco: {item.risco}</Text>
                    </View>
                    <Ionicons
                        name={isExpanded ? "chevron-up" : "chevron-down"}
                        size={24}
                        color={Colors.textTertiary}
                    />
                </View>

                {isExpanded && (
                    <View style={styles.cardBody}>
                        <Text style={styles.description}>{item.descricao}</Text>

                        <Text style={styles.sectionLabel}>Prevenção:</Text>
                        {item.prevencao.map((tip, index) => (
                            <View key={index} style={styles.bulletPoint}>
                                <Ionicons name="checkmark-circle-outline" size={16} color={Colors.success} style={{ marginTop: 2 }} />
                                <Text style={styles.bulletText}>{tip}</Text>
                            </View>
                        ))}

                        <View style={styles.firstAidBox}>
                            <Ionicons name="medkit-outline" size={20} color="#DC2626" />
                            <Text style={styles.firstAidText}>
                                <Text style={{ fontWeight: 'bold' }}>Primeiros Socorros: </Text>
                                {item.primeirosSocorros}
                            </Text>
                        </View>
                    </View>
                )}
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['#6366F1', '#4F46E5']}
                style={[styles.header, { paddingTop: insets.top + 10 }]}
            >
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                    <Ionicons name="arrow-back" size={24} color="#FFF" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Utensílios Domésticos</Text>
                <Text style={styles.headerSubtitle}>Segurança na Cozinha e Casa</Text>
            </LinearGradient>

            <View style={styles.searchContainer}>
                <Ionicons name="search" size={20} color={Colors.textSecondary} style={{ marginRight: 8 }} />
                <TextInput
                    style={styles.searchInput}
                    placeholder="Buscar utensílio (ex: Facas, Panelas)"
                    value={search}
                    onChangeText={setSearch}
                />
            </View>

            <FlatList
                data={filteredData}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
            />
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
        paddingBottom: Spacing.xl,
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
        ...Shadows.md,
    },
    backBtn: {
        marginBottom: Spacing.md,
        width: 40,
        height: 40,
        justifyContent: 'center',
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#FFF',
        marginBottom: 4,
    },
    headerSubtitle: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.9)',
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.surface,
        margin: Spacing.lg,
        paddingHorizontal: Spacing.md,
        height: 48,
        borderRadius: BorderRadius.md,
        borderWidth: 1,
        borderColor: Colors.border,
        ...Shadows.sm,
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
        color: Colors.textPrimary,
    },
    listContent: {
        paddingHorizontal: Spacing.lg,
        paddingBottom: Spacing.xl,
    },
    card: {
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.lg,
        marginBottom: Spacing.md,
        ...Shadows.sm,
        overflow: 'hidden',
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: Spacing.md,
    },
    iconBox: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#EEF2FF',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.md,
    },
    cardContent: {
        flex: 1,
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: Colors.textPrimary,
    },
    cardRisk: {
        fontSize: 12,
        color: '#DC2626',
        fontWeight: '500',
        marginTop: 2,
    },
    cardBody: {
        padding: Spacing.md,
        paddingTop: 0,
        borderTopWidth: 1,
        borderTopColor: Colors.surfaceVariant,
        backgroundColor: '#F5F5F5',
    },
    description: {
        fontSize: 14,
        color: Colors.textSecondary,
        marginBottom: 12,
        marginTop: 12,
        lineHeight: 20,
    },
    sectionLabel: {
        fontSize: 14,
        fontWeight: 'bold',
        color: Colors.textPrimary,
        marginBottom: 8,
    },
    bulletPoint: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 6,
    },
    bulletText: {
        fontSize: 14,
        color: Colors.textSecondary,
        marginLeft: 8,
        flex: 1,
        lineHeight: 20,
    },
    firstAidBox: {
        flexDirection: 'row',
        backgroundColor: '#FEF2F2',
        padding: Spacing.md,
        borderRadius: BorderRadius.md,
        marginTop: 12,
        alignItems: 'flex-start',
    },
    firstAidText: {
        fontSize: 13,
        color: '#991B1B',
        marginLeft: 8,
        flex: 1,
        lineHeight: 18,
    },
});


