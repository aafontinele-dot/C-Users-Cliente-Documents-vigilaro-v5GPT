import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function LastingPreventionScreen({ navigation }) {
    const insets = useSafeAreaInsets();

    const menuItems = [
        {
            title: 'Guia de Segurança',
            desc: 'Aprenda sobre riscos e prevenção.',
            icon: 'book-outline',
            color: '#10B981', // Emerald
            route: 'Aprender' // Maps to GuiaSegurancaScreen in TabNavigator logic or direct stack
        },
        {
            title: 'Reformas Seguras',
            desc: 'Planeje mudanças estruturais.',
            icon: 'construct-outline',
            color: '#F59E0B', // Amber
            route: 'RenovationType'
        },
        {
            title: 'Visitas Seguras',
            desc: 'Prepare sua casa para receber.',
            icon: 'people-outline',
            color: '#8B5CF6', // Violet
            route: 'VisitType'
        }
    ];

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={[Colors.secondary, '#2C3E50']}
                style={[styles.header, { paddingTop: insets.top + 20 }]}
            >
                <Text style={styles.headerTitle}>Prevenção Duradoura</Text>
                <Text style={styles.headerSubtitle}>Educação e mudanças estruturais</Text>
            </LinearGradient>

            <ScrollView contentContainerStyle={styles.content}>

                <View style={styles.grid}>
                    {menuItems.map((item, index) => (
                        <TouchableOpacity
                            key={index}
                            style={styles.card}
                            onPress={() => navigation.navigate(item.route)}
                            activeOpacity={0.8}
                        >
                            <View style={[styles.iconBadge, { backgroundColor: item.color }]}>
                                <Ionicons name={item.icon} size={32} color="#FFF" />
                            </View>
                            <Text style={styles.cardTitle}>{item.title}</Text>
                            <Text style={styles.cardDesc}>{item.desc}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Info Section */}
                <View style={styles.infoSection}>
                    <View style={styles.infoHeader}>
                        <Ionicons name="school-outline" size={24} color={Colors.textSecondary} />
                        <Text style={styles.infoTitle}>O que é Prevenção Duradoura?</Text>
                    </View>
                    <Text style={styles.infoText}>
                        É o conhecimento que fica e as mudanças físicas na casa. Instalar uma rede de proteção,
                        aprender primeiros socorros ou reformar um piso são ações que protegem por muito tempo.
                    </Text>
                </View>

            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    header: {
        paddingBottom: 30,
        paddingHorizontal: Spacing.lg,
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
        ...Shadows.md,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#FFF',
        marginBottom: 8,
    },
    headerSubtitle: {
        fontSize: 16,
        color: 'rgba(255,255,255,0.9)',
    },
    content: {
        padding: Spacing.lg,
        paddingTop: 30,
    },
    grid: {
        gap: Spacing.md,
    },
    card: {
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.lg,
        padding: Spacing.lg,
        ...Shadows.sm,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: Spacing.md,
    },
    iconBadge: {
        width: 56,
        height: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.md,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: Colors.textPrimary,
        marginBottom: 4,
    },
    cardDesc: {
        fontSize: 14,
        color: Colors.textSecondary,
        flex: 1,
    },
    infoSection: {
        marginTop: Spacing.xl,
        padding: Spacing.lg,
        backgroundColor: '#F3F4F6',
        borderRadius: BorderRadius.lg,
    },
    infoHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: Spacing.sm,
    },
    infoTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: Colors.textPrimary,
        marginLeft: 8,
    },
    infoText: {
        fontSize: 14,
        color: Colors.textSecondary,
        lineHeight: 22,
    },
});


