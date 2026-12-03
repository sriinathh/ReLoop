// @reloop/mobile-app — Pickup Completed Celebration Screen (premium UI)
import { router } from 'expo-router';
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';

import { GlassCard, ScreenWrapper, EmeraldButton } from '@/components/ui';
import { COLORS, FONTS, FONT_SIZES, SPACING, RADIUS, SHADOWS } from '@/theme/design-system';

const TIPS = ['₹10', '₹20', '₹50', 'Custom'];

export default function PickupCompletedScreen(): React.JSX.Element {
  const [rating, setRating] = useState<number>(0);
  const [activeTip, setActiveTip] = useState<number | null>(null);

  const handleFinish = () => {
    Alert.alert('Thank you! 💚', 'Feedback and tip recorded. Continuing to Home.', [
      { text: 'OK', onPress: () => router.replace('/(tabs)') },
    ]);
  };

  return (
    <ScreenWrapper scrollable statusBarStyle="dark-content" contentContainerStyle={styles.container}>
      {/* Celebration Header */}
      <View style={styles.celebrateHeader}>
        <View style={styles.iconCircle}>
          <Text style={styles.emoji}>🎉</Text>
        </View>
        <Text style={styles.title}>Pickup Completed!</Text>
        <Text style={styles.subtitle}>{"Thank you for recycling! You've successfully recycled your items."}</Text>
      </View>

      {/* Recycled list and stats summary */}
      <GlassCard variant="green" padding={20} style={styles.statsCard}>
        <View style={styles.statsRow}>
          <View style={styles.statCell}>
            <Text style={styles.statVal}>+150</Text>
            <Text style={styles.statLabel}>Eco Points</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statCell}>
            <Text style={styles.statVal}>8.5 kg</Text>
            <Text style={styles.statLabel}>Waste Diverted</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statCell}>
            <Text style={styles.statVal}>12.4 kg</Text>
            <Text style={styles.statLabel}>CO₂ Saved</Text>
          </View>
        </View>
      </GlassCard>

      {/* Recycled items list */}
      <GlassCard padding={20} style={styles.itemsCard}>
        <Text style={styles.cardHeader}>Recycled Materials</Text>
        <View style={styles.itemRow}>
          <Text style={styles.itemEmoji}>🍾</Text>
          <View style={styles.flex1}>
            <Text style={styles.itemTitle}>PET Plastic Bottles</Text>
            <Text style={styles.itemDesc}>12 items · 350g</Text>
          </View>
          <Text style={styles.itemPrice}>₹6.48</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.itemRow}>
          <Text style={styles.itemEmoji}>📦</Text>
          <View style={styles.flex1}>
            <Text style={styles.itemTitle}>Cardboard & Boxboard</Text>
            <Text style={styles.itemDesc}>4 boxes · 8.1kg</Text>
          </View>
          <Text style={styles.itemPrice}>₹97.20</Text>
        </View>
      </GlassCard>

      {/* Driver Feedback */}
      <GlassCard padding={20} style={styles.feedbackCard}>
        <Text style={styles.cardHeader}>Rate Ramesh Kumar</Text>
        <Text style={styles.feedbackSub}>How was your experience with our pickup partner?</Text>

        {/* Stars */}
        <View style={styles.starsRow}>
          {[1, 2, 3, 4, 5].map((star) => {
            const active = star <= rating;
            return (
              <TouchableOpacity key={star} onPress={() => setRating(star)} activeOpacity={0.8}>
                <Text style={[styles.starEmoji, active && styles.starEmojiActive]}>
                  {active ? '★' : '☆'}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Tipping */}
        <Text style={[styles.cardHeader, { marginTop: SPACING.md }]}>Tip Your Driver</Text>
        <View style={styles.tipRow}>
          {TIPS.map((tip, idx) => {
            const active = activeTip === idx;
            return (
              <TouchableOpacity
                key={tip}
                activeOpacity={0.8}
                onPress={() => setActiveTip(idx)}
                style={[styles.tipPill, active && styles.tipPillActive]}
              >
                <Text style={[styles.tipText, active && styles.tipTextActive]}>{tip}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </GlassCard>

      {/* Done CTA */}
      <EmeraldButton
        title="Go to Home Dashboard"
        variant="primary"
        size="lg"
        onPress={handleFinish}
        style={styles.doneBtn}
      />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: SPACING['4xl'],
  },
  celebrateHeader: {
    alignItems: 'center',
    paddingVertical: SPACING.md,
    gap: 4,
  },
  iconCircle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.sm,
  },
  emoji: {
    fontSize: 36,
  },
  title: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZES['2xl'],
    color: COLORS.primaryDark,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 18,
    paddingHorizontal: SPACING.base,
  },

  // Stats Card
  statsCard: {
    marginVertical: SPACING.md,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  statCell: {
    alignItems: 'center',
    gap: 2,
  },
  statVal: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZES.md,
    color: COLORS.primaryDark,
  },
  statLabel: {
    fontFamily: FONTS.regular,
    fontSize: 9,
    color: COLORS.textSecondary,
  },
  statDivider: {
    width: 1,
    height: 32,
    backgroundColor: 'rgba(22, 196, 91, 0.15)',
  },

  // Items List Card
  itemsCard: {
    marginBottom: SPACING.md,
  },
  cardHeader: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZES.base,
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  itemEmoji: {
    fontSize: 24,
  },
  flex1: {
    flex: 1,
    gap: 2,
  },
  itemTitle: {
    fontFamily: FONTS.semiBold,
    fontSize: FONT_SIZES.sm,
    color: COLORS.text,
  },
  itemDesc: {
    fontFamily: FONTS.regular,
    fontSize: 10,
    color: COLORS.textTertiary,
  },
  itemPrice: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZES.sm,
    color: COLORS.primary,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.base,
  },

  // Driver Feedback
  feedbackCard: {
    marginBottom: SPACING.lg,
  },
  feedbackSub: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    marginBottom: SPACING.sm,
  },
  starsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: SPACING.md,
    marginVertical: SPACING.sm,
  },
  starEmoji: {
    fontSize: 36,
    color: COLORS.textDisabled,
  },
  starEmojiActive: {
    color: '#F59E0B',
  },
  tipRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginTop: SPACING.sm,
  },
  tipPill: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.surface,
    borderWidth: 1.5,
    borderColor: COLORS.border,
  },
  tipPillActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  tipText: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
  },
  tipTextActive: {
    color: '#FFFFFF',
  },
  doneBtn: {
    marginTop: SPACING.md,
  },
});
