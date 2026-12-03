// @reloop/mobile-app — Wallet Screen
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { GlassCard, SectionTitle, TransactionItem } from '@/components/ui';
import { COLORS, FONTS, FONT_SIZES, SPACING, RADIUS, SHADOWS } from '@/theme/design-system';

// ─── Placeholder data ─────────────────────────────────────────────────────────
const TRANSACTIONS = [
  { icon: '♻️', title: 'Plastic Bottles Pickup', subtitle: 'Jan 15, 2024 · Ramesh Kumar', amount: '₹42.55', isCredit: true, date: 'Today' },
  { icon: '♻️', title: 'Paper & Cardboard', subtitle: 'Jan 14, 2024 · Suresh Reddy', amount: '₹28.00', isCredit: true, date: 'Yesterday' },
  { icon: '🎁', title: 'Referral Bonus', subtitle: 'Friend joined ReLoop', amount: '₹50.00', isCredit: true, date: 'Jan 13' },
  { icon: '💳', title: 'Withdrawal to UPI', subtitle: 'UPI: john@paytm', amount: '₹100.00', isCredit: false, date: 'Jan 12' },
  { icon: '🛵', title: 'Pickup Cancellation Refund', subtitle: 'Pickup #RL-2024-0098', amount: '₹5.00', isCredit: true, date: 'Jan 11' },
];

const FILTERS = ['All', 'Credits', 'Debits', 'Pending'] as const;
const QUICK_AMOUNTS = ['₹100', '₹250', '₹500'];

export default function WalletScreen(): React.JSX.Element {
  const [activeFilter, setActiveFilter] = useState<string>('All');

  // Group transactions by their date label, preserving order
  const groups: { date: string; items: typeof TRANSACTIONS }[] = [];
  TRANSACTIONS.forEach((tx) => {
    const last = groups[groups.length - 1];
    if (last && last.date === tx.date) {
      last.items.push(tx);
    } else {
      groups.push({ date: tx.date, items: [tx] });
    }
  });

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar style="dark" />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Balance Hero */}
        <LinearGradient
          colors={COLORS.gradientPrimary}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.hero}
        >
          <Text style={styles.heroLabel}>Wallet Balance</Text>
          <Text style={styles.heroBalance}>₹245.80</Text>
          <Text style={styles.heroSub}>Available Balance</Text>

          <View style={styles.heroActions}>
            <TouchableOpacity activeOpacity={0.85} style={styles.heroPill}>
              <Text style={styles.heroPillText}>📤 Withdraw</Text>
            </TouchableOpacity>
            <TouchableOpacity activeOpacity={0.85} style={styles.heroPill}>
              <Text style={styles.heroPillText}>➕ Add Money</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* Quick Withdraw */}
        <GlassCard padding={SPACING.base} style={styles.quickCard}>
          <View style={styles.quickHeader}>
            <Text style={styles.quickTitle}>Quick Withdraw</Text>
            <Text style={styles.quickArrow}>→</Text>
          </View>
          <View style={styles.quickRow}>
            {QUICK_AMOUNTS.map((amt) => (
              <TouchableOpacity key={amt} activeOpacity={0.8} style={styles.quickPill}>
                <Text style={styles.quickPillText}>{amt}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </GlassCard>

        {/* Transaction History */}
        <View style={styles.historySection}>
          <SectionTitle title="Transaction History" action="Filter" onAction={() => {}} />

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipRow}
          >
            {FILTERS.map((f) => {
              const active = activeFilter === f;
              return (
                <TouchableOpacity
                  key={f}
                  activeOpacity={0.8}
                  onPress={() => setActiveFilter(f)}
                  style={[styles.chip, active && styles.chipActive]}
                >
                  <Text style={[styles.chipText, active && styles.chipTextActive]}>{f}</Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          <View style={styles.txList}>
            {groups.map((group) => (
              <View key={group.date}>
                <Text style={styles.groupHeader}>{group.date}</Text>
                {group.items.map((tx, i) => (
                  <TransactionItem
                    key={`${group.date}-${i}`}
                    icon={tx.icon}
                    title={tx.title}
                    subtitle={tx.subtitle}
                    amount={tx.amount}
                    isCredit={tx.isCredit}
                  />
                ))}
              </View>
            ))}
          </View>

          <TouchableOpacity activeOpacity={0.7} style={styles.loadMore}>
            <Text style={styles.loadMoreText}>Load More Transactions</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: SPACING['4xl'] },

  // Hero
  hero: {
    marginHorizontal: SPACING.base,
    marginTop: SPACING.sm,
    padding: SPACING['2xl'],
    borderRadius: RADIUS['2xl'],
    ...SHADOWS.button,
  },
  heroLabel: {
    fontFamily: FONTS.regular,
    fontSize: 13,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
    marginBottom: SPACING.sm,
  },
  heroBalance: {
    fontFamily: FONTS.extraBold,
    fontSize: FONT_SIZES['4xl'],
    color: '#FFFFFF',
    textAlign: 'center',
    letterSpacing: 1,
  },
  heroSub: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZES.sm,
    color: 'rgba(255,255,255,0.65)',
    textAlign: 'center',
    marginTop: SPACING.xs,
  },
  heroActions: {
    flexDirection: 'row',
    gap: SPACING.md,
    marginTop: SPACING.lg,
  },
  heroPill: {
    flex: 1,
    height: 44,
    backgroundColor: '#FFFFFF',
    borderRadius: RADIUS.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroPillText: {
    fontFamily: FONTS.semiBold,
    fontSize: FONT_SIZES.base,
    color: COLORS.primary,
  },

  // Quick Withdraw
  quickCard: {
    marginHorizontal: SPACING.base,
    marginTop: SPACING.md,
  },
  quickHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  quickTitle: { fontFamily: FONTS.semiBold, fontSize: FONT_SIZES.base, color: COLORS.text },
  quickArrow: { fontFamily: FONTS.semiBold, fontSize: FONT_SIZES.md, color: COLORS.primary },
  quickRow: {
    flexDirection: 'row',
    gap: SPACING.md,
    marginTop: SPACING.md,
  },
  quickPill: {
    flex: 1,
    height: 44,
    borderRadius: RADIUS.full,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryLighter,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickPillText: { fontFamily: FONTS.semiBold, fontSize: FONT_SIZES.base, color: COLORS.primary },

  // History
  historySection: {
    marginHorizontal: SPACING.base,
    marginTop: SPACING.lg,
  },
  chipRow: { gap: SPACING.sm, paddingBottom: SPACING.xs },
  chip: {
    paddingHorizontal: SPACING.base,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.full,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
  chipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  chipText: { fontFamily: FONTS.medium, fontSize: FONT_SIZES.sm, color: COLORS.textSecondary },
  chipTextActive: { color: '#FFFFFF' },

  txList: { marginTop: SPACING.md },
  groupHeader: {
    fontFamily: FONTS.semiBold,
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    marginTop: SPACING.md,
    marginBottom: SPACING.xs,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },

  loadMore: { alignItems: 'center', marginTop: SPACING.base },
  loadMoreText: { fontFamily: FONTS.semiBold, fontSize: FONT_SIZES.base, color: COLORS.primary },
});
