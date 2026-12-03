// @reloop/mobile-app — Settings screen (premium UI)
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Switch,
  Alert,
} from 'react-native';

import { GlassCard, ScreenWrapper, ScreenHeader } from '@/components/ui';
import { COLORS, FONTS, FONT_SIZES, SPACING, RADIUS } from '@/theme/design-system';

// ─── Placeholder data ─────────────────────────────────────────────────────────
const SETTINGS_SECTIONS = [
  {
    title: 'Preferences',
    items: [
      { icon: '🌙', label: 'Dark Mode', type: 'toggle', key: 'darkMode' },
      { icon: '🌐', label: 'Language', type: 'select', value: 'English' },
      { icon: '💱', label: 'Currency', type: 'select', value: 'INR (₹)' },
    ],
  },
  {
    title: 'Notifications',
    items: [
      { icon: '🔔', label: 'Push Notifications', type: 'toggle', key: 'push', defaultOn: true },
      { icon: '📧', label: 'Email Notifications', type: 'toggle', key: 'email', defaultOn: true },
      { icon: '📱', label: 'SMS Alerts', type: 'toggle', key: 'sms', defaultOn: false },
    ],
  },
  {
    title: 'Security',
    items: [
      { icon: '🔑', label: 'Change Password', type: 'navigate' },
      { icon: '🛡️', label: 'Two-Factor Auth', type: 'toggle', key: '2fa' },
      { icon: '👁️', label: 'Biometric Login', type: 'toggle', key: 'bio', defaultOn: true },
    ],
  },
  {
    title: 'Privacy',
    items: [
      { icon: '🗑️', label: 'Delete Account', type: 'danger' },
      { icon: '📄', label: 'Privacy Policy', type: 'navigate' },
      { icon: '📋', label: 'Terms of Service', type: 'navigate' },
    ],
  },
];

type SettingItem = {
  icon: string;
  label: string;
  type: string;
  key?: string;
  value?: string;
  defaultOn?: boolean;
};

export default function SettingsScreen(): React.JSX.Element {
  const [toggles, setToggles] = useState<Record<string, boolean>>({
    push: true,
    email: true,
    bio: true,
  });

  const setToggle = (key: string, val: boolean) =>
    setToggles((prev) => ({ ...prev, [key]: val }));

  const trackColor = { false: COLORS.border, true: COLORS.primary };

  const renderRight = (item: SettingItem) => {
    switch (item.type) {
      case 'toggle':
        return (
          <Switch
            value={!!toggles[item.key!]}
            onValueChange={(v) => setToggle(item.key!, v)}
            trackColor={trackColor}
            thumbColor="#FFFFFF"
          />
        );
      case 'select':
        return <Text style={styles.selectValue}>{item.value} →</Text>;
      case 'navigate':
      case 'danger':
        return <Text style={styles.arrow}>→</Text>;
      default:
        return null;
    }
  };

  const handlePress = (item: SettingItem) => {
    if (item.type === 'danger') {
      Alert.alert('Delete Account', 'This action cannot be undone. Continue?', [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive' },
      ]);
    }
  };

  return (
    <ScreenWrapper scrollable contentContainerStyle={styles.content}>
      <ScreenHeader title="Settings" showBack />

      {SETTINGS_SECTIONS.map((section) => (
        <View key={section.title} style={styles.section}>
          <Text style={styles.sectionTitle}>{section.title}</Text>
          <GlassCard padding={SPACING.xs}>
            {section.items.map((item, idx) => {
              const typed = item as SettingItem;
              const isDanger = typed.type === 'danger';
              const isInteractive = typed.type !== 'toggle';
              return (
                <React.Fragment key={typed.label}>
                  {isInteractive ? (
                    <TouchableOpacity
                      style={styles.row}
                      activeOpacity={0.7}
                      onPress={() => handlePress(typed)}
                    >
                      <View
                        style={[
                          styles.iconBg,
                          { backgroundColor: isDanger ? COLORS.errorLight : COLORS.primaryLighter },
                        ]}
                      >
                        <Text style={styles.icon}>{typed.icon}</Text>
                      </View>
                      <Text style={[styles.label, isDanger && { color: COLORS.error }]}>
                        {typed.label}
                      </Text>
                      {renderRight(typed)}
                    </TouchableOpacity>
                  ) : (
                    <View style={styles.row}>
                      <View style={[styles.iconBg, { backgroundColor: COLORS.primaryLighter }]}>
                        <Text style={styles.icon}>{typed.icon}</Text>
                      </View>
                      <Text style={styles.label}>{typed.label}</Text>
                      {renderRight(typed)}
                    </View>
                  )}
                  {idx < section.items.length - 1 && <View style={styles.divider} />}
                </React.Fragment>
              );
            })}
          </GlassCard>
        </View>
      ))}
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: SPACING['5xl'] },
  section: { marginBottom: SPACING.base },
  sectionTitle: {
    fontFamily: FONTS.semiBold,
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: SPACING.sm,
    marginLeft: SPACING.xs,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 52,
    paddingHorizontal: SPACING.sm,
    gap: SPACING.md,
  },
  iconBg: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: { fontSize: 20 },
  label: { flex: 1, fontFamily: FONTS.medium, fontSize: FONT_SIZES.base, color: COLORS.text },
  selectValue: { fontFamily: FONTS.regular, fontSize: FONT_SIZES.sm, color: COLORS.textSecondary },
  arrow: { fontFamily: FONTS.regular, fontSize: FONT_SIZES.md, color: COLORS.textSecondary },
  divider: { height: 1, backgroundColor: COLORS.border, marginLeft: 64 },
});
