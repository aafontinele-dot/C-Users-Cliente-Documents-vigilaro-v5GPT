import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, LayoutAnimation, Platform, UIManager, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Spacing, Shadows, BorderRadius } from '../utils/Theme';
import { FERRAMENTAS_DATA } from '../data/ferramentas_seguranca';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

if (Platform.OS === 'android') {
    if (UIManager.setLayoutAnimationEnabledExperimental) {
        UIManager.setLayoutAnimationEnabledExperimental(true);
    }
}

export default function FerramentasTrabalhoScreen({ navigation }) {
    const insets = useSafeAreaInsets();
    const [expandedSection, setExpandedSection] = useState(null);

    const toggleSection = (id) => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setExpandedSection(expandedSection === id ? null : id);
    };

    const { goldenRules, categories } = FERRAMENTAS_DATA;

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />

            {/* Header com Gradiente */}
            <LinearGradient
                colors={['#9C27B0', '#BA68C8']}
                style={styles.header}
            >
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#FFF" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Ferramentas de Reparos</Text>
                <Text style={styles.headerSubtitle}>Segurança e Manutenção</Text>
            </LinearGradient>

            <ScrollView contentContainerStyle={styles.content}>
                {/* Regras de Ouro */}
                <View style={styles.goldenRulesCard}>
                    <View style={styles.goldenHeader}>
                        <Ionicons name="star" size={24} color="#FFD700" />
                        <Text style={styles.goldenTitle}>Regras de Ouro</Text>
                    </View>
                    {goldenRules.map((rule) => (
                        <View key={rule.id} style={styles.ruleItem}>
                            <Text style={styles.ruleNumber}>{rule.id}</Text>
                            <View style={{ flex: 1 }}>
                                <Text style={styles.ruleTitle}>{rule.title}</Text>
                                <Text style={styles.ruleText}>{rule.text}</Text>
                            </View>
                        </View>
                    ))}
                </View>

                {/* Categorias */}
                {categories.map((category) => (
                    <View key={category.id} style={styles.categoryContainer}>
                        <TouchableOpacity
                            style={[styles.categoryHeader, { backgroundColor: category.color }]}
                            onPress={() => toggleSection(category.id)}
                            activeOpacity={0.9}
                        >
                            <View style={styles.categoryIcon}>
                                <Ionicons name={category.icon} size={24} color={category.color} />
                            </View>
                            <View style={{ flex: 1 }}>
                                <Text style={styles.categoryTitle}>{category.title}</Text>
                                <Text style={styles.categorySubtitle}>{category.subtitle}</Text>
                            </View>
                            <Ionicons
                                name={expandedSection === category.id ? "chevron-up" : "chevron-down"}
                                size={24}
                                color="#FFF"
                            />
                        </TouchableOpacity>

                        {expandedSection === category.id && (
                            <View style={styles.itemsList}>
                                {category.items.map((item, index) => (
                                    <View key={index} style={styles.toolCard}>
                                        <View style={styles.toolHeader}>
                                            <Text style={styles.toolName}>{item.name}</Text>
                                            <Ionicons name="alert-circle" size={20} color={Colors.error} />
                                        </View>

                                        <View style={styles.toolDetail}>
                                            <Text style={styles.label}>Risco:</Text>
                                            <Text style={styles.value}>{item.risk}</Text>
                                        </View>

                                        <View style={styles.toolDetail}>
                                            <Text style={styles.label}>EPIs:</Text>
                                            <Text style={styles.value}>{item.epi}</Text>
                                        </View>

                                        <View style={[styles.toolDetail, { borderLeftColor: Colors.success }]}>
                                            <Text style={styles.label}>Cuidado:</Text>
                                            <Text style={styles.value}>{item.care}</Text>
                                        </View>
                                    </View>
                                ))}
                            </View>
                        )}
                    </View>
                ))}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F7',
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
        width: 40,
        height: 40,
        justifyContent: 'center',
        marginBottom: Spacing.md,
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
    content: {
        padding: 16,
        paddingBottom: 40,
    },
    goldenRulesCard: {
        backgroundColor: '#263238',
        borderRadius: 16,
        padding: 20,
        marginBottom: 24,
        ...Shadows.md,
    },
    goldenHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255,255,255,0.1)',
        paddingBottom: 12,
    },
    goldenTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#FFD700',
        marginLeft: 8,
    },
    ruleItem: {
        flexDirection: 'row',
        marginBottom: 12,
    },
    ruleNumber: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: '#FFD700',
        color: '#000',
        textAlign: 'center',
        lineHeight: 24,
        fontWeight: 'bold',
        marginRight: 12,
        fontSize: 14,
    },
    ruleTitle: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 16,
        marginBottom: 2,
    },
    ruleText: {
        color: '#B0BEC5',
        fontSize: 14,
        lineHeight: 20,
    },
    categoryContainer: {
        marginBottom: 16,
        backgroundColor: '#FFF',
        borderRadius: 16,
        overflow: 'hidden',
        ...Shadows.sm,
    },
    categoryHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
    },
    categoryIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#FFF',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    categoryTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#FFF',
    },
    categorySubtitle: {
        fontSize: 12,
        color: 'rgba(255,255,255,0.8)',
    },
    itemsList: {
        padding: 16,
        backgroundColor: '#F5F5F5',
    },
    toolCard: {
        backgroundColor: '#FFF',
        padding: 16,
        borderRadius: 12,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#EEE',
    },
    toolHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    toolName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        flex: 1,
    },
    toolDetail: {
        marginBottom: 8,
        paddingLeft: 8,
        borderLeftWidth: 2,
        borderLeftColor: '#DDD',
    },
    label: {
        fontSize: 12,
        color: '#888',
        fontWeight: 'bold',
    },
    value: {
        fontSize: 14,
        color: '#444',
        lineHeight: 20,
    },
});


