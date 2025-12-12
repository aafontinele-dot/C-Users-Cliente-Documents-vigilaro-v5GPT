/**
 * VideoPlayer.js
 * Componente de player de vídeo com controles customizados
 * Suporta legendas multi-idioma e modo offline
 */

import React, { useState, useRef, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Dimensions,
    ActivityIndicator,
    Animated,
} from 'react-native';
import { Video, ResizeMode } from 'expo-av';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '../utils/Theme';
import { videoService } from '../services/VideoService';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function VideoPlayer({
    procedureId,
    language = 'pt-BR',
    title,
    onClose,
    autoPlay = false,
    showControls = true,
    style,
}) {
    const videoRef = useRef(null);
    const controlsOpacity = useRef(new Animated.Value(1)).current;
    const controlsTimeout = useRef(null);

    const [status, setStatus] = useState({
        isLoaded: false,
        isPlaying: false,
        isBuffering: false,
        positionMillis: 0,
        durationMillis: 0,
        didJustFinish: false,
    });
    const [videoSource, setVideoSource] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showControlsState, setShowControlsState] = useState(true);
    const [isCached, setIsCached] = useState(false);

    // Carregar fonte do vídeo
    useEffect(() => {
        loadVideoSource();
    }, [procedureId, language]);

    const loadVideoSource = async () => {
        setLoading(true);
        setError(null);

        try {
            await videoService.initialize();

            const result = await videoService.getVideoUrl(procedureId, language);

            if (result.available && result.url) {
                setVideoSource({ uri: result.url });
                setIsCached(result.source === 'cache');
            } else {
                setError(result.source === 'offline'
                    ? 'Vídeo não disponível offline. Conecte-se à internet ou baixe para assistir offline.'
                    : 'Vídeo não encontrado');
            }
        } catch (err) {
            console.error('[VideoPlayer] Erro ao carregar:', err);
            setError('Erro ao carregar o vídeo');
        } finally {
            setLoading(false);
        }
    };

    // Controle de visibilidade dos controles
    const hideControlsDelayed = () => {
        if (controlsTimeout.current) {
            clearTimeout(controlsTimeout.current);
        }

        controlsTimeout.current = setTimeout(() => {
            if (status.isPlaying) {
                Animated.timing(controlsOpacity, {
                    toValue: 0,
                    duration: 300,
                    useNativeDriver: true,
                }).start(() => setShowControlsState(false));
            }
        }, 3000);
    };

    const showControlsTemporarily = () => {
        setShowControlsState(true);
        Animated.timing(controlsOpacity, {
            toValue: 1,
            duration: 200,
            useNativeDriver: true,
        }).start();
        hideControlsDelayed();
    };

    // Controles de reprodução
    const togglePlayPause = async () => {
        if (!videoRef.current) return;

        if (status.isPlaying) {
            await videoRef.current.pauseAsync();
        } else {
            await videoRef.current.playAsync();
        }
        showControlsTemporarily();
    };

    const seekTo = async (positionMillis) => {
        if (!videoRef.current) return;
        await videoRef.current.setPositionAsync(positionMillis);
    };

    const skip = async (seconds) => {
        const newPosition = status.positionMillis + (seconds * 1000);
        const clampedPosition = Math.max(0, Math.min(newPosition, status.durationMillis));
        await seekTo(clampedPosition);
        showControlsTemporarily();
    };

    const replay = async () => {
        await seekTo(0);
        await videoRef.current?.playAsync();
    };

    // Download para offline
    const downloadForOffline = async () => {
        try {
            setLoading(true);
            const result = await videoService.cacheVideo(procedureId, language, (progress) => {
                console.log(`Download: ${Math.round(progress * 100)}%`);
            });

            if (result.success) {
                setIsCached(true);
                setVideoSource({ uri: result.path });
            }
        } catch (err) {
            console.error('Erro ao baixar:', err);
        } finally {
            setLoading(false);
        }
    };

    // Formatar tempo
    const formatTime = (millis) => {
        const totalSeconds = Math.floor(millis / 1000);
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        return `${minutes}:${seconds.toString().padStart(2, '0')}`;
    };

    // Progress bar
    const progress = status.durationMillis > 0
        ? (status.positionMillis / status.durationMillis) * 100
        : 0;

    // Render
    if (loading) {
        return (
            <View style={[styles.container, styles.centerContent, style]}>
                <ActivityIndicator size="large" color={Colors.primary} />
                <Text style={styles.loadingText}>Carregando vídeo...</Text>
            </View>
        );
    }

    if (error) {
        return (
            <View style={[styles.container, styles.centerContent, style]}>
                <Ionicons name="cloud-offline-outline" size={64} color={Colors.textLight} />
                <Text style={styles.errorText}>{error}</Text>
                <TouchableOpacity style={styles.retryButton} onPress={loadVideoSource}>
                    <Text style={styles.retryButtonText}>Tentar Novamente</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View style={[styles.container, style]}>
            {/* Header */}
            {title && (
                <View style={styles.header}>
                    <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                        <Ionicons name="close" size={28} color="#FFF" />
                    </TouchableOpacity>
                    <Text style={styles.title} numberOfLines={1}>{title}</Text>
                    <TouchableOpacity
                        style={styles.downloadButton}
                        onPress={downloadForOffline}
                        disabled={isCached}
                    >
                        <Ionicons
                            name={isCached ? "checkmark-circle" : "download-outline"}
                            size={24}
                            color={isCached ? Colors.success : "#FFF"}
                        />
                    </TouchableOpacity>
                </View>
            )}

            {/* Video */}
            <TouchableOpacity
                activeOpacity={1}
                onPress={showControlsTemporarily}
                style={styles.videoWrapper}
            >
                <Video
                    ref={videoRef}
                    source={videoSource}
                    style={styles.video}
                    resizeMode={ResizeMode.CONTAIN}
                    shouldPlay={autoPlay}
                    isLooping={false}
                    onPlaybackStatusUpdate={setStatus}
                    onError={(error) => {
                        console.error('Video error:', error);
                        setError('Erro ao reproduzir o vídeo');
                    }}
                />

                {/* Buffering indicator */}
                {status.isBuffering && (
                    <View style={styles.bufferingOverlay}>
                        <ActivityIndicator size="large" color="#FFF" />
                    </View>
                )}

                {/* Controls overlay */}
                {showControls && showControlsState && (
                    <Animated.View style={[styles.controlsOverlay, { opacity: controlsOpacity }]}>
                        {/* Center controls */}
                        <View style={styles.centerControls}>
                            <TouchableOpacity onPress={() => skip(-10)} style={styles.skipButton}>
                                <MaterialCommunityIcons name="rewind-10" size={36} color="#FFF" />
                            </TouchableOpacity>

                            <TouchableOpacity onPress={togglePlayPause} style={styles.playButton}>
                                <Ionicons
                                    name={status.isPlaying ? "pause" : "play"}
                                    size={48}
                                    color="#FFF"
                                />
                            </TouchableOpacity>

                            <TouchableOpacity onPress={() => skip(10)} style={styles.skipButton}>
                                <MaterialCommunityIcons name="fast-forward-10" size={36} color="#FFF" />
                            </TouchableOpacity>
                        </View>

                        {/* Bottom controls */}
                        <View style={styles.bottomControls}>
                            {/* Progress bar */}
                            <View style={styles.progressContainer}>
                                <View style={styles.progressBar}>
                                    <View style={[styles.progressFill, { width: `${progress}%` }]} />
                                </View>
                            </View>

                            {/* Time */}
                            <View style={styles.timeContainer}>
                                <Text style={styles.timeText}>
                                    {formatTime(status.positionMillis)}
                                </Text>
                                <Text style={styles.timeText}>
                                    {formatTime(status.durationMillis)}
                                </Text>
                            </View>
                        </View>
                    </Animated.View>
                )}

                {/* Finished overlay */}
                {status.didJustFinish && (
                    <View style={styles.finishedOverlay}>
                        <TouchableOpacity onPress={replay} style={styles.replayButton}>
                            <Ionicons name="refresh" size={48} color="#FFF" />
                            <Text style={styles.replayText}>Assistir novamente</Text>
                        </TouchableOpacity>
                    </View>
                )}
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#000',
        borderRadius: 12,
        overflow: 'hidden',
    },
    centerContent: {
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: 200,
        padding: 20,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 12,
        backgroundColor: 'rgba(0,0,0,0.8)',
    },
    closeButton: {
        padding: 4,
    },
    title: {
        flex: 1,
        color: '#FFF',
        fontSize: 16,
        fontWeight: '600',
        marginHorizontal: 12,
    },
    downloadButton: {
        padding: 4,
    },
    videoWrapper: {
        width: '100%',
        aspectRatio: 16 / 9,
    },
    video: {
        width: '100%',
        height: '100%',
    },
    controlsOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.4)',
        justifyContent: 'center',
    },
    centerControls: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    playButton: {
        width: 72,
        height: 72,
        borderRadius: 36,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
        marginHorizontal: 24,
    },
    skipButton: {
        padding: 8,
    },
    bottomControls: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 12,
    },
    progressContainer: {
        marginBottom: 8,
    },
    progressBar: {
        height: 4,
        backgroundColor: 'rgba(255,255,255,0.3)',
        borderRadius: 2,
    },
    progressFill: {
        height: '100%',
        backgroundColor: Colors.primary,
        borderRadius: 2,
    },
    timeContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    timeText: {
        color: '#FFF',
        fontSize: 12,
    },
    bufferingOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    finishedOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.7)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    replayButton: {
        alignItems: 'center',
    },
    replayText: {
        color: '#FFF',
        fontSize: 16,
        marginTop: 8,
    },
    loadingText: {
        color: Colors.textLight,
        marginTop: 12,
        fontSize: 14,
    },
    errorText: {
        color: Colors.textLight,
        fontSize: 14,
        textAlign: 'center',
        marginTop: 12,
        marginBottom: 16,
        paddingHorizontal: 20,
    },
    retryButton: {
        backgroundColor: Colors.primary,
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 8,
    },
    retryButtonText: {
        color: '#FFF',
        fontWeight: '600',
    },
});
