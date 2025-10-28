/**
 * SessionLogScreen - View session history
 */

import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { Header } from '../components';
import { useAppContext } from '../contexts/AppContext';
import { GuestSession } from '../utils/types';

interface SessionLogScreenProps {
  navigation: any;
}

export const SessionLogScreen: React.FC<SessionLogScreenProps> = ({ navigation }) => {
  const { state } = useAppContext();

  const renderSession = ({ item }: { item: GuestSession }) => {
    const startTime = new Date(item.sessionStart).toLocaleString();
    const endTime = item.sessionEnd ? new Date(item.sessionEnd).toLocaleString() : 'Active';
    const duration = item.sessionEnd
      ? Math.round((item.sessionEnd - item.sessionStart) / 1000 / 60)
      : null;

    return (
      <View style={styles.sessionItem}>
        <View style={styles.sessionHeader}>
          <Text style={styles.sessionType}>
            {item.type === 'guest' ? '🔐' : '👤'} {item.type.toUpperCase()}
          </Text>
          <Text style={[styles.sessionStatus, !item.sessionEnd && styles.sessionActive]}>
            {item.sessionEnd ? '⚪ Ended' : '🟢 Active'}
          </Text>
        </View>

        {item.deviceName && (
          <Text style={styles.sessionDevice}>Device: {item.deviceName}</Text>
        )}

        <View style={styles.sessionDetails}>
          <Text style={styles.sessionDetailText}>Started: {startTime}</Text>
          <Text style={styles.sessionDetailText}>
            {item.sessionEnd ? `Ended: ${endTime}` : 'Status: Active'}
          </Text>
          {duration !== null && (
            <Text style={styles.sessionDetailText}>Duration: {duration} minutes</Text>
          )}
          {item.ttlMinutes && (
            <Text style={styles.sessionDetailText}>TTL: {item.ttlMinutes} minutes</Text>
          )}
        </View>

        <Text style={styles.sessionPassword} numberOfLines={1}>
          Password: {item.passwordUsed}
        </Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Header title="Session Log" onBack={() => navigation.goBack()} />
      
      {state.sessions.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No sessions yet</Text>
          <Text style={styles.emptySubtext}>
            Guest sessions will appear here
          </Text>
        </View>
      ) : (
        <FlatList
          data={state.sessions}
          renderItem={renderSession}
          keyExtractor={(item) => item.id}
          style={styles.list}
          contentContainerStyle={styles.listContent}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  list: {
    flex: 1,
  },
  listContent: {
    padding: 16,
  },
  sessionItem: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  sessionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  sessionType: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
  },
  sessionStatus: {
    fontSize: 12,
    fontWeight: '500',
    color: '#666',
  },
  sessionActive: {
    color: '#34C759',
  },
  sessionDevice: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  sessionDetails: {
    marginBottom: 8,
  },
  sessionDetailText: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  sessionPassword: {
    fontSize: 12,
    fontFamily: 'monospace',
    color: '#007AFF',
    backgroundColor: '#F0F8FF',
    padding: 8,
    borderRadius: 4,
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

export default SessionLogScreen;
