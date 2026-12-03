// @reloop/mobile-app — Eco Impact Dashboard Screen (premium UI)
import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

import { GlassCard, ScreenWrapper, ScreenHeader, SectionTitle, EcoStatRow } from '@/components/ui';
import { COLORS, FONTS, FONT_SIZES, SPACING, RADIUS, SHADOWS } from '@/theme/design-system';

const IMPACT_EQUIVALENTS = [
  { icon: '🌲', value: '3.2', label: 'Trees Grown', color: '#10B981' },
  { icon: '🍾', value: '1,240', label: 'Bottles Recycled', color: COLORS.primary },
  { icon: '💧', value: '450L', label: 'Water Saved', color: '#3B82F6' },
];

const TIMELINE = [
  { month: 'January 2026', co2: '15.4 kg CO₂', pickups: '4 pickups completed', points: '+320 pts', isCurrent: true },
  { month: 'December 2025', co2: '12.8 kg CO₂', pickups: '3 pickups completed', points: '+250 pts', isCurrent: false },
  { month: 'November 2025', co2: '16.8 kg CO₂', pickups: '5 pickups completed', points: '+420 pts', isCurrent: false },
];

export default function EcoImpactDashboard(): React.JSX.Element {
  return (
    <ScreenWrapper scrollable statusBarStyle="dark-content">
      <ScreenHeader title="Eco Impact" showBack />

      {/* Hero Impact Card */}
      <GlassCard variant="green" padding={24} style={styles.heroCard}>
        <Text style={styles.heroLabel}>Total Carbon Savings</Text>
        <Text style={styles.heroValue}>45.0 kg CO₂</Text>
        <Text style={styles.heroSub}>Equivalent to keeping carbon locked away from atmosphere</Text>

        <View style={styles.heroDivider} />

        <Text style={styles.heroFootprint}>
          🌿 Your recycling activity has reduced your carbon footprint by 18% this month! Keep going!
        </Text>
      </GlassCard>

      {/* Equivalence Row */}
      <View style={styles.section}>
        <SectionTitle title="Your Environmental Impact" />
        <GlassCard padding={16}>
          <EcoStatRow items={IMPACT_EQUIVALENTS} />
        </GlassCard>
      </View>

      {/* Monthly Timeline */}
      <View style={styles.section}>
        <SectionTitle title="Timeline" />
        <GlassCard padding={20}>
          {TIMELINE.map((t, i) => (
            <View key={t.month} style={styles.timelineRow}>
              {/* Timeline graphic indicator */}
              <View style={styles.timelineGraphic}>
                <View style={[styles.timelineNode, t.isCurrent && styles.timelineNodeActive]} />
                {i < TIMELINE.length - 1 && <View style={styles.timelineConnector} />}
              </View>

              {/* Timeline content details */}
              <View style={styles.timelineContent}>
                <View style={styles.timelineHeader}>
                  <Text style={[styles.timelineMonth, t.isCurrent && styles.timelineTextActive]}>
                    {t.month}
                  </Text>
                  {t.isCurrent && (
                    <View style={styles.currentBadge}>
                      <Text style={styles.currentBadgeText}>Active</Text>
                    </View>
                  )}
                </View>
                <Text style={styles.timelineMetric}>{t.co2}</Text>
                <View style={styles.timelineFooter}>
                  <Text style={styles.timelineSubtitle}>{t.pickups}</Text>
                  <Text style={styles.timelinePoints}>{t.points}</Text>
                </View>
              </View>
            </View>
          ))}
        </GlassCard>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  heroCard: {
    alignItems: 'center',
    marginVertical: SPACING.xs,
  },
  heroLabel: {
    fontFamily: FONTS.medium,
    fontSize: FONT_SIZES.xs,
    color: COLORS.primaryDark,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  heroValue: {
    fontFamily: FONTS.extraBold,
    fontSize: FONT_SIZES['5xl'],
    color: COLORS.primaryDark,
    marginVertical: SPACING.xs,
  },
  heroSub: {
    fontFamily: FONTS.regular,
    fontSize: 11,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 16,
  },
  heroDivider: {
    height: 1,
    backgroundColor: 'rgba(22, 196, 91, 0.15)',
    width: '100%',
    marginVertical: SPACING.md,
  },
  heroFootprint: {
    fontFamily: FONTS.medium,
    fontSize: FONT_SIZES.xs,
    color: COLORS.text,
    textAlign: 'center',
    lineHeight: 18,
  },

  // Sections
  section: {
    marginTop: SPACING.lg,
  },

  // Timeline
  timelineRow: {
    flexDirection: 'row',
    gap: SPACING.base,
    minHeight: 80,
  },
  timelineGraphic: {
    alignItems: 'center',
    width: 16,
  },
  timelineNode: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: COLORS.border,
    zIndex: 1,
  },
  timelineNodeActive: {
    backgroundColor: COLORS.primary,
    borderWidth: 2,
    borderColor: COLORS.primaryLight,
  },
  timelineConnector: {
    width: 2,
    flex: 1,
    backgroundColor: COLORS.border,
    marginVertical: 4,
  },
  timelineContent: {
    flex: 1,
    paddingBottom: SPACING.lg,
    gap: 2,
  },
  timelineHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  timelineMonth: {
    fontFamily: FONTS.semiBold,
    fontSize: FONT_SIZES.base,
    color: COLORS.textSecondary,
  },
  timelineTextActive: {
    color: COLORS.text,
  },
  currentBadge: {
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: RADIUS.sm,
  },
  currentBadgeText: {
    fontFamily: FONTS.medium,
    fontSize: 9,
    color: COLORS.primary,
  },
  timelineMetric: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZES.md,
    color: COLORS.primary,
  },
  timelineFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  timelineSubtitle: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZES.xs,
    color: COLORS.textTertiary,
  },
  timelinePoints: {
    fontFamily: FONTS.medium,
    fontSize: FONT_SIZES.xs,
    color: COLORS.success,
  },
});
