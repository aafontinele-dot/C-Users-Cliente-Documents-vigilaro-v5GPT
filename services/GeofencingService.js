import * as Location from 'expo-location';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';

const GEOFENCING_RADIUS_METERS = 100; // 100 meters safe zone
const STORAGE_KEY_HOME = '@vigilaro_home_location';
const STORAGE_KEY_IS_ACTIVE = '@vigilaro_geofencing_active';

class GeofencingService {
    constructor() {
        this.homeLocation = null;
        this.isActive = false;
        this.watchId = null;
        this.onStatusChange = null; // Callback for UI updates
    }

    async init() {
        try {
            const storedHome = await AsyncStorage.getItem(STORAGE_KEY_HOME);
            const storedActive = await AsyncStorage.getItem(STORAGE_KEY_IS_ACTIVE);

            if (storedHome) {
                this.homeLocation = JSON.parse(storedHome);
            }

            if (storedActive === 'true') {
                this.isActive = true;
                this.startMonitoring();
            }
        } catch (error) {
            console.error('Error initializing GeofencingService:', error);
        }
    }

    setListener(callback) {
        this.onStatusChange = callback;
    }

    async setHomeLocation() {
        try {
            const { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                Alert.alert('Permissão negada', 'Precisamos de acesso à localização para definir a Zona Segura.');
                return false;
            }

            const location = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High });
            this.homeLocation = {
                latitude: location.coords.latitude,
                longitude: location.coords.longitude,
            };

            await AsyncStorage.setItem(STORAGE_KEY_HOME, JSON.stringify(this.homeLocation));
            Alert.alert('Sucesso', 'Localização de Casa definida com sucesso!');
            this.notifyListener();
            return true;
        } catch (error) {
            console.error('Error setting home location:', error);
            Alert.alert('Erro', 'Não foi possível obter a localização atual.');
            return false;
        }
    }

    async toggleMonitoring(shouldEnable) {
        this.isActive = shouldEnable;
        await AsyncStorage.setItem(STORAGE_KEY_IS_ACTIVE, String(shouldEnable));

        if (shouldEnable) {
            if (!this.homeLocation) {
                Alert.alert('Atenção', 'Defina a localização de Casa antes de ativar o monitoramento.');
                this.isActive = false;
                await AsyncStorage.setItem(STORAGE_KEY_IS_ACTIVE, 'false');
                this.notifyListener();
                return;
            }
            this.startMonitoring();
        } else {
            this.stopMonitoring();
        }
        this.notifyListener();
    }

    async startMonitoring() {
        if (this.watchId) return;

        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') return;

        this.watchId = await Location.watchPositionAsync(
            {
                accuracy: Location.Accuracy.High,
                timeInterval: 5000, // Check every 5 seconds
                distanceInterval: 10, // Check every 10 meters
            },
            (location) => {
                this.checkZone(location.coords);
            }
        );
    }

    stopMonitoring() {
        if (this.watchId) {
            this.watchId.remove();
            this.watchId = null;
        }
    }

    checkZone(currentCoords) {
        if (!this.homeLocation) return;

        const distance = this.calculateDistance(
            this.homeLocation.latitude,
            this.homeLocation.longitude,
            currentCoords.latitude,
            currentCoords.longitude
        );

        const isSafe = distance <= GEOFENCING_RADIUS_METERS;

        // Notify UI/Listener about current state
        if (this.onStatusChange) {
            this.onStatusChange({
                isActive: this.isActive,
                isSafe: isSafe,
                distance: Math.round(distance),
                homeLocation: this.homeLocation,
                currentLocation: currentCoords
            });
        }

        // Trigger Alert if unsafe (Simple implementation for now)
        if (!isSafe && this.isActive) {
            // In a real app, we would use Notifications here to avoid spamming Alerts
            // For this demo, we'll just log or rely on the UI to show the alert state
            console.log(`ALERTA: Usuário saiu da zona segura! Distância: ${Math.round(distance)}m`);
        }
    }

    // Haversine formula to calculate distance in meters
    calculateDistance(lat1, lon1, lat2, lon2) {
        const R = 6371e3; // Earth radius in meters
        const φ1 = lat1 * Math.PI / 180;
        const φ2 = lat2 * Math.PI / 180;
        const Δφ = (lat2 - lat1) * Math.PI / 180;
        const Δλ = (lon2 - lon1) * Math.PI / 180;

        const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
            Math.cos(φ1) * Math.cos(φ2) *
            Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

        return R * c;
    }

    notifyListener() {
        if (this.onStatusChange) {
            this.onStatusChange({
                isActive: this.isActive,
                homeLocation: this.homeLocation,
                isSafe: true, // Default to true when just updating settings
                distance: 0
            });
        }
    }
}

export default new GeofencingService();
