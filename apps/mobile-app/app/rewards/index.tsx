// @reloop/mobile-app — Rewards Screen
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { GlassCard, EmeraldButton, SectionTitle } from '@/components/ui';
import { COLORS, FONTS, FONT_SIZES, SPACING, RADIUS, SHADOWS } from '@/theme/design-system';

// ─── Placeholder data ─────────────────────────────────────────────────────────
const BADGES = [
  { icon: '🌱', name: 'Green Starter', desc: 'First pickup done', earned: true },
  { icon: '♻️', name: 'Recycler Pro', desc: '10 pickups completed', earned: true },
  { icon: '🌍', name: 'Eco Warrior', desc: '50 kg recycled', earned: false },
  { icon: '🏆', name: 'Champion', desc: '100 pickups completed', earned: false },
  { icon: '⚡', name: 'Speed Racer', desc: '5 pickups in a week', earned: false },
  { icon: '💎', name: 'Diamond Recycler', desc: '500 kg recycled', earned: false },
];
const COUPONS = [
  { icon: '🛒', title: '10% Off BigBasket', validity: 'Valid till Jan 31', points: 200 },
  { icon: '🍕', title: 'Free Delivery Swiggy', validity: 'Valid till Feb 15', points: 150 },
  { icon: '💊', title: '₹50 off PharmEasy', validity: 'Valid till Mar 1', points: 100 },
];
const CHALLENGES = [
  { icon: '📦', title: 'Weekend Warrior', desc: 'Complete 3 pickups this weekend', progress: 2, total: 3, reward: '100 pts' },
  { icon: '🌿', title: 'Green Month', desc: 'Recycle 20 kg this month', progress: 12.5, total: 20, reward: '500 pts' },
];
const LEADERS = [
  { medal: '🥈', name: 'Suresh', points: '1,480', bg: '#E5E7EB' },
  { medal: '🥇', name: 'You', points: '1,250', bg: COLORS.primaryLight },
  { medal: '🥉', name: 'Arpitha', points: '1,120', bg: '#FEF3C7' },
];

