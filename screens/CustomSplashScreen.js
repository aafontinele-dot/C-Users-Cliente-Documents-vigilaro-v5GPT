import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Dimensions, Image, Easing } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

export default function CustomSplashScreen({ onFinish }) {
    // Animações principais
    const logoScale = useRef(new Animated.Value(0.3)).current;
    const logoOpacity = useRef(new Animated.Value(0)).current;
    const logoRotate = useRef(new Animated.Value(0)).current;

    // Animações de texto
    const nameOpacity = useRef(new Animated.Value(0)).current;
    const nameTranslateY = useRef(new Animated.Value(30)).current;
    const careOpacity = useRef(new Animated.Value(0)).current;
    const careTranslateX = useRef(new Animated.Value(-50)).current;

    // Animações de slogan
    const sloganOpacity = useRef(new Animated.Value(0)).current;

    // Animações de partículas/círculos
    const circle1Scale = useRef(new Animated.Value(0)).current;
    const circle2Scale = useRef(new Animated.Value(0)).current;
    const circle3Scale = useRef(new Animated.Value(0)).current;

    // Pulse contínuo
    const pulseAnim = useRef(new Animated.Value(1)).current;

    // Fade out final
    const containerOpacity = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        // Sequência de animações cinematográficas

        // 1. Círculos expandindo do centro (efeito ripple)
        Animated.stagger(200, [
            Animated.timing(circle1Scale, {
                toValue: 1,
                duration: 800,
                easing: Easing.out(Easing.cubic),
                useNativeDriver: true,
            }),
            Animated.timing(circle2Scale, {
                toValue: 1,
                duration: 800,
                easing: Easing.out(Easing.cubic),
                useNativeDriver: true,
            }),
            Animated.timing(circle3Scale, {
                toValue: 1,
                duration: 800,
                easing: Easing.out(Easing.cubic),
                useNativeDriver: true,
            }),
        ]).start();

        // 2. Logo aparece com rotação e escala
        setTimeout(() => {
            Animated.parallel([
                Animated.spring(logoScale, {
                    toValue: 1,
                    tension: 50,
                    friction: 7,
                    useNativeDriver: true,
                }),
                Animated.timing(logoOpacity, {
                    toValue: 1,
                    duration: 600,
                    useNativeDriver: true,
                }),
                Animated.timing(logoRotate, {
                    toValue: 1,
                    duration: 800,
                    easing: Easing.out(Easing.back(1.5)),
                    useNativeDriver: true,
                }),
            ]).start();
        }, 400);

        // 3. Nome "Vigilaro" surge de baixo
        setTimeout(() => {
            Animated.parallel([
                Animated.timing(nameOpacity, {
                    toValue: 1,
                    duration: 500,
                    useNativeDriver: true,
                }),
                Animated.spring(nameTranslateY, {
                    toValue: 0,
                    tension: 60,
                    friction: 8,
                    useNativeDriver: true,
                }),
            ]).start();
        }, 900);

        // 4. "Care" desliza da esquerda
        setTimeout(() => {
            Animated.parallel([
                Animated.timing(careOpacity, {
                    toValue: 1,
                    duration: 400,
                    useNativeDriver: true,
                }),
                Animated.spring(careTranslateX, {
                    toValue: 0,
                    tension: 60,
                    friction: 8,
                    useNativeDriver: true,
                }),
            ]).start();
        }, 1200);

        // 5. Slogan fade in
        setTimeout(() => {
            Animated.timing(sloganOpacity, {
                toValue: 1,
                duration: 600,
                useNativeDriver: true,
            }).start();
        }, 1600);

        // 6. Pulse contínuo na logo
        const pulse = Animated.loop(
            Animated.sequence([
                Animated.timing(pulseAnim, {
                    toValue: 1.08,
                    duration: 1200,
                    easing: Easing.inOut(Easing.ease),
                    useNativeDriver: true,
                }),
                Animated.timing(pulseAnim, {
                    toValue: 1,
                    duration: 1200,
                    easing: Easing.inOut(Easing.ease),
                    useNativeDriver: true,
                }),
            ])
        );

        setTimeout(() => pulse.start(), 1800);

        // 7. Fade out e finaliza (após 4 segundos)
        const timer = setTimeout(() => {
            Animated.timing(containerOpacity, {
                toValue: 0,
                duration: 500,
                useNativeDriver: true,
            }).start(() => {
                if (onFinish) onFinish();
            });
        }, 4000);

        return () => {
            clearTimeout(timer);
            pulse.stop();
        };
    }, [onFinish]);

    const logoRotation = logoRotate.interpolate({
        inputRange: [0, 1],
        outputRange: ['-180deg', '0deg'],
    });

    return (
        <Animated.View style={[styles.container, { opacity: containerOpacity }]}>
            <LinearGradient
                colors={['#1A73E8', '#4285F4', '#64B5F6']}
                style={styles.gradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
            >
                {/* Círculos de fundo animados */}
                <Animated.View style={[
                    styles.circle,
                    styles.circle1,
                    { transform: [{ scale: circle1Scale }], opacity: 0.1 }
                ]} />
                <Animated.View style={[
                    styles.circle,
                    styles.circle2,
                    { transform: [{ scale: circle2Scale }], opacity: 0.08 }
                ]} />
                <Animated.View style={[
                    styles.circle,
                    styles.circle3,
                    { transform: [{ scale: circle3Scale }], opacity: 0.05 }
                ]} />

                {/* Conteúdo principal */}
                <View style={styles.content}>
                    {/* Logo animada */}
                    <Animated.View style={[
                        styles.logoContainer,
                        {
                            opacity: logoOpacity,
                            transform: [
                                { scale: Animated.multiply(logoScale, pulseAnim) },
                                { rotate: logoRotation },
                            ],
                        }
                    ]}>
                        <View style={styles.logoGlow} />
                        <Image
                            source={require('../assets/icon-new.png')}
                            style={styles.logo}
                            resizeMode="contain"
                        />
                    </Animated.View>

                    {/* Nome do App */}
                    <Animated.Text style={[
                        styles.appName,
                        {
                            opacity: nameOpacity,
                            transform: [{ translateY: nameTranslateY }],
                        }
                    ]}>
                        Vigilaro
                    </Animated.Text>

                    {/* Tagline "Care" */}
                    <Animated.Text style={[
                        styles.appTagline,
                        {
                            opacity: careOpacity,
                            transform: [{ translateX: careTranslateX }],
                        }
                    ]}>
                        Care
                    </Animated.Text>

                    {/* Slogan */}
                    <Animated.Text style={[styles.slogan, { opacity: sloganOpacity }]}>
                        Protegendo quem você ama
                    </Animated.Text>
                </View>

                {/* Versão */}
                <Animated.Text style={[styles.version, { opacity: sloganOpacity }]}>
                    v1.0.0
                </Animated.Text>
            </LinearGradient>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    gradient: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    circle: {
        position: 'absolute',
        borderRadius: 999,
        backgroundColor: '#FFFFFF',
    },
    circle1: {
        width: width * 0.8,
        height: width * 0.8,
    },
    circle2: {
        width: width * 1.2,
        height: width * 1.2,
    },
    circle3: {
        width: width * 1.6,
        height: width * 1.6,
    },
    content: {
        alignItems: 'center',
    },
    logoContainer: {
        marginBottom: 24,
        alignItems: 'center',
        justifyContent: 'center',
    },
    logoGlow: {
        position: 'absolute',
        width: 160,
        height: 160,
        borderRadius: 80,
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
    },
    logo: {
        width: 140,
        height: 140,
    },
    appName: {
        fontSize: 52,
        fontWeight: 'bold',
        color: '#FFFFFF',
        letterSpacing: 3,
        textShadowColor: 'rgba(0, 0, 0, 0.3)',
        textShadowOffset: { width: 0, height: 3 },
        textShadowRadius: 6,
    },
    appTagline: {
        fontSize: 36,
        fontWeight: '300',
        color: 'rgba(255, 255, 255, 0.95)',
        letterSpacing: 12,
        marginTop: -4,
    },
    slogan: {
        fontSize: 16,
        color: 'rgba(255, 255, 255, 0.85)',
        marginTop: 32,
        fontStyle: 'italic',
        letterSpacing: 1,
    },
    version: {
        position: 'absolute',
        bottom: 50,
        fontSize: 13,
        color: 'rgba(255, 255, 255, 0.5)',
        letterSpacing: 2,
    },
});
