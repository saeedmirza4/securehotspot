/**
 * TypeScript definitions for NativeHotspot module
 * This defines the interface for native tethering/hotspot control
 * 
 * Platform support:
 * - Android: Requires native Java/Kotlin implementation
 * - iOS: Limited support (iOS does not provide API for hotspot control)
 */

export interface HotspotInfo {
  ssid: string;
  password?: string;
  isActive?: boolean;
}

export interface NativeHotspotModule {
  /**
   * Get current hotspot configuration
   * @returns Hotspot info or null if unavailable
   */
  getHotspotInfo(): Promise<HotspotInfo | null>;

  /**
   * Set the hotspot password programmatically
   * @param password - New password
   * @returns true if successful, false otherwise
   */
  setHotspotPassword(password: string): Promise<boolean>;

  /**
   * Set the hotspot SSID programmatically
   * @param ssid - New SSID
   * @returns true if successful, false otherwise
   */
  setHotspotSSID(ssid: string): Promise<boolean>;

  /**
   * Start WiFi tethering/hotspot
   * @returns true if successful, false otherwise
   */
  startTethering(): Promise<boolean>;

  /**
   * Stop WiFi tethering/hotspot
   * @returns true if successful, false otherwise
   */
  stopTethering(): Promise<boolean>;

  /**
   * Check if programmatic hotspot control is available on this device
   * @returns true if native hotspot control is available
   */
  isHotspotControlAvailable(): Promise<boolean>;

  /**
   * Disconnect a specific device by MAC address (if supported)
   * @param mac - MAC address of device to disconnect
   * @returns true if successful, false otherwise
   */
  disconnectDevice(mac: string): Promise<boolean>;

  /**
   * Get list of connected devices (if supported)
   * @returns Array of connected device info
   */
  getConnectedDevices(): Promise<Array<{ mac: string; ip?: string; name?: string }>>;
}

/**
 * Native module declaration
 * This will be implemented in native code (Android Java/Kotlin)
 */
declare module 'react-native' {
  interface NativeModulesStatic {
    NativeHotspot?: NativeHotspotModule;
  }
}
