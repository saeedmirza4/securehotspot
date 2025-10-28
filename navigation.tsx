/**
 * Navigation setup
 * Uses React Navigation v6 with Stack Navigator
 * 
 * TODO: Install React Navigation dependencies:
 * npm install @react-navigation/native @react-navigation/native-stack
 * npm install react-native-screens react-native-safe-area-context
 */

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import {
  HomeScreen,
  GuestCreateScreen,
  TrustedDevicesScreen,
  SessionLogScreen,
  SettingsScreen,
} from './src/screens';

// Define navigation param list
export type RootStackParamList = {
  Home: undefined;
  GuestCreate: undefined;
  TrustedDevices: undefined;
  SessionLog: undefined;
  Settings: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

/**
 * Main navigation component
 */
export const Navigation: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerShown: false, // We use custom headers
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="GuestCreate" component={GuestCreateScreen} />
        <Stack.Screen name="TrustedDevices" component={TrustedDevicesScreen} />
        <Stack.Screen name="SessionLog" component={SessionLogScreen} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Navigation;
