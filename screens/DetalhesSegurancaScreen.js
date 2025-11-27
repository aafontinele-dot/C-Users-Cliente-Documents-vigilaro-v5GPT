import React, { useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';
import { GamificationService } from '../services/GamificationService';

export default function DetalhesSegurancaScreen({ navigation, route }) {
    const { titulo, descricao, conteudo, cor, icone } = route.params;

    const themeColor = cor || Colors.primary;

    useEffect(() => {
        // Award XP for reading a guide
        const awardXp = async () => {
            await GamificationService.addPoints('READ_GUIDE');
            // Logic for "Leitor" badge could be added here if we tracked unique reads
        };
        awardXp();
    }, []);

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor={themeColor} />

            {/* Header */}
            <View style={[styles.header, { backgroundColor: themeColor }]}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                >
                    <Ionicons name="arrow-back" size={24} color={Colors.white} />
                </TouchableOpacity>
                <View style={styles.headerContent}>
                    <Text style={styles.headerTitle}>{titulo}</Text>
                </View>
            </View>

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Hero Section */}
                <View style={[styles.hero, { backgroundColor: themeColor }]}>
                    <View style={styles.iconContainer}>
                        <Ionicons name={icone || 'shield-checkmark'} size={48} color={themeColor} />
                    </View>
                    <Text style={styles.heroDescription}>{descricao}</Text>
                </View>

                {/* Content List */}
                <View style={styles.contentContainer}>
                    {conteudo && conteudo.map((item, index) => (
                        <View key={index} style={styles.card}>
                            <View style={styles.cardHeader}>
                                <Ionicons
                                    name={item.tipo === 'perigo' ? 'warning' : 'checkmark-circle'}
                                    size={24}
                                    color={item.tipo === 'perigo' ? Colors.error : Colors.success}
                                />
                                <Text style={styles.cardTitle}>{item.titulo}</Text>
                            </View>
                            <Text style={styles.cardText}>{item.texto}</Text>
                        </View>
                    ))}
                </View>

                {/* Footer Info */}
                <View style={styles.footerInfo}>
                    <Ionicons name="information-circle-outline" size={20} color={Colors.textSecondary} />
                    <Text style={styles.footerText}>
                        Estas são recomendações gerais. Adapte para sua realidade.
                    </Text>
                </View>

                <View style={{ height: 40 }} />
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
        alignItems: 'center',
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.md,
        ...Shadows.sm,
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
        color: Colors.white,
    },
    scrollView: {
        flex: 1,
    },
    hero: {
        padding: Spacing.lg,
        paddingBottom: Spacing.xl * 2, // Extra padding for overlap
        alignItems: 'center',
        borderBottomLeftRadius: 32,
        borderBottomRightRadius: 32,
        marginBottom: -Spacing.xl, // Negative margin for overlap effect
    },
    iconContainer: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: Colors.white,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: Spacing.md,
        ...Shadows.md,
    },
    heroDescription: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.medium,
        color: 'rgba(255,255,255,0.9)',
        textAlign: 'center',
        lineHeight: 24,
    },
    contentContainer: {
        padding: Spacing.lg,
    },
    card: {
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.md,
        padding: Spacing.md,
        marginBottom: Spacing.md,
        ...Shadows.sm,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: Spacing.sm,
    },
    cardTitle: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
        marginLeft: Spacing.sm,
        flex: 1,
    },
    cardText: {
        fontSize: Typography.sizes.sm,
        fontFamily: Typography.fontFamily.regular,
        color: Colors.textSecondary,
        lineHeight: 22,
        marginLeft: 32, // Align with title text (icon width + margin)
    },
    footerInfo: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: Spacing.lg,
        marginBottom: Spacing.lg,
        opacity: 0.7,
    },
    footerText: {
        fontSize: Typography.sizes.xs,
        fontFamily: Typography.fontFamily.regular,
        color: Colors.textSecondary,
        marginLeft: Spacing.xs,
    },
});
