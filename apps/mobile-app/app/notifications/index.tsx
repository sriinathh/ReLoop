// @reloop/mobile-app — Notifications Screen
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ScreenHeader, NotifCard } from '@/components/ui';
import { COLORS, FONTS, FONT_SIZES, SPACING, RADIUS } from '@/theme/design-system';

// ─── Placeholder data ─────────────────────────────────────────────────────────
const NOTIFS = [
  { icon: '✅', title: 'Pickup Completed!', body: 'Your pickup has been completed. ₹42.55 credited to wallet.', time: '5 mins ago', unread: true },
  { icon: '🛵', title: 'Partner Assigned', body: 'Ramesh Kumar is on his way to pick up your items.', time: '2 hours ago', unread: true },
  { icon: '💰', title: 'Wallet Credited', body: '₹28.00 has been credited to your ReLoop wallet.', time: 'Yesterday', unread: false },
  { icon: '🎁', title: 'New Reward Available!', body: 'You have a new coupon: 10% off BigBasket. Redeem now!', time: '2 days ago', unread: false },
  { icon: '♻️', title: 'Eco Points Earned', body: 'You earned 50 eco points from your last pickup!', time: '2 days ago', unread: false },
  { icon: '🔔', title: 'Pickup Reminder', body: 'Your pickup is scheduled for tomorrow at 10:00 AM.', time: '3 days ago', unread: false },
  { icon: '🎯', title: 'Challenge Update', body: 'You are 1 pickup away from completing Weekend Warrior!', time: '4 days ago', unread: false },
];

const FILTERS = ['All', 'Pickups', 'Wallet', 'Rewards'] as const;

export default function NotificationsScreen(): React.JSX.Element {
  const [activeFilter, setActiveFilter] = useState<string>('All');

  // Group by recency: first 2 Today, next 1 Yesterday, rest Earlier
  const sections = [
    { label: 'Today', items: NOTIFS.slice(0, 2) },
    { label: 'Yesterday', items: NOTIFS.slice(2, 3) },
    { label: 'Earlier', items: NOTIFS.slice(3) },
  ].filter((s) => s.items.length > 0);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar style="dark" />
      <ScreenHeader
        title="Notifications"
        showBack
        rightAction={
          <TouchableOpacity activeOpacity={0.7} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <Text style={styles.markAll}>Mark all read</Text>
          </TouchableOpacity>
        }
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Filter chips */}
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

        {/* Grouped notifications */}
        {sections.map((section) => (
          <View key={section.label} style={styles.section}>
            <Text style={styles.groupHeader}>{section.label}</Text>
            {section.items.map((n, i) => (
              <NotifCard
                key={`${section.label}-${i}`}
                icon={n.icon}
                title={n.title}
                body={n.body}
                time={n.time}
                unread={n.unread}
              />
            ))}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: SPACING.base, paddingBottom: SPACING['4xl'] },

  markAll: { fontFamily: FONTS.semiBold, fontSize: FONT_SIZES.sm, color: COLORS.primary },

  chipRow: { gap: SPACING.sm, paddingVertical: SPACING.xs },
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

  section: { marginTop: SPACING.md },
  groupHeader: {
    fontFamily: FONTS.semiBold,
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    marginBottom: SPACING.sm,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
});
