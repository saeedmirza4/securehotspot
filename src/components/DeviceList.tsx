/**
 * DeviceList component
 * Display list of trusted devices with remove action
 */

import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { TrustedDevice } from '../utils/types';

interface DeviceListProps {
  devices: TrustedDevice[];
  onRemoveDevice: (id: string) => void;
  emptyMessage?: string;
}

export const DeviceList: React.FC<DeviceListProps> = ({
  devices,
  onRemoveDevice,
  emptyMessage = 'No trusted devices',
}) => {
  const handleRemove = (device: TrustedDevice) => {
    Alert.alert(
      'Remove Device',
      `Remove "${device.name}" from trusted devices?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: () => onRemoveDevice(device.id),
        },
      ]
    );
  };

  const renderDevice = ({ item }: { item: TrustedDevice }) => {
    const addedDate = new Date(item.addedAt).toLocaleDateString();
    
    return (
      <View style={styles.deviceItem}>
        <View style={styles.deviceInfo}>
          <Text style={styles.deviceName}>{item.name}</Text>
          <View style={styles.deviceDetails}>
            {item.mac && <Text style={styles.deviceMac}>MAC: {item.mac}</Text>}
            <Text style={styles.deviceDate}>Added: {addedDate}</Text>
          </View>
        </View>
        
        <TouchableOpacity
          style={styles.removeButton}
          onPress={() => handleRemove(item)}
          accessibilityLabel={`Remove ${item.name}`}
          accessibilityRole="button"
        >
          <Text style={styles.removeIcon}>🗑️</Text>
        </TouchableOpacity>
      </View>
    );
  };

  if (devices.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>{emptyMessage}</Text>
        <Text style={styles.emptySubtext}>
          Add devices via QR code pairing
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      data={devices}
      renderItem={renderDevice}
      keyExtractor={(item) => item.id}
      style={styles.list}
      contentContainerStyle={styles.listContent}
    />
  );
};

const styles = StyleSheet.create({
  list: {
    flex: 1,
  },
  listContent: {
    paddingVertical: 8,
  },
  deviceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  deviceInfo: {
    flex: 1,
  },
  deviceName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 4,
  },
  deviceDetails: {
    gap: 4,
  },
  deviceMac: {
    fontSize: 12,
    color: '#666',
  },
  deviceDate: {
    fontSize: 12,
    color: '#999',
  },
  removeButton: {
    padding: 8,
    marginLeft: 12,
  },
  removeIcon: {
    fontSize: 20,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#999',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
});

export default DeviceList;
