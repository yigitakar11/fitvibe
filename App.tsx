import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { PaperProvider } from 'react-native-paper';
import { StatusBar } from 'expo-status-bar';
import { OnboardingProvider } from './src/contexts/OnboardingContext';
import { OnboardingScreen } from './src/screens/OnboardingScreen';
import { Colors } from './src/constants/theme';

const theme = {
  colors: {
    primary: Colors.dark.primary,
    secondary: Colors.dark.secondary,
    tertiary: Colors.dark.accent,
    background: Colors.dark.background,
    surface: Colors.dark.surface,
    error: Colors.dark.error,
  },
  dark: true,
};

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <PaperProvider theme={theme}>
          <OnboardingProvider>
            <StatusBar style="light" />
            <OnboardingScreen />
          </OnboardingProvider>
        </PaperProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
