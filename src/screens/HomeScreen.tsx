/**
 * HomeScreen - Main app screen
 * Shows current hotspot status and quick actions
 */

import React from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { Header, Button } from '../components';
import { useAppContext } from '../contexts/AppContext';
import { useHotspotManager } from '../hooks/useHotspotManager';

interface HomeScreenProps {
  navigation: any; // React Navigation types
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const { state } = useAppContext();
  const { hotspotInfo, isControlAvailable, isLoading } = useHotspotManager();

  const handleCreateGuest = () => {
    navigation.navigate('GuestCreate');
  };

  const handleViewTrusted = () => {
    navigation.navigate('TrustedDevices');
  };

  const handleViewSessions = () => {
    navigation.navigate('SessionLog');
  };

  const handleSettings = () => {
    navigation.navigate('Settings');
  };

  const activeSession = state.sessions.find((s) => !s.sessionEnd);

  return (
    <View style={styles.container}>
      <Header
        title="Secure Hotspot"
        rightElement={
          <Button
            title="⚙️"
            onPress={handleSettings}
            variant="secondary"
            style={styles.settingsButton}
          />
        }
      />

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {/* Mock Mode Warning */}
        {state.settings.mockMode && (
          <View style={styles.warningCard}>
            <Text style={styles.warningIcon}>⚠️</Text>
            <View style={styles.warningContent}>
              <Text style={styles.warningTitle}>Mock Mode Active</Text>
              <Text style={styles.warningText}>
                App is in demo mode. Disable in Settings for real hotspot control.
              </Text>
            </View>
          </View>
        )}

        {/* Hotspot Status Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Hotspot Status</Text>
          
          {isLoading ? (
            <Text style={styles.statusText}>Loading...</Text>
          ) : hotspotInfo ? (
            <>
              <View style={styles.statusRow}>
                <Text style={styles.statusLabel}>SSID:</Text>
                <Text style={styles.statusValue}>{hotspotInfo.ssid}</Text>
              </View>
              <View style={styles.statusRow}>
                <Text style={styles.statusLabel}>Status:</Text>
                <Text style={[styles.statusValue, hotspotInfo.isActive && styles.statusActive]}>
                  {hotspotInfo.isActive ? '🟢 Active' : '⚪ Inactive'}
                </Text>
              </View>
              <View style={styles.statusRow}>
                <Text style={styles.statusLabel}>Control:</Text>
                <Text style={styles.statusValue}>
                  {isControlAvailable ? '✓ Available' : '✗ Manual Only'}
                </Text>
              </View>
            </>
          ) : (
            <Text style={styles.statusText}>Unable to get hotspot info</Text>
          )}
        </View>

        {/* Active Session Card */}
        {activeSession && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Active Guest Session</Text>
            <Text style={styles.sessionText}>
              Started: {new Date(activeSession.sessionStart).toLocaleTimeString()}
            </Text>
            {activeSession.ttlMinutes && (
              <Text style={styles.sessionText}>
                TTL: {activeSession.ttlMinutes} minutes
              </Text>
            )}
          </View>
        )}

        {/* Quick Actions */}
        <View style={styles.actionsCard}>
          <Text style={styles.cardTitle}>Quick Actions</Text>
          
          <Button
            title="🔐 Create Guest Session"
            onPress={handleCreateGuest}
            variant="primary"
            style={styles.actionButton}
          />
          
          <Button
            title="👥 Trusted Devices"
            onPress={handleViewTrusted}
            variant="secondary"
            style={styles.actionButton}
          />
          
          <Button
            title="📊 Session Log"
            onPress={handleViewSessions}
            variant="secondary"
            style={styles.actionButton}
          />
        </View>

        {/* Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{state.trustedDevices.length}</Text>
            <Text style={styles.statLabel}>Trusted Devices</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{state.sessions.length}</Text>
            <Text style={styles.statLabel}>Total Sessions</Text>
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
  contentContainer: {
    padding: 16,
  },
  settingsButton: {
    padding: 4,
    minHeight: 0,
  },
  warningCard: {
    flexDirection: 'row',
    backgroundColor: '#FFF3CD',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    alignItems: 'center',
  },
  warningIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  warningContent: {
    flex: 1,
  },
  warningTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#856404',
    marginBottom: 4,
  },
  warningText: {
    fontSize: 12,
    color: '#856404',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    marginBottom: 12,
  },
  statusText: {
    fontSize: 14,
    color: '#666',
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  statusLabel: {
    fontSize: 14,
    color: '#666',
  },
  statusValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
  },
  statusActive: {
    color: '#34C759',
  },
  sessionText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  actionsCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  actionButton: {
    marginTop: 12,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  statBox: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  statValue: {
    fontSize: 32,
    fontWeight: '700',
    color: '#007AFF',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
});

export default HomeScreen;
