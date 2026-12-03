// @reloop/mobile-app — Safe area wrapper exposing useSafeAreaInsets for layout padding
import React from 'react';
import type { ViewStyle } from 'react-native';
import { View, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface SafeAreaProps {
  children: React.ReactNode;
  /** Apply top safe area padding */
  top?: boolean;
  /** Apply bottom safe area padding */
  bottom?: boolean;
  style?: ViewStyle;
  backgroundColor?: string;
}

export function SafeArea({
  children,
  top = true,
  bottom = true,
  style,
  backgroundColor = '#ffffff',
}: SafeAreaProps): React.JSX.Element {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        { backgroundColor },
        top    && { paddingTop:    insets.top    },
        bottom && { paddingBottom: insets.bottom },
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
