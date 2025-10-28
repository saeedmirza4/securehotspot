/**
 * Mock implementation of NativeHotspot module
 * Used for development, testing, and demo when MockMode is enabled
 * Simulates native hotspot control behavior with delays and realistic responses
 */

import { NativeHotspotModule, HotspotInfo } from './NativeHotspot.d';

// Simulated state
let mockHotspotState = {
  ssid: 'SecureHotspot_Demo',
  password: 'DemoPassword123!',
  isActive: false,
  connectedDevices: [] as Array<{ mac: string; ip?: string; name?: string }>,
};

/**
 * Simulate async operation delay
 */
const delay = (ms: number = 500): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Generate random MAC address for mock devices
 */
const generateMockMac = (): string => {
  const hex = '0123456789ABCDEF';
  let mac = '';
  for (let i = 0; i < 6; i++) {
    if (i > 0) mac += ':';
    mac += hex[Math.floor(Math.random() * 16)];
    mac += hex[Math.floor(Math.random() * 16)];
  }
  return mac;
};

/**
 * Mock Native Hotspot Module
 * Provides simulated hotspot control for development and testing
 */
const NativeHotspotMock: NativeHotspotModule = {
  async getHotspotInfo(): Promise<HotspotInfo | null> {
    await delay(300);
    console.log('[MockHotspot] Getting hotspot info:', mockHotspotState);
    return {
      ssid: mockHotspotState.ssid,
      password: mockHotspotState.password,
      isActive: mockHotspotState.isActive,
    };
  },

  async setHotspotPassword(password: string): Promise<boolean> {
    await delay(500);
    console.log('[MockHotspot] Setting password to:', password);
    
    if (!password || password.length < 8) {
      console.warn('[MockHotspot] Password too short, rejecting');
      return false;
    }

    mockHotspotState.password = password;
    console.log('[MockHotspot] Password set successfully');
    return true;
  },

  async setHotspotSSID(ssid: string): Promise<boolean> {
    await delay(500);
    console.log('[MockHotspot] Setting SSID to:', ssid);
    
    if (!ssid || ssid.length > 32) {
      console.warn('[MockHotspot] Invalid SSID, rejecting');
      return false;
    }

    mockHotspotState.ssid = ssid;
    console.log('[MockHotspot] SSID set successfully');
    return true;
  },

  async startTethering(): Promise<boolean> {
    await delay(800);
    console.log('[MockHotspot] Starting tethering...');
    
    if (mockHotspotState.isActive) {
      console.log('[MockHotspot] Already active');
      return true;
    }

    mockHotspotState.isActive = true;
    
    // Simulate a device connecting after a delay
    setTimeout(() => {
      const mockDevice = {
        mac: generateMockMac(),
        ip: '192.168.43.2',
        name: 'MockDevice-1',
      };
      mockHotspotState.connectedDevices.push(mockDevice);
      console.log('[MockHotspot] Mock device connected:', mockDevice);
    }, 2000);

    console.log('[MockHotspot] Tethering started');
    return true;
  },

  async stopTethering(): Promise<boolean> {
    await delay(600);
    console.log('[MockHotspot] Stopping tethering...');
    
    if (!mockHotspotState.isActive) {
      console.log('[MockHotspot] Already inactive');
      return true;
    }

    mockHotspotState.isActive = false;
    mockHotspotState.connectedDevices = [];
    console.log('[MockHotspot] Tethering stopped');
    return true;
  },

  async isHotspotControlAvailable(): Promise<boolean> {
    await delay(100);
    console.log('[MockHotspot] Mock mode: hotspot control is "available"');
    // In mock mode, always return true to demonstrate full functionality
    return true;
  },

  async disconnectDevice(mac: string): Promise<boolean> {
    await delay(400);
    console.log('[MockHotspot] Disconnecting device:', mac);
    
    const index = mockHotspotState.connectedDevices.findIndex(
      (device) => device.mac === mac
    );
    
    if (index === -1) {
      console.warn('[MockHotspot] Device not found');
      return false;
    }

    mockHotspotState.connectedDevices.splice(index, 1);
    console.log('[MockHotspot] Device disconnected');
    return true;
  },

  async getConnectedDevices(): Promise<
    Array<{ mac: string; ip?: string; name?: string }>
  > {
    await delay(200);
    console.log('[MockHotspot] Getting connected devices:', mockHotspotState.connectedDevices);
    return [...mockHotspotState.connectedDevices];
  },
};

/**
 * Reset mock state (useful for testing)
 */
export const resetMockState = (): void => {
  mockHotspotState = {
    ssid: 'SecureHotspot_Demo',
    password: 'DemoPassword123!',
    isActive: false,
    connectedDevices: [],
  };
  console.log('[MockHotspot] State reset');
};

export default NativeHotspotMock;
