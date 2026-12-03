// @reloop/mobile-app — Referral Program Screen (premium UI)
import React, { useState } from 'react';
import { View, Text, StyleSheet, Clipboard, Alert, TouchableOpacity } from 'react-native';

import { GlassCard, ScreenWrapper, ScreenHeader, SectionTitle, EmeraldButton } from '@/components/ui';
import { COLORS, FONTS, FONT_SIZES, SPACING, RADIUS, SHADOWS } from '@/theme/design-system';

const REFERRALS = [
  { name: 'Sandeep Sharma', status: 'Completed', date: 'Jan 12, 2026', points: '+100 pts' },
  { name: 'Karthik Rao', status: 'Pending pickup', date: 'Jan 15, 2026', points: 'Pending' },
];

export default function ReferralScreen(): React.JSX.Element {
  const [promoCode] = useState('RELOOP50');
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    Clipboard.setString(promoCode);
    setCopied(true);
    Alert.alert('Copied!', `Referral code "${promoCode}" copied to clipboard.`);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ScreenWrapper scrollable statusBarStyle="dark-content">
      <ScreenHeader title="Refer & Earn" showBack />

      {/* Referral Hero Card */}
      <GlassCard variant="green" padding={24} style={styles.heroCard}>
        <Text style={styles.heroEmoji}>🎁</Text>
        <Text style={styles.heroTitle}>Invite Friends, Save Planet</Text>
        <Text style={styles.heroSubtitle}>
          Earn 100 Eco Points for each friend who registers and completes their first recycling pick-up!
        </Text>
      </GlassCard>

      {/* Share Code Card */}
      <View style={styles.section}>
        <SectionTitle title="Your Unique Code" />
        <GlassCard padding={20} style={styles.codeCard}>
          <View style={styles.dashedContainer}>
            <Text style={styles.codeText}>{promoCode}</Text>
            <TouchableOpacity style={styles.copyBtn} onPress={handleCopy} activeOpacity={0.8}>
              <Text style={styles.copyText}>{copied ? 'Copied ✓' : 'Copy Code'}</Text>
            </TouchableOpacity>
          </View>
          <EmeraldButton
            title="📤 Share Invite Link"
            variant="primary"
            size="lg"
            onPress={() => {}}
            style={styles.shareBtn}
          />
        </GlassCard>
      </View>

      {/* How it works */}
      <View style={styles.section}>
        <SectionTitle title="How It Works" />
        <GlassCard padding={20} style={styles.stepsCard}>
          <View style={styles.stepRow}>
            <View style={styles.stepNumberCircle}>
              <Text style={styles.stepNum}>1</Text>
            </View>
            <View style={styles.stepInfo}>
              <Text style={styles.stepTitle}>Share code with friends</Text>
              <Text style={styles.stepDesc}>Send your referral invite link or share the code.</Text>
            </View>
          </View>
          <View style={styles.stepConnector} />
          <View style={styles.stepRow}>
            <View style={styles.stepNumberCircle}>
              <Text style={styles.stepNum}>2</Text>
            </View>
            <View style={styles.stepInfo}>
              <Text style={styles.stepTitle}>They complete a pick-up</Text>
              <Text style={styles.stepDesc}>Your friend signs up and recycles their first waste batch.</Text>
            </View>
          </View>
          <View style={styles.stepConnector} />
          <View style={styles.stepRow}>
            <View style={styles.stepNumberCircle}>
              <Text style={styles.stepNum}>3</Text>
            </View>
            <View style={styles.stepInfo}>
              <Text style={styles.stepTitle}>Both get rewarded</Text>
              <Text style={styles.stepDesc}>You receive 100 Eco Points and your friend gets 50 extra points!</Text>
            </View>
          </View>
        </GlassCard>
      </View>

      {/* Referrals list */}
      <View style={styles.section}>
        <SectionTitle title="Your Referred Friends" />
        <GlassCard padding={16}>
          {REFERRALS.map((r, idx) => (
            <View key={r.name}>
              <View style={styles.referralRow}>
                <View style={styles.referralLeft}>
                  <Text style={styles.referralName}>{r.name}</Text>
                  <Text style={styles.referralDate}>{r.date}</Text>
                </View>
                <View style={styles.referralRight}>
                  <View
                    style={[
                      styles.statusBadge,
                      r.status === 'Completed' ? styles.statusBadgeDone : styles.statusBadgePending,
                    ]}
                  >
                    <Text
                      style={[
                        styles.statusLabel,
                        r.status === 'Completed' ? styles.statusLabelDone : styles.statusLabelPending,
                      ]}
                    >
                      {r.status}
                    </Text>
                  </View>
                  <Text
                    style={[
                      styles.pointsText,
                      r.status === 'Completed' ? styles.pointsTextGreen : styles.pointsTextMuted,
                    ]}
                  >
                    {r.points}
                  </Text>
                </View>
              </View>
              {idx < REFERRALS.length - 1 && <View style={styles.divider} />}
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
  heroEmoji: {
    fontSize: 50,
    marginBottom: SPACING.xs,
  },
  heroTitle: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZES.lg,
    color: COLORS.primaryDark,
    textAlign: 'center',
    marginBottom: SPACING.xs,
  },
  heroSubtitle: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 18,
  },

  // Sections
  section: {
    marginTop: SPACING.lg,
  },

  // Code Card
  codeCard: {
    gap: SPACING.base,
  },
  dashedContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: COLORS.primary,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.primaryLighter,
    paddingHorizontal: SPACING.base,
    paddingVertical: SPACING.sm,
  },
  codeText: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZES.xl,
    color: COLORS.primaryDark,
    letterSpacing: 1,
  },
  copyBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.base,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.sm,
  },
  copyText: {
    fontFamily: FONTS.semiBold,
    fontSize: FONT_SIZES.xs,
    color: '#FFFFFF',
  },
  shareBtn: {
    marginTop: SPACING.xs,
  },

  // Steps
  stepsCard: {
    gap: 4,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.base,
  },
  stepNumberCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.primaryLighter,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: COLORS.primary,
  },
  stepNum: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZES.xs,
    color: COLORS.primary,
  },
  stepInfo: {
    flex: 1,
    gap: 2,
  },
  stepTitle: {
    fontFamily: FONTS.semiBold,
    fontSize: FONT_SIZES.base,
    color: COLORS.text,
  },
  stepDesc: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    lineHeight: 16,
  },
  stepConnector: {
    width: 2,
    height: 18,
    backgroundColor: COLORS.border,
    marginLeft: 13,
  },

  // Referred Friends
  referralRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: SPACING.sm,
  },
  referralLeft: {
    gap: 2,
  },
  referralName: {
    fontFamily: FONTS.semiBold,
    fontSize: FONT_SIZES.base,
    color: COLORS.text,
  },
  referralDate: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZES.xs,
    color: COLORS.textTertiary,
  },
  referralRight: {
    alignItems: 'flex-end',
    gap: 4,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: RADIUS.sm,
  },
  statusBadgeDone: {
    backgroundColor: COLORS.successLight,
  },
  statusBadgePending: {
    backgroundColor: COLORS.warningLight,
  },
  statusLabel: {
    fontFamily: FONTS.medium,
    fontSize: 9,
  },
  statusLabelDone: {
    color: COLORS.successDark,
  },
  statusLabelPending: {
    color: COLORS.warning,
  },
  pointsText: {
    fontFamily: FONTS.semiBold,
    fontSize: FONT_SIZES.xs,
  },
  pointsTextGreen: {
    color: COLORS.primary,
  },
  pointsTextMuted: {
    color: COLORS.textTertiary,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
  },
});
