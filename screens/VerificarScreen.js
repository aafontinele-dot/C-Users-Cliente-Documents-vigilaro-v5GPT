import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    StatusBar,
    Image
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';

export default function VerificarScreen({ navigation }) {

    const renderCard = (title, subtitle, icon, color, route, bgColor, iconBgColor) => (
        <TouchableOpacity
            style={[styles.card, { backgroundColor: bgColor || Colors.surface }]}
            onPress={() => navigation.navigate(route)}
        >
            <View style={[styles.iconContainer, { backgroundColor: iconBgColor || color + '20' }]}>
                <Ionicons name={icon} size={32} color={color} />
            </View>
            <View style={styles.textContainer}>
                <Text style={styles.cardTitle}>{title}</Text>
                <Text style={styles.cardSubtitle}>{subtitle}</Text>
            </View>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

            {/* Header */}
            <View style={styles.header}>
                <View>
                    <Text style={styles.headerTitle}>Verificar & Prevenir</Text>
                    <Text style={styles.headerSubtitle}>Auditorias e Ferramentas</Text>
                </View>
                <View style={styles.headerIcon}>
                    <Ionicons name="shield-checkmark" size={28} color={Colors.primary} />
                </View>
            </View>

            <ScrollView contentContainerStyle={styles.content}>





                {/* Section: Planos */}
                <Text style={styles.sectionTitle}>Planos de Ação</Text>
                {renderCard(
                    'Kits de Emergência',
                    'Listas de itens essenciais para crises.',
                    'medkit-outline',
                    '#FF9800', // Orange
                    'KitEmergencia',
                    '#FFF3E0',
                    '#FFE0B2'
                )}
                {renderCard(
                    'Gestão de Eventos',
                    'Planos para obras, festas e visitas.',
                    'calendar-outline',
                    '#9C27B0', // Purple
                    'SituacoesTemporarias',
                    '#F3E5F5',
                    '#E1BEE7'
                )}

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
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.md,
        backgroundColor: Colors.surface,
        borderBottomWidth: 1,
        borderBottomColor: Colors.surfaceVariant,
    },
    headerTitle: {
        fontSize: Typography.sizes.xl,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
    },
    headerSubtitle: {
        fontSize: Typography.sizes.sm,
        color: Colors.textSecondary,
    },
    headerIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: Colors.primary + '10', // 10% opacity
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        padding: Spacing.lg,
        gap: Spacing.md,
    },
    sectionTitle: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textSecondary,
        marginTop: Spacing.sm,
        marginBottom: Spacing.xs,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: Spacing.md,
        borderRadius: BorderRadius.lg,
        marginBottom: Spacing.sm,
        ...Shadows.sm,
    },
    iconContainer: {
        width: 56,
        height: 56,
        borderRadius: BorderRadius.md,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.md,
    },
    textContainer: {
        flex: 1,
    },
    cardTitle: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
        marginBottom: 4,
    },
    cardSubtitle: {
        fontSize: Typography.sizes.sm,
        color: Colors.textSecondary,
        lineHeight: 18,
    },
});


