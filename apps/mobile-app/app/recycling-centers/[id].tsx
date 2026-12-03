// @reloop/mobile-app — Recycling Center Details Screen (premium UI)
import { useLocalSearchParams, router } from 'expo-router';
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';

import { GlassCard, ScreenWrapper, ScreenHeader, SectionTitle, EmeraldButton } from '@/components/ui';
import { COLORS, FONTS, FONT_SIZES, SPACING, RADIUS, SHADOWS } from '@/theme/design-system';

const DATES = [
  { day: 'Mon', num: '19' },
  { day: 'Tue', num: '20' },
  { day: 'Wed', num: '21' },
];

const SLOTS = ['9:00 AM', '11:00 AM', '2:00 PM', '4:00 PM'];

export default function RecyclingCenterDetailsScreen(): React.JSX.Element {
  const { id } = useLocalSearchParams();
  const [activeDate, setActiveDate] = useState(0);
  const [activeSlot, setActiveSlot] = useState(0);
  const [loading, setLoading] = useState(false);

  const handleBookVisit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      Alert.alert(
        'Visit Booked! 🎉',
        `Your drop-off visit is scheduled for ${DATES[activeDate].day}, Jan ${DATES[activeDate].num} at ${SLOTS[activeSlot]}.`,
        [{ text: 'OK', onPress: () => router.push('/(tabs)') }]
      );
    }, 1500);
  };

  return (
    <ScreenWrapper scrollable statusBarStyle="dark-content">
      <ScreenHeader title="Center Details" showBack />

      {/* Hero Banner */}
      <GlassCard variant="green" padding={20} style={styles.bannerCard}>
        <Text style={styles.centerName}>GreenLife Recycling Hub</Text>
        <Text style={styles.ratingText}>⭐ 4.8 (124 reviews)</Text>
        <View style={styles.divider} />
        <Text style={styles.infoText}>📍 24, Outer Ring Road, Bangalore</Text>
        <Text style={styles.infoText}>📞 +91 99887 76655</Text>
        <Text style={styles.infoText}>⏱️ Open Today: 8:00 AM - 6:00 PM</Text>
      </GlassCard>

      {/* Scrap Prices */}
      <View style={styles.section}>
        <SectionTitle title="Scrap Prices Offered" />
        <GlassCard padding={16} style={styles.pricesCard}>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>🍾 PET Plastic</Text>
            <Text style={styles.priceVal}>₹19.00 / kg</Text>
          </View>
          <View style={styles.priceDivider} />
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>📦 Cardboard</Text>
            <Text style={styles.priceVal}>₹12.50 / kg</Text>
          </View>
          <View style={styles.priceDivider} />
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>🥫 Metal Cans</Text>
            <Text style={styles.priceVal}>₹46.00 / kg</Text>
          </View>
        </GlassCard>
      </View>

      {/* Book Drop-off Visit */}
      <View style={styles.section}>
        <SectionTitle title="Book Drop-off Visit" />
        <GlassCard padding={20}>
          <Text style={styles.stepTitle}>Select Date</Text>
          <View style={styles.datesRow}>
            {DATES.map((d, i) => {
              const active = activeDate === i;
              return (
                <TouchableOpacity
                  key={d.num}
                  activeOpacity={0.8}
                  onPress={() => setActiveDate(i)}
                  style={[styles.datePill, active && styles.datePillActive]}
                >
                  <Text style={[styles.dateDay, active && styles.whiteText]}>{d.day}</Text>
                  <Text style={[styles.dateNum, active && styles.whiteText]}>{d.num}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={[styles.stepTitle, { marginTop: SPACING.md }]}>Select Time Slot</Text>
          <View style={styles.slotsGrid}>
            {SLOTS.map((s, i) => {
              const active = activeSlot === i;
              return (
                <TouchableOpacity
                  key={s}
                  activeOpacity={0.8}
                  onPress={() => setActiveSlot(i)}
                  style={[styles.slotPill, active && styles.slotPillActive]}
                >
                  <Text style={[styles.slotText, active && styles.whiteText]}>{s}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <EmeraldButton
            title="Book Visit Slot"
            variant="primary"
            size="lg"
            loading={loading}
            onPress={handleBookVisit}
            style={styles.bookBtn}
          />
        </GlassCard>
      </View>

      <View style={{ height: 100 }} />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  bannerCard: {
    marginVertical: SPACING.xs,
    gap: 4,
  },
  centerName: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZES.lg,
    color: COLORS.primaryDark,
  },
  ratingText: {
    fontFamily: FONTS.semiBold,
    fontSize: FONT_SIZES.xs,
    color: COLORS.successDark,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(22, 196, 91, 0.15)',
    marginVertical: SPACING.sm,
  },
  infoText: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    marginVertical: 1,
  },

  // Sections
  section: {
    marginTop: SPACING.lg,
  },

  // Prices
  pricesCard: {
    gap: SPACING.sm,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 2,
  },
  priceLabel: {
    fontFamily: FONTS.medium,
    fontSize: FONT_SIZES.sm,
    color: COLORS.text,
  },
  priceVal: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZES.sm,
    color: COLORS.primary,
  },
  priceDivider: {
    height: 1,
    backgroundColor: COLORS.border,
  },

  // Booking details
  stepTitle: {
    fontFamily: FONTS.semiBold,
    fontSize: FONT_SIZES.sm,
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  datesRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginBottom: SPACING.xs,
  },
  datePill: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surface,
    borderWidth: 1.5,
    borderColor: COLORS.border,
  },
  datePillActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  dateDay: {
    fontFamily: FONTS.regular,
    fontSize: 10,
    color: COLORS.textTertiary,
  },
  dateNum: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZES.base,
    color: COLORS.text,
    marginTop: 2,
  },
  whiteText: {
    color: '#FFFFFF',
  },
  slotsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  slotPill: {
    width: '47%',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surface,
    borderWidth: 1.5,
    borderColor: COLORS.border,
  },
  slotPillActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  slotText: {
    fontFamily: FONTS.medium,
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
  },
  bookBtn: {
    marginTop: SPACING.xl,
  },
});
