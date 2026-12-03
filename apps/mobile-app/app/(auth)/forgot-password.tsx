// @reloop/mobile-app — Forgot Password Screen (premium UI)
import { router } from 'expo-router';
import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';

import { GlassCard, EmeraldButton, InputField, ScreenWrapper, ScreenHeader } from '@/components/ui';
import { COLORS, FONTS, FONT_SIZES, SPACING, RADIUS } from '@/theme/design-system';

export default function ForgotPasswordScreen(): React.JSX.Element {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleResetPress = () => {
    if (!email) {
      Alert.alert('Error', 'Please enter your email address');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      Alert.alert('Link Sent', 'A password reset link has been sent to your email address.', [
        {
          text: 'OK',
          onPress: () => router.push('/(auth)/reset-password' as never),
        },
      ]);
    }, 1500);
  };

  return (
    <ScreenWrapper scrollable={false} statusBarStyle="dark-content">
      <ScreenHeader title="Forgot Password" showBack />

      <View style={styles.container}>
        <View style={styles.iconCircle}>
          <Text style={styles.emoji}>🔑</Text>
        </View>

        <Text style={styles.title}>Forgot Password?</Text>
        <Text style={styles.subtitle}>
          {"Enter your registered email address and we'll send you a link to reset your password."}
        </Text>

        <GlassCard padding={20} style={styles.card}>
          <InputField
            label="Email Address"
            placeholder="name@example.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            leftIcon={<Text style={styles.inputIcon}>📧</Text>}
          />

          <EmeraldButton
            title="Send Reset Link"
            variant="primary"
            size="lg"
            loading={loading}
            onPress={handleResetPress}
            style={styles.btn}
          />
        </GlassCard>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 60,
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.lg,
  },
  emoji: {
    fontSize: 36,
  },
  title: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZES['2xl'],
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: SPACING.sm,
  },
  subtitle: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: SPACING.md,
    marginBottom: SPACING.xl,
  },
  card: {
    width: '100%',
  },
  inputIcon: {
    fontSize: 16,
  },
  btn: {
    marginTop: SPACING.base,
  },
});
