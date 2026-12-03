// @reloop/mobile-app — Pickup tab screen (premium UI)
import { useRouter } from 'expo-router';
import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { GlassCard, SectionTitle, PickupCard, EmeraldButton } from '@/components/ui';
import { COLORS, FONTS, FONT_SIZES, SPACING, RADIUS, SHADOWS } from '@/theme/design-system';

const SCHEDULED_PICKUPS = [
  {
    id: 'RL-2026-0811',
    title: 'E-Waste & Metal Recyclables',
    date: 'Today · 2:00 PM - 4:00 PM',
    items: 'Laptop, Iron wire, 4 Cans',
    amount: '150.00',
    status: 'assigned' as const,
  },
  {
    id: 'RL-2026-0812',
    title: 'Plastic & Cardboard',
    date: 'Tomorrow · 10:00 AM - 12:00 PM',
    items: 'PET Bottles, Cardboard boxes',
    amount: '32.50',
    status: 'scheduled' as const,
  },
];

const COMPLETED_PICKUPS = [
  {
    id: 'RL-2026-0801',
    title: 'Newspapers & Textbooks',
    date: 'Jan 15, 2026 · 10:30 AM',
    items: '8.2kg Paper products',
    amount: '48.20',
    status: 'completed' as const,
  },
  {
    id: 'RL-2026-0795',
    title: 'Glass Bottles',
    date: 'Jan 10, 2026 · 3:00 PM',
    items: '12 Glass containers',
    amount: '18.00',
    status: 'completed' as const,
  },
];

export default function PickupScreen(): React.JSX.Element {
  const router = useRouter();

  const handlePickupPress = (pickupId: string, status: string) => {
    if (status === 'assigned' || status === 'en_route') {
      router.push(`/track/${pickupId}` as never);
    } else {
      router.push('/pickup-completed' as never);
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.heading}>My Pickups</Text>
          <Text style={styles.subheading}>Manage and track your scrap recycling pickups</Text>
        </View>

        {/* Schedule a Pickup Card Banner */}
        <GlassCard variant="green" padding={20} style={styles.scheduleCard}>
          <View style={styles.scheduleRow}>
            <View style={styles.flex1}>
              <Text style={styles.scheduleTitle}>Got Scrap to Recycle?</Text>
              <Text style={styles.scheduleDesc}>
                Book a slot and a ReLoop pickup partner will collect it from your doorstep.
              </Text>
            </View>
            <Text style={styles.scheduleIcon}>🛵</Text>
          </View>
          <EmeraldButton
            title="Schedule a Pickup Now"
            variant="primary"
            size="md"
            onPress={() => router.push('/book-pickup' as never)}
            style={styles.scheduleBtn}
          />
        </GlassCard>

        {/* Active/Scheduled Pickups */}
        <View style={styles.section}>
          <SectionTitle title="Active Pickups" />
          {SCHEDULED_PICKUPS.length > 0 ? (
            SCHEDULED_PICKUPS.map((pickup) => (
              <PickupCard
                key={pickup.id}
                title={pickup.title}
                date={pickup.date}
                items={pickup.items}
                amount={pickup.amount}
                status={pickup.status}
                onPress={() => handlePickupPress(pickup.id, pickup.status)}
              />
            ))
          ) : (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyIcon}>📅</Text>
              <Text style={styles.emptyTitle}>No active pickups</Text>
              <Text style={styles.emptySubtitle}>Your scheduled pickups will be shown here.</Text>
            </View>
          )}
        </View>

        {/* Recent Completed Pickups */}
        <View style={styles.section}>
          <SectionTitle
            title="Recent Completed"
            action="View All History"
            onAction={() => router.push('/history')}
          />
          {COMPLETED_PICKUPS.map((pickup) => (
            <PickupCard
              key={pickup.id}
              title={pickup.title}
              date={pickup.date}
              items={pickup.items}
              amount={pickup.amount}
              status={pickup.status}
              onPress={() => handlePickupPress(pickup.id, pickup.status)}
            />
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
    paddingVertical: SPACING.lg,
    gap: 4,
  },
  heading: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZES.xl,
    color: COLORS.text,
  },
  subheading: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
  },

  // Schedule Card
  scheduleCard: {
    marginBottom: SPACING.lg,
  },
  scheduleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.base,
    gap: SPACING.md,
  },
  scheduleTitle: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZES.md,
    color: COLORS.text,
  },
  scheduleDesc: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    lineHeight: 18,
    marginTop: 4,
  },
  scheduleIcon: {
    fontSize: 48,
  },
  scheduleBtn: {
    marginTop: SPACING.xs,
  },

  // Sections
  section: {
    marginBottom: SPACING.md,
  },

  // Empty state
  emptyCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.xl,
    padding: SPACING.xl,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: COLORS.border,
    gap: SPACING.xs,
    ...SHADOWS.xs,
  },
  emptyIcon: {
    fontSize: 36,
    marginBottom: SPACING.xs,
  },
  emptyTitle: {
    fontFamily: FONTS.semiBold,
    fontSize: FONT_SIZES.base,
    color: COLORS.text,
  },
  emptySubtitle: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
});
