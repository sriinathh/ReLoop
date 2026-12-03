// @reloop/mobile-app — Book Pickup screen
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';

import {
  GlassCard,
  EmeraldButton,
  ScreenWrapper,
  ScreenHeader,
  SectionTitle,
  InputField,
} from '@/components/ui';
import {
  COLORS,
  FONTS,
  FONT_SIZES,
  SPACING,
  RADIUS,
} from '@/theme/design-system';

const TIME_SLOTS = ['8:00 AM', '10:00 AM', '12:00 PM', '2:00 PM', '4:00 PM', '6:00 PM'];

const PAYMENT_METHODS = [
  { id: 'wallet', icon: '💰', label: 'ReLoop Wallet', balance: '₹245.80' },
  { id: 'upi', icon: '📱', label: 'UPI', hint: 'Google Pay, PhonePe, etc.' },
  { id: 'cash', icon: '💵', label: 'Cash on Pickup', hint: 'Pay when collected' },
];

const DATES = [
  { day: 'Mon', date: 15 },
  { day: 'Tue', date: 16 },
  { day: 'Wed', date: 17 },
  { day: 'Thu', date: 18 },
  { day: 'Fri', date: 19 },
  { day: 'Sat', date: 20 },
  { day: 'Sun', date: 21 },
];

