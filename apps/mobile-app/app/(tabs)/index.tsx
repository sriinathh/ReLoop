// @reloop/mobile-app — Home Dashboard screen (premium UI)
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { GlassCard, SectionTitle, QuickAction } from '@/components/ui';
import { COLORS, FONTS, FONT_SIZES, SPACING, RADIUS, SHADOWS } from '@/theme/design-system';

const SCRAP_PRICES = [
  { name: 'PET Plastic', price: '₹18.50/kg', icon: '🍾', trend: '+₹1.20', trendColor: COLORS.success },
  { name: 'Cardboard', price: '₹12.00/kg', icon: '📦', trend: 'Stable', trendColor: COLORS.textSecondary },
  { name: 'Newspaper', price: '₹8.50/kg', icon: '📰', trend: '+₹0.50', trendColor: COLORS.success },
  { name: 'Metal Cans', price: '₹45.00/kg', icon: '🥫', trend: '-₹2.00', trendColor: COLORS.error },
  { name: 'E-Waste', price: '₹150.00/kg', icon: '💻', trend: '+₹10.0', trendColor: COLORS.success },
];

const ECO_NEWS = [
  { title: 'Why Plastic Rinsing Matters', desc: 'Rinsing containers increases recyclable material quality by 40%.', category: 'Guide' },
  { title: 'Zero-Waste Challenge 2026', desc: 'Join local communities this weekend to build a circular eco-loop.', category: 'Community' },
];

