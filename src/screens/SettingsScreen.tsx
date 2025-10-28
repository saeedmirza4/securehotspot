/**
 * SettingsScreen - App configuration
 */

import React from 'react';
import { View, StyleSheet, ScrollView, Text } from 'react-native';
import { Header, Toggle, Button } from '../components';
import { useAppContext } from '../contexts/AppContext';

interface SettingsScreenProps {
  navigation: any;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({ navigation }) => {
  const { state, updateSettings } = useAppContext();

  return (
    <View style={styles.container}>
      <Header title="Settings" onBack={() => navigation.goBack()} />
      
      <ScrollView style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Hotspot Control</Text>
          
          <Toggle
            label="Mock Mode"
            description="Use simulated hotspot control for demo and testing"
            value={state.settings.mockMode}
            onValueChange={(value) => updateSettings({ mockMode: value })}
          />
          
          <Toggle
            label="Auto-Rotate Password"
            description="Automatically change password when guest session ends"
            value={state.settings.autoRotate}
            onValueChange={(value) => updateSettings({ autoRotate: value })}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Defaults</Text>
          
          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Default TTL</Text>
              <Text style={styles.settingValue}>
                {state.settings.defaultTTL} minutes
              </Text>
            </View>
          </View>

          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Password Length</Text>
              <Text style={styles.settingValue}>
                {state.settings.defaultPasswordLength} characters
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Security</Text>
          
          <Toggle
            label="PIN Protection"
            description="Require PIN to access app (coming soon)"
            value={state.settings.pinEnabled}
            onValueChange={(value) => updateSettings({ pinEnabled: value })}
            disabled={true}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          
          <View style={styles.infoCard}>
            <Text style={styles.appName}>Secure Hotspot</Text>
            <Text style={styles.appVersion}>Version 1.0.0 (MVP)</Text>
            <Text style={styles.appDescription}>
              Manage WiFi hotspot guest access with temporary passwords and QR codes
            </Text>
          </View>
        </View>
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
  section: {
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#666',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 8,
    marginHorizontal: 16,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  settingInfo: {
    flex: 1,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000',
  },
  settingValue: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  infoCard: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    padding: 16,
    borderRadius: 12,
  },
  appName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    marginBottom: 4,
  },
  appVersion: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
  },
  appDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
});

export default SettingsScreen;
