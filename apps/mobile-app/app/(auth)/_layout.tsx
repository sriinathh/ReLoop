// @reloop/mobile-app — Auth group Stack layout; redirects to tabs if already authenticated
import { Stack, Redirect } from 'expo-router';
import React from 'react';

import { useAuth } from '@/hooks';

export default function AuthLayout(): React.JSX.Element {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Redirect href="/(tabs)" />;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="login" />
      <Stack.Screen name="register" />
      <Stack.Screen name="otp" />
      <Stack.Screen name="complete-profile" />
      <Stack.Screen name="aadhaar-verification" />
    </Stack>
  );
}
