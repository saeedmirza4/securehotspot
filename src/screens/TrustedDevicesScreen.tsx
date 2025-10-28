/**
 * TrustedDevicesScreen - Manage trusted devices
 */

import React, { useState } from 'react';
import { View, StyleSheet, Alert, TextInput } from 'react-native';
import { Header, Button, DeviceList } from '../components';
import { useAppContext } from '../contexts/AppContext';
import { TrustedDevice } from '../utils/types';

interface TrustedDevicesScreenProps {
  navigation: any;
}

export const TrustedDevicesScreen: React.FC<TrustedDevicesScreenProps> = ({ navigation }) => {
  const { state, addTrustedDevice, removeTrustedDevice } = useAppContext();
  const [showAddForm, setShowAddForm] = useState(false);
  const [deviceName, setDeviceName] = useState('');
  const [deviceMac, setDeviceMac] = useState('');

  const handleAddDevice = () => {
    if (!deviceName.trim()) {
      Alert.alert('Error', 'Please enter a device name');
      return;
    }

    const newDevice: TrustedDevice = {
      id: `device_${Date.now()}`,
      name: deviceName.trim(),
      mac: deviceMac.trim() || undefined,
      addedAt: Date.now(),
    };

    addTrustedDevice(newDevice);
    setDeviceName('');
    setDeviceMac('');
    setShowAddForm(false);
    
    Alert.alert('Success', `${newDevice.name} added to trusted devices`);
  };

  return (
    <View style={styles.container}>
      <Header
        title="Trusted Devices"
        onBack={() => navigation.goBack()}
        rightElement={
          <Button
            title={showAddForm ? '✕' : '+'}
            onPress={() => setShowAddForm(!showAddForm)}
            variant="secondary"
            style={styles.headerButton}
          />
        }
      />

      {showAddForm && (
        <View style={styles.addForm}>
          <TextInput
            style={styles.input}
            placeholder="Device Name *"
            value={deviceName}
            onChangeText={setDeviceName}
            accessibilityLabel="Device name"
          />
          <TextInput
            style={styles.input}
            placeholder="MAC Address (optional)"
            value={deviceMac}
            onChangeText={setDeviceMac}
            autoCapitalize="characters"
            accessibilityLabel="MAC address"
          />
          <Button
            title="Add Device"
            onPress={handleAddDevice}
            variant="primary"
          />
        </View>
      )}

      <DeviceList
        devices={state.trustedDevices}
        onRemoveDevice={removeTrustedDevice}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  headerButton: {
    padding: 4,
    minHeight: 0,
  },
  addForm: {
    backgroundColor: '#fff',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff',
    marginBottom: 12,
  },
});

export default TrustedDevicesScreen;
