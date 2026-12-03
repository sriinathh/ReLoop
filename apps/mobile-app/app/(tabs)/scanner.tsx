// @reloop/mobile-app — AI Scanner tab screen (premium UI)
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { GlassCard, EmeraldButton } from '@/components/ui';
import { COLORS, FONTS, FONT_SIZES, SPACING, RADIUS } from '@/theme/design-system';

const DETECTED_ITEMS = [
  { name: 'Plastic Bottle', confidence: 98, price: '₹18.50/kg', category: 'Plastic', co2: '126g' },
  { name: 'Cardboard Box', confidence: 94, price: '₹12/kg', category: 'Paper', co2: '80g' },
];

const VIEWPORT_W = 340;
const VIEWPORT_H = 380;

export default function ScannerScreen(): React.JSX.Element {
  const [detected, setDetected] = useState(true);
  const scanAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scanAnim, { toValue: 1, duration: 1800, useNativeDriver: true }),
        Animated.timing(scanAnim, { toValue: 0, duration: 1800, useNativeDriver: true }),
      ]),
    ).start();
  }, [scanAnim]);

  const translateY = scanAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-VIEWPORT_H / 2 + 40, VIEWPORT_H / 2 - 40],
  });

  const item = DETECTED_ITEMS[0];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" backgroundColor="#0D1F0A" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Text style={styles.headerTitle}>← AI Scanner</Text>
        </TouchableOpacity>
        <TouchableOpacity hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <Text style={styles.headerIcon}>⛶</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.subtitle}>Scan any recyclable item</Text>

      {/* Camera viewport */}
      <View style={styles.viewportWrap}>
        <View style={styles.viewport}>
          <Text style={styles.cameraPreview}>📷 Camera Preview</Text>

          {/* Scan frame corner brackets */}
          <View style={[styles.corner, styles.cornerTL]} />
          <View style={[styles.corner, styles.cornerTR]} />
          <View style={[styles.corner, styles.cornerBL]} />
          <View style={[styles.corner, styles.cornerBR]} />

          {/* Scanning pulse line */}
          <Animated.View style={[styles.scanLine, { transform: [{ translateY }] }]} />

          {/* Top label */}
          <Text style={styles.scanningLabel}>Scanning...</Text>
        </View>
      </View>

      {/* Result card */}
      {detected && (
        <View style={styles.resultWrap}>
          <GlassCard variant="default" padding={16}>
            <View style={styles.resultHeaderRow}>
              <Text style={styles.resultTitle}>🤖 {item.name}</Text>
              <View style={styles.recyclableBadge}>
                <Text style={styles.recyclableBadgeText}>Recyclable ✅</Text>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.statsRow}>
              <View style={styles.statCol}>
                <Text style={[styles.statValue, { color: COLORS.primary, fontSize: FONT_SIZES.lg }]}>₹18.50</Text>
                <Text style={styles.statLabel}>Estimated Value</Text>
              </View>
              <View style={styles.statCol}>
                <Text style={styles.statValue}>350g</Text>
                <Text style={styles.statLabel}>Est. Weight</Text>
              </View>
              <View style={styles.statCol}>
                <Text style={[styles.statValue, { color: COLORS.success }]}>126g</Text>
                <Text style={styles.statLabel}>CO₂ Saved</Text>
              </View>
            </View>

            <View style={styles.buttonRow}>
              <EmeraldButton
                title="Retake"
                variant="outline"
                size="md"
                fullWidth={false}
                onPress={() => setDetected(false)}
                style={styles.flexBtn}
              />
              <EmeraldButton
                title="Book Pickup"
                variant="primary"
                size="md"
                fullWidth={false}
                onPress={() => router.push('/waste-details' as never)}
                style={styles.flexBtn}
              />
            </View>
          </GlassCard>
        </View>
      )}

      {/* Bottom bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.bottomAction}>
          <Text style={styles.bottomIcon}>🖼️</Text>
          <Text style={styles.bottomLabel}>Gallery</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setDetected(true)} activeOpacity={0.85}>
          <Text style={styles.tapToScan}>Tap to scan</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.bottomAction}>
          <Text style={styles.bottomIcon}>🔦</Text>
          <Text style={styles.bottomLabel}>Flash</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0D1F0A' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.base,
    paddingTop: SPACING.sm,
  },
  headerTitle: { color: '#FFFFFF', fontFamily: FONTS.semiBold, fontSize: FONT_SIZES.lg },
  headerIcon: { color: '#FFFFFF', fontFamily: FONTS.medium, fontSize: FONT_SIZES.xl },
  subtitle: {
    color: 'rgba(255,255,255,0.7)',
    fontFamily: FONTS.regular,
    fontSize: 13,
    textAlign: 'center',
    marginTop: 4,
  },
  viewportWrap: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  viewport: {
    width: VIEWPORT_W,
    height: VIEWPORT_H,
    borderRadius: RADIUS['2xl'],
    overflow: 'hidden',
    backgroundColor: '#1A2E1A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cameraPreview: { color: COLORS.primary, fontFamily: FONTS.medium, fontSize: FONT_SIZES.md },
  corner: {
    position: 'absolute',
    width: 30,
    height: 30,
    borderColor: COLORS.primary,
  },
  cornerTL: { top: 16, left: 16, borderTopWidth: 3, borderLeftWidth: 3, borderTopLeftRadius: 8 },
  cornerTR: { top: 16, right: 16, borderTopWidth: 3, borderRightWidth: 3, borderTopRightRadius: 8 },
  cornerBL: { bottom: 16, left: 16, borderBottomWidth: 3, borderLeftWidth: 3, borderBottomLeftRadius: 8 },
  cornerBR: { bottom: 16, right: 16, borderBottomWidth: 3, borderRightWidth: 3, borderBottomRightRadius: 8 },
  scanLine: {
    position: 'absolute',
    width: VIEWPORT_W,
    height: 2,
    backgroundColor: COLORS.primary,
    opacity: 0.8,
  },
  scanningLabel: {
    position: 'absolute',
    top: SPACING.sm,
    color: '#FFFFFF',
    fontFamily: FONTS.medium,
    fontSize: 13,
  },
  resultWrap: { paddingHorizontal: SPACING.base, marginTop: SPACING.base },
  resultHeaderRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  resultTitle: { fontFamily: FONTS.bold, fontSize: FONT_SIZES.md, color: COLORS.text, flex: 1 },
  recyclableBadge: {
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
  },
  recyclableBadgeText: { fontFamily: FONTS.semiBold, fontSize: FONT_SIZES.xs, color: COLORS.primary },
  divider: { height: 1, backgroundColor: COLORS.border, marginVertical: SPACING.md },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between' },
  statCol: { flex: 1, alignItems: 'center', gap: 2 },
  statValue: { fontFamily: FONTS.bold, fontSize: FONT_SIZES.md, color: COLORS.text },
  statLabel: { fontFamily: FONTS.regular, fontSize: FONT_SIZES['2xs'], color: COLORS.textSecondary },
  buttonRow: { flexDirection: 'row', gap: SPACING.md, marginTop: SPACING.md },
  flexBtn: { flex: 1 },
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.base,
  },
  bottomAction: { alignItems: 'center', gap: 2, width: 60 },
  bottomIcon: { fontSize: 22 },
  bottomLabel: { color: 'rgba(255,255,255,0.85)', fontFamily: FONTS.regular, fontSize: FONT_SIZES.xs },
  tapToScan: { color: 'rgba(255,255,255,0.6)', fontFamily: FONTS.medium, fontSize: 13 },
});
