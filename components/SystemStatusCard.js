import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Vibration } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import NetInfo from '@react-native-community/netinfo';
import * as Battery from 'expo-battery';
import * as Cellular from 'expo-cellular';
import { Audio } from 'expo-av';
import { Colors, BorderRadius, Spacing, Typography, Shadows } from '../utils/Theme';
import VoiceAlert from '../services/VoiceAlertService';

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
        return null; // Don't show anything while loading to avoid flicker
    }

    // Lógica de Alertas
    const isConnected = netState.isConnected;
    const isWifi = netState.type === 'wifi';
    const cellularGen = netState.details?.cellularGeneration; // '2g', '3g', '4g'

    // Cellular Logic
    const carrierName = cellularInfo?.carrier || 'Móvel';

    // Limites definidos
    const BATTERY_CRITICAL = 10; // %
    const BATTERY_EMERGENCY = 5; // %
    const BATTERY_LOW = 20; // %

    const batteryLow = batteryLevel !== null && batteryLevel <= BATTERY_LOW && batteryState !== Battery.BatteryState.CHARGING;
    const batteryCritical = batteryLevel !== null && batteryLevel <= BATTERY_CRITICAL;
    const batteryEmergency = batteryLevel !== null && batteryLevel <= BATTERY_EMERGENCY;

    const noInternet = !isConnected;

    // Determinar Estado Geral
    let status = 'normal';
    let message = 'Monitoramento Ativo'; // Default compact message

    if (noInternet) {
        status = 'error';
        message = 'Sem Conexão de Internet';
    } else if (batteryEmergency) {
        status = 'emergency';
        message = 'Risco de Desligamento';
    } else if (batteryCritical) {
        status = 'critical';
        message = 'Bateria Crítica';
    } else if (batteryLow) {
        status = 'warning';
        message = 'Bateria Baixa';
    }

    return (
        <StatusCardRender
            status={status}
            message={message}
            isWifi={isWifi}
            isConnected={isConnected}
            carrierName={carrierName}
            cellularGen={cellularGen}
            batteryLevel={batteryLevel}
            batteryState={batteryState}
            batteryCritical={batteryCritical}
            batteryEmergency={batteryEmergency}
            playSound={playSound}
        />
    );
}

function StatusCardRender({
    status, message,
    isWifi, isConnected, carrierName, cellularGen,
    batteryLevel, batteryState, batteryCritical, batteryEmergency,
    playSound
}) {

    // Track previous wifi state to announce changes
    const [prevWifi, setPrevWifi] = React.useState(isWifi);

    // Track alerts to prevent repetition
    const alertedStatus = React.useRef(null);
    const wifiAlertShown = React.useRef(false);
    const networkLossAlertShown = React.useRef(false);

    useEffect(() => {
        // Only alert if status changed and we haven't alerted for this status
        if ((status === 'critical' || status === 'emergency') && alertedStatus.current !== status) {
            Vibration.vibrate(500);
            playSound();
            VoiceAlert.speak(`Atenção! ${message}. Verifique seu dispositivo.`, { priority: 'high' });
            alertedStatus.current = status;
        } else if (status === 'error' && !networkLossAlertShown.current) {
            // Only show network loss alert ONCE
            // VoiceAlert.speak('Atenção! Sem conexão com a internet. O monitoramento pode ser afetado.', { priority: 'high' });
            networkLossAlertShown.current = true;
        } else if (status === 'normal') {
            // Reset alert tracking when back to normal
            alertedStatus.current = null;
            networkLossAlertShown.current = false;
        }
    }, [status, message]);

    // Alerta de perda de Wi-Fi (APENAS UMA VEZ por sessão)
    useEffect(() => {
        if (prevWifi && !isWifi && isConnected && !wifiAlertShown.current) {
            // Perdeu Wi-Fi mas ainda tem internet móvel - alertar apenas uma vez
            // VoiceAlert.speak(
            //    'Você saiu da rede Wi-Fi. Agora usando dados móveis.',
            //    { priority: 'normal' }
            // );
            wifiAlertShown.current = true;
        }
        // Reset wifi alert when back on wifi
        if (isWifi) {
            wifiAlertShown.current = false;
        }
        setPrevWifi(isWifi);
    }, [isWifi, isConnected]);

    // UI Colors
    const getStatusColor = () => {
        if (status === 'emergency' || status === 'critical') return Colors.error; // Red
        if (status === 'warning') return Colors.warning; // Orange/Yellow
        if (status === 'error') return Colors.error; // Red
        return Colors.success; // Green
    };

    const statusColor = getStatusColor();
    const isAlert = status !== 'normal';

    // Critical UI Styling (Red Border/Text)
    const containerStyle = [
        styles.card,
        (status === 'critical' || status === 'emergency') && styles.criticalBorder
    ];

    const textStyle = [
        styles.statusLabel,
        (status === 'critical' || status === 'emergency') && styles.criticalText
    ];

    return (
        <View style={containerStyle}>
            {/* Header / Main Status */}
            <View style={styles.headerRow}>
                <View style={styles.statusIndicator}>
                    <View style={[styles.dot, { backgroundColor: statusColor }]} />
                    <Text style={[styles.mainText, isAlert && { color: statusColor, fontWeight: 'bold' }]}>
                        {message}
                    </Text>
                </View>

                {/* Compact Details Row */}
                <View style={styles.detailsRow}>
                    {/* Wi-Fi */}
                    <View style={styles.detailItem}>
                        <Ionicons
                            name={isWifi ? "wifi" : "wifi-outline"}
                            size={16}
                            color={isWifi ? Colors.success : Colors.textSecondary}
                        />
                        <Text style={styles.detailText}>
                            {isWifi ? "Wi-Fi" : "Wi-Fi Off"}
                        </Text>
                    </View>

                    {/* Cellular (Always Visible) */}
                    <View style={styles.detailItem}>
                        <Ionicons
                            name="cellular"
                            size={16}
                            color={isConnected ? Colors.success : Colors.textSecondary}
                        />
                        <Text style={styles.detailText}>
                            {carrierName}
                        </Text>
                    </View>

                    {/* Battery */}
                    {batteryLevel !== null && (
                        <View style={styles.detailItem}>
                            <Ionicons
                                name={batteryState === Battery.BatteryState.CHARGING ? "battery-charging" : "battery-full"}
                                size={16}
                                color={batteryCritical ? Colors.error : Colors.textSecondary}
                            />
                            <Text style={[styles.detailText, (batteryCritical || batteryEmergency) && { color: Colors.error, fontWeight: 'bold' }]}>
                                {batteryLevel}%
                            </Text>
                        </View>
                    )}
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        paddingHorizontal: 16,
        paddingVertical: 12,
        marginBottom: 16,
        marginHorizontal: 20,
        ...Shadows.sm,
        borderWidth: 1,
        borderColor: '#F3F4F6',
    },
    criticalBorder: {
        borderColor: Colors.error,
        borderWidth: 2,
        backgroundColor: '#FEF2F2', // Light red bg
    },
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    statusIndicator: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
    },
    mainText: {
        fontSize: 14,
        color: Colors.textPrimary,
        fontWeight: '600',
    },
    criticalText: {
        color: Colors.error,
    },
    detailsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    detailItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    detailText: {
        fontSize: 12,
        color: Colors.textSecondary,
        fontWeight: '500',
    },
});
