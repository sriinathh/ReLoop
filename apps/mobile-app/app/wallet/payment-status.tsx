// @reloop/mobile-app — Withdrawal/Payment Status Screen (premium UI)
import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { View, Text, StyleSheet, Share, Alert, TouchableOpacity } from 'react-native';

import { GlassCard, EmeraldButton, Divider } from '@/components/ui';
import { COLORS, FONTS, FONT_SIZES, SPACING, RADIUS, SHADOWS } from '@/theme/design-system';

export default function PaymentStatusScreen(): React.JSX.Element {
  const { status, amount } = useLocalSearchParams();
  const isSuccess = status === 'success';

  const handleShare = async () => {
    try {
      await Share.share({
        message: `ReLoop Withdrawal of ₹${amount || '0.00'} was successful! Ref: TXN-${Math.floor(Math.random() * 900000 + 100000)}`,
      });
    } catch (error) {
      Alert.alert('Error', 'Unable to share transaction receipt');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {/* Status Indicator */}
        <View style={[styles.statusIconBg, isSuccess ? styles.bgSuccess : styles.bgFail]}>
          <Text style={styles.statusIconText}>{isSuccess ? '✓' : '✗'}</Text>
        </View>

        <Text style={styles.statusTitle}>
          {isSuccess ? 'Withdrawal Successful!' : 'Withdrawal Failed'}
        </Text>
        <Text style={styles.statusDesc}>
          {isSuccess
            ? 'Your funds have been transferred successfully to your account.'
            : 'Something went wrong while processing your payment. Please try again.'}
        </Text>

        {/* Transaction Receipt Card */}
        <GlassCard padding={20} style={styles.receiptCard}>
          <Text style={styles.receiptHeader}>Transaction Receipt</Text>
          <Divider style={styles.divider} />

          <View style={styles.row}>
            <Text style={styles.label}>Amount</Text>
            <Text style={[styles.val, styles.primaryVal]}>₹{amount || '0.00'}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Status</Text>
            <Text style={[styles.val, isSuccess ? styles.colorSuccess : styles.colorFail]}>
              {isSuccess ? 'Completed' : 'Failed'}
            </Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Transaction ID</Text>
            <Text style={styles.val}>TXN-{Math.floor(Math.random() * 900000 + 100000)}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Date & Time</Text>
            <Text style={styles.val}>Today, {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</Text>
          </View>
        </GlassCard>

        {/* Share Button */}
        {isSuccess && (
          <TouchableOpacity style={styles.shareLink} onPress={handleShare} activeOpacity={0.7}>
            <Text style={styles.shareText}>📤 Share Receipt</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Done CTA */}
      <EmeraldButton
        title={isSuccess ? 'Back to Wallet' : 'Retry Transfer'}
        variant="primary"
        size="lg"
        onPress={() => (isSuccess ? router.replace('/(tabs)/wallet') : router.back())}
        style={styles.doneBtn}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: SPACING.base,
    paddingTop: 100,
    paddingBottom: SPACING.xl,
    justifyContent: 'space-between',
  },
  content: {
    alignItems: 'center',
    width: '100%',
  },
  statusIconBg: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.lg,
  },
  bgSuccess: {
    backgroundColor: COLORS.successLight,
  },
  bgFail: {
    backgroundColor: COLORS.errorLight,
  },
  statusIconText: {
    fontFamily: FONTS.bold,
    fontSize: 42,
  },
  colorSuccess: {
    color: COLORS.success,
  },
  colorFail: {
    color: COLORS.error,
  },
  statusTitle: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZES['2xl'],
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  statusDesc: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: SPACING.md,
    marginBottom: SPACING.xl,
  },

  // Receipt Card
  receiptCard: {
    width: '100%',
  },
  receiptHeader: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZES.base,
    color: COLORS.text,
    textAlign: 'center',
  },
  divider: {
    marginVertical: SPACING.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  label: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
  },
  val: {
    fontFamily: FONTS.medium,
    fontSize: FONT_SIZES.xs,
    color: COLORS.text,
  },
  primaryVal: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZES.base,
    color: COLORS.primaryDark,
  },
  shareLink: {
    marginTop: SPACING.md,
  },
  shareText: {
    fontFamily: FONTS.semiBold,
    fontSize: FONT_SIZES.sm,
    color: COLORS.primary,
  },
  doneBtn: {
    width: '100%',
  },
});