export default function HomeDashboard(): React.JSX.Element {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar style="dark" />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={styles.greeting}>Hello, Arpitha 👋</Text>
            <View style={styles.badgeRow}>
              <Text style={styles.badgeText}>⭐ Pro Recycler</Text>
            </View>
          </View>
          <TouchableOpacity
            style={styles.notifBtn}
            activeOpacity={0.8}
            onPress={() => router.push('/notifications')}
          >
            <Text style={styles.notifIcon}>🔔</Text>
            <View style={styles.notifBadge} />
          </TouchableOpacity>
        </View>

        {/* Balance & Impact Cards (Two side-by-side or stacked grid) */}
        <View style={styles.summaryGrid}>
          {/* Wallet summary */}
          <LinearGradient
            colors={COLORS.gradientPrimary}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.walletCard}
          >
            <Text style={styles.walletLabel}>Wallet Balance</Text>
            <Text style={styles.walletValue}>₹245.80</Text>
            <TouchableOpacity
              style={styles.walletPill}
              activeOpacity={0.85}
              onPress={() => router.push('/(tabs)/wallet')}
            >
              <Text style={styles.walletPillText}>View Wallet →</Text>
            </TouchableOpacity>
          </LinearGradient>

          {/* Eco metrics card */}
          <GlassCard padding={SPACING.base} style={styles.impactCard}>
            <View style={styles.impactRow}>
              <Text style={styles.impactEmoji}>🌟</Text>
              <View>
                <Text style={styles.impactValue}>1,250</Text>
                <Text style={styles.impactLabel}>Eco Points</Text>
              </View>
            </View>
            <View style={styles.impactDivider} />
            <View style={styles.impactRow}>
              <Text style={styles.impactEmoji}>🌍</Text>
              <View>
                <Text style={styles.impactValue}>45 kg</Text>
                <Text style={styles.impactLabel}>CO₂ Saved</Text>
              </View>
            </View>
          </GlassCard>
        </View>

        {/* Quick Actions Grid */}
        <View style={styles.actionsSection}>
          <SectionTitle title="Quick Actions" />
          <GlassCard padding={SPACING.base} style={styles.actionsCard}>
            <View style={styles.actionsRow}>
              <QuickAction
                icon="📷"
                label="Scan Waste"
                onPress={() => router.push('/(tabs)/scanner' as never)}
              />
              <QuickAction
                icon="📦"
                label="Book Pickup"
                onPress={() => router.push('/book-pickup' as never)}
              />
              <QuickAction
                icon="🏪"
                label="Centers"
                onPress={() => router.push('/recycling-centers' as never)}
              />
              <QuickAction
                icon="🎁"
                label="Refer & Earn"
                onPress={() => router.push('/referral' as never)}
              />
            </View>
          </GlassCard>
        </View>

        {/* Daily Challenge Card */}
        <View style={styles.section}>
          <SectionTitle title="Daily Streaks & Challenges" action="View All" onAction={() => router.push('/rewards' as never)} />
          <GlassCard variant="green" padding={18}>
            <View style={styles.challengeHeader}>
              <Text style={styles.challengeIcon}>🎯</Text>
              <View style={styles.flex1}>
                <Text style={styles.challengeTitle}>Eco Bottle Challenge</Text>
                <Text style={styles.challengeSubtitle}>Recycle 5 Plastic Bottles today</Text>
              </View>
              <Text style={styles.challengeReward}>+50 pts</Text>
            </View>
            <View style={styles.challengeTrack}>
              <View style={[styles.challengeFill, { width: '60%' }]} />
            </View>
            <Text style={styles.challengeProgressText}>3 of 5 bottles collected (60%)</Text>
          </GlassCard>
        </View>

        {/* Today's Scrap Prices */}
        <View style={styles.section}>
          <SectionTitle title="📈 Today's Scrap Prices" action="View Details" onAction={() => router.push('/recycling-centers' as never)} />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.pricesScroll}
          >
            {SCRAP_PRICES.map((price) => (
              <GlassCard key={price.name} padding={SPACING.base} style={styles.priceCard}>
                <View style={styles.priceIconCircle}>
                  <Text style={styles.priceIcon}>{price.icon}</Text>
                </View>
                <Text style={styles.priceName}>{price.name}</Text>
                <Text style={styles.priceValue}>{price.price}</Text>
                <View style={styles.priceTrendRow}>
                  <Text style={[styles.priceTrend, { color: price.trendColor }]}>{price.trend}</Text>
                </View>
              </GlassCard>
            ))}
          </ScrollView>
        </View>

        {/* News & Environmental Tips */}
        <View style={styles.section}>
          <SectionTitle title="🌱 Eco News & Tips" />
          {ECO_NEWS.map((news) => (
            <GlassCard key={news.title} padding={SPACING.base} style={styles.newsCard}>
              <View style={styles.newsTag}>
                <Text style={styles.newsTagText}>{news.category}</Text>
              </View>
              <Text style={styles.newsTitle}>{news.title}</Text>
              <Text style={styles.newsDesc}>{news.desc}</Text>
            </GlassCard>
          ))}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: SPACING.base, paddingBottom: SPACING['4xl'] },
  flex1: { flex: 1 },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: SPACING.lg,
  },
  headerLeft: { gap: 2 },
  greeting: { fontFamily: FONTS.bold, fontSize: FONT_SIZES.xl, color: COLORS.text },
  badgeRow: {
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderRadius: RADIUS.full,
    alignSelf: 'flex-start',
  },
  badgeText: { fontFamily: FONTS.semiBold, fontSize: FONT_SIZES['2xs'], color: COLORS.primary },
  notifBtn: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    position: 'relative',
  },
  notifIcon: { fontSize: 20 },
  notifBadge: {
    position: 'absolute',
    top: 10,
    right: 12,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.error,
  },

  // Summary Grid
  summaryGrid: {
    flexDirection: 'row',
    gap: SPACING.md,
    marginTop: SPACING.xs,
  },
  walletCard: {
    flex: 1.1,
    borderRadius: RADIUS.xl,
    padding: SPACING.base,
    justifyContent: 'space-between',
    ...SHADOWS.card,
  },
  walletLabel: { fontFamily: FONTS.regular, fontSize: 11, color: 'rgba(255,255,255,0.75)' },
  walletValue: { fontFamily: FONTS.bold, fontSize: FONT_SIZES['2xl'], color: '#FFFFFF', marginVertical: SPACING.xs },
  walletPill: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
  },
  walletPillText: { fontFamily: FONTS.semiBold, fontSize: 10, color: COLORS.primary },

  impactCard: {
    flex: 0.9,
    justifyContent: 'space-between',
  },
  impactRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
  impactEmoji: { fontSize: 20 },
  impactValue: { fontFamily: FONTS.bold, fontSize: FONT_SIZES.md, color: COLORS.text },
  impactLabel: { fontFamily: FONTS.regular, fontSize: 10, color: COLORS.textSecondary },
  impactDivider: { height: 1, backgroundColor: COLORS.border, marginVertical: 4 },

  // Actions
  actionsSection: { marginTop: SPACING.lg },
  actionsCard: { paddingVertical: SPACING.md },
  actionsRow: { flexDirection: 'row', justifyContent: 'space-between' },

  // Challenge
  section: { marginTop: SPACING.lg },
  challengeHeader: { flexDirection: 'row', alignItems: 'center', gap: SPACING.md, marginBottom: SPACING.md },
  challengeIcon: { fontSize: 28 },
  challengeTitle: { fontFamily: FONTS.semiBold, fontSize: FONT_SIZES.base, color: COLORS.text },
  challengeSubtitle: { fontFamily: FONTS.regular, fontSize: FONT_SIZES.xs, color: COLORS.textSecondary },
  challengeReward: { fontFamily: FONTS.bold, fontSize: FONT_SIZES.sm, color: COLORS.primary },
  challengeTrack: { height: 8, borderRadius: 4, backgroundColor: 'rgba(22, 196, 91, 0.12)', overflow: 'hidden' },
  challengeFill: { height: '100%', borderRadius: 4, backgroundColor: COLORS.primary },
  challengeProgressText: { fontFamily: FONTS.regular, fontSize: 10, color: COLORS.textSecondary, marginTop: 8 },

  // Prices
  pricesScroll: { gap: SPACING.md, paddingBottom: SPACING.xs },
  priceCard: { width: 120, alignItems: 'center', gap: SPACING.xs },
  priceIconCircle: {
    width: 48,
    height: 48,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  priceIcon: { fontSize: 24 },
  priceName: { fontFamily: FONTS.medium, fontSize: FONT_SIZES.sm, color: COLORS.text, textAlign: 'center' },
  priceValue: { fontFamily: FONTS.bold, fontSize: FONT_SIZES.xs, color: COLORS.primary },
  priceTrendRow: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, backgroundColor: COLORS.surface },
  priceTrend: { fontFamily: FONTS.regular, fontSize: 9 },

  // News
  newsCard: { marginBottom: SPACING.md, gap: SPACING.xs },
  newsTag: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: RADIUS.sm,
  },
  newsTagText: { fontFamily: FONTS.medium, fontSize: 10, color: COLORS.primary },
  newsTitle: { fontFamily: FONTS.bold, fontSize: FONT_SIZES.base, color: COLORS.text },
  newsDesc: { fontFamily: FONTS.regular, fontSize: FONT_SIZES.sm, color: COLORS.textSecondary, lineHeight: 18 },
});
