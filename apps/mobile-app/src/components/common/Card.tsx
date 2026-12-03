// @reloop/mobile-app — Card component with shadow, border radius, padding variants
import React from 'react';
import type { ViewStyle } from 'react-native';
import { View, StyleSheet } from 'react-native';

export type CardPadding = 'none' | 'sm' | 'md' | 'lg';

interface CardProps {
  children: React.ReactNode;
  padding?: CardPadding;
  style?: ViewStyle;
}

const paddingMap: Record<CardPadding, number> = { none: 0, sm: 8, md: 16, lg: 24 };

export function Card({ children, padding = 'md', style }: CardProps): React.JSX.Element {
  return (
    <View style={[styles.card, { padding: paddingMap[padding] }, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
});
