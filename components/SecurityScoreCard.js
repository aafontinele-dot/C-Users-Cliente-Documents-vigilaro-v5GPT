import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';

export default function SecurityScoreCard({ score = 85 }) {
    const size = 120;
    const strokeWidth = 10;
    const center = size / 2;
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;

    // Calculate progress stroke
    const progress = score / 100;
    const strokeDashoffset = circumference * (1 - progress);

    // Determine color and status based on score
    let color = Colors.success;
    let status = "Excelente";
    let message = "Todos os sistemas funcionando normalmente";

    if (score < 50) {
        color = Colors.error;
        status = "Crítico";
        message = "Atenção necessária em vários itens";
    } else if (score < 80) {
        color = Colors.warning;
        status = "Bom";
        message = "Alguns itens precisam de revisão";
    }

    return (
        <View style={styles.card}>
            <View style={styles.content}>
                <View style={styles.gaugeContainer}>
                    <Svg width={size} height={size}>
                        {/* Background Circle */}
                        <Circle
                            stroke="#E5E7EB"
                            cx={center}
                            cy={center}
                            r={radius}
                            strokeWidth={strokeWidth}
                            fill="none"
                        />
                        {/* Progress Circle */}
                        <Circle
                            stroke={color}
                            cx={center}
                            cy={center}
                            r={radius}
                            strokeWidth={strokeWidth}
                            strokeDasharray={circumference}
                            strokeDashoffset={strokeDashoffset}
                            strokeLinecap="round"
                            rotation="-90"
                            origin={`${center}, ${center}`}
                            fill="none"
                        />
                    </Svg>
                    <View style={styles.scoreOverlay}>
                        <Text style={[styles.scoreValue, { color }]}>{score}</Text>
                    </View>
                </View>

                <View style={styles.infoContainer}>
                    <Text style={styles.label}>Pontuação de Segurança</Text>
                    <Text style={[styles.status, { color }]}>{status}</Text>
                    <Text style={styles.message}>{message}</Text>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        // Removed card styling to blend with background
        padding: Spacing.lg,
        marginBottom: Spacing.lg,
    },
    content: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.lg,
    },
    gaugeContainer: {
        position: 'relative',
        width: 120,
        height: 120,
        justifyContent: 'center',
        alignItems: 'center',
    },
    scoreOverlay: {
        position: 'absolute',
        justifyContent: 'center',
        alignItems: 'center',
    },
    scoreValue: {
        fontSize: 32,
        fontWeight: 'bold',
    },
    infoContainer: {
        flex: 1,
    },
    label: {
        fontSize: Typography.sizes.xs,
        color: Colors.textSecondary,
        marginBottom: 4,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    status: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    message: {
        fontSize: Typography.sizes.sm,
        color: Colors.textSecondary,
        lineHeight: 20,
    },
});
