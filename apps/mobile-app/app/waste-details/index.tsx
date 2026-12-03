// @reloop/mobile-app — Waste Details (AI Result) screen
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

import {
  GlassCard,
  EmeraldButton,
  ScreenWrapper,
  ScreenHeader,
  SectionTitle,
} from '@/components/ui';
import {
  COLORS,
  FONTS,
  FONT_SIZES,
  SPACING,
  RADIUS,
  SHADOWS,
} from '@/theme/design-system';

const WASTE = {
  name: 'Plastic Bottle',
  category: 'PET Plastic',
  confidence: 98,
  estimatedWeight: '350g',
  pricePerKg: '₹18.50',
  totalPrice: '₹6.48',
  co2Saved: '126g',
  recyclable: true,
  tips: ['Rinse the bottle before recycling', 'Remove the cap separately', 'Crush to save space'],
};

export default function WasteDetailsScreen(): React.JSX.Element {
  return (
    <ScreenWrapper scrollable statusBarStyle="dark-content">
      <ScreenHeader title="Waste Details" showBack />

      {/* Waste image card */}
      <GlassCard variant="default" padding={0} borderRadius={RADIUS['2xl']}>
        <LinearGradient
          colors={['#E8FBF0', '#F0FDF4']}
          style={styles.imageArea}
        >
          <View style={styles.emojiShadow}>
            <Text style={styles.mainEmoji}>🍾</Text>
          </View>

          {/* AI Detected badge */}
          <View style={styles.aiBadge}>
            <Text style={styles.aiBadgeText}>🤖 AI Detected</Text>
          </View>

          {/* Confidence strip */}
          <View style={styles.confidenceStrip}>
            <Text style={styles.confidenceLabel}>Confidence: {WASTE.confidence}%</Text>
            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: `${WASTE.confidence}%` }]} />
            </View>
          </View>
        </LinearGradient>
      </GlassCard>

      {/* Material info */}
      <GlassCard variant="default" padding={20} style={styles.mt16}>
        <View style={styles.titleRow}>
          <Text style={styles.materialTitle}>{WASTE.name}</Text>
          <View style={styles.recyclableBadge}>
            <Text style={styles.recyclableBadgeText}>Recyclable</Text>
          </View>
        </View>
        <Text style={styles.subtitle}>
          {WASTE.category} · Category: Plastic
        </Text>

        <View style={styles.divider} />

        {/* 2x2 grid */}
        <View style={styles.grid}>
          <View style={styles.gridCell}>
            <Text style={styles.gridValue}>{WASTE.pricePerKg}/kg</Text>
            <Text style={styles.gridLabel}>Price Per Kg</Text>
          </View>
          <View style={styles.gridCell}>
            <Text style={styles.gridValue}>{WASTE.estimatedWeight}</Text>
            <Text style={styles.gridLabel}>Est. Weight</Text>
          </View>
          <View style={styles.gridCell}>
            <Text style={[styles.gridValue, { color: COLORS.primary }]}>{WASTE.totalPrice}</Text>
            <Text style={styles.gridLabel}>Est. Value</Text>
          </View>
          <View style={styles.gridCell}>
            <Text style={[styles.gridValue, { color: COLORS.success }]}>{WASTE.co2Saved} CO₂</Text>
            <Text style={styles.gridLabel}>Carbon Saved</Text>
          </View>
        </View>
      </GlassCard>

      {/* Recycling tips */}
      <GlassCard variant="green" padding={20} style={styles.mt12}>
        <SectionTitle title="♻️ Recycling Tips" />
        {WASTE.tips.map((tip, i) => (
          <View key={i} style={styles.tipRow}>
            <View style={styles.tipDot} />
            <Text style={styles.tipText}>{tip}</Text>
          </View>
        ))}
      </GlassCard>

      {/* CTA */}
      <View style={styles.mt24}>
        <EmeraldButton
          title="📦 Book Pickup"
          variant="primary"
          size="xl"
          onPress={() => router.push('/book-pickup' as never)}
        />
        <EmeraldButton
          title="Scan Another Item"
          variant="outline"
          size="lg"
          onPress={() => router.back()}
          style={styles.mt12}
        />
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  mt12: { marginTop: SPACING.md },
  mt16: { marginTop: SPACING.base },
  mt24: { marginTop: SPACING.xl },
  imageArea: {
    height: 200,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  emojiShadow: {
    ...SHADOWS.card,
  },
  mainEmoji: { fontSize: 80 },
  aiBadge: {
    position: 'absolute',
    top: SPACING.md,
    right: SPACING.md,
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
  },
  aiBadgeText: { color: '#FFFFFF', fontFamily: FONTS.semiBold, fontSize: FONT_SIZES.xs },
  confidenceStrip: {
    position: 'absolute',
    bottom: SPACING.md,
    left: SPACING.base,
    right: SPACING.base,
    gap: 6,
  },
  confidenceLabel: { color: COLORS.primary, fontFamily: FONTS.semiBold, fontSize: FONT_SIZES.xs },
  progressTrack: {
    height: 6,
    borderRadius: RADIUS.full,
    backgroundColor: 'rgba(22,196,91,0.15)',
    overflow: 'hidden',
  },
  progressFill: { height: 6, borderRadius: RADIUS.full, backgroundColor: COLORS.primary },
  titleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  materialTitle: { fontFamily: FONTS.bold, fontSize: FONT_SIZES.xl, color: COLORS.text, flex: 1 },
  recyclableBadge: {
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: SPACING.md,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
  },
  recyclableBadgeText: { color: COLORS.primary, fontFamily: FONTS.semiBold, fontSize: FONT_SIZES.xs },
  subtitle: { fontFamily: FONTS.regular, fontSize: 13, color: COLORS.textSecondary, marginTop: 4 },
  divider: { height: 1, backgroundColor: COLORS.border, marginVertical: SPACING.base },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  gridCell: { width: '50%', gap: 2, marginBottom: SPACING.md },
  gridValue: { fontFamily: FONTS.bold, fontSize: FONT_SIZES.md, color: COLORS.text },
  gridLabel: { fontFamily: FONTS.regular, fontSize: FONT_SIZES.xs, color: COLORS.textSecondary },
  tipRow: { flexDirection: 'row', alignItems: 'flex-start', gap: SPACING.sm, marginBottom: SPACING.sm },
  tipDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
    marginTop: 6,
  },
  tipText: { flex: 1, fontFamily: FONTS.regular, fontSize: 13, color: COLORS.textSecondary, lineHeight: 20 },
});
