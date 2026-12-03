// @reloop/mobile-app — Root Expo Router layout: fonts, splash, providers, Stack navigator
// eslint-disable-next-line import/no-unresolved
import { Poppins_400Regular, Poppins_500Medium, Poppins_600SemiBold, Poppins_700Bold } from '@expo-google-fonts/poppins';
import * as Font from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect } from 'react';

import { AppProviders } from '@/providers';

// Keep splash visible until fonts are loaded
SplashScreen.preventAutoHideAsync();

export default function RootLayout(): React.JSX.Element | null {
  const [fontsLoaded, setFontsLoaded] = React.useState(false);

  useEffect(() => {
    async function loadFonts(): Promise<void> {
      await Font.loadAsync({
        Poppins_400Regular,
        Poppins_500Medium,
        Poppins_600SemiBold,
        Poppins_700Bold,
      });
      setFontsLoaded(true);
      await SplashScreen.hideAsync();
    }
    loadFonts();
  }, []);

  if (!fontsLoaded) return null;

  return (
    <AppProviders>
      <StatusBar style="auto" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="track/[id]" options={{ presentation: 'modal' }} />
        <Stack.Screen name="rewards/index" />
        <Stack.Screen name="notifications/index" />
        <Stack.Screen name="referral/index" />
        <Stack.Screen name="history/index" />
        <Stack.Screen name="settings/index" />
        <Stack.Screen name="support/index" />
        <Stack.Screen name="+not-found" />
      </Stack>
    </AppProviders>
  );
}
