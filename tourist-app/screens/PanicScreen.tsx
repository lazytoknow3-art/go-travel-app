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
import { locationService } from '../services/location';
import { mockSocket } from '../services/socket';

type PanicScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Panic'>;
};

export default function PanicScreen({ navigation }: PanicScreenProps) {
  const [countdown, setCountdown] = useState(10);
  const [alertSent, setAlertSent] = useState(false);
  const pulseAnim = new Animated.Value(1);

  useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
      ])
    );
    pulse.start();

    return () => pulse.stop();
  }, []);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else if (!alertSent) {
      sendAlert();
    }
  }, [countdown, alertSent]);

  const sendAlert = async () => {
    const location = await locationService.getCurrentLocation();
    mockSocket.sendPanicAlert(location);
    setAlertSent(true);

    setTimeout(() => {
      Alert.alert(
        'Emergency Alert Sent',
        'Emergency services have been notified and are on their way. Stay calm and safe.',
        [
          {
            text: 'OK',
            onPress: () => navigation.navigate('Home'),
          },
        ]
      );
    }, 1000);
  };

  const handleCancel = () => {
    Alert.alert(
      'Cancel Alert?',
      'Are you sure you want to cancel the emergency alert?',
      [
        {
          text: 'No, Continue',
          style: 'cancel',
        },
        {
          text: 'Yes, Cancel',
          onPress: () => navigation.goBack(),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Animated.View
          style={[
            styles.alertCircle,
            {
              transform: [{ scale: pulseAnim }],
            },
          ]}
        >
          <Text style={styles.alertIcon}>🚨</Text>
        </Animated.View>

        {!alertSent ? (
          <>
            <Text style={styles.title}>Emergency Alert Triggered</Text>
            <Text style={styles.subtitle}>
              Sending alert to emergency services in
            </Text>
            <Text style={styles.countdown}>{countdown}</Text>
            <Text style={styles.description}>
              Your location and emergency contacts are being notified
            </Text>
          </>
        ) : (
          <>
            <Text style={styles.title}>Alert Sent Successfully</Text>
            <Text style={styles.subtitle}>
              Help is on the way
            </Text>
            <View style={styles.statusContainer}>
              <Text style={styles.statusItem}>✅ Emergency services notified</Text>
              <Text style={styles.statusItem}>✅ Location shared</Text>
              <Text style={styles.statusItem}>✅ Emergency contacts alerted</Text>
            </View>
          </>
        )}

        <View style={styles.buttonContainer}>
          {!alertSent && (
            <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
              <Text style={styles.cancelButtonText}>Cancel Alert</Text>
            </TouchableOpacity>
          )}
          
          <TouchableOpacity
            style={styles.emergencyButton}
            onPress={() => Alert.alert('Emergency', 'Calling 112...')}
          >
            <Text style={styles.emergencyButtonText}>
              📞 Call Emergency (112)
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>What to do:</Text>
          <Text style={styles.infoText}>• Stay calm and in a safe location</Text>
          <Text style={styles.infoText}>• Keep your phone with you</Text>
          <Text style={styles.infoText}>• Wait for emergency services</Text>
          <Text style={styles.infoText}>• Follow their instructions</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fef2f2',
  },
  content: {
    flex: 1,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  alertCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#ef4444',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
    shadowColor: '#ef4444',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  alertIcon: {
    fontSize: 64,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1e293b',
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: '#64748b',
    textAlign: 'center',
    marginBottom: 24,
  },
  countdown: {
    fontSize: 72,
    fontWeight: 'bold',
    color: '#ef4444',
    marginBottom: 24,
  },
  description: {
    fontSize: 14,
    color: '#475569',
    textAlign: 'center',
    marginBottom: 32,
  },
  statusContainer: {
    marginTop: 24,
    marginBottom: 32,
  },
  statusItem: {
    fontSize: 16,
    color: '#22c55e',
    marginBottom: 12,
    textAlign: 'center',
  },
  buttonContainer: {
    width: '100%',
    gap: 12,
  },
  cancelButton: {
    backgroundColor: '#64748b',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  emergencyButton: {
    backgroundColor: '#ef4444',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
  },
  emergencyButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  infoBox: {
    marginTop: 32,
    backgroundColor: '#fee2e2',
    padding: 20,
    borderRadius: 12,
    width: '100%',
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 12,
  },
  infoText: {
    fontSize: 14,
    color: '#475569',
    marginBottom: 8,
  },
});
