/**
 * Secure Hotspot App
 * Main app component - entry point
 */

import React from 'react';
import { StatusBar } from 'react-native';
import { AppProvider } from './src/contexts/AppContext';
import Navigation from './navigation';

/**
 * Root App component
 */
const App: React.FC = () => {
  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <AppProvider>
        <Navigation />
      </AppProvider>
    </>
  );
};

export default App;
