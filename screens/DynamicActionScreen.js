import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function DynamicActionScreen({ navigation }) {
    const insets = useSafeAreaInsets();

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={[Colors.primary, '#00A8CC']}
                style={[styles.header, { paddingTop: insets.top + 20 }]}
            >
                <Text style={styles.headerTitle}>Prevenção Dinâmica</Text>
                <Text style={styles.headerSubtitle}>Ação imediata para riscos e emergências</Text>
            </LinearGradient>

            <ScrollView contentContainerStyle={styles.content}>

                {/* Scanner Card */}
                <TouchableOpacity
                    style={styles.card}
                    onPress={() => navigation.navigate('Scanner')}
                    activeOpacity={0.9}
                >
                    <LinearGradient
                        colors={['#4F46E5', '#3730A3']}
                        style={styles.cardGradient}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                    >
                        <View style={styles.iconContainer}>
                            <Ionicons name="scan-circle-outline" size={48} color="#FFF" />
                        </View>
                        <View style={styles.textContainer}>
                            <Text style={styles.cardTitle}>Scanner IA</Text>
                            <Text style={styles.cardDescription}>
                                Identifique riscos no ambiente em tempo real usando a câmera.
                            </Text>
                        </View>
                        <Ionicons name="chevron-forward" size={24} color="#FFF" style={{ opacity: 0.7 }} />
                    </LinearGradient>
                </TouchableOpacity>

                {/* SOS Card */}
                <TouchableOpacity
                    style={styles.card}
                    onPress={() => navigation.navigate('Emergencia')}
                    activeOpacity={0.9}
                >
                    <LinearGradient
                        colors={['#EF4444', '#B91C1C']}
                        style={styles.cardGradient}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                    >
                        <View style={styles.iconContainer}>
                            <Ionicons name="medical-outline" size={48} color="#FFF" />
                        </View>
                        <View style={styles.textContainer}>
                            <Text style={styles.cardTitle}>SOS Emergência</Text>
                            <Text style={styles.cardDescription}>
                                Acesso rápido a números e protocolos de primeiros socorros.
                            </Text>
                        </View>
                        <Ionicons name="chevron-forward" size={24} color="#FFF" style={{ opacity: 0.7 }} />
                    </LinearGradient>
                </TouchableOpacity>

                {/* Info Section */}
                <View style={styles.infoSection}>
                    <View style={styles.infoHeader}>
                        <Ionicons name="information-circle-outline" size={24} color={Colors.textSecondary} />
                        <Text style={styles.infoTitle}>O que é Prevenção Dinâmica?</Text>
                    </View>
                    <Text style={styles.infoText}>
                        É a capacidade de agir agora. O ambiente muda, as pessoas se movem, e novos riscos surgem.
                        Use o Scanner sempre que mudar móveis de lugar ou visitar um local novo.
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
    card: {
        marginBottom: Spacing.lg,
        borderRadius: BorderRadius.xl,
        ...Shadows.md,
        elevation: 5,
    },
    cardGradient: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: Spacing.xl,
        borderRadius: BorderRadius.xl,
    },
    iconContainer: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.md,
    },
    textContainer: {
        flex: 1,
    },
    cardTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#FFF',
        marginBottom: 4,
    },
    cardDescription: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.9)',
        lineHeight: 20,
    },
    infoSection: {
        marginTop: Spacing.md,
        padding: Spacing.lg,
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.lg,
        borderWidth: 1,
        borderColor: Colors.border,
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


