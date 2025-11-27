/**
 * ScannerScreen.js
 * Tela de Scanner Inteligente com IA
 * Vigilaro Care V5
 */

import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Image,
  Animated,
  StatusBar,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';
import { VisionService } from '../services/VisionService';
import { GamificationService } from '../services/GamificationService';

const { width, height } = Dimensions.get('window');

export default function ScannerScreen({ navigation }) {
  const [permission, requestPermission] = useCameraPermissions();
  const [cameraRef, setCameraRef] = useState(null);
  const [photo, setPhoto] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [facing, setFacing] = useState('back');

  // Animação de pulso para o scanner
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (isAnalyzing) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.2,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    } else {
      pulseAnim.setValue(1);
    }
  }, [isAnalyzing]);

  const takePicture = async () => {
    if (cameraRef) {
      try {
        const photoData = await cameraRef.takePictureAsync({ quality: 0.5, base64: true });
        setPhoto(photoData.uri);
        setIsAnalyzing(true);
        analyzePhoto(photoData.base64);
      } catch (error) {
        Alert.alert("Erro", "Não foi possível capturar a foto.");
        console.error(error);
      }
    }
  };

  const analyzePhoto = async (base64) => {
    try {
      const result = await VisionService.analyzeImage(base64);
      setAnalysisResult(result);
      // Award XP for using the scanner
      await GamificationService.addPoints('USE_SCANNER');
    } catch (error) {
      Alert.alert("Erro", "Falha na análise da imagem.");
      setAnalysisResult(null);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const resetScanner = () => {
    setPhoto(null);
    setAnalysisResult(null);
    setIsAnalyzing(false);
  };

  const renderCamera = () => (
    <View style={styles.cameraContainer}>
      <CameraView
        style={styles.camera}
        facing={facing}
        ref={(ref) => setCameraRef(ref)}
      />
      <View style={styles.overlay}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconButton}>
            <Ionicons name="close" size={28} color="#FFF" />
          </TouchableOpacity>
          <View style={styles.modeBadge}>
            <Ionicons name="scan-outline" size={16} color="#FFF" />
            <Text style={styles.modeText}>IA Ativa</Text>
          </View>
          <TouchableOpacity
            onPress={() => setFacing(facing === 'back' ? 'front' : 'back')}
            style={styles.iconButton}
          >
            <Ionicons name="camera-reverse-outline" size={28} color="#FFF" />
          </TouchableOpacity>
        </View>

        <View style={styles.scannerFrameContainer}>
          <View style={styles.scannerFrame} />
          <Text style={styles.instructionText}>Aponte para uma área de risco</Text>
        </View>

        <View style={styles.controls}>
          <TouchableOpacity style={styles.captureButton} onPress={takePicture}>
            <View style={styles.captureInner} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  const renderAnalysis = () => (
    <View style={styles.analysisContainer}>
      <Image source={{ uri: photo }} style={styles.previewImage} />

      {isAnalyzing && (
        <View style={styles.loadingOverlay}>
          <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
            <View style={styles.pulseCircle}>
              <Ionicons name="eye-outline" size={48} color="#FFF" />
            </View>
          </Animated.View>
          <Text style={styles.analyzingText}>Analisando riscos...</Text>
        </View>
      )}

      {!isAnalyzing && analysisResult && (
        <View style={styles.resultSheet}>
          <View style={styles.resultHeader}>
            <View style={[styles.severityBadge, { backgroundColor: analysisResult.cor }]}>
              <Text style={styles.severityText}>Risco {analysisResult.risco}</Text>
            </View>
            <TouchableOpacity onPress={resetScanner}>
              <Ionicons name="close-circle" size={32} color={Colors.textSecondary} />
            </TouchableOpacity>
          </View>

          <Text style={styles.resultTitle}>{analysisResult.titulo}</Text>
          <Text style={styles.resultDescription}>{analysisResult.descricao}</Text>

          <View style={styles.actionBox}>
            <View style={styles.actionHeader}>
              <Ionicons name="bulb-outline" size={24} color={Colors.primary} />
              <Text style={styles.actionTitle}>Recomendação</Text>
            </View>
            <Text style={styles.actionText}>{analysisResult.acao}</Text>
          </View>

          <TouchableOpacity style={styles.primaryButton} onPress={resetScanner}>
            <Text style={styles.primaryButtonText}>Escanear Novamente</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );

  if (!permission) {
    return <View />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <View style={styles.permissionContainer}>
          <Text style={styles.permissionText}>Precisamos de acesso à câmera para o scanner.</Text>
          <TouchableOpacity style={styles.permissionButton} onPress={requestPermission}>
            <Text style={styles.permissionButtonText}>Conceder Permissão</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      {photo ? renderAnalysis() : renderCamera()}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  permissionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.lg,
  },
  permissionText: {
    color: '#FFF',
    fontSize: Typography.sizes.lg,
    textAlign: 'center',
    marginBottom: Spacing.lg,
  },
  permissionButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
  },
  permissionButtonText: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  cameraContainer: {
    flex: 1,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
  },
  camera: {
    flex: 1,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.2)',
    justifyContent: 'space-between',
    padding: Spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.sm,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
  },
  modeText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 12,
  },
  scannerFrameContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scannerFrame: {
    width: width * 0.7,
    height: width * 0.7,
    borderWidth: 2,
    borderColor: '#FFF',
    borderRadius: 20,
    borderStyle: 'dashed',
  },
  instructionText: {
    color: '#FFF',
    marginTop: Spacing.md,
    fontSize: Typography.sizes.md,
    textShadowColor: 'rgba(0,0,0,0.8)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 4,
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.xl,
    paddingBottom: 50, // Increased padding to clear Android navigation bar
  },
  captureButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  captureInner: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#FFF',
  },
  analysisContainer: {
    flex: 1,
    backgroundColor: '#000',
  },
  previewImage: {
    flex: 1,
    resizeMode: 'cover',
    opacity: 0.6,
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.7)',
  },
  pulseCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.lg,
    ...Shadows.lg,
  },
  analyzingText: {
    color: '#FFF',
    fontSize: Typography.sizes.xl,
    fontWeight: 'bold',
    marginTop: Spacing.md,
  },
  resultSheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.surface,
    borderTopLeftRadius: BorderRadius.xl,
    borderTopRightRadius: BorderRadius.xl,
    padding: Spacing.lg,
    ...Shadows.lg,
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  severityBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  severityText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 12,
    textTransform: 'uppercase',
  },
  resultTitle: {
    fontSize: Typography.sizes.xl,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  resultDescription: {
    fontSize: Typography.sizes.md,
    color: Colors.textSecondary,
    marginBottom: Spacing.lg,
    lineHeight: 22,
  },
  actionBox: {
    backgroundColor: Colors.background,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.lg,
    borderLeftWidth: 4,
    borderLeftColor: Colors.primary,
  },
  actionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  actionTitle: {
    fontSize: Typography.sizes.md,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  actionText: {
    fontSize: Typography.sizes.sm,
    color: Colors.textPrimary,
    lineHeight: 20,
  },
  primaryButton: {
    backgroundColor: Colors.primary,
    paddingVertical: 16,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#FFF',
    fontSize: Typography.sizes.md,
    fontWeight: 'bold',
  },
});