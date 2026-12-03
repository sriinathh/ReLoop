// @reloop/mobile-app — SafeAreaView screen wrapper with consistent background and padding
import React from 'react';
import type { ViewStyle } from 'react-native';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface ScreenProps {
  children: React.ReactNode;
  style?: ViewStyle;
  /** Horizontal padding override; defaults to 20 */
  padding?: number;
  backgroundColor?: string;
}

export function Screen({
  children,
  style,
  padding = 20,
  backgroundColor = '#ffffff',
}: ScreenProps): React.JSX.Element {
  return (
    <SafeAreaView style={[styles.safe, { backgroundColor }, style]}>
      <React.Fragment>{children}</React.Fragment>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
});
