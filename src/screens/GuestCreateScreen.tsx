/**
 * GuestCreateScreen - Create a new guest session with QR code
 */

import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, Alert } from 'react-native';
import { Header, Button, QRShare } from '../components';
import { useHotspotManager } from '../hooks/useHotspotManager';
import { useAppContext } from '../contexts/AppContext';

interface GuestCreateScreenProps {
  navigation: any;
}

export const GuestCreateScreen: React.FC<GuestCreateScreenProps> = ({ navigation }) => {
  const { state } = useAppContext();
  const { createGuestSession, isControlAvailable, isLoading, hotspotInfo } = useHotspotManager();
  
  const [ttl, setTTL] = useState(state.settings.defaultTTL.toString());
  const [generatedPassword, setGeneratedPassword] = useState<string | null>(null);
  const [qrString, setQRString] = useState<string | null>(null);
  const [sessionId, setSessionId] = useState<string | null>(null);

  const handleGenerate = async () => {
    const ttlMinutes = parseInt(ttl, 10);
    
    if (isNaN(ttlMinutes) || ttlMinutes < 0) {
      Alert.alert('Invalid TTL', 'Please enter a valid number of minutes');
      return;
    }

    const result = await createGuestSession(ttlMinutes);
    
    if (result.success && result.password && result.qrString) {
      setGeneratedPassword(result.password);
      setQRString(result.qrString);
      setSessionId(result.sessionId || null);
      
      if (!isControlAvailable) {
        Alert.alert(
          'Manual Configuration Required',
          'Automatic hotspot control is not available. Please:\n\n' +
          '1. Open your hotspot settings\n' +
          '2. Change the password to the one shown below\n' +
          '3. Share the QR code with your guest',
          [{ text: 'OK' }]
        );
      }
    } else {
      Alert.alert('Error', 'Failed to create guest session');
    }
  };

  const handleDone = () => {
    navigation.goBack();
  };

  const handleReset = () => {
    setGeneratedPassword(null);
    setQRString(null);
    setSessionId(null);
  };

  return (
    <View style={styles.container}>
      <Header title="Create Guest Session" onBack={() => navigation.goBack()} />
      
      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {!generatedPassword ? (
          // Configuration form
          <View>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Session Configuration</Text>
              
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Network:</Text>
                <Text style={styles.infoValue}>
                  {hotspotInfo?.ssid || 'Loading...'}
                </Text>
              </View>
              
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Session Duration (minutes)</Text>
                <TextInput
                  style={styles.input}
                  value={ttl}
                  onChangeText={setTTL}
                  keyboardType="numeric"
                  placeholder="60"
                  accessibilityLabel="Session duration in minutes"
                />
                <Text style={styles.inputHint}>
                  0 = unlimited (manual end required)
                </Text>
              </View>

              <View style={styles.infoBox}>
                <Text style={styles.infoBoxTitle}>ℹ️ How it works</Text>
                <Text style={styles.infoBoxText}>
                  • A secure random password will be generated
                </Text>
                {isControlAvailable ? (
                  <Text style={styles.infoBoxText}>
                    • Hotspot password will be updated automatically
                  </Text>
                ) : (
                  <Text style={styles.infoBoxText}>
                    • You'll need to manually set the hotspot password
                  </Text>
                )}
                <Text style={styles.infoBoxText}>
                  • Guest can scan QR code to connect
                </Text>
                {state.settings.autoRotate && (
                  <Text style={styles.infoBoxText}>
                    • Password will rotate automatically after session ends
                  </Text>
                )}
              </View>
            </View>

            <Button
              title="Generate Guest Session"
              onPress={handleGenerate}
              variant="primary"
              loading={isLoading}
              style={styles.button}
            />
          </View>
        ) : (
          // QR code and sharing
          <View>
            <View style={styles.successCard}>
              <Text style={styles.successIcon}>✓</Text>
              <Text style={styles.successTitle}>Session Created</Text>
              <Text style={styles.successText}>
                {isControlAvailable
                  ? 'Hotspot password has been updated'
                  : 'Please update hotspot password manually'}
              </Text>
            </View>

            <QRShare
              ssid={hotspotInfo?.ssid || 'SecureHotspot'}
              password={generatedPassword}
              qrString={qrString!}
            />

            <View style={styles.buttonContainer}>
              <Button
                title="Create Another"
                onPress={handleReset}
                variant="secondary"
                style={styles.halfButton}
              />
              <Button
                title="Done"
                onPress={handleDone}
                variant="primary"
                style={styles.halfButton}
              />
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    marginBottom: 16,
  },
  infoLabel: {
    fontSize: 14,
    color: '#666',
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#000',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  inputHint: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  infoBox: {
    backgroundColor: '#F0F8FF',
    borderRadius: 8,
    padding: 12,
    marginTop: 8,
  },
  infoBoxTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#007AFF',
    marginBottom: 8,
  },
  infoBoxText: {
    fontSize: 13,
    color: '#007AFF',
    marginBottom: 4,
  },
  button: {
    marginTop: 8,
  },
  successCard: {
    backgroundColor: '#D4EDDA',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    marginBottom: 16,
  },
  successIcon: {
    fontSize: 48,
    marginBottom: 8,
  },
  successTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#155724',
    marginBottom: 4,
  },
  successText: {
    fontSize: 14,
    color: '#155724',
    textAlign: 'center',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
  },
  halfButton: {
    flex: 1,
  },
});

export default GuestCreateScreen;
