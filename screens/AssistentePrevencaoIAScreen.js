import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';

export default function AssistentePrevencaoIAScreen({ navigation }) {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
                <Text style={styles.title}>Assistente IA</Text>
            </View>
            <View style={styles.content}>
                <View style={styles.iconContainer}>
                    <Ionicons name="scan-circle-outline" size={80} color={Colors.primary} />
                </View>
                <Text style={styles.titleMain}>Scanner Inteligente</Text>
                <Text style={styles.message}>
                    Aponte a câmera para qualquer ambiente da sua casa.
                    A Inteligência Artificial do Vigilaro vai identificar riscos ocultos para crianças, idosos e pets em segundos.
                </Text>

                <View style={styles.featuresList}>
                    <View style={styles.featureItem}>
                        <Ionicons name="flash-outline" size={20} color={Colors.warning} />
                        <Text style={styles.featureText}>Detecta fios e tomadas</Text>
                    </View>
                    <View style={styles.featureItem}>
                        <Ionicons name="water-outline" size={20} color={Colors.info} />
                        <Text style={styles.featureText}>Identifica pisos escorregadios</Text>
                    </View>
                    <View style={styles.featureItem}>
                        <Ionicons name="flask-outline" size={20} color={Colors.error} />
                        <Text style={styles.featureText}>Alerta sobre produtos químicos</Text>
                    </View>
                </View>

                <TouchableOpacity
                    style={styles.button}
                    onPress={() => navigation.navigate('Scanner')}
                    activeOpacity={0.8}
                >
                    <Ionicons name="camera-outline" size={24} color="#FFF" style={{ marginRight: 8 }} />
                    <Text style={styles.buttonText}>Iniciar Scanner Visual</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.button, styles.chatButton]}
                    onPress={() => navigation.navigate('ChatScreen')}
                    activeOpacity={0.8}
                >
                    <Ionicons name="chatbubbles-outline" size={24} color={Colors.primary} style={{ marginRight: 8 }} />
                    <Text style={[styles.buttonText, { color: Colors.primary }]}>Conversar com IA</Text>
                </TouchableOpacity>
            </View>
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
        padding: Spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: Colors.border,
    },
    backButton: {
        marginRight: Spacing.md,
    },
    title: {
        fontSize: Typography.sizes.lg,
        fontWeight: 'bold',
        color: Colors.textPrimary,
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: Spacing.xl,
    },
    iconContainer: {
        marginBottom: Spacing.lg,
        backgroundColor: Colors.primary + '10', // 10% opacity
        padding: 20,
        borderRadius: 60,
    },
    titleMain: {
        fontSize: Typography.sizes.xxl,
        fontWeight: 'bold',
        color: Colors.textPrimary,
        marginBottom: Spacing.md,
        textAlign: 'center',
    },
    message: {
        fontSize: Typography.sizes.md,
        color: Colors.textSecondary,
        textAlign: 'center',
        marginBottom: Spacing.xl,
        lineHeight: 24,
    },
    featuresList: {
        width: '100%',
        marginBottom: Spacing.xxl,
        gap: 12,
    },
    featureItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.surface,
        padding: Spacing.md,
        borderRadius: BorderRadius.md,
        gap: 12,
        ...Shadows.sm,
    },
    featureText: {
        fontSize: Typography.sizes.md,
        color: Colors.textPrimary,
        fontWeight: '500',
    },
    button: {
        flexDirection: 'row',
        backgroundColor: Colors.primary,
        paddingHorizontal: Spacing.xl,
        paddingVertical: 16,
        borderRadius: BorderRadius.lg,
        alignItems: 'center',
        width: '100%',
        justifyContent: 'center',
        ...Shadows.md,
    },
    buttonText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: Typography.sizes.lg,
    },
    chatButton: {
        backgroundColor: Colors.surface,
        marginTop: Spacing.md,
        borderWidth: 1,
        borderColor: Colors.primary,
    },
});


