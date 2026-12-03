// @reloop/mobile-app — Marketplace & Eco Store Screen (premium UI)
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';

import { GlassCard, ScreenWrapper, ScreenHeader, SectionTitle, EmeraldButton } from '@/components/ui';
import { COLORS, FONTS, FONT_SIZES, SPACING, RADIUS, SHADOWS } from '@/theme/design-system';

const CATEGORIES = ['All', 'Vouchers', 'Eco Products', 'Donations'] as const;

const COUPONS = [
  { id: '1', title: '10% off BigBasket', cost: 150, validity: 'Exp: 28 Feb', type: 'Vouchers', emoji: '🛒' },
  { id: '2', title: 'Free Delivery Swiggy', cost: 100, validity: 'Exp: 15 Mar', type: 'Vouchers', emoji: '🍕' },
  { id: '3', title: '₹100 Off PharmEasy', cost: 200, validity: 'Exp: 31 Mar', type: 'Vouchers', emoji: '💊' },
];

const ECO_PRODUCTS = [
  { id: '4', title: 'Canvas Tote Bag', cost: 400, desc: '100% Organic Cotton', type: 'Eco Products', emoji: '👜' },
  { id: '5', title: 'Bamboo Toothbrush (3pk)', cost: 250, desc: 'Biodegradable handles', type: 'Eco Products', emoji: '🪥' },
  { id: '6', title: 'Stainless Steel Flask', cost: 750, desc: 'Double-walled insulation', type: 'Eco Products', emoji: '🥤' },
];

export default function MarketplaceScreen(): React.JSX.Element {
  const [activeTab, setActiveTab] = useState<string>('All');

  const filteredCoupons = COUPONS.filter(c => activeTab === 'All' || c.type === activeTab);
  const filteredProducts = ECO_PRODUCTS.filter(p => activeTab === 'All' || p.type === activeTab);

  return (
    <ScreenWrapper scrollable statusBarStyle="dark-content">
      <ScreenHeader title="Redeem Rewards" showBack />

      {/* Points summary banner */}
      <GlassCard variant="green" padding={20} style={styles.pointsBanner}>
        <View style={styles.pointsBannerRow}>
          <View>
            <Text style={styles.bannerSub}>Available Balance</Text>
            <Text style={styles.bannerVal}>1,250 Eco Points</Text>
          </View>
          <Text style={styles.pointsStarEmoji}>🌟</Text>
        </View>
      </GlassCard>

      {/* Category selector */}
      <View style={styles.tabsContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabsScroll}>
          {CATEGORIES.map((cat) => {
            const active = activeTab === cat;
            return (
              <TouchableOpacity
                key={cat}
                activeOpacity={0.8}
                onPress={() => setActiveTab(cat)}
                style={[styles.tabPill, active && styles.tabPillActive]}
              >
                <Text style={[styles.tabLabel, active && styles.tabLabelActive]}>{cat}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Brand Coupons */}
      {filteredCoupons.length > 0 && (
        <View style={styles.section}>
          <SectionTitle title="Partner Coupons" />
          {filteredCoupons.map((c) => (
            <GlassCard key={c.id} padding={16} style={styles.couponCard}>
              <View style={styles.couponIconCircle}>
                <Text style={styles.couponEmoji}>{c.emoji}</Text>
              </View>
              <View style={styles.couponInfo}>
                <Text style={styles.couponTitle}>{c.title}</Text>
                <Text style={styles.couponValidity}>{c.validity}</Text>
              </View>
              <View style={styles.couponRight}>
                <View style={styles.costBadge}>
                  <Text style={styles.costBadgeText}>{c.cost} pts</Text>
                </View>
                <TouchableOpacity style={styles.redeemBtn} activeOpacity={0.7}>
                  <Text style={styles.redeemBtnText}>Redeem</Text>
                </TouchableOpacity>
              </View>
            </GlassCard>
          ))}
        </View>
      )}

      {/* Eco Store Products */}
      {filteredProducts.length > 0 && (
        <View style={styles.section}>
          <SectionTitle title="Eco Products Store" />
          <View style={styles.grid}>
            {filteredProducts.map((p) => (
              <GlassCard key={p.id} padding={12} style={styles.gridCard}>
                <View style={styles.productIconCircle}>
                  <Text style={styles.productEmoji}>{p.emoji}</Text>
                </View>
                <Text style={styles.productTitle} numberOfLines={1}>{p.title}</Text>
                <Text style={styles.productDesc} numberOfLines={1}>{p.desc}</Text>
                <View style={styles.productFooter}>
                  <Text style={styles.productPoints}>{p.cost} pts</Text>
                  <TouchableOpacity style={styles.smallRedeemBtn}>
                    <Text style={styles.smallRedeemText}>Claim</Text>
                  </TouchableOpacity>
                </View>
              </GlassCard>
            ))}
          </View>
        </View>
      )}

      <View style={{ height: 100 }} />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  pointsBanner: {
    marginVertical: SPACING.xs,
  },
  pointsBannerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  bannerSub: {
    fontFamily: FONTS.medium,
    fontSize: FONT_SIZES.xs,
    color: COLORS.primaryDark,
    textTransform: 'uppercase',
  },
  bannerVal: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZES.xl,
    color: COLORS.primaryDark,
    marginTop: 2,
  },
  pointsStarEmoji: {
    fontSize: 32,
  },

  // Category Selector
  tabsContainer: {
    marginTop: SPACING.md,
  },
  tabsScroll: {
    gap: SPACING.sm,
    paddingBottom: 4,
  },
  tabPill: {
    paddingHorizontal: SPACING.base,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.full,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
  tabPillActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  tabLabel: {
    fontFamily: FONTS.medium,
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
  },
  tabLabelActive: {
    color: '#FFFFFF',
  },

  // Sections
  section: {
    marginTop: SPACING.lg,
  },

  // Coupons
  couponCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    marginBottom: SPACING.md,
  },
  couponIconCircle: {
    width: 48,
    height: 48,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  couponEmoji: {
    fontSize: 22,
  },
  couponInfo: {
    flex: 1,
    gap: 2,
  },
  couponTitle: {
    fontFamily: FONTS.semiBold,
    fontSize: FONT_SIZES.base,
    color: COLORS.text,
  },
  couponValidity: {
    fontFamily: FONTS.regular,
    fontSize: 10,
    color: COLORS.textTertiary,
  },
  couponRight: {
    alignItems: 'flex-end',
    gap: 6,
  },
  costBadge: {
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: RADIUS.sm,
  },
  costBadgeText: {
    fontFamily: FONTS.semiBold,
    fontSize: 10,
    color: COLORS.primary,
  },
  redeemBtn: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
  },
  redeemBtnText: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZES.xs,
    color: COLORS.primary,
  },

  // Products grid
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
  },
  gridCard: {
    width: '47%',
    gap: 6,
  },
  productIconCircle: {
    height: 100,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.xs,
  },
  productEmoji: {
    fontSize: 48,
  },
  productTitle: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZES.sm,
    color: COLORS.text,
  },
  productDesc: {
    fontFamily: FONTS.regular,
    fontSize: 10,
    color: COLORS.textSecondary,
  },
  productFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  productPoints: {
    fontFamily: FONTS.bold,
    fontSize: 11,
    color: COLORS.primary,
  },
  smallRedeemBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
  },
  smallRedeemText: {
    fontFamily: FONTS.bold,
    fontSize: 9,
    color: '#FFFFFF',
  },
});