export default function BookPickupScreen(): React.JSX.Element {
  const [activeDate, setActiveDate] = useState(0);
  const [activeSlot, setActiveSlot] = useState(1);
  const [activePayment, setActivePayment] = useState('wallet');

  return (
    <ScreenWrapper scrollable statusBarStyle="dark-content">
      <ScreenHeader title="Book Pickup" showBack />

      {/* Waste summary */}
      <GlassCard variant="green" padding={16} style={styles.mt8}>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryEmoji}>🍾</Text>
          <View style={styles.flex1}>
            <Text style={styles.summaryTitle}>Plastic Bottle</Text>
            <Text style={styles.summaryMeta}>Est: ₹6.48 · 350g</Text>
          </View>
        </View>
      </GlassCard>

      {/* Pickup address */}
      <GlassCard variant="default" padding={20} style={styles.mt16}>
        <SectionTitle title="📍 Pickup Address" />
        <InputField placeholder="Enter your complete address" leftIcon={<Text style={styles.icon}>📍</Text>} />
        <View style={styles.row}>
          <InputField placeholder="City" containerStyle={styles.cityInput} />
          <InputField placeholder="PIN" keyboardType="number-pad" containerStyle={styles.pinInput} />
        </View>
        <TouchableOpacity hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <Text style={styles.link}>Use Current Location</Text>
        </TouchableOpacity>
      </GlassCard>

      {/* Schedule */}
      <GlassCard variant="default" padding={20} style={styles.mt12}>
        <SectionTitle title="📅 Schedule Pickup" />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.datesRow}
        >
          {DATES.map((d, i) => {
            const active = i === activeDate;
            return (
              <TouchableOpacity
                key={i}
                onPress={() => setActiveDate(i)}
                activeOpacity={0.8}
                style={[styles.datePill, active && styles.datePillActive]}
              >
                <Text style={[styles.dateDay, active && styles.dateTextActive]}>{d.day}</Text>
                <Text style={[styles.dateNum, active && styles.dateTextActive]}>{d.date}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <Text style={styles.slotLabel}>Select Time Slot</Text>
        <View style={styles.slotGrid}>
          {TIME_SLOTS.map((slot, i) => {
            const active = i === activeSlot;
            return (
              <TouchableOpacity
                key={slot}
                onPress={() => setActiveSlot(i)}
                activeOpacity={0.8}
                style={[styles.slotPill, active && styles.slotPillActive]}
              >
                <Text style={[styles.slotText, active && styles.slotTextActive]}>{slot}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </GlassCard>

      {/* Special instructions */}
      <GlassCard variant="default" padding={20} style={styles.mt12}>
        <InputField
          label="Special Instructions"
          placeholder="Any special instructions..."
          multiline
          numberOfLines={3}
          inputContainerStyle={styles.multiline}
        />
      </GlassCard>

      {/* Payment method */}
      <GlassCard variant="default" padding={20} style={styles.mt12}>
        <SectionTitle title="💳 Payment Method" />
        {PAYMENT_METHODS.map((m) => {
          const active = m.id === activePayment;
          return (
            <TouchableOpacity
              key={m.id}
              onPress={() => setActivePayment(m.id)}
              activeOpacity={0.8}
              style={[styles.payRow, active && styles.payRowActive]}
            >
              <View style={styles.payIconCircle}>
                <Text style={styles.payIcon}>{m.icon}</Text>
              </View>
              <View style={styles.flex1}>
                <Text style={styles.payLabel}>{m.label}</Text>
                <Text style={styles.payHint}>{m.balance ?? m.hint}</Text>
              </View>
              <View style={[styles.radio, active && styles.radioActive]}>
                {active && <View style={styles.radioDot} />}
              </View>
            </TouchableOpacity>
          );
        })}
      </GlassCard>

      {/* Order summary */}
      <GlassCard variant="gradient-green" padding={20} style={styles.mt12}>
        <View style={styles.orderRow}>
          <Text style={styles.orderLabel}>Estimated Value</Text>
          <Text style={styles.orderValue}>₹6.48</Text>
        </View>
        <View style={styles.orderRow}>
          <Text style={styles.orderLabel}>Platform Fee (5%)</Text>
          <Text style={styles.orderValue}>₹0.32</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.orderRow}>
          <Text style={styles.receiveLabel}>You Receive</Text>
          <Text style={styles.receiveValue}>₹6.16</Text>
        </View>
      </GlassCard>

      <EmeraldButton
        title="Confirm Pickup →"
        variant="primary"
        size="xl"
        onPress={() => router.push('/track/demo')}
        style={styles.mt24}
      />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  mt8: { marginTop: SPACING.sm },
  mt12: { marginTop: SPACING.md },
  mt16: { marginTop: SPACING.base },
  mt24: { marginTop: SPACING.xl },
  flex1: { flex: 1 },
  icon: { fontSize: 18 },
  summaryRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.md },
  summaryEmoji: { fontSize: 40 },
  summaryTitle: { fontFamily: FONTS.semiBold, fontSize: FONT_SIZES.base, color: COLORS.text },
  summaryMeta: { fontFamily: FONTS.regular, fontSize: FONT_SIZES.sm, color: COLORS.textSecondary, marginTop: 2 },
  row: { flexDirection: 'row', gap: SPACING.md },
  cityInput: { flex: 1 },
  pinInput: { flex: 0.8 },
  link: { fontFamily: FONTS.semiBold, fontSize: 13, color: COLORS.primary, marginTop: SPACING.sm },
  datesRow: { gap: SPACING.sm, paddingVertical: SPACING.xs },
  datePill: {
    width: 56,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.surface,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    alignItems: 'center',
    gap: 4,
  },
  datePillActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  dateDay: { fontFamily: FONTS.medium, fontSize: FONT_SIZES.xs, color: COLORS.textSecondary },
  dateNum: { fontFamily: FONTS.bold, fontSize: FONT_SIZES.lg, color: COLORS.text },
  dateTextActive: { color: '#FFFFFF' },
  slotLabel: { fontFamily: FONTS.medium, fontSize: FONT_SIZES.sm, color: COLORS.text, marginTop: SPACING.base, marginBottom: SPACING.sm },
  slotGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  slotPill: {
    width: '47%',
    height: 48,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surface,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  slotPillActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  slotText: { fontFamily: FONTS.medium, fontSize: FONT_SIZES.sm, color: COLORS.textSecondary },
  slotTextActive: { color: '#FFFFFF' },
  multiline: { minHeight: 88, alignItems: 'flex-start', paddingTop: SPACING.md },
  payRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    padding: SPACING.md,
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    marginBottom: SPACING.sm,
  },
  payRowActive: { borderColor: COLORS.primary, backgroundColor: COLORS.primaryLighter },
  payIconCircle: {
    width: 48,
    height: 48,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  payIcon: { fontSize: 22 },
  payLabel: { fontFamily: FONTS.semiBold, fontSize: FONT_SIZES.base, color: COLORS.text },
  payHint: { fontFamily: FONTS.regular, fontSize: FONT_SIZES.sm, color: COLORS.textSecondary, marginTop: 2 },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: COLORS.borderInput,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioActive: { borderColor: COLORS.primary },
  radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: COLORS.primary },
  orderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: SPACING.sm },
  orderLabel: { fontFamily: FONTS.regular, fontSize: FONT_SIZES.base, color: COLORS.textSecondary },
  orderValue: { fontFamily: FONTS.medium, fontSize: FONT_SIZES.base, color: COLORS.text },
  divider: { height: 1, backgroundColor: COLORS.borderStrong, marginVertical: SPACING.sm },
  receiveLabel: { fontFamily: FONTS.bold, fontSize: FONT_SIZES.md, color: COLORS.text },
  receiveValue: { fontFamily: FONTS.bold, fontSize: FONT_SIZES.md, color: COLORS.primary },
});
