// @reloop/mobile-app — About ReLoop Screen (premium UI)
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

import { GlassCard, ScreenWrapper, ScreenHeader, Divider } from '@/components/ui';
import { COLORS, FONTS, FONT_SIZES, SPACING, RADIUS } from '@/theme/design-system';

export default function AboutScreen(): React.JSX.Element {
  return (
    <ScreenWrapper scrollable statusBarStyle="dark-content">
      <ScreenHeader title="About ReLoop" showBack />

      {/* Brand logo & description */}
      <View style={styles.brandContainer}>
        <View style={styles.logoCircle}>
          <Text style={styles.logoEmoji}>♻️</Text>
        </View>
        <Text style={styles.brandName}>ReLoop</Text>
        <Text style={styles.versionText}>Version 1.0.0 (Production Ready)</Text>
      </View>

      {/* Mission statement */}
      <GlassCard variant="green" padding={20} style={styles.missionCard}>
        <Text style={styles.missionTitle}>Our Mission 🌍</Text>
        <Text style={styles.missionDesc}>
          ReLoop is built to accelerate the global transition to a circular economy. By rewarding everyday smart recycling actions with financial incentives and green credentials, we empower communities to clear landfills, reduce carbon offsets, and rebuild the planet.
        </Text>
      </GlassCard>

      {/* Policies & Links */}
      <View style={styles.linksSection}>
        <GlassCard padding={8}>
          <TouchableOpacity style={styles.row} activeOpacity={0.7}>
            <Text style={styles.rowLabel}>Terms and Conditions</Text>
            <Text style={styles.arrow}>→</Text>
          </TouchableOpacity>
          <Divider style={styles.divider} />
          <TouchableOpacity style={styles.row} activeOpacity={0.7}>
            <Text style={styles.rowLabel}>Privacy Policy</Text>
            <Text style={styles.arrow}>→</Text>
          </TouchableOpacity>
          <Divider style={styles.divider} />
          <TouchableOpacity style={styles.row} activeOpacity={0.7}>
            <Text style={styles.rowLabel}>Open Source Licenses</Text>
            <Text style={styles.arrow}>→</Text>
          </TouchableOpacity>
        </GlassCard>
      </View>

      <Text style={styles.copyrightText}>© 2026 ReLoop Inc. Made with 💚 for the planet.</Text>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  brandContainer: {
    alignItems: 'center',
    paddingVertical: SPACING.lg,
  },
  logoCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.md,
  },
  logoEmoji: {
    fontSize: 44,
  },
  brandName: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZES['2xl'],
    color: COLORS.text,
  },
  versionText: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    marginTop: 4,
  },

  // Mission
  missionCard: {
    marginVertical: SPACING.xs,
    gap: SPACING.sm,
  },
  missionTitle: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZES.base,
    color: COLORS.primaryDark,
  },
  missionDesc: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },

  // Links
  linksSection: {
    marginTop: SPACING.lg,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: SPACING.base,
    paddingHorizontal: SPACING.md,
  },
  rowLabel: {
    fontFamily: FONTS.medium,
    fontSize: FONT_SIZES.sm,
    color: COLORS.text,
  },
  arrow: {
    fontFamily: FONTS.medium,
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
  },
  divider: {
    marginVertical: 0,
  },
  copyrightText: {
    fontFamily: FONTS.regular,
    fontSize: 10,
    color: COLORS.textTertiary,
    textAlign: 'center',
    marginTop: SPACING['5xl'],
    marginBottom: SPACING.base,
  },
});
