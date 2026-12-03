// @reloop/mobile-app — Aadhaar Verification screen (UI only)
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EmeraldButton, ScreenHeader, GlassCard } from '@/components/ui';
import { COLORS, FONTS, FONT_SIZES, SPACING, RADIUS } from '@/theme/design-system';

export default function AadhaarVerificationScreen(): React.JSX.Element {
  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <StatusBar style="dark" />
      <ScreenHeader title="Aadhaar Verification" showBack />

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.subtitle}>Verify your identity</Text>

        <View style={styles.content}>
          <Text style={styles.sectionTitle}>Scan Aadhaar Card</Text>
          <Text style={styles.sectionSub}>Place your Aadhaar card inside the frame</Text>

          {/* Camera frame */}
          <View style={styles.cameraFrame}>
            <Text style={styles.cameraEmoji}>🪪</Text>
            <Text style={styles.cameraPreview}>Camera Preview</Text>

            {/* Corner decorations */}
            <View style={[styles.cornerH, styles.tlH]} />
            <View style={[styles.cornerV, styles.tlV]} />
            <View style={[styles.cornerH, styles.trH]} />
            <View style={[styles.cornerV, styles.trV]} />
            <View style={[styles.cornerH, styles.blH]} />
            <View style={[styles.cornerV, styles.blV]} />
            <View style={[styles.cornerH, styles.brH]} />
            <View style={[styles.cornerV, styles.brV]} />
          </View>

          {/* Secure note */}
          <GlassCard variant="green" padding={16} style={styles.secureCard}>
            <View style={styles.secureRow}>
              <Text style={styles.lockEmoji}>🔒</Text>
              <Text style={styles.secureText}>
                We use secure encryption & your data is 100% safe
              </Text>
            </View>
          </GlassCard>

          <EmeraldButton
            title="Scan Now"
            size="lg"
            style={styles.scanBtn}
            onPress={() => router.push('/(auth)/aadhaar-success' as never)}
          />

          {/* Upload row */}
          <View style={styles.uploadRow}>
            <EmeraldButton
              title="Upload Front"
              variant="outline"
              size="md"
              style={styles.uploadBtn}
            />
            <EmeraldButton
              title="Upload Back"
              variant="outline"
              size="md"
              style={styles.uploadBtn}
            />
          </View>

          <Text style={styles.note}>Scanning takes less than 5 seconds</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const CORNER_LEN = 20;
const CORNER_THICK = 3;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  scrollContent: { paddingBottom: SPACING['4xl'], paddingHorizontal: SPACING.lg },
  subtitle: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZES.base,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  content: { alignItems: 'center', marginTop: SPACING['3xl'] },
  sectionTitle: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZES.lg,
    color: COLORS.text,
    textAlign: 'center',
    marginTop: SPACING.xl,
  },
  sectionSub: {
    fontFamily: FONTS.regular,
    fontSize: 13,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: SPACING.xs + 2,
  },
  cameraFrame: {
    width: 300,
    height: 200,
    borderRadius: RADIUS['2xl'],
    backgroundColor: COLORS.surface,
    borderWidth: 2,
    borderColor: COLORS.borderStrong,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: SPACING.xl,
    overflow: 'hidden',
  },
  cameraEmoji: { fontSize: 64 },
  cameraPreview: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZES.sm,
    color: COLORS.textTertiary,
    marginTop: SPACING.sm,
  },
  cornerH: {
    position: 'absolute',
    width: CORNER_LEN,
    height: CORNER_THICK,
    backgroundColor: COLORS.primary,
    borderRadius: 2,
  },
  cornerV: {
    position: 'absolute',
    width: CORNER_THICK,
    height: CORNER_LEN,
    backgroundColor: COLORS.primary,
    borderRadius: 2,
  },
  tlH: { top: 10, left: 10 },
  tlV: { top: 10, left: 10 },
  trH: { top: 10, right: 10 },
  trV: { top: 10, right: 10 },
  blH: { bottom: 10, left: 10 },
  blV: { bottom: 10, left: 10 },
  brH: { bottom: 10, right: 10 },
  brV: { bottom: 10, right: 10 },
  secureCard: { width: '100%', marginTop: SPACING.xl },
  secureRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
  lockEmoji: { fontSize: 16 },
  secureText: {
    flex: 1,
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
  },
  scanBtn: { marginTop: SPACING['3xl'], width: '100%' },
  uploadRow: { flexDirection: 'row', gap: SPACING.md, marginTop: SPACING.base, width: '100%' },
  uploadBtn: { flex: 1 },
  note: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZES.sm,
    color: COLORS.textTertiary,
    textAlign: 'center',
    marginTop: SPACING.base,
  },
});
