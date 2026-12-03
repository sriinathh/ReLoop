// @reloop/mobile-app — OTP verification screen: 6-digit code + resend countdown
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';

import {
  ScreenWrapper,
  ScreenHeader,
  OTPInput,
  EmeraldButton,
} from '@/components/ui';
import { COLORS, FONTS, FONT_SIZES } from '@/theme/design-system';

const RESEND_SECONDS = 25;

function formatTime(seconds: number): string {
  const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
  const ss = String(seconds % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

export default function OtpScreen(): React.JSX.Element {
  const [otp, setOtp] = useState('');
  const [secondsLeft, setSecondsLeft] = useState(RESEND_SECONDS);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(interval);
  }, [secondsLeft]);

  return (
    <ScreenWrapper
      scrollable={false}
      statusBarStyle="dark-content"
      contentContainerStyle={styles.content}
    >
      <ScreenHeader title="Verify Phone" showBack onBack={() => router.back()} />

      <View style={styles.inner}>
        {/* Phone icon */}
        <View style={styles.iconCircle}>
          <Text style={styles.iconEmoji}>📱</Text>
        </View>

        <Text style={styles.title}>Verify Phone</Text>
        <Text style={styles.subtitle}>Enter the 6-digit code sent to</Text>
        <Text style={styles.phone}>+91 98765 43210</Text>

        {/* OTP boxes */}
        <OTPInput value={otp} onChange={setOtp} length={6} style={styles.otp} />

        {/* Resend */}
        <Text style={styles.resend}>
          {secondsLeft > 0 ? (
            <>Resend Code in {formatTime(secondsLeft)}</>
          ) : (
            <Text style={styles.resendActive}>Resend Code</Text>
          )}
        </Text>

        {/* Verify */}
        <EmeraldButton
          title="Verify OTP"
          size="lg"
          onPress={() => router.replace('/(auth)/complete-profile')}
          style={styles.verify}
        />

        <Text style={styles.footer}>🔒 Secure verification powered by Firebase</Text>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 0,
  },
  inner: {
    paddingHorizontal: 24,
    marginTop: 32,
    alignItems: 'center',
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconEmoji: { fontSize: 40 },
  title: {
    fontFamily: FONTS.bold,
    fontSize: 24,
    color: '#111827',
    marginTop: 20,
  },
  subtitle: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZES.base,
    color: COLORS.textSecondary,
    marginTop: 8,
  },
  phone: {
    fontFamily: FONTS.semiBold,
    fontSize: 15,
    color: COLORS.primary,
    marginTop: 4,
  },
  otp: {
    marginTop: 40,
  },
  resend: {
    fontFamily: FONTS.regular,
    fontSize: 13,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 16,
  },
  resendActive: {
    fontFamily: FONTS.semiBold,
    color: COLORS.primary,
  },
  verify: {
    marginTop: 40,
  },
  footer: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZES.xs,
    color: COLORS.textTertiary,
    textAlign: 'center',
    marginTop: 20,
  },
});
