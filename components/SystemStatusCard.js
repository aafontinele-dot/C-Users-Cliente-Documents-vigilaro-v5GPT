import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Vibration, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import NetInfo from '@react-native-community/netinfo';
import * as Battery from 'expo-battery';
import * as Cellular from 'expo-cellular';
import { Audio } from 'expo-av';
import { Colors, BorderRadius, Spacing, Typography, Shadows } from '../utils/Theme';

export default function SystemStatusCard() {
    const [netState, setNetState] = useState(null);
    const [batteryLevel, setBatteryLevel] = useState(null);
    const [batteryState, setBatteryState] = useState(null);
    const [cellularInfo, setCellularInfo] = useState(null);
    const [loading, setLoading] = useState(true);
    const [sound, setSound] = useState();

    // Função para tocar som
    async function playSound() {
        try {
            const { sound } = await Audio.Sound.createAsync(
                { uri: 'https://actions.google.com/sounds/v1/alarms/beep_short.ogg' },
                { shouldPlay: true }
            );
            setSound(sound);
        } catch (error) {
            // console.log('Audio playback failed', error.message);
        }
    }

    useEffect(() => {
        return sound ? () => { sound.unloadAsync(); } : undefined;
    }, [sound]);

    useEffect(() => {
        // Monitorar Rede
        const unsubscribeNet = NetInfo.addEventListener(state => {
            setNetState(state);
        });

        // Monitorar Bateria e Celular
        const initSystemInfo = async () => {
            try {
                // Bateria
                const level = await Battery.getBatteryLevelAsync();
                const state = await Battery.getBatteryStateAsync();
                setBatteryLevel(Math.round(level * 100));
                setBatteryState(state);

                // Celular (Carrier)
                const carrier = await Cellular.getCarrierNameAsync();
                const iso = await Cellular.getIsoCountryCodeAsync();
                setCellularInfo({ carrier, iso });

            } catch (e) {
                console.warn("System Info API not available", e);
            }
            setLoading(false);
        };

        initSystemInfo();

        const batLevelListener = Battery.addBatteryLevelListener(({ batteryLevel }) => {
            setBatteryLevel(Math.round(batteryLevel * 100));
        });
        const batStateListener = Battery.addBatteryStateListener(({ batteryState }) => {
            setBatteryState(batteryState);
        });

        return () => {
            unsubscribeNet();
            batLevelListener && batLevelListener.remove();
            batStateListener && batStateListener.remove();
        };
    }, []);

    if (loading || !netState) {
        return (
            <View style={[styles.card, styles.loadingCard]}>
                <ActivityIndicator size="small" color={Colors.primary} />
            </View>
        );
    }

    // Lógica de Alertas
    const isConnected = netState.isConnected;
    const isWifi = netState.type === 'wifi';
    const signalStrength = netState.details?.strength; // 0-100 (Android only usually)
    const cellularGen = netState.details?.cellularGeneration; // '2g', '3g', '4g'

    // Cellular Logic
    const hasCellularSignal = netState.isInternetReachable; // Basic check
    const carrierName = cellularInfo?.carrier || 'Desconhecida';
    const connectionType = isWifi ? 'Wi-Fi' : (cellularGen?.toUpperCase() || 'Móvel');

    // Limites definidos pelo usuário
    const BATTERY_LIMIT = 20;
    const WIFI_LIMIT = 40; // %

    const batteryLow = batteryLevel !== null && batteryLevel <= BATTERY_LIMIT && batteryState !== Battery.BatteryState.CHARGING;
    const wifiWeak = isWifi && signalStrength !== undefined && signalStrength !== null && signalStrength < WIFI_LIMIT;
    const mobileWeak = !isWifi && isConnected && (cellularGen === '2g' || cellularGen === '3g');
    const noInternet = !isConnected;

    // Determinar Estado Geral
    let status = 'normal';
    let message = 'Sistema Operante';
    let subMessage = 'Monitoramento ativo';

    if (noInternet) {
        status = 'error';
        message = 'Sem Conexão';
        subMessage = 'Verifique sua internet';
    } else if (batteryLow) {
        status = 'warning';
        message = 'Bateria Crítica';
        subMessage = `Nível abaixo de ${BATTERY_LIMIT}%`;
    } else if (wifiWeak) {
        status = 'warning';
        message = 'Sinal Wi-Fi Fraco';
        subMessage = 'Risco de desconexão';
    } else if (mobileWeak) {
        status = 'warning';
        message = 'Internet Móvel Lenta';
        subMessage = `Conexão ${cellularGen?.toUpperCase() || 'Instável'}`;
    }

    return (
        <StatusCardRender
            status={status}
            message={message}
            subMessage={subMessage}
            isConnected={isConnected}
            isWifi={isWifi}
            signalStrength={signalStrength}
            cellularGen={cellularGen}
            carrierName={carrierName}
            noInternet={noInternet}
            wifiWeak={wifiWeak}
            mobileWeak={mobileWeak}
            batteryLevel={batteryLevel}
            batteryState={batteryState}
            batteryLow={batteryLow}
            playSound={playSound}
        />
    );
}

