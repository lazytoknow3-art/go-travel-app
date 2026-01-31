import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Alert,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';
import { locationService, Location } from '../services/location';
import { calculateSafetyScore, getSafetyStatus, getSafetyColor } from '../services/safety';

type HomeScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Home'>;
};

export default function HomeScreen({ navigation }: HomeScreenProps) {
  const [location, setLocation] = useState<Location | null>(null);
  const [safetyScore, setSafetyScore] = useState(85);
  const [safetyStatus, setSafetyStatus] = useState<'safe' | 'warning' | 'danger'>('safe');
  const scaleAnim = new Animated.Value(1);

  useEffect(() => {
    const loadLocation = async () => {
      const currentLocation = await locationService.getCurrentLocation();
      setLocation(currentLocation);
    };

    loadLocation();

    const intervalId = locationService.watchLocation((newLocation) => {
      setLocation(newLocation);
    });

    const scoreInterval = setInterval(() => {
      const hour = new Date().getHours();
      const score = calculateSafetyScore(hour, true, false);
      setSafetyScore(score);
      setSafetyStatus(getSafetyStatus(score));
    }, 10000);

    return () => {
      locationService.stopWatching(intervalId);
      clearInterval(scoreInterval);
    };
  }, []);

  const handlePanicPress = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.9,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    Alert.alert(
      'Trigger Emergency Alert?',
      'This will immediately notify emergency services and your emergency contacts.',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Trigger Alert',
          style: 'destructive',
          onPress: () => navigation.navigate('Panic'),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Go Travel Safety</Text>
        <TouchableOpacity
          style={styles.safetyButton}
          onPress={() => navigation.navigate('Safety')}
        >
          <Text style={styles.safetyButtonText}>Safety Info</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.statusCard}>
        <View
          style={[
            styles.statusIndicator,
            { backgroundColor: getSafetyColor(safetyStatus) },
          ]}
        />
        <Text style={styles.statusTitle}>Current Safety Status</Text>
        <Text style={[styles.statusText, { color: getSafetyColor(safetyStatus) }]}>
          {safetyStatus.toUpperCase()}
        </Text>
        <Text style={styles.scoreText}>{safetyScore}/100</Text>
      </View>

      {location && (
        <View style={styles.locationCard}>
          <Text style={styles.cardTitle}>📍 Current Location</Text>
          <Text style={styles.locationText}>
            Lat: {location.latitude.toFixed(6)}
          </Text>
          <Text style={styles.locationText}>
            Lng: {location.longitude.toFixed(6)}
          </Text>
          <Text style={styles.lastUpdate}>
            Last updated: {new Date().toLocaleTimeString()}
          </Text>
        </View>
      )}

      <View style={styles.panicContainer}>
        <Text style={styles.panicTitle}>Emergency Assistance</Text>
        <Text style={styles.panicSubtitle}>
          Press and hold if you need immediate help
        </Text>
        
        <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
          <TouchableOpacity
            style={styles.panicButton}
            onPress={handlePanicPress}
            activeOpacity={0.8}
          >
            <View style={styles.panicButtonInner}>
              <Text style={styles.panicButtonText}>SOS</Text>
              <Text style={styles.panicButtonSubtext}>PANIC</Text>
            </View>
          </TouchableOpacity>
        </Animated.View>

        <Text style={styles.emergencyText}>🚨 Emergency: 112</Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoText}>
          ✅ Location monitoring active
        </Text>
        <Text style={styles.infoText}>
          ✅ Connected to safety network
        </Text>
        <Text style={styles.infoText}>
          ✅ Emergency contacts notified
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 60,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  safetyButton: {
    backgroundColor: '#3b82f6',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  safetyButtonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 14,
  },
  statusCard: {
    backgroundColor: 'white',
    margin: 20,
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  statusIndicator: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginBottom: 12,
  },
  statusTitle: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 8,
  },
  statusText: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  scoreText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  locationCard: {
    backgroundColor: 'white',
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 12,
  },
  locationText: {
    fontSize: 14,
    color: '#475569',
    marginBottom: 4,
  },
  lastUpdate: {
    fontSize: 12,
    color: '#94a3b8',
    marginTop: 8,
  },
  panicContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  panicTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 8,
  },
  panicSubtitle: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 32,
    textAlign: 'center',
  },
  panicButton: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#ef4444',
    shadowColor: '#ef4444',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  panicButtonInner: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  panicButtonText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: 'white',
  },
  panicButtonSubtext: {
    fontSize: 18,
    fontWeight: '600',
    color: 'white',
    marginTop: 4,
  },
  emergencyText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ef4444',
    marginTop: 32,
  },
  infoCard: {
    backgroundColor: '#dbeafe',
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 16,
    borderRadius: 12,
  },
  infoText: {
    fontSize: 14,
    color: '#1e40af',
    marginBottom: 8,
  },
});
