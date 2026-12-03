// @reloop/mobile-app — Edit Profile screen (premium UI)
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Switch,
} from 'react-native';

import { GlassCard, EmeraldButton, InputField, ScreenWrapper, ScreenHeader } from '@/components/ui';
import { COLORS, FONTS, FONT_SIZES, SPACING, SHADOWS } from '@/theme/design-system';

export default function EditProfileScreen(): React.JSX.Element {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const trackColor = { false: COLORS.border, true: COLORS.primary };

  return (
    <ScreenWrapper scrollable contentContainerStyle={styles.content}>
      <ScreenHeader
        title="Edit Profile"
        showBack
        rightAction={
          <TouchableOpacity onPress={() => router.back()} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <Text style={styles.saveAction}>Save</Text>
          </TouchableOpacity>
        }
      />

      {/* Avatar */}
      <View style={styles.avatarSection}>
        <View style={styles.avatarWrap}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarEmoji}>🧑‍🦱</Text>
          </View>
          <View style={styles.cameraBadge}>
            <Text style={styles.cameraIcon}>📷</Text>
          </View>
        </View>
        <TouchableOpacity activeOpacity={0.7}>
          <Text style={styles.changePhoto}>Change Photo</Text>
        </TouchableOpacity>
      </View>

      {/* Form */}
      <GlassCard padding={SPACING.lg} style={styles.card}>
        <InputField
          label="Full Name"
          defaultValue="Arpitha Reddy"
          leftIcon={<Text style={styles.inputIcon}>👤</Text>}
        />
        <InputField
          label="Email"
          defaultValue="arpitha@example.com"
          keyboardType="email-address"
          autoCapitalize="none"
          leftIcon={<Text style={styles.inputIcon}>✉️</Text>}
        />
        <InputField
          label="Phone"
          defaultValue="+91 98765 43210"
          editable={false}
          leftIcon={<Text style={styles.inputIcon}>📱</Text>}
          hint="Phone number can't be changed"
        />
        <InputField
          label="UPI ID"
          placeholder="yourname@upi"
          autoCapitalize="none"
          leftIcon={<Text style={styles.inputIcon}>💳</Text>}
        />
        <InputField
          label="Address"
          placeholder="Your address"
          leftIcon={<Text style={styles.inputIcon}>📍</Text>}
          containerStyle={{ marginBottom: 0 }}
        />
      </GlassCard>

      {/* Preferences */}
      <GlassCard padding={SPACING.lg} style={styles.cardSm}>
        <Text style={styles.cardTitle}>Preferences</Text>

        <TouchableOpacity style={styles.prefRow} activeOpacity={0.7}>
          <Text style={styles.prefLabel}>Language</Text>
          <Text style={styles.prefValue}>English →</Text>
        </TouchableOpacity>
        <View style={styles.prefDivider} />

        <View style={styles.prefRow}>
          <Text style={styles.prefLabel}>Notifications</Text>
          <Switch
            value={notifications}
            onValueChange={setNotifications}
            trackColor={trackColor}
            thumbColor="#FFFFFF"
          />
        </View>
        <View style={styles.prefDivider} />

        <View style={styles.prefRow}>
          <Text style={styles.prefLabel}>Dark Mode</Text>
          <Switch
            value={darkMode}
            onValueChange={setDarkMode}
            trackColor={trackColor}
            thumbColor="#FFFFFF"
          />
        </View>
      </GlassCard>

      <EmeraldButton
        title="Save Changes"
        size="lg"
        style={styles.saveBtn}
        onPress={() => router.back()}
      />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: SPACING['5xl'] },
  saveAction: { fontFamily: FONTS.semiBold, fontSize: FONT_SIZES.base, color: COLORS.primary },
  inputIcon: { fontSize: 18 },

  // Avatar
  avatarSection: { alignItems: 'center', marginTop: SPACING.sm, gap: SPACING.sm },
  avatarWrap: { width: 100, height: 100 },
  avatarCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: COLORS.borderStrong,
  },
  avatarEmoji: { fontSize: 52 },
  cameraBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: COLORS.background,
    ...SHADOWS.button,
  },
  cameraIcon: { fontSize: 14 },
  changePhoto: { fontFamily: FONTS.medium, fontSize: FONT_SIZES.sm, color: COLORS.primary },

  // Cards
  card: { marginTop: SPACING.lg },
  cardSm: { marginTop: SPACING.md },
  cardTitle: {
    fontFamily: FONTS.semiBold,
    fontSize: FONT_SIZES.md,
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  prefRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 44,
  },
  prefLabel: { fontFamily: FONTS.medium, fontSize: FONT_SIZES.base, color: COLORS.text },
  prefValue: { fontFamily: FONTS.regular, fontSize: FONT_SIZES.sm, color: COLORS.textSecondary },
  prefDivider: { height: 1, backgroundColor: COLORS.border },

  saveBtn: { marginTop: SPACING.xl },
});
