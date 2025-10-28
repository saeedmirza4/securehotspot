/**
 * App Context - Global state management for Secure Hotspot
 * Uses React Context + useReducer pattern for centralized state
 * 
 * State includes:
 * - trustedDevices: List of devices with permanent access
 * - sessions: Log of guest and trusted device sessions
 * - settings: App configuration including mock mode, auto-rotate, etc.
 */

import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import {
  AppState,
  AppAction,
  TrustedDevice,
  GuestSession,
  AppSettings,
} from '../utils/types';
import {
  loadTrustedDevices,
  loadSessions,
  loadSettings,
  saveTrustedDevices,
  saveSessions,
  saveSettings,
} from '../utils/storage';

// Initial state
const initialState: AppState = {
  trustedDevices: [],
  sessions: [],
  settings: {
    mockMode: true,
    autoRotate: true,
    defaultTTL: 60, // 1 hour
    defaultPasswordLength: 12,
    pinEnabled: false,
  },
};

// Reducer function
const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'ADD_TRUSTED_DEVICE':
      return {
        ...state,
        trustedDevices: [...state.trustedDevices, action.payload],
      };

    case 'REMOVE_TRUSTED_DEVICE':
      return {
        ...state,
        trustedDevices: state.trustedDevices.filter(
          (device) => device.id !== action.payload
        ),
      };

    case 'ADD_SESSION':
      return {
        ...state,
        sessions: [action.payload, ...state.sessions], // Most recent first
      };

    case 'END_SESSION':
      return {
        ...state,
        sessions: state.sessions.map((session) =>
          session.id === action.payload
            ? { ...session, sessionEnd: Date.now() }
            : session
        ),
      };

    case 'UPDATE_SETTINGS':
      return {
        ...state,
        settings: { ...state.settings, ...action.payload },
      };

    case 'LOAD_STATE':
      return action.payload;

    default:
      return state;
  }
};

// Context type
interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  // Helper functions
  addTrustedDevice: (device: TrustedDevice) => void;
  removeTrustedDevice: (id: string) => void;
  addSession: (session: GuestSession) => void;
  endSession: (id: string) => void;
  updateSettings: (settings: Partial<AppSettings>) => void;
}

// Create context
const AppContext = createContext<AppContextType | undefined>(undefined);

// Provider component
interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load persisted state on mount
  useEffect(() => {
    const loadPersistedState = async () => {
      try {
        const [devices, sessions, settings] = await Promise.all([
          loadTrustedDevices(),
          loadSessions(),
          loadSettings(),
        ]);

        dispatch({
          type: 'LOAD_STATE',
          payload: {
            trustedDevices: devices,
            sessions,
            settings,
          },
        });

        console.log('[AppContext] Loaded persisted state');
      } catch (error) {
        console.error('[AppContext] Error loading persisted state:', error);
      }
    };

    loadPersistedState();
  }, []);

  // Persist state changes
  useEffect(() => {
    const persistState = async () => {
      try {
        await Promise.all([
          saveTrustedDevices(state.trustedDevices),
          saveSessions(state.sessions),
          saveSettings(state.settings),
        ]);
        console.log('[AppContext] State persisted');
      } catch (error) {
        console.error('[AppContext] Error persisting state:', error);
      }
    };

    // Debounce persistence to avoid excessive writes
    const timeoutId = setTimeout(persistState, 1000);
    return () => clearTimeout(timeoutId);
  }, [state]);

  // Helper functions
  const addTrustedDevice = (device: TrustedDevice) => {
    dispatch({ type: 'ADD_TRUSTED_DEVICE', payload: device });
  };

  const removeTrustedDevice = (id: string) => {
    dispatch({ type: 'REMOVE_TRUSTED_DEVICE', payload: id });
  };

  const addSession = (session: GuestSession) => {
    dispatch({ type: 'ADD_SESSION', payload: session });
  };

  const endSession = (id: string) => {
    dispatch({ type: 'END_SESSION', payload: id });
  };

  const updateSettings = (settings: Partial<AppSettings>) => {
    dispatch({ type: 'UPDATE_SETTINGS', payload: settings });
  };

  const contextValue: AppContextType = {
    state,
    dispatch,
    addTrustedDevice,
    removeTrustedDevice,
    addSession,
    endSession,
    updateSettings,
  };

  return <AppContext.Provider value={contextValue}>{children}</AppContext.Provider>;
};

/**
 * Hook to use app context
 * Throws error if used outside provider
 */
export const useAppContext = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};

export default AppContext;
