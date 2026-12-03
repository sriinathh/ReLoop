// @reloop/mobile-app — Register screen: create account form + social sign-up
import { router } from 'expo-router';
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

import {
  ScreenWrapper,
  ScreenHeader,
  InputField,
  EmeraldButton,
  DividerText,
  SocialIconRow,
} from '@/components/ui';
import { COLORS, FONTS, FONT_SIZES, SPACING } from '@/theme/design-system';

export default function RegisterScreen(): React.JSX.Element {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  return (
    <ScreenWrapper statusBarStyle="dark-content" contentContainerStyle={styles.content}>
      <ScreenHeader title="Create Account" showBack onBack={() => router.back()} />

      {/* Header section */}
      <Text style={styles.title}>Create Account</Text>
      <Text style={styles.subtitle}>Join ReLoop and start your green journey</Text>

      {/* Form */}
      <View style={styles.form}>
        <InputField
          label="Full Name"
          placeholder="Enter your full name"
          leftIcon={<Text style={styles.icon}>👤</Text>}
          value={fullName}
          onChangeText={setFullName}
        />
        <InputField
          label="Email Address"
          placeholder="Enter your email"
          leftIcon={<Text style={styles.icon}>✉️</Text>}
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />
        <InputField
          label="Phone Number"
          placeholder="+91 00000 00000"
          leftIcon={<Text style={styles.icon}>📱</Text>}
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
        />
        <InputField
          label="Password"
          placeholder="Create a strong password"
          leftIcon={<Text style={styles.icon}>🔒</Text>}
          isPassword
          value={password}
          onChangeText={setPassword}
        />

        <EmeraldButton
          title="Create Account"
          size="lg"
          onPress={() => router.push('/(auth)/otp')}
          style={styles.submit}
        />
      </View>

      {/* Divider */}
      <DividerText text="or sign up with" />

      <SocialIconRow
        providers={['google', 'apple', 'phone']}
        onPress={() => router.push('/(auth)/otp')}
      />

      {/* Bottom link */}
      <View style={styles.bottomLink}>
        <Text style={styles.bottomText}>Already have an account? </Text>
        <TouchableOpacity
          onPress={() => router.back()}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Text style={styles.loginLink}>Login</Text>
        </TouchableOpacity>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 0,
  },
  title: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZES['3xl'],
    color: '#111827',
    marginTop: SPACING.sm,
    paddingHorizontal: SPACING.base,
  },
  subtitle: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZES.base,
    color: COLORS.textSecondary,
    marginTop: 4,
    paddingHorizontal: SPACING.base,
  },
  form: {
    marginTop: 24,
    paddingHorizontal: SPACING.base,
  },
  icon: { fontSize: 18 },
  submit: { marginTop: SPACING.sm },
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
  loginLink: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZES.base,
    color: COLORS.primary,
  },
});
