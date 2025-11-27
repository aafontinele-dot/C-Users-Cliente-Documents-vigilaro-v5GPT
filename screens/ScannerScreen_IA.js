/**
 * ScannerScreen.js
 * Scanner com 2 modos: Código de Barras e Análise IA
 * Vigilaro Care V5
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  Platform,
  Image,
} from 'react-native';
import { Camera } from 'expo-camera';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ScannerScreen({ navigation }) {
  const [hasPermission, setHasPermission] = useState(null);
  const [scanned, setScanned] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [modo, setModo] = useState('barcode'); // 'barcode' ou 'ia'
  const [capturedImage, setCapturedImage] = useState(null);
  const cameraRef = useRef(null);

  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
  }, []);

  // Scaneia código de barras
  const handleBarCodeScanned = ({ type, data }) => {
    if (scanned || modo !== 'barcode') return;

    setScanned(true);
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      navigation.navigate('ProdutoScanner', { codigo: data });
      setScanned(false);
    }, 800);
  };

  // Captura foto para análise IA
  const capturarFoto = async () => {
    if (!cameraRef.current) return;

    setIsLoading(true);

    try {
      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.7,
        base64: true,
      });

      setCapturedImage(photo.uri);

      // Aguarda 1s para mostrar preview
      setTimeout(() => {
        analisarFotoComIA(photo);
      }, 1000);

    } catch (error) {
      // Log removed for production
      Alert.alert('Erro', 'Não foi possível capturar a foto.');
      setIsLoading(false);
    }
  };

  // Analisa foto com Google Vision API
  const analisarFotoComIA = async (photo) => {
    try {
      // TODO: Aqui vai a integração real com Google Vision
      // Por enquanto, simulação

      // Log removed for production

      // Simula delay de API (1.5s)
      await new Promise(resolve => setTimeout(resolve, 1500));

      const resultadoSimulado = gerarResultadoSimulado();

      setIsLoading(false);
      setCapturedImage(null);

      navigation.navigate('AnaliseRiscoIA', {
        foto: photo.uri,
        resultado: resultadoSimulado,
      });

    } catch (error) {
      // Log removed for production
      Alert.alert('Erro', 'Não foi possível analisar a imagem.');
      setIsLoading(false);
      setCapturedImage(null);
    }
  };

  // Gera resultado simulado (será substituído pela API real)
  const gerarResultadoSimulado = () => {
    const exemplos = [
      {
        riscosDetectados: [
          {
            tipo: 'Produtos Químicos',
            descricao: 'Produtos de limpeza ao alcance de crianças',
            nivel: 'alto',
            icone: '🧴',
            localizacao: 'Armário baixo',
          },
          {
            tipo: 'Tomadas Expostas',
            descricao: 'Tomadas sem proteção',
            nivel: 'medio',
            icone: '🔌',
            localizacao: 'Parede próxima ao chão',
          },
        ],
        objetosDetectados: [
          'Produtos de limpeza',
          'Tomadas elétricas',
          'Móveis',
        ],
        recomendacoes: [
          'Instale travas de segurança nos armários baixos',
          'Utilize protetores de tomada',
          'Mantenha produtos de limpeza em local alto e trancado',
          'Verifique se há móveis que podem ser escalados',
        ],
        nivelGeralRisco: 'alto',
      },
      {
        riscosDetectados: [
          {
            tipo: 'Escada sem Proteção',
            descricao: 'Escada sem portão de segurança',
            nivel: 'alto',
            icone: '🪜',
            localizacao: 'Acesso à escada',
          },
        ],
        objetosDetectados: [
          'Escada',
          'Corrimão',
        ],
        recomendacoes: [
          'Instale portão de segurança no topo e base da escada',
          'Verifique firmeza do corrimão',
          'Mantenha escada livre de objetos',
        ],
        nivelGeralRisco: 'alto',
      },
      {
        riscosDetectados: [
          {
            tipo: 'Objetos Pontiagudos',
            descricao: 'Quinas de móveis expostas',
            nivel: 'medio',
            icone: '⚠️',
            localizacao: 'Mesa de centro',
          },
        ],
        objetosDetectados: [
          'Mesa',
          'Sofá',
          'Decoração',
        ],
        recomendacoes: [
          'Instale protetores de quina',
          'Considere móveis com bordas arredondadas',
          'Fixe móveis altos na parede',
        ],
        nivelGeralRisco: 'medio',
      },
    ];

    return exemplos[Math.floor(Math.random() * exemplos.length)];
  };

  if (hasPermission === null) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Solicitando permissão da câmera...</Text>
      </View>
    );
  }

  if (hasPermission === false) {
    return (
      <View style={styles.noPermissionContainer}>
        <Text style={styles.noPermissionIcon}>📷</Text>
        <Text style={styles.noPermissionText}>
          Sem acesso à câmera
        </Text>
        <Text style={styles.noPermissionSubtext}>
          Ative a permissão nas configurações do seu dispositivo
        </Text>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>Voltar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Seletor de Modo */}
      <View style={styles.modeSelector}>
        <TouchableOpacity
          style={[styles.modeButton, modo === 'barcode' && styles.modeButtonActive]}
          onPress={() => setModo('barcode')}
        >
          <Text style={[styles.modeIcon, modo === 'barcode' && styles.modeIconActive]}>
            📱
          </Text>
          <Text style={[styles.modeText, modo === 'barcode' && styles.modeTextActive]}>
            Código Barras
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.modeButton, modo === 'ia' && styles.modeButtonActive]}
          onPress={() => setModo('ia')}
        >
          <Text style={[styles.modeIcon, modo === 'ia' && styles.modeIconActive]}>
            🤖
          </Text>
          <Text style={[styles.modeText, modo === 'ia' && styles.modeTextActive]}>
            Análise IA
          </Text>
        </TouchableOpacity>
      </View>

      {/* Câmera */}
      <View style={styles.cameraContainer}>
        {capturedImage ? (
          <Image source={{ uri: capturedImage }} style={styles.preview} />
        ) : (
          <Camera
            ref={cameraRef}
            style={styles.camera}
            type={Camera.Constants.Type.back}
            onBarCodeScanned={modo === 'barcode' ? handleBarCodeScanned : undefined}
            barCodeScannerSettings={{
              barCodeTypes: ['ean13', 'ean8', 'upc_a', 'upc_e', 'code128', 'code39'],
            }}
          >
            {/* Overlay */}
            <View style={styles.overlay}>
              {/* Frame de scan */}
              {modo === 'barcode' ? (
                <View style={styles.barcodeFrame}>
                  <Text style={styles.instructionText}>
                    Posicione o código de barras no centro
                  </Text>
                </View>
              ) : (
                <View style={styles.iaFrame}>
                  <Text style={styles.instructionText}>
                    Enquadre o ambiente que deseja analisar
                  </Text>
                </View>
              )}
            </View>
          </Camera>
        )}

        {/* Loading Overlay */}
        {isLoading && (
          <View style={styles.loadingOverlay}>
            <ActivityIndicator size="large" color="#fff" />
            <Text style={styles.loadingOverlayText}>
              {modo === 'barcode' ? 'Lendo código...' : 'Analisando riscos...'}
            </Text>
          </View>
        )}
      </View>

      {/* Controles */}
      <View style={styles.controls}>
        {modo === 'ia' && !isLoading && !capturedImage && (
          <TouchableOpacity
            style={styles.captureButton}
            onPress={capturarFoto}
          >
            <View style={styles.captureButtonInner} />
          </TouchableOpacity>
        )}

        {modo === 'barcode' && scanned && (
          <TouchableOpacity
            style={styles.rescanButton}
            onPress={() => setScanned(false)}
          >
            <Text style={styles.rescanButtonText}>Escanear Novamente</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Botão Voltar */}
      <TouchableOpacity
        style={styles.closeButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.closeButtonText}>✕</Text>
      </TouchableOpacity>

      {/* Dica */}
      <View style={styles.tipContainer}>
        <Text style={styles.tipText}>
          {modo === 'barcode'
            ? '💡 Aproxime a câmera do código de barras do produto'
            : '💡 Tire uma foto de armários, tomadas, escadas e outros ambientes'}
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
  },
  loadingText: {
    color: '#fff',
    marginTop: 16,
    fontSize: 16,
  },
  noPermissionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
    padding: 32,
  },
  noPermissionIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  noPermissionText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  noPermissionSubtext: {
    color: '#999',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 24,
  },
  backButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  backButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  modeSelector: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  modeButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    padding: 12,
    borderRadius: 12,
    gap: 8,
  },
  modeButtonActive: {
    backgroundColor: '#007AFF',
  },
  modeIcon: {
    fontSize: 24,
  },
  modeIconActive: {
    fontSize: 24,
  },
  modeText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  modeTextActive: {
    color: '#fff',
  },
  cameraContainer: {
    flex: 1,
    position: 'relative',
  },
  camera: {
    flex: 1,
  },
  preview: {
    flex: 1,
    resizeMode: 'cover',
  },
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  barcodeFrame: {
    width: 280,
    height: 140,
    borderWidth: 3,
    borderColor: '#fff',
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iaFrame: {
    width: 320,
    height: 320,
    borderWidth: 3,
    borderColor: '#007AFF',
    borderRadius: 12,
    backgroundColor: 'rgba(0,122,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  instructionText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
    paddingHorizontal: 16,
    textShadowColor: 'rgba(0,0,0,0.75)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingOverlayText: {
    color: '#fff',
    fontSize: 16,
    marginTop: 16,
  },
  controls: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  captureButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  captureButtonInner: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#fff',
  },
  rescanButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  rescanButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  closeButton: {
    position: 'absolute',
    top: 60,
    right: 16,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  tipContainer: {
    position: 'absolute',
    bottom: 20,
    left: 16,
    right: 16,
    backgroundColor: 'rgba(0,0,0,0.7)',
    padding: 12,
    borderRadius: 8,
  },
  tipText: {
    color: '#fff',
    fontSize: 13,
    textAlign: 'center',
  },
});
