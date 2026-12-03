// @reloop/mobile-app — Complete Profile screen (UI only)
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EmeraldButton, ScreenHeader, InputField } from '@/components/ui';
import { COLORS, FONTS, FONT_SIZES, SPACING, RADIUS, SHADOWS } from '@/theme/design-system';

export default function CompleteProfileScreen(): React.JSX.Element {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [pin, setPin] = useState('');
  const [upi, setUpi] = useState('');

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <StatusBar style="dark" />
      <ScreenHeader title="Complete Profile" showBack />

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.subtitle}>Add your details</Text>

        {/* Avatar */}
        <View style={styles.avatarSection}>
          <TouchableOpacity activeOpacity={0.85} style={styles.avatarCircle}>
            <Text style={styles.avatarEmoji}>🧑</Text>
            <View style={styles.cameraBadge}>
              <Text style={styles.cameraEmoji}>📷</Text>
            </View>
          </TouchableOpacity>
          <Text style={styles.addPhoto}>Add Photo</Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          <InputField
            label="Full Name"
            placeholder="Your full name"
            value={fullName}
            onChangeText={setFullName}
            leftIcon={<Text style={styles.inputIcon}>👤</Text>}
          />
          <InputField
            label="Email"
            placeholder="your@email.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            leftIcon={<Text style={styles.inputIcon}>✉️</Text>}
          />
          <InputField
            label="Phone Number"
            placeholder="+91 00000 00000"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            leftIcon={<Text style={styles.inputIcon}>📱</Text>}
          />
          <InputField
            label="Address"
            placeholder="Your full address"
            value={address}
            onChangeText={setAddress}
            leftIcon={<Text style={styles.inputIcon}>📍</Text>}
          />
          <InputField
            label="City"
            placeholder="City name"
            value={city}
            onChangeText={setCity}
            leftIcon={<Text style={styles.inputIcon}>🏙️</Text>}
          />

          <View style={styles.row}>
            <InputField
              label="State"
              placeholder="State"
              value={state}
              onChangeText={setState}
              containerStyle={styles.stateField}
            />
            <InputField
              label="PIN Code"
              placeholder="000000"
              value={pin}
              onChangeText={setPin}
              keyboardType="number-pad"
              containerStyle={styles.pinField}
            />
          </View>

          <InputField
            label="UPI ID (Optional)"
            placeholder="yourname@upi"
            value={upi}
            onChangeText={setUpi}
            autoCapitalize="none"
            leftIcon={<Text style={styles.inputIcon}>💳</Text>}
          />

          <EmeraldButton
            title="Next →"
            size="lg"
            style={styles.nextBtn}
            onPress={() => router.push('/(auth)/aadhaar-verification')}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  scrollContent: { paddingBottom: SPACING['4xl'] },
  subtitle: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZES.base,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: SPACING.sm,
  },
  avatarSection: { alignItems: 'center', marginTop: SPACING.xl },
  avatarCircle: {
    width: 100,
    height: 100,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.card,
  },
  avatarEmoji: { fontSize: 50 },
  cameraBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 28,
    height: 28,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: COLORS.background,
  },
  cameraEmoji: { fontSize: 14 },
  addPhoto: {
    fontFamily: FONTS.medium,
    fontSize: FONT_SIZES.sm,
    color: COLORS.primary,
    marginTop: SPACING.sm,
  },
  form: { marginTop: SPACING['2xl'], paddingHorizontal: SPACING.lg },
  inputIcon: { fontSize: 16 },
  row: { flexDirection: 'row', gap: SPACING.md },
  stateField: { flex: 1 },
  pinField: { flex: 0.8 },
  nextBtn: { marginTop: SPACING.base },
});
