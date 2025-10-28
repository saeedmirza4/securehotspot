package com.securehotspot.app;

import android.content.Context;
import android.net.wifi.WifiConfiguration;
import android.net.wifi.WifiManager;
import android.os.Build;
import android.provider.Settings;

import com.facebook.react.bridge.Arguments;
import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.WritableArray;
import com.facebook.react.bridge.WritableMap;

import java.lang.reflect.Method;
import java.net.NetworkInterface;
import java.util.Collections;
import java.util.List;

public class HotspotModule extends ReactContextBaseJavaModule {
    private static final String MODULE_NAME = "NativeHotspot";
    private final ReactApplicationContext reactContext;

    public HotspotModule(ReactApplicationContext reactContext) {
        super(reactContext);
        this.reactContext = reactContext;
    }

    @Override
    public String getName() {
        return MODULE_NAME;
    }

    @ReactMethod
    public void isAvailable(Promise promise) {
        try {
            WifiManager wifiManager = (WifiManager) reactContext.getSystemService(Context.WIFI_SERVICE);
            boolean available = wifiManager != null;
            promise.resolve(available);
        } catch (Exception e) {
            promise.resolve(false);
        }
    }

    @ReactMethod
    public void getHotspotInfo(Promise promise) {
        try {
            WifiManager wifiManager = (WifiManager) reactContext.getSystemService(Context.WIFI_SERVICE);
            
            WritableMap info = Arguments.createMap();
            
            // Get hotspot state
            boolean isActive = isHotspotEnabled(wifiManager);
            info.putBoolean("isActive", isActive);
            
            // Get SSID and password using reflection
            Method getWifiApConfiguration = wifiManager.getClass().getMethod("getWifiApConfiguration");
            WifiConfiguration wifiConfig = (WifiConfiguration) getWifiApConfiguration.invoke(wifiManager);
            
            if (wifiConfig != null) {
                info.putString("ssid", wifiConfig.SSID);
                info.putString("password", wifiConfig.preSharedKey);
            } else {
                info.putString("ssid", "");
                info.putString("password", "");
            }
            
            // Get connected devices
            WritableArray devices = getConnectedDevices();
            info.putArray("connectedDevices", devices);
            
            promise.resolve(info);
        } catch (Exception e) {
            promise.reject("ERROR", "Failed to get hotspot info: " + e.getMessage());
        }
    }

    @ReactMethod
    public void setHotspotEnabled(boolean enabled, Promise promise) {
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                // Android 8.0+ requires users to enable hotspot manually
                promise.reject("NOT_SUPPORTED", "On Android 8.0+, users must enable hotspot manually in Settings");
                return;
            }

            WifiManager wifiManager = (WifiManager) reactContext.getSystemService(Context.WIFI_SERVICE);
            
            // Disable WiFi if enabling hotspot
            if (enabled && wifiManager.isWifiEnabled()) {
                wifiManager.setWifiEnabled(false);
            }
            
            Method setWifiApEnabled = wifiManager.getClass().getMethod(
                "setWifiApEnabled", 
                WifiConfiguration.class, 
                boolean.class
            );
            
            boolean success = (Boolean) setWifiApEnabled.invoke(wifiManager, null, enabled);
            
            if (success) {
                promise.resolve(enabled);
            } else {
                promise.reject("ERROR", "Failed to " + (enabled ? "enable" : "disable") + " hotspot");
            }
        } catch (Exception e) {
            promise.reject("ERROR", "Failed to toggle hotspot: " + e.getMessage());
        }
    }

    @ReactMethod
    public void setHotspotPassword(String password, Promise promise) {
        try {
            WifiManager wifiManager = (WifiManager) reactContext.getSystemService(Context.WIFI_SERVICE);
            
            // Get current configuration
            Method getWifiApConfiguration = wifiManager.getClass().getMethod("getWifiApConfiguration");
            WifiConfiguration wifiConfig = (WifiConfiguration) getWifiApConfiguration.invoke(wifiManager);
            
            if (wifiConfig == null) {
                wifiConfig = new WifiConfiguration();
                wifiConfig.SSID = "SecureHotspot";
            }
            
            // Update password
            wifiConfig.preSharedKey = password;
            wifiConfig.allowedKeyManagement.set(WifiConfiguration.KeyMgmt.WPA2_PSK);
            
            // Set new configuration
            Method setWifiApConfiguration = wifiManager.getClass().getMethod(
                "setWifiApConfiguration", 
                WifiConfiguration.class
            );
            boolean success = (Boolean) setWifiApConfiguration.invoke(wifiManager, wifiConfig);
            
            if (success) {
                promise.resolve(true);
            } else {
                promise.reject("ERROR", "Failed to set password");
            }
        } catch (Exception e) {
            promise.reject("ERROR", "Failed to set hotspot password: " + e.getMessage());
        }
    }

    @ReactMethod
    public void openHotspotSettings(Promise promise) {
        try {
            android.content.Intent intent = new android.content.Intent(Settings.ACTION_WIRELESS_SETTINGS);
            intent.setFlags(android.content.Intent.FLAG_ACTIVITY_NEW_TASK);
            reactContext.startActivity(intent);
            promise.resolve(true);
        } catch (Exception e) {
            promise.reject("ERROR", "Failed to open settings: " + e.getMessage());
        }
    }

    private boolean isHotspotEnabled(WifiManager wifiManager) {
        try {
            Method getWifiApState = wifiManager.getClass().getMethod("getWifiApState");
            int state = (Integer) getWifiApState.invoke(wifiManager);
            // WIFI_AP_STATE_ENABLED = 13
            return state == 13;
        } catch (Exception e) {
            return false;
        }
    }

    private WritableArray getConnectedDevices() {
        WritableArray devices = Arguments.createArray();
        
        try {
            // Get ARP table to find connected devices
            List<NetworkInterface> interfaces = Collections.list(NetworkInterface.getNetworkInterfaces());
            
            for (NetworkInterface netInterface : interfaces) {
                if (netInterface.getName().startsWith("ap") || netInterface.getName().startsWith("wlan")) {
                    // Read /proc/net/arp for connected devices
                    java.io.BufferedReader br = new java.io.BufferedReader(
                        new java.io.FileReader("/proc/net/arp")
                    );
                    
                    String line;
                    br.readLine(); // Skip header
                    
                    while ((line = br.readLine()) != null) {
                        String[] parts = line.split("\\s+");
                        if (parts.length >= 6) {
                            String ip = parts[0];
                            String mac = parts[3];
                            
                            // Filter out invalid entries
                            if (!mac.equals("00:00:00:00:00:00") && !ip.equals("0.0.0.0")) {
                                WritableMap device = Arguments.createMap();
                                device.putString("ip", ip);
                                device.putString("mac", mac);
                                device.putString("name", "Device");
                                device.putDouble("connectedAt", System.currentTimeMillis());
                                devices.pushMap(device);
                            }
                        }
                    }
                    br.close();
                    break;
                }
            }
        } catch (Exception e) {
            // Return empty array on error
        }
        
        return devices;
    }
}
