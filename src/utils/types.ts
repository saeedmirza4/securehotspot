/**
 * Core type definitions for Secure Hotspot app
 */

export interface TrustedDevice {
  id: string;
  name: string;
  mac?: string;
  addedAt: number; // timestamp
}

export interface GuestSession {
  id: string;
  type: 'guest' | 'trusted';
  deviceName?: string;
  sessionStart: number; // timestamp
  sessionEnd?: number; // timestamp
  passwordUsed: string;
  ttlMinutes?: number;
  dataCap?: number; // in MB
  maxDevices?: number;
}

export interface AppSettings {
  mockMode: boolean;
  autoRotate: boolean;
  defaultTTL: number; // minutes
  defaultPasswordLength: number;
  pinEnabled: boolean;
  pin?: string;
}

export interface HotspotInfo {
  ssid: string;
  password?: string;
  isActive?: boolean;
}

export type StorageKey = 'trustedDevices' | 'sessions' | 'settings';

export interface AppState {
  trustedDevices: TrustedDevice[];
  sessions: GuestSession[];
  settings: AppSettings;
}

export type AppAction =
  | { type: 'ADD_TRUSTED_DEVICE'; payload: TrustedDevice }
  | { type: 'REMOVE_TRUSTED_DEVICE'; payload: string } // id
  | { type: 'ADD_SESSION'; payload: GuestSession }
  | { type: 'END_SESSION'; payload: string } // id
  | { type: 'UPDATE_SETTINGS'; payload: Partial<AppSettings> }
  | { type: 'LOAD_STATE'; payload: AppState };
