// @reloop/mobile-app — Login screen: social auth + email login
import { router } from 'expo-router';
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

import {
  ScreenWrapper,
  SocialLoginButton,
  DividerText,
  EmeraldButton,
} from '@/components/ui';
import { COLORS, FONTS, FONT_SIZES } from '@/theme/design-system';

export default function LoginScreen(): React.JSX.Element {
  return (
    <ScreenWrapper statusBarStyle="dark-content">
      {/* Header */}
      <Text style={styles.title}>Welcome Back! 👋</Text>
      <Text style={styles.subtitle}>Login to continue</Text>

      {/* Social buttons */}
      <View style={styles.socials}>
        <SocialLoginButton provider="google" onPress={() => router.replace('/(tabs)')} />
        <SocialLoginButton provider="apple" onPress={() => router.replace('/(tabs)')} />
        <SocialLoginButton provider="phone" onPress={() => router.push('/(auth)/otp')} />
        <SocialLoginButton provider="email" onPress={() => router.push('/(auth)/register')} />
      </View>

      {/* Terms */}
      <Text style={styles.terms}>
        By continuing, you agree to our{'\n'}
        <Text style={styles.termsLink}>Terms & Conditions</Text> and{' '}
        <Text style={styles.termsLink}>Privacy Policy</Text>
      </Text>

      {/* Divider */}
      <DividerText text="or" />

      {/* Email login */}
      <EmeraldButton
        title="Login with Email"
        variant="outline"
        size="lg"
        onPress={() => router.push('/(auth)/register')}
      />

      {/* Bottom link */}
      <View style={styles.bottomLink}>
        <Text style={styles.bottomText}>{"Don't have an account? "}</Text>
        <TouchableOpacity
          onPress={() => router.push('/(auth)/register')}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Text style={styles.signUp}>Sign Up</Text>
        </TouchableOpacity>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  title: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZES['3xl'],
    color: '#111827',
    marginTop: 40,
  },
  subtitle: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZES.base,
    color: COLORS.textSecondary,
    marginTop: 6,
  },
  socials: {
    marginTop: 40,
  },
  terms: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 8,
  },
  termsLink: {
    fontFamily: FONTS.medium,
    color: COLORS.primary,
  },
  bottomLink: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 28,
  },
  bottomText: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZES.base,
    color: COLORS.textSecondary,
  },
  signUp: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZES.base,
    color: COLORS.primary,
  },
});
