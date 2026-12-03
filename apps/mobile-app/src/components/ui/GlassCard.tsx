// @reloop/mobile-app — GlassCard: glassmorphism card component
import React from 'react';
import type { ViewStyle } from 'react-native';
import { View, StyleSheet } from 'react-native';

import { COLORS, RADIUS, SHADOWS } from '@/theme/design-system';

interface GlassCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  padding?: number;
  variant?: 'default' | 'elevated' | 'green' | 'flat' | 'gradient-green';
  borderRadius?: number;
}

export function GlassCard({
  children,
  style,
  padding = 20,
  variant = 'default',
  borderRadius = RADIUS['2xl'],
}: GlassCardProps) {
  const variantStyle = VARIANT_STYLES[variant];
  return (
    <View style={[styles.base, variantStyle, { padding, borderRadius }, style]}>
      {children}
    </View>
  );
}

const VARIANT_STYLES: Record<string, ViewStyle> = {
  default: {
    backgroundColor: COLORS.card,
    borderColor: 'rgba(255,255,255,0.90)',
    ...SHADOWS.card,
  },
  elevated: {
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderColor: 'rgba(255,255,255,0.98)',
    ...SHADOWS.lg,
  },
  green: {
    backgroundColor: COLORS.glassGreen,
    borderColor: COLORS.glassGreenBorder,
    ...SHADOWS.xs,
  },
  'gradient-green': {
    backgroundColor: COLORS.primaryLighter,
    borderColor: COLORS.borderStrong,
    ...SHADOWS.sm,
  },
  flat: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
    ...SHADOWS.xs,
  },
};

const styles = StyleSheet.create({
  base: {
    borderWidth: 1.5,
    overflow: 'hidden',
  },
});
