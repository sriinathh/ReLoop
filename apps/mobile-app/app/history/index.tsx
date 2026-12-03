// @reloop/mobile-app — Pickup History Screen
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { GlassCard, ScreenHeader, PickupCard } from '@/components/ui';
import { COLORS, FONTS, FONT_SIZES, SPACING, RADIUS } from '@/theme/design-system';

type PickupStatus = 'scheduled' | 'en_route' | 'completed' | 'cancelled';

// ─── Placeholder data ─────────────────────────────────────────────────────────
const ALL_PICKUPS: {
  id: string;
  title: string;
  date: string;
  items: string;
  amount: string;
  status: PickupStatus;
}[] = [
  { id: '001', title: 'Plastic Bottles', date: 'Jan 15, 2024 · 10:30 AM', items: '5 items', amount: '42.55', status: 'completed' },
  { id: '002', title: 'Paper & Cardboard', date: 'Jan 14, 2024 · 2:00 PM', items: '3 items', amount: '28.00', status: 'completed' },
  { id: '003', title: 'Metal Cans', date: 'Jan 12, 2024 · 11:00 AM', items: '2 items', amount: '62.00', status: 'cancelled' },
  { id: '004', title: 'Glass Bottles', date: 'Jan 10, 2024 · 3:00 PM', items: '8 items', amount: '18.50', status: 'completed' },
  { id: '005', title: 'E-Waste', date: 'Jan 8, 2024 · 9:00 AM', items: '1 item', amount: '150.00', status: 'completed' },
  { id: '006', title: 'Mixed Waste', date: 'Jan 5, 2024 · 4:30 PM', items: '6 items', amount: '35.00', status: 'scheduled' },
];

const TABS = ['All', 'Completed', 'Cancelled'] as const;
type Tab = (typeof TABS)[number];

export default function HistoryScreen(): React.JSX.Element {
  const [activeTab, setActiveTab] = useState<Tab>('All');

  const filtered = ALL_PICKUPS.filter((p) => {
    if (activeTab === 'All') return true;
    if (activeTab === 'Completed') return p.status === 'completed';
    if (activeTab === 'Cancelled') return p.status === 'cancelled';
    return true;
  });

  const totalEarned = ALL_PICKUPS.filter((p) => p.status === 'completed').reduce(
    (sum, p) => sum + parseFloat(p.amount),
    0,
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar style="dark" />
      <ScreenHeader title="Pickup History" showBack />

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View>
            {/* Filter tabs */}
            <View style={styles.tabs}>
              {TABS.map((tab) => {
                const active = activeTab === tab;
                return (
                  <TouchableOpacity
                    key={tab}
                    activeOpacity={0.8}
                    onPress={() => setActiveTab(tab)}
                    style={[styles.tab, active && styles.tabActive]}
                  >
                    <Text style={[styles.tabText, active && styles.tabTextActive]}>{tab}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Summary bar */}
            <GlassCard padding={SPACING.md} variant="green" style={styles.summary}>
              <Text style={styles.summaryText}>
                {ALL_PICKUPS.length} pickups · ₹{totalEarned.toFixed(2)} earned
              </Text>
            </GlassCard>
          </View>
        }
        renderItem={({ item }) => (
          <PickupCard
            title={item.title}
            date={item.date}
            items={item.items}
            amount={item.amount}
            status={item.status}
            onPress={() => router.push('/pickup-completed' as never)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyEmoji}>📦</Text>
            <Text style={styles.emptyText}>No pickups found</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  listContent: { paddingHorizontal: SPACING.base, paddingBottom: SPACING['4xl'] },

  tabs: { flexDirection: 'row', gap: SPACING.sm, marginBottom: SPACING.md },
  tab: {
    flex: 1,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.full,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
  },
  tabActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  tabText: { fontFamily: FONTS.medium, fontSize: FONT_SIZES.sm, color: COLORS.textSecondary },
  tabTextActive: { color: '#FFFFFF' },

  summary: { marginBottom: SPACING.base },
  summaryText: { fontFamily: FONTS.semiBold, fontSize: FONT_SIZES.base, color: COLORS.text, textAlign: 'center' },

  empty: { alignItems: 'center', paddingVertical: SPACING['5xl'], gap: SPACING.md },
  emptyEmoji: { fontSize: 56 },
  emptyText: { fontFamily: FONTS.medium, fontSize: FONT_SIZES.md, color: COLORS.textSecondary },
});
