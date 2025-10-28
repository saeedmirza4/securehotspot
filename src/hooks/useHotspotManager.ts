/**
 * useHotspotManager hook
 * High-level orchestration for hotspot operations
 * Integrates with AppContext and nativeHotspot API
 */

import { useState, useEffect, useCallback } from 'react';
import { useAppContext } from '../contexts/AppContext';
import { HotspotAPI } from '../api/nativeHotspot';
import { HotspotInfo } from '../native/NativeHotspot.d';
import { generatePassword } from '../utils/password';
import { makeWifiQrString } from '../utils/qr';

export interface UseHotspotManagerResult {
  hotspotInfo: HotspotInfo | null;
  isControlAvailable: boolean;
  isLoading: boolean;
  error: string | null;
  // Actions
  createGuestSession: (ttlMinutes?: number) => Promise<{
    success: boolean;
    password?: string;
    qrString?: string;
    sessionId?: string;
  }>;
  endGuestSession: (sessionId: string) => Promise<boolean>;
  rotatePassword: () => Promise<boolean>;
  refreshHotspotInfo: () => Promise<void>;
}

export const useHotspotManager = (): UseHotspotManagerResult => {
  const { state, addSession, endSession } = useAppContext();
  const [hotspotAPI] = useState(() => new HotspotAPI(state.settings.mockMode));
  const [hotspotInfo, setHotspotInfo] = useState<HotspotInfo | null>(null);
  const [isControlAvailable, setIsControlAvailable] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Update mock mode when settings change
  useEffect(() => {
    hotspotAPI.setMockMode(state.settings.mockMode);
  }, [state.settings.mockMode, hotspotAPI]);

  // Load hotspot info on mount and when mock mode changes
  const refreshHotspotInfo = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const [info, available] = await Promise.all([
        hotspotAPI.getHotspotInfo(),
        hotspotAPI.isAvailable(),
      ]);
      setHotspotInfo(info);
      setIsControlAvailable(available);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      setError(message);
      console.error('[useHotspotManager] Error refreshing hotspot info:', err);
    } finally {
      setIsLoading(false);
    }
  }, [hotspotAPI]);

  useEffect(() => {
    refreshHotspotInfo();
  }, [refreshHotspotInfo]);

  /**
   * Create a new guest session with a random password
   */
  const createGuestSession = useCallback(
    async (
      ttlMinutes?: number
    ): Promise<{
      success: boolean;
      password?: string;
      qrString?: string;
      sessionId?: string;
    }> => {
      setIsLoading(true);
      setError(null);

      try {
        // Generate secure password
        const password = generatePassword(state.settings.defaultPasswordLength);
        const ttl = ttlMinutes || state.settings.defaultTTL;

        // Attempt to set password if control is available
        if (isControlAvailable) {
          const success = await hotspotAPI.setPassword(password);
          if (!success) {
            setError('Failed to set hotspot password');
            return { success: false };
          }
        }

        // Get current SSID
        const info = await hotspotAPI.getHotspotInfo();
        const ssid = info?.ssid || 'SecureHotspot';

        // Generate QR code string
        const qrString = makeWifiQrString(ssid, password);

        // Create session record
        const session = {
          id: `session_${Date.now()}`,
          type: 'guest' as const,
          sessionStart: Date.now(),
          passwordUsed: password,
          ttlMinutes: ttl,
        };

        // Add to context
        addSession(session);

        // Schedule auto-end if TTL is set
        if (ttl > 0) {
          setTimeout(() => {
            endSession(session.id);
            if (state.settings.autoRotate) {
              rotatePassword();
            }
          }, ttl * 60 * 1000);
        }

        return {
          success: true,
          password,
          qrString,
          sessionId: session.id,
        };
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Unknown error';
        setError(message);
        console.error('[useHotspotManager] Error creating guest session:', err);
        return { success: false };
      } finally {
        setIsLoading(false);
      }
    },
    [
      hotspotAPI,
      isControlAvailable,
      state.settings.defaultPasswordLength,
      state.settings.defaultTTL,
      state.settings.autoRotate,
      addSession,
      endSession,
    ]
  );

  /**
   * End a guest session
   */
  const endGuestSession = useCallback(
    async (sessionId: string): Promise<boolean> => {
      setIsLoading(true);
      setError(null);

      try {
        endSession(sessionId);

        // Auto-rotate password if enabled
        if (state.settings.autoRotate) {
          await rotatePassword();
        }

        return true;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Unknown error';
        setError(message);
        console.error('[useHotspotManager] Error ending session:', err);
        return false;
      } finally {
        setIsLoading(false);
      }
    },
    [endSession, state.settings.autoRotate]
  );

  /**
   * Rotate hotspot password
   */
  const rotatePassword = useCallback(async (): Promise<boolean> => {
    setIsLoading(true);
    setError(null);

    try {
      const newPassword = generatePassword(state.settings.defaultPasswordLength);

      if (isControlAvailable) {
        const success = await hotspotAPI.setPassword(newPassword);
        if (success) {
          await refreshHotspotInfo();
          return true;
        } else {
          setError('Failed to rotate password');
          return false;
        }
      } else {
        // Cannot auto-rotate, would need manual intervention
        setError('Auto-rotate not available - manual password change required');
        return false;
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      setError(message);
      console.error('[useHotspotManager] Error rotating password:', err);
      return false;
    } finally {
      setIsLoading(false);
    }
  }, [
    hotspotAPI,
    isControlAvailable,
    state.settings.defaultPasswordLength,
    refreshHotspotInfo,
  ]);

  return {
    hotspotInfo,
    isControlAvailable,
    isLoading,
    error,
    createGuestSession,
    endGuestSession,
    rotatePassword,
    refreshHotspotInfo,
  };
};