// Componente interno para isolar o useEffect de notificação
function StatusCardRender({
    status, message, subMessage,
    isConnected, isWifi, signalStrength, cellularGen, carrierName,
    noInternet, wifiWeak, mobileWeak,
    batteryLevel, batteryState, batteryLow,
    playSound
}) {

    useEffect(() => {
        if (status === 'error' || status === 'warning') {
            Vibration.vibrate(500);
            playSound();
        }
    }, [status]);

    const getStatusColor = (s) => {
        switch (s) {
            case 'error': return Colors.error;
            case 'warning': return Colors.warning;
            default: return Colors.success;
        }
    };

    const currentColor = getStatusColor(status);

    return (
        <View style={[styles.card, { borderColor: status === 'normal' ? Colors.surfaceVariant : currentColor }]}>
            <View style={styles.headerRow}>
                <View style={[styles.iconContainer, { backgroundColor: status === 'normal' ? '#DCFCE7' : (status === 'error' ? '#FEE2E2' : '#FEF3C7') }]}>
                    <Ionicons
                        name={status === 'normal' ? "shield-checkmark" : "alert-circle"}
                        size={28}
                        color={currentColor}
                    />
                </View>
                <View style={styles.textContainer}>
                    <Text style={[styles.title, { color: currentColor }]}>
                        {message}
                    </Text>
                    <Text style={styles.subtitle}>
                        {subMessage}
                    </Text>
                </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.statusRow}>
                {/* Status Wi-Fi */}
                <View style={styles.statusItem}>
                    <Ionicons
                        name={isWifi ? "wifi" : "wifi-outline"}
                        size={16}
                        color={isWifi ? (wifiWeak ? Colors.warning : Colors.success) : Colors.textSecondary}
                    />
                    <Text style={[styles.statusLabel, { color: Colors.textSecondary }]}>
                        {isWifi ? `Wi-Fi ${signalStrength ? `${signalStrength}%` : ''}` : "Wi-Fi Off"}
                    </Text>
                </View>

                {/* Status Celular (NOVO) */}
                <View style={styles.statusItem}>
                    <Ionicons
                        name="cellular"
                        size={16}
                        color={!isWifi && isConnected ? (mobileWeak ? Colors.warning : Colors.success) : Colors.textSecondary}
                    />
                    <Text style={[styles.statusLabel, { color: Colors.textSecondary }]}>
                        {carrierName} {cellularGen?.toUpperCase()}
                    </Text>
                </View>

                {/* Status Bateria */}
                {batteryLevel !== null && (
                    <View style={styles.statusItem}>
                        <Ionicons
                            name={batteryState === Battery.BatteryState.CHARGING ? "battery-charging" : (batteryLevel > 20 ? "battery-full" : "battery-dead")}
                            size={16}
                            color={batteryLow ? Colors.error : Colors.success}
                        />
                        <Text style={[styles.statusLabel, { color: batteryLow ? Colors.error : Colors.textSecondary }]}>
                            {batteryLevel}%
                        </Text>
                    </View>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: BorderRadius.xl,
        padding: Spacing.md,
        marginBottom: Spacing.lg,
        ...Shadows.sm,
        borderWidth: 1,
        borderColor: '#F3F4F6',
    },
    loadingCard: {
        height: 100,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: Spacing.sm,
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.md,
    },
    textContainer: {
        flex: 1,
    },
    title: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
        marginBottom: 2,
    },
    subtitle: {
        fontSize: Typography.sizes.xs,
        color: Colors.textSecondary,
    },
    divider: {
        height: 1,
        backgroundColor: Colors.surfaceVariant,
        marginVertical: Spacing.sm,
    },
    statusRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: Spacing.sm,
    },
    statusItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    statusLabel: {
        fontSize: Typography.sizes.xs,
        fontFamily: Typography.fontFamily.medium,
    }
});
