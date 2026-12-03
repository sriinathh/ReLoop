// @reloop/mobile-app — SocialLoginButton: Google / Apple / Phone / Email buttons
import React from 'react';
import type { ViewStyle } from 'react-native';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

import { COLORS, FONTS, FONT_SIZES, RADIUS, SHADOWS, SPACING } from '@/theme/design-system';

type SocialProvider = 'google' | 'apple' | 'phone' | 'email';

const PROVIDER_CONFIG: Record<SocialProvider, { icon: string; label: string; bg: string; text: string; border: string }> = {
  google: { icon: 'G', label: 'Continue with Google', bg: '#FFFFFF', text: '#111827', border: '#E5E7EB' },
  apple: { icon: '🍎', label: 'Continue with Apple', bg: '#000000', text: '#FFFFFF', border: '#000000' },
  phone: { icon: '📱', label: 'Continue with Phone', bg: '#FFFFFF', text: '#111827', border: '#E5E7EB' },
  email: { icon: '✉️', label: 'Continue with Email', bg: '#FFFFFF', text: '#111827', border: '#E5E7EB' },
};

interface SocialLoginButtonProps {
  provider: SocialProvider;
  onPress?: () => void;
  style?: ViewStyle;
  compact?: boolean;
}

export function SocialLoginButton({ provider, onPress, style, compact = false }: SocialLoginButtonProps) {
  const cfg = PROVIDER_CONFIG[provider];

  if (compact) {
    return (
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.85}
        style={[styles.compactButton, { backgroundColor: cfg.bg, borderColor: cfg.border }, SHADOWS.sm, style]}
      >
        {provider === 'google' ? (
          <View style={styles.googleIconCompact}>
            <Text style={styles.googleLetter}>G</Text>
          </View>
        ) : (
          <Text style={{ fontSize: 20 }}>{cfg.icon}</Text>
        )}
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      style={[styles.button, { backgroundColor: cfg.bg, borderColor: cfg.border }, SHADOWS.sm, style]}
    >
      {provider === 'google' ? (
        <View style={styles.googleIcon}>
          <View style={styles.googleLetterContainer}>
            <Text style={[styles.googleLetter, { color: '#4285F4' }]}>G</Text>
          </View>
        </View>
      ) : (
        <View style={styles.iconContainer}>
          <Text style={{ fontSize: 18 }}>{cfg.icon}</Text>
        </View>
      )}
      <Text style={[styles.label, { color: cfg.text }]}>{cfg.label}</Text>
    </TouchableOpacity>
  );
}

// ─── Mini icon-only variant used in 3-column social row ──────────────────────
interface SocialIconRowProps {
  providers: SocialProvider[];
  onPress?: (provider: SocialProvider) => void;
  style?: ViewStyle;
}

export function SocialIconRow({ providers, onPress, style }: SocialIconRowProps) {
  return (
    <View style={[styles.iconRow, style]}>
      {providers.map((provider) => {
        const cfg = PROVIDER_CONFIG[provider];
        return (
          <TouchableOpacity
            key={provider}
            onPress={() => onPress?.(provider)}
            activeOpacity={0.85}
            style={[styles.compactButton, { backgroundColor: cfg.bg, borderColor: cfg.border }, SHADOWS.sm]}
          >
            {provider === 'google' ? (
              <Text style={{ fontSize: 16, color: '#4285F4', fontFamily: FONTS.bold }}>G</Text>
            ) : (
              <Text style={{ fontSize: 18 }}>{cfg.icon}</Text>
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 56,
    borderRadius: RADIUS.xl,
    borderWidth: 1.5,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.md,
    gap: SPACING.md,
  },
  googleIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  googleLetterContainer: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#EEF2FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  googleLetter: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZES.base,
    color: '#4285F4',
  },
  iconContainer: {
    width: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    flex: 1,
    fontFamily: FONTS.medium,
    fontSize: FONT_SIZES.base,
    textAlign: 'left',
  },
  compactButton: {
    width: 56,
    height: 56,
    borderRadius: RADIUS.xl,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  googleIconCompact: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconRow: {
    flexDirection: 'row',
    gap: SPACING.md,
    justifyContent: 'center',
  },
});
