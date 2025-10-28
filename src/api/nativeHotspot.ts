/**
 * Native Hotspot API wrapper
 * Provides unified interface for hotspot control with automatic Mock/Native switching
 * 
 * HOW TO IMPLEMENT NATIVE MODULE (Android):
 * 
 * 1. Create Android native module file:
 *    android/app/src/main/java/com/securehotspot/NativeHotspotModule.java
 * 
 * 2. Add required permissions to AndroidManifest.xml:
 *    <uses-permission android:name="android.permission.ACCESS_WIFI_STATE" />
 *    <uses-permission android:name="android.permission.CHANGE_WIFI_STATE" />
 *    <uses-permission android:name="android.permission.WRITE_SETTINGS" />
 *    <uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
 *    
 *    For Android 11+ tethering control:
 *    <uses-permission android:name="android.permission.NETWORK_SETTINGS"
 *                     tools:ignore="ProtectedPermissions" />
 * 
 * 3. Implement methods using WifiManager and ConnectivityManager:
 *    - Use WifiManager.setWifiApEnabled() for older Android versions
 *    - For Android 11+, use TetheringManager.startTethering()
 *    - Access point configuration: WifiConfiguration
 * 
 * 4. Register module in MainApplication.java:
 *    @Override
 *    protected List<ReactPackage> getPackages() {
 *      return Arrays.<ReactPackage>asList(
 *        new MainReactPackage(),
 *        new NativeHotspotPackage()
 *      );
 *    }
 * 
 * IMPORTANT: Native hotspot control requires system-level permissions
 * that are typically only available to system apps or apps signed with
 * platform keys on Android 11+. For production, provide fallback to
 * manual configuration via Settings intent.
 * 
 * iOS NOTE: iOS does not provide public API for hotspot control.
 * iOS implementation should always return false for isHotspotControlAvailable()
 * and provide manual configuration flow.
 */

import { Platform, Linking, NativeModules } from 'react-native';
import { NativeHotspotModule, HotspotInfo } from '../native/NativeHotspot.d';
import NativeHotspotMock from '../native/NativeHotspotMock';
import Constants from 'expo-constants';

/**
 * Get the appropriate hotspot module (native or mock)
 * For Expo Go, always use mock since native modules aren't available
 */
const getHotspotModule = (useMock: boolean): NativeHotspotModule => {
  // Check if running in Expo Go
  const isExpoGo = Constants.appOwnership === 'expo';
  
  if (isExpoGo || useMock) {
    console.log('[NativeHotspot] Using mock implementation (Expo Go or mock mode enabled)');
    return NativeHotspotMock;
  }
  
  // Try to use native module
  const { NativeHotspot } = NativeModules;
  if (NativeHotspot) {
    console.log('[NativeHotspot] Using native implementation');
    return NativeHotspot as NativeHotspotModule;
  }
  
  console.log('[NativeHotspot] Native module not found, falling back to mock');
  return NativeHotspotMock;
};

/**
 * Hotspot API class
 * Provides consistent interface for hotspot operations
 */
export class HotspotAPI {
  private module: NativeHotspotModule;
  private mockMode: boolean;

  constructor(mockMode: boolean = true) {
    this.mockMode = mockMode;
    this.module = getHotspotModule(mockMode);
  }

  /**
   * Update mock mode setting
   */
  setMockMode(enabled: boolean): void {
    this.mockMode = enabled;
    this.module = getHotspotModule(enabled);
  }

  /**
   * Get current hotspot information
   */
  async getHotspotInfo(): Promise<HotspotInfo | null> {
    try {
      return await this.module.getHotspotInfo();
    } catch (error) {
      console.error('[HotspotAPI] Error getting hotspot info:', error);
      return null;
    }
  }

  /**
   * Set hotspot password
   */
  async setPassword(password: string): Promise<boolean> {
    try {
      return await this.module.setHotspotPassword(password);
    } catch (error) {
      console.error('[HotspotAPI] Error setting password:', error);
      return false;
    }
  }

  /**
   * Set hotspot SSID
   */
  async setSSID(ssid: string): Promise<boolean> {
    try {
      return await this.module.setHotspotSSID(ssid);
    } catch (error) {
      console.error('[HotspotAPI] Error setting SSID:', error);
      return false;
    }
  }

  /**
   * Start hotspot/tethering
   */
  async start(): Promise<boolean> {
    try {
      return await this.module.startTethering();
    } catch (error) {
      console.error('[HotspotAPI] Error starting hotspot:', error);
      return false;
    }
  }

  /**
   * Stop hotspot/tethering
   */
  async stop(): Promise<boolean> {
    try {
      return await this.module.stopTethering();
    } catch (error) {
      console.error('[HotspotAPI] Error stopping hotspot:', error);
      return false;
    }
  }

  /**
   * Check if native hotspot control is available
   */
  async isAvailable(): Promise<boolean> {
    try {
      return await this.module.isHotspotControlAvailable();
    } catch (error) {
      console.error('[HotspotAPI] Error checking availability:', error);
      return false;
    }
  }

  /**
   * Disconnect a specific device
   */
  async disconnectDevice(mac: string): Promise<boolean> {
    try {
      return await this.module.disconnectDevice(mac);
    } catch (error) {
      console.error('[HotspotAPI] Error disconnecting device:', error);
      return false;
    }
  }

  /**
   * Get list of connected devices
   */
  async getConnectedDevices(): Promise<
    Array<{ mac: string; ip?: string; name?: string }>
  > {
    try {
      return await this.module.getConnectedDevices();
    } catch (error) {
      console.error('[HotspotAPI] Error getting connected devices:', error);
      return [];
    }
  }

  /**
   * Open system hotspot settings
   * Fallback when native control is not available
   */
  async openHotspotSettings(): Promise<boolean> {
    try {
      if (Platform.OS === 'android') {
        // Try to open tethering settings
        await Linking.openSettings();
        // Note: There's no direct deep link to hotspot settings on most Android versions
        // This opens the main settings app
        return true;
      } else if (Platform.OS === 'ios') {
        // iOS: Open Personal Hotspot settings
        const url = 'App-Prefs:root=INTERNET_TETHERING';
        const canOpen = await Linking.canOpenURL(url);
        if (canOpen) {
          await Linking.openURL(url);
          return true;
        }
        // Fallback to main settings
        await Linking.openSettings();
        return true;
      }
      return false;
    } catch (error) {
      console.error('[HotspotAPI] Error opening hotspot settings:', error);
      return false;
    }
  }
}

/**
 * Create a singleton instance (optional)
 * Most apps should create their own instance via context
 */
let defaultInstance: HotspotAPI | null = null;

export const getDefaultHotspotAPI = (mockMode: boolean = true): HotspotAPI => {
  if (!defaultInstance) {
    defaultInstance = new HotspotAPI(mockMode);
  }
  return defaultInstance;
};

export default HotspotAPI;
