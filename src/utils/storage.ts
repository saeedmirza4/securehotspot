/**
 * Local storage wrapper using AsyncStorage
 * Provides typed storage helpers with JSON serialization
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import { StorageKey, TrustedDevice, GuestSession, AppSettings } from './types';

/**
 * Get a JSON item from storage
 */
export const getItemJSON = async <T>(key: StorageKey): Promise<T | null> => {
  try {
    const item = await AsyncStorage.getItem(key);
    if (item === null) {
      return null;
    }
    return JSON.parse(item) as T;
  } catch (error) {
    console.error(`Error getting item ${key}:`, error);
    return null;
  }
};

/**
 * Set a JSON item in storage
 */
export const setItemJSON = async <T>(
  key: StorageKey,
  value: T
): Promise<void> => {
  try {
    const jsonValue = JSON.stringify(value);
    await AsyncStorage.setItem(key, jsonValue);
  } catch (error) {
    console.error(`Error setting item ${key}:`, error);
    throw error;
  }
};

/**
 * Remove an item from storage
 */
export const removeItem = async (key: StorageKey): Promise<void> => {
  try {
    await AsyncStorage.removeItem(key);
  } catch (error) {
    console.error(`Error removing item ${key}:`, error);
    throw error;
  }
};

/**
 * Clear all storage
 */
export const clearAllStorage = async (): Promise<void> => {
  try {
    const keys = await AsyncStorage.getAllKeys();
    await Promise.all(keys.map((key) => AsyncStorage.removeItem(key)));
  } catch (error) {
    console.error('Error clearing storage:', error);
    throw error;
  }
};

/**
 * Load trusted devices from storage
 */
export const loadTrustedDevices = async (): Promise<TrustedDevice[]> => {
  const devices = await getItemJSON<TrustedDevice[]>('trustedDevices');
  return devices || [];
};

/**
 * Save trusted devices to storage
 */
export const saveTrustedDevices = async (
  devices: TrustedDevice[]
): Promise<void> => {
  await setItemJSON('trustedDevices', devices);
};

/**
 * Load sessions from storage
 */
export const loadSessions = async (): Promise<GuestSession[]> => {
  const sessions = await getItemJSON<GuestSession[]>('sessions');
  return sessions || [];
};

/**
 * Save sessions to storage
 */
export const saveSessions = async (sessions: GuestSession[]): Promise<void> => {
  await setItemJSON('sessions', sessions);
};

/**
 * Load app settings from storage
 */
export const loadSettings = async (): Promise<AppSettings> => {
  const settings = await getItemJSON<AppSettings>('settings');
  return (
    settings || {
      mockMode: true, // Default to mock mode for development
      autoRotate: true,
      defaultTTL: 60, // 1 hour
      defaultPasswordLength: 12,
      pinEnabled: false,
    }
  );
};

/**
 * Save app settings to storage
 */
export const saveSettings = async (settings: AppSettings): Promise<void> => {
  await setItemJSON('settings', settings);
};

/**
 * Simple encryption stub for password storage (when PIN is enabled)
 * TODO: Implement proper encryption using crypto library
 * TODO: For React Native, use react-native-quick-crypto or similar
 */
export const encryptString = (value: string, pin: string): string => {
  // Simple XOR cipher for prototype - replace with proper encryption
  console.warn('Using simple XOR encryption - replace with proper crypto');
  let encrypted = '';
  for (let i = 0; i < value.length; i++) {
    encrypted += String.fromCharCode(
      value.charCodeAt(i) ^ pin.charCodeAt(i % pin.length)
    );
  }
  // Convert to hex for React Native compatibility (btoa not available)
  return encrypted.split('').map(c => c.charCodeAt(0).toString(16).padStart(2, '0')).join('');
};

/**
 * Simple decryption stub
 */
export const decryptString = (encrypted: string, pin: string): string => {
  // Convert from hex
  const decoded = encrypted.match(/.{2}/g)?.map(hex => String.fromCharCode(parseInt(hex, 16))).join('') || '';
  let decrypted = '';
  for (let i = 0; i < decoded.length; i++) {
    decrypted += String.fromCharCode(
      decoded.charCodeAt(i) ^ pin.charCodeAt(i % pin.length)
    );
  }
  return decrypted;
};
