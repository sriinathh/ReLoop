// @reloop/mobile-app — Wallet Withdrawal Screen (premium UI)
import { router } from 'expo-router';
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';

import { GlassCard, ScreenWrapper, ScreenHeader, SectionTitle, InputField, EmeraldButton } from '@/components/ui';
import { COLORS, FONTS, FONT_SIZES, SPACING, RADIUS, SHADOWS } from '@/theme/design-system';

const PRESETS = [100, 250, 500];

export default function WithdrawMoneyScreen(): React.JSX.Element {
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState<'upi' | 'bank'>('upi');
  const [upiId, setUpiId] = useState('');
  const [accountNo, setAccountNo] = useState('');
  const [ifsc, setIfsc] = useState('');
  const [loading, setLoading] = useState(false);

  const handleWithdraw = () => {
    const numericAmt = parseFloat(amount);
    if (!amount || isNaN(numericAmt) || numericAmt <= 0) {
      Alert.alert('Error', 'Please enter a valid amount');
      return;
    }
    if (numericAmt > 245.80) {
      Alert.alert('Insufficient Funds', 'Amount exceeds your wallet balance of ₹245.80');
      return;
    }
    if (method === 'upi' && !upiId) {
      Alert.alert('Error', 'Please enter a valid UPI ID');
      return;
    }
    if (method === 'bank' && (!accountNo || !ifsc)) {
      Alert.alert('Error', 'Please enter your bank account number and IFSC code');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      // Route to success payment status screen
      router.push({
        pathname: '/wallet/payment-status',
        params: { status: 'success', amount: amount },
      } as never);
    }, 1800);
  };

  return (
    <ScreenWrapper scrollable statusBarStyle="dark-content">
      <ScreenHeader title="Withdraw Money" showBack />

      {/* Balance Card */}
      <GlassCard variant="green" padding={20} style={styles.balanceCard}>
        <Text style={styles.balanceLabel}>Available for Withdrawal</Text>
        <Text style={styles.balanceVal}>₹245.80</Text>
      </GlassCard>

      {/* Amount Input */}
      <View style={styles.section}>
        <SectionTitle title="Enter Amount" />
        <GlassCard padding={20} style={styles.amountCard}>
          <InputField
            placeholder="₹0.00"
            value={amount}
            onChangeText={setAmount}
            keyboardType="numeric"
            leftIcon={<Text style={styles.currencyIcon}>₹</Text>}
            inputStyle={styles.amountInput}
            containerStyle={styles.amountContainer}
          />

          {/* Preset Buttons */}
          <View style={styles.presetsRow}>
            {PRESETS.map((preset) => (
              <TouchableOpacity
                key={preset}
                activeOpacity={0.8}
                onPress={() => setAmount(preset.toString())}
                style={styles.presetPill}
              >
                <Text style={styles.presetText}>+₹{preset}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </GlassCard>
      </View>

      {/* Withdrawal Methods */}
      <View style={styles.section}>
        <SectionTitle title="Withdraw To" />
        <View style={styles.tabRow}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setMethod('upi')}
            style={[styles.tabBtn, method === 'upi' && styles.tabBtnActive]}
          >
            <Text style={[styles.tabText, method === 'upi' && styles.tabTextActive]}>📱 UPI Transfer</Text>
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setMethod('bank')}
            style={[styles.tabBtn, method === 'bank' && styles.tabBtnActive]}
          >
            <Text style={[styles.tabText, method === 'bank' && styles.tabTextActive]}>🏦 Bank Account</Text>
          </TouchableOpacity>
        </View>

        <GlassCard padding={20} style={styles.formCard}>
          {method === 'upi' ? (
            <InputField
              label="UPI ID"
              placeholder="username@bank"
              value={upiId}
              onChangeText={setUpiId}
              autoCapitalize="none"
              leftIcon={<Text style={styles.inputIcon}>💳</Text>}
            />
          ) : (
            <View style={styles.bankFields}>
              <InputField
                label="Account Number"
                placeholder="1234567890"
                value={accountNo}
                onChangeText={setAccountNo}
                keyboardType="numeric"
                leftIcon={<Text style={styles.inputIcon}>🏦</Text>}
              />
              <InputField
                label="IFSC Code"
                placeholder="SBIN0001234"
                value={ifsc}
                onChangeText={setIfsc}
                autoCapitalize="characters"
                leftIcon={<Text style={styles.inputIcon}>🔑</Text>}
              />
            </View>
          )}
        </GlassCard>
      </View>

      {/* Action Button */}
      <EmeraldButton
        title="Confirm Withdrawal"
        variant="primary"
        size="lg"
        loading={loading}
        onPress={handleWithdraw}
        style={styles.actionBtn}
      />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  balanceCard: {
    marginVertical: SPACING.xs,
    alignItems: 'center',
    gap: 4,
  },
  balanceLabel: {
    fontFamily: FONTS.medium,
    fontSize: FONT_SIZES.xs,
    color: COLORS.primaryDark,
    textTransform: 'uppercase',
  },
  balanceVal: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZES['3xl'],
    color: COLORS.primaryDark,
  },

  // Sections
  section: {
    marginTop: SPACING.lg,
  },

  // Amount
  amountCard: {
    alignItems: 'center',
    gap: SPACING.base,
  },
  amountContainer: {
    marginBottom: 0,
    width: '100%',
  },
  amountInput: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZES.xl,
    color: COLORS.primaryDark,
  },
  currencyIcon: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZES.lg,
    color: COLORS.primaryDark,
  },
  presetsRow: {
    flexDirection: 'row',
    gap: SPACING.md,
    justifyContent: 'center',
  },
  presetPill: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.base,
    paddingVertical: 8,
  },
  presetText: {
    fontFamily: FONTS.semiBold,
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
  },

  // Method selector
  tabRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  tabBtn: {
    flex: 1,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.full,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
  },
  tabBtnActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  tabText: {
    fontFamily: FONTS.medium,
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
  },
  tabTextActive: {
    color: '#FFFFFF',
  },
  formCard: {
    width: '100%',
  },
  bankFields: {
    gap: 4,
  },
  inputIcon: {
    fontSize: 16,
  },
  actionBtn: {
    marginTop: SPACING.xl,
  },
});
