import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';

type SafetyScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Safety'>;
};

const safetyTips = [
  {
    icon: '📱',
    title: 'Stay Connected',
    description: 'Keep your phone charged and share your location with trusted contacts.',
  },
  {
    icon: '🗺️',
    title: 'Know Your Location',
    description: 'Always be aware of your surroundings and know the address where you are.',
  },
  {
    icon: '👥',
    title: 'Travel in Groups',
    description: 'When possible, explore with others especially during evening hours.',
  },
  {
    icon: '🏨',
    title: 'Secure Accommodation',
    description: 'Book verified hotels and share your accommodation details with family.',
  },
  {
    icon: '💰',
    title: 'Keep Valuables Safe',
    description: "Don't carry large amounts of cash. Use hotel safes for important documents.",
  },
  {
    icon: '🚕',
    title: 'Use Licensed Transport',
    description: 'Always use registered taxis or ride-sharing apps for transportation.',
  },
];

const emergencyContacts = [
  { name: 'Police', number: '100' },
  { name: 'Ambulance', number: '108' },
  { name: 'Fire Service', number: '101' },
  { name: 'Emergency', number: '112' },
];

export default function SafetyScreen({ navigation }: SafetyScreenProps) {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.headerCard}>
          <Text style={styles.headerTitle}>Safety Tips</Text>
          <Text style={styles.headerSubtitle}>
            Follow these guidelines to stay safe during your travels
          </Text>
        </View>

        <View style={styles.tipsContainer}>
          {safetyTips.map((tip, index) => (
            <View key={index} style={styles.tipCard}>
              <Text style={styles.tipIcon}>{tip.icon}</Text>
              <View style={styles.tipContent}>
                <Text style={styles.tipTitle}>{tip.title}</Text>
                <Text style={styles.tipDescription}>{tip.description}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.emergencyCard}>
          <Text style={styles.emergencyTitle}>Emergency Contacts</Text>
          <Text style={styles.emergencySubtitle}>
            Save these numbers for quick access
          </Text>
          <View style={styles.contactsContainer}>
            {emergencyContacts.map((contact, index) => (
              <View key={index} style={styles.contactItem}>
                <Text style={styles.contactName}>{contact.name}</Text>
                <Text style={styles.contactNumber}>{contact.number}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.alertCard}>
          <Text style={styles.alertTitle}>⚠️ When to Use SOS</Text>
          <Text style={styles.alertText}>
            Use the panic button only in genuine emergencies:
          </Text>
          <Text style={styles.alertBullet}>• Immediate physical danger</Text>
          <Text style={styles.alertBullet}>• Medical emergency</Text>
          <Text style={styles.alertBullet}>• Threat to personal safety</Text>
          <Text style={styles.alertBullet}>• Lost in unfamiliar area</Text>
        </View>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>Back to Home</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  content: {
    padding: 20,
  },
  headerCard: {
    backgroundColor: '#3b82f6',
    padding: 24,
    borderRadius: 16,
    marginBottom: 24,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#dbeafe',
  },
  tipsContainer: {
    marginBottom: 24,
  },
  tipCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  tipIcon: {
    fontSize: 32,
    marginRight: 16,
  },
  tipContent: {
    flex: 1,
  },
  tipTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 4,
  },
  tipDescription: {
    fontSize: 14,
    color: '#64748b',
    lineHeight: 20,
  },
  emergencyCard: {
    backgroundColor: '#fef2f2',
    padding: 20,
    borderRadius: 12,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#fee2e2',
  },
  emergencyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ef4444',
    marginBottom: 4,
  },
  emergencySubtitle: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 16,
  },
  contactsContainer: {
    gap: 12,
  },
  contactItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 8,
  },
  contactName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
  },
  contactNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ef4444',
  },
  alertCard: {
    backgroundColor: '#fef3c7',
    padding: 20,
    borderRadius: 12,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#fde68a',
  },
  alertTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 12,
  },
  alertText: {
    fontSize: 14,
    color: '#475569',
    marginBottom: 12,
  },
  alertBullet: {
    fontSize: 14,
    color: '#475569',
    marginBottom: 6,
  },
  backButton: {
    backgroundColor: '#3b82f6',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 32,
  },
  backButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});