export default function RewardsScreen(): React.JSX.Element {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar style="dark" />

      {/* Header with back button */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backBtn}
          activeOpacity={0.8}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Rewards</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Points Hero */}
        <LinearGradient
          colors={COLORS.gradientPrimary}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.hero}
        >
          <View style={styles.heroTop}>
            <Text style={styles.heroStar}>🌟</Text>
            <View style={styles.heroTextCol}>
              <Text style={styles.heroPoints}>1,250 Eco Points</Text>
              <Text style={styles.heroRank}>Top 15% of recyclers</Text>
            </View>
          </View>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: '62.5%' }]} />
          </View>
          <Text style={styles.heroProgressLabel}>750 points to next level</Text>
        </LinearGradient>

        {/* Badges Grid */}
        <View style={styles.section}>
          <SectionTitle title="🏆 Badges" />
          <View style={styles.badgeGrid}>
            {BADGES.map((badge) => (
              <GlassCard
                key={badge.name}
                padding={SPACING.md}
                variant={badge.earned ? 'default' : 'flat'}
                style={styles.badgeCard}
              >
                <View
                  style={[
                    styles.badgeCircle,
                    { backgroundColor: badge.earned ? COLORS.primaryLight : COLORS.surface },
                    !badge.earned && styles.badgeCircleLocked,
                  ]}
                >
                  <Text style={styles.badgeIcon}>{badge.icon}</Text>
                </View>
                <Text style={styles.badgeName} numberOfLines={1}>{badge.name}</Text>
                {badge.earned ? (
                  <Text style={styles.badgeEarned}>Earned ✓</Text>
                ) : (
                  <Text style={styles.badgeLocked}>🔒 Locked</Text>
                )}
              </GlassCard>
            ))}
          </View>
        </View>

        {/* Active Challenges */}
        <View style={styles.section}>
          <SectionTitle title="🎯 Active Challenges" />
          {CHALLENGES.map((ch) => {
            const pct = Math.min(100, (ch.progress / ch.total) * 100);
            return (
              <GlassCard key={ch.title} padding={SPACING.base} style={styles.challengeCard}>
                <View style={styles.challengeTop}>
                  <View style={styles.challengeIconCircle}>
                    <Text style={styles.challengeIcon}>{ch.icon}</Text>
                  </View>
                  <View style={styles.challengeInfo}>
                    <Text style={styles.challengeTitle}>{ch.title}</Text>
                    <Text style={styles.challengeDesc}>{ch.desc}</Text>
                  </View>
                  <View style={styles.rewardBadge}>
                    <Text style={styles.rewardBadgeText}>{ch.reward}</Text>
                  </View>
                </View>
                <View style={styles.challengeProgressTrack}>
                  <View style={[styles.challengeProgressFill, { width: `${pct}%` }]} />
                </View>
                <Text style={styles.challengeProgressText}>{ch.progress}/{ch.total}</Text>
              </GlassCard>
            );
          })}
        </View>

        {/* Redeem Coupons */}
        <View style={styles.section}>
          <SectionTitle title="🎁 Redeem Coupons" />
          {COUPONS.map((c) => (
            <GlassCard key={c.title} padding={SPACING.base} style={styles.couponCard}>
              <View style={styles.couponIconCircle}>
                <Text style={styles.couponIcon}>{c.icon}</Text>
              </View>
              <View style={styles.couponInfo}>
                <Text style={styles.couponTitle}>{c.title}</Text>
                <Text style={styles.couponValidity}>{c.validity}</Text>
              </View>
              <View style={styles.couponRight}>
                <View style={styles.pointsBadge}>
                  <Text style={styles.pointsBadgeText}>{c.points} pts</Text>
                </View>
                <TouchableOpacity activeOpacity={0.7}>
                  <Text style={styles.redeemLink}>Redeem →</Text>
                </TouchableOpacity>
              </View>
            </GlassCard>
          ))}
        </View>

        {/* Leaderboard */}
        <View style={styles.section}>
          <GlassCard variant="green" padding={SPACING.base}>
            <SectionTitle title="🏅 Leaderboard" />
            <View style={styles.podium}>
              {LEADERS.map((l, i) => (
                <View key={l.name} style={[styles.podiumItem, i === 1 && styles.podiumWinner]}>
                  <View style={[styles.avatarCircle, { backgroundColor: l.bg }]}>
                    <Text style={styles.medal}>{l.medal}</Text>
                  </View>
                  <Text style={styles.podiumName} numberOfLines={1}>
                    {l.name}{l.name === 'You' ? ' (12)' : ''}
                  </Text>
                  <Text style={styles.podiumPoints}>{l.points} pts</Text>
                </View>
              ))}
            </View>
          </GlassCard>
        </View>

        <EmeraldButton
          title="View All Rewards"
          variant="secondary"
          size="md"
          style={styles.viewAllBtn}
          onPress={() => {}}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: SPACING['4xl'] },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.base,
    paddingVertical: SPACING.md,
    minHeight: 60,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.greenTint10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: { color: COLORS.primary, fontSize: 18, fontFamily: FONTS.semiBold },
  headerTitle: { flex: 1, textAlign: 'center', fontFamily: FONTS.semiBold, fontSize: FONT_SIZES.lg, color: COLORS.text },
  headerSpacer: { width: 40 },

  // Hero
  hero: {
    marginHorizontal: SPACING.base,
    marginTop: SPACING.sm,
    padding: SPACING.xl,
    borderRadius: RADIUS['2xl'],
    ...SHADOWS.button,
  },
  heroTop: { flexDirection: 'row', alignItems: 'center', gap: SPACING.md },
  heroStar: { fontSize: 40 },
  heroTextCol: { flex: 1, gap: 2 },
  heroPoints: { fontFamily: FONTS.bold, fontSize: FONT_SIZES['2xl'], color: '#FFFFFF' },
  heroRank: { fontFamily: FONTS.regular, fontSize: 13, color: 'rgba(255,255,255,0.75)' },
  progressTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.2)',
    marginTop: SPACING.md,
    overflow: 'hidden',
  },
  progressFill: { height: '100%', borderRadius: 3, backgroundColor: '#FFFFFF' },
  heroProgressLabel: { fontFamily: FONTS.regular, fontSize: FONT_SIZES.xs, color: 'rgba(255,255,255,0.7)', marginTop: SPACING.xs },

  section: { marginHorizontal: SPACING.base, marginTop: SPACING.lg },

  // Badges
  badgeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.md },
  badgeCard: { width: '31%', alignItems: 'center', gap: SPACING.xs },
  badgeCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.xs,
  },
  badgeCircleLocked: { opacity: 0.4 },
  badgeIcon: { fontSize: 32 },
  badgeName: { fontFamily: FONTS.medium, fontSize: FONT_SIZES.xs, color: COLORS.text, textAlign: 'center' },
  badgeEarned: { fontFamily: FONTS.medium, fontSize: FONT_SIZES['2xs'], color: COLORS.success },
  badgeLocked: { fontFamily: FONTS.regular, fontSize: FONT_SIZES['2xs'], color: COLORS.textTertiary },

  // Challenges
  challengeCard: { marginBottom: SPACING.md },
  challengeTop: { flexDirection: 'row', alignItems: 'center', gap: SPACING.md },
  challengeIconCircle: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  challengeIcon: { fontSize: 22 },
  challengeInfo: { flex: 1, gap: 2 },
  challengeTitle: { fontFamily: FONTS.semiBold, fontSize: FONT_SIZES.base, color: COLORS.text },
  challengeDesc: { fontFamily: FONTS.regular, fontSize: FONT_SIZES.sm, color: COLORS.textSecondary },
  rewardBadge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primaryLight,
  },
  rewardBadgeText: { fontFamily: FONTS.semiBold, fontSize: FONT_SIZES.xs, color: COLORS.primary },
  challengeProgressTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.border,
    marginTop: SPACING.sm,
    overflow: 'hidden',
  },
  challengeProgressFill: { height: '100%', borderRadius: 3, backgroundColor: COLORS.primary },
  challengeProgressText: {
    fontFamily: FONTS.medium,
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    textAlign: 'right',
    marginTop: SPACING.xs,
  },

  // Coupons
  couponCard: { flexDirection: 'row', alignItems: 'center', gap: SPACING.md, marginBottom: SPACING.md },
  couponIconCircle: {
    width: 48,
    height: 48,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  couponIcon: { fontSize: 24 },
  couponInfo: { flex: 1, gap: 2 },
  couponTitle: { fontFamily: FONTS.semiBold, fontSize: FONT_SIZES.base, color: COLORS.text },
  couponValidity: { fontFamily: FONTS.regular, fontSize: FONT_SIZES.sm, color: COLORS.textSecondary },
  couponRight: { alignItems: 'flex-end', gap: SPACING.xs },
  pointsBadge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primaryLight,
  },
  pointsBadgeText: { fontFamily: FONTS.semiBold, fontSize: FONT_SIZES.xs, color: COLORS.primary },
  redeemLink: { fontFamily: FONTS.semiBold, fontSize: FONT_SIZES.sm, color: COLORS.primary },

  // Leaderboard
  podium: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-around' },
  podiumItem: { alignItems: 'center', gap: SPACING.xs, flex: 1 },
  podiumWinner: { transform: [{ translateY: -8 }] },
  avatarCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.sm,
  },
  medal: { fontSize: 26 },
  podiumName: { fontFamily: FONTS.semiBold, fontSize: FONT_SIZES.sm, color: COLORS.text },
  podiumPoints: { fontFamily: FONTS.regular, fontSize: FONT_SIZES.xs, color: COLORS.textSecondary },

  viewAllBtn: { marginHorizontal: SPACING.base, marginTop: SPACING.lg },
});
