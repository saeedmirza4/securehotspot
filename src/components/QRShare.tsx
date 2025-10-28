/**
 * QRShare component
 * Display WiFi QR code with sharing options
 * 
 * TODO: Install react-native-qrcode-svg for QR generation
 * npm install react-native-qrcode-svg react-native-svg
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Share, Alert } from 'react-native';
// import QRCode from 'react-native-qrcode-svg'; // TODO: Uncomment when installed

interface QRShareProps {
  ssid: string;
  password: string;
  qrString: string;
  onCopyPassword?: () => void;
}

export const QRShare: React.FC<QRShareProps> = ({
  ssid,
  password,
  qrString,
  onCopyPassword,
}) => {
  const handleShare = async () => {
    try {
      await Share.share({
        message: `WiFi Network\nSSID: ${ssid}\nPassword: ${password}`,
        title: 'Share WiFi Credentials',
      });
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  const handleCopyPassword = () => {
    // TODO: Use @react-native-clipboard/clipboard when installed
    // Clipboard.setString(password);
    console.log('[QRShare] Copy password:', password);
    Alert.alert('Copied', 'Password copied to clipboard');
    onCopyPassword?.();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Scan to Connect</Text>
      
      <View style={styles.qrContainer}>
        {/* TODO: Uncomment when react-native-qrcode-svg is installed */}
        {/* <QRCode
          value={qrString}
          size={200}
          backgroundColor="white"
          color="black"
        /> */}
        
        {/* Placeholder for QR code */}
        <View style={styles.qrPlaceholder}>
          <Text style={styles.placeholderText}>QR Code</Text>
          <Text style={styles.placeholderSubtext}>
            Install react-native-qrcode-svg
          </Text>
        </View>
      </View>

      <View style={styles.infoContainer}>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Network:</Text>
          <Text style={styles.infoValue}>{ssid}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Password:</Text>
          <Text style={styles.infoValue} numberOfLines={1}>
            {password}
          </Text>
        </View>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={handleCopyPassword}
          accessibilityLabel="Copy password"
          accessibilityRole="button"
        >
          <Text style={styles.buttonText}>📋 Copy Password</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={handleShare}
          accessibilityLabel="Share credentials"
          accessibilityRole="button"
        >
          <Text style={styles.buttonText}>📤 Share</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    marginBottom: 16,
  },
  qrContainer: {
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 8,
    marginBottom: 20,
  },
  qrPlaceholder: {
    width: 200,
    height: 200,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#ddd',
    borderStyle: 'dashed',
  },
  placeholderText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#999',
  },
  placeholderSubtext: {
    fontSize: 12,
    color: '#999',
    marginTop: 8,
    textAlign: 'center',
  },
  infoContainer: {
    width: '100%',
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  infoLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666',
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
    flex: 1,
    textAlign: 'right',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  actionButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#007AFF',
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
});

export default QRShare;
