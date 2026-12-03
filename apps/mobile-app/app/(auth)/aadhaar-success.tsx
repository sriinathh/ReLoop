// @reloop/mobile-app — Aadhaar Verification Success screen (UI only)
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EmeraldButton, GlassCard } from '@/components/ui';
import { COLORS, FONTS, FONT_SIZES, SPACING, RADIUS, SHADOWS } from '@/theme/design-system';

const STATUS_ITEMS = [
  { icon: '✅', label: 'Identity Verified' },
  { icon: '📱', label: 'Phone Linked' },
  { icon: '🔒', label: 'Data Secured' },
];

export default function AadhaarSuccessScreen(): React.JSX.Element {
  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <StatusBar style="dark" />

      <View style={styles.content}>
        {/* Success animation */}
        <View style={styles.animWrap}>
          <LinearGradient
            colors={COLORS.gradientPrimary}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.gradientCircle}
          >
            <View style={styles.innerCircle}>
              <Text style={styles.check}>✓</Text>
            </View>
          </LinearGradient>
          <Text style={[styles.star, styles.star1]}>✨</Text>
          <Text style={[styles.star, styles.star2]}>⭐</Text>
          <Text style={[styles.star, styles.star3]}>✨</Text>
        </View>

        <Text style={styles.title}>Verification Successful! ✅</Text>
        <Text style={styles.subtitle}>
          Your Aadhaar has been{'\n'}verified successfully.
        </Text>

        {/* Status card */}
        <GlassCard variant="green" padding={16} style={styles.statusCard}>
          {STATUS_ITEMS.map((item, i) => (
            <View
              key={item.label}
              style={[styles.statusRow, i < STATUS_ITEMS.length - 1 && styles.statusRowBorder]}
            >
              <View style={styles.statusIconBg}>
                <Text style={styles.statusIcon}>{item.icon}</Text>
              </View>
              <Text style={styles.statusLabel}>{item.label}</Text>
            </View>
          ))}
        </GlassCard>

        <EmeraldButton
          title="Continue to App →"
          size="xl"
          style={styles.continueBtn}
          onPress={() => router.replace('/(tabs)')}
        />

        <Text style={styles.note}>🔒 Aadhaar data is encrypted and never stored</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING['3xl'],
  },
  animWrap: { alignItems: 'center', justifyContent: 'center' },
  gradientCircle: {
    width: 160,
    height: 160,
    borderRadius: RADIUS.full,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.button,
  },
  innerCircle: {
    width: 120,
    height: 120,
    borderRadius: RADIUS.full,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  check: { fontFamily: FONTS.bold, fontSize: 56, color: COLORS.primary },
  star: { position: 'absolute', fontSize: 20 },
  star1: { top: -4, right: 8 },
  star2: { bottom: 4, left: -6 },
  star3: { top: 24, left: -12, fontSize: 16 },
  title: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZES['2xl'],
    color: COLORS.text,
    textAlign: 'center',
    marginTop: SPACING['3xl'],
  },
  subtitle: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZES.base,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginTop: SPACING.md,
  },
  statusCard: { width: '100%', marginTop: SPACING['3xl'] },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    paddingVertical: SPACING.md,
  },
  statusRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.glassGreenBorder,
  },
  statusIconBg: {
    width: 36,
    height: 36,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusIcon: { fontSize: 16 },
  statusLabel: {
    fontFamily: FONTS.semiBold,
    fontSize: 13,
    color: COLORS.text,
  },
  continueBtn: { marginTop: SPACING['4xl'], width: '100%' },
  note: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZES.xs,
    color: COLORS.textTertiary,
    textAlign: 'center',
    marginTop: SPACING.base,
  },
});
