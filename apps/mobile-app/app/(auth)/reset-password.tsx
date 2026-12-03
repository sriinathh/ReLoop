// @reloop/mobile-app — Reset Password Screen (premium UI)
import { router } from 'expo-router';
import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';

import { GlassCard, EmeraldButton, InputField, ScreenWrapper, ScreenHeader } from '@/components/ui';
import { COLORS, FONTS, FONT_SIZES, SPACING, RADIUS } from '@/theme/design-system';

export default function ResetPasswordScreen(): React.JSX.Element {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const hasLength = password.length >= 8;
  const hasCapital = /[A-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);

  const handleResetPress = () => {
    if (!password || !confirmPassword) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }
    if (!hasLength || !hasCapital || !hasNumber || !hasSpecial) {
      Alert.alert('Error', 'Password does not meet the security requirements');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      Alert.alert('Success 🎉', 'Your password has been successfully reset. Please log in.', [
        {
          text: 'Go to Login',
          onPress: () => router.replace('/(auth)/login'),
        },
      ]);
    }, 1500);
  };

  return (
    <ScreenWrapper scrollable statusBarStyle="dark-content">
      <ScreenHeader title="Reset Password" showBack />

      <View style={styles.container}>
        <Text style={styles.title}>Create New Password</Text>
        <Text style={styles.subtitle}>
          Your new password must be different from previously used passwords.
        </Text>

        <GlassCard padding={20} style={styles.card}>
          <InputField
            label="New Password"
            placeholder="••••••••"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            leftIcon={<Text style={styles.inputIcon}>🔒</Text>}
          />

          <InputField
            label="Confirm Password"
            placeholder="••••••••"
            secureTextEntry
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            leftIcon={<Text style={styles.inputIcon}>🔒</Text>}
          />

          {/* Password requirements widget */}
          <View style={styles.reqContainer}>
            <Text style={styles.reqHeader}>Password Requirements:</Text>
            <View style={styles.reqRow}>
              <Text style={[styles.reqDot, hasLength && styles.reqDotActive]}>
                {hasLength ? '✓' : '•'}
              </Text>
              <Text style={[styles.reqText, hasLength && styles.reqTextActive]}>
                At least 8 characters long
              </Text>
            </View>
            <View style={styles.reqRow}>
              <Text style={[styles.reqDot, hasCapital && styles.reqDotActive]}>
                {hasCapital ? '✓' : '•'}
              </Text>
              <Text style={[styles.reqText, hasCapital && styles.reqTextActive]}>
                At least 1 uppercase letter
              </Text>
            </View>
            <View style={styles.reqRow}>
              <Text style={[styles.reqDot, hasNumber && styles.reqDotActive]}>
                {hasNumber ? '✓' : '•'}
              </Text>
              <Text style={[styles.reqText, hasNumber && styles.reqTextActive]}>
                At least 1 number
              </Text>
            </View>
            <View style={styles.reqRow}>
              <Text style={[styles.reqDot, hasSpecial && styles.reqDotActive]}>
                {hasSpecial ? '✓' : '•'}
              </Text>
              <Text style={[styles.reqText, hasSpecial && styles.reqTextActive]}>
                At least 1 special character
              </Text>
            </View>
          </View>

          <EmeraldButton
            title="Reset Password"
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
    paddingVertical: SPACING.md,
    alignItems: 'center',
  },
  title: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZES['2xl'],
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: SPACING.xs,
    marginTop: SPACING.base,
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
    marginTop: SPACING.md,
  },
  reqContainer: {
    marginVertical: SPACING.sm,
    padding: SPACING.sm,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    width: '100%',
    gap: 4,
  },
  reqHeader: {
    fontFamily: FONTS.semiBold,
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    marginBottom: 2,
  },
  reqRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  reqDot: {
    fontSize: 12,
    fontFamily: FONTS.bold,
    color: COLORS.textTertiary,
    width: 14,
    textAlign: 'center',
  },
  reqDotActive: {
    color: COLORS.success,
  },
  reqText: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
  },
  reqTextActive: {
    color: COLORS.success,
  },
});
