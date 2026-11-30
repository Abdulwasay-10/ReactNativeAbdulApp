/**
 * Assignment 2 - Sign Up & Login (UMT - MAD)
 * No navigation library: screens are switched with conditional rendering.
 * No Redux / Context: everything uses useState.
 *
 * @format
 */

import React, { useState } from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import SignUpScreen from './src/screens/SignUpScreen';
import LoginScreen from './src/screens/LoginScreen';
import { User } from './src/types';

function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const insets = useSafeAreaInsets();

  // App starts on the Sign Up screen
  const [currentScreen, setCurrentScreen] = useState<'signup' | 'login'>(
    'signup',
  );

  // Array of user objects - supports multiple users
  const [users, setUsers] = useState<User[]>([]);

  const handleRegister = (newUser: User) => {
    setUsers(prev => [...prev, newUser]);
    setCurrentScreen('login'); // after signup, show Login automatically
  };

  return (
    <View
      style={[
        styles.container,
        { paddingTop: insets.top, paddingBottom: insets.bottom },
      ]}
    >
      {currentScreen === 'signup' ? (
        <SignUpScreen
          users={users}
          onRegister={handleRegister}
          goToLogin={() => setCurrentScreen('login')}
        />
      ) : (
        <LoginScreen
          users={users}
          goToSignUp={() => setCurrentScreen('signup')}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
});

export default App;
