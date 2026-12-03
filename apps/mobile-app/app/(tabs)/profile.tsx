// @reloop/mobile-app — Profile tab screen (premium UI)
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { GlassCard } from '@/components/ui';
import { COLORS, FONTS, FONT_SIZES, SPACING, RADIUS, SHADOWS } from '@/theme/design-system';

// ─── Placeholder data ─────────────────────────────────────────────────────────
const USER = {
  name: 'Arpitha Reddy',
  email: 'arpitha@example.com',
  phone: '+91 98765 43210',
  level: 'Pro Recycler',
  avatar: '🧑‍🦱',
  joinDate: 'Member since Jan 2024',
};

const STATS = [
  { icon: '♻️', value: '23', label: 'Pickups' },
  { icon: '💰', value: '₹2,340', label: 'Earned' },
  { icon: '🌍', value: '45kg', label: 'CO₂ Saved' },
];

const MENU_SECTIONS = [
  {
    title: 'Account',
    items: [
      { icon: '✏️', label: 'Edit Profile', route: '/edit-profile', color: COLORS.primary },
      { icon: '🔑', label: 'Aadhaar Verified', route: null, color: COLORS.success, badge: '✓' },
      { icon: '💳', label: 'Payment Methods', route: '/settings', color: COLORS.info },
    ],
  },
  {
    title: 'Features',
    items: [
      { icon: '🌍', label: 'Eco Impact Dashboard', route: '/eco-impact', color: '#10B981' },
      { icon: '🎁', label: 'Referral & Earn', route: '/referral', color: '#8B5CF6' },
      { icon: '🏪', label: 'Marketplace', route: '/marketplace', color: '#F97316' },
    ],
  },
  {
    title: 'Support',
    items: [
      { icon: '❓', label: 'Help & Support', route: '/support', color: COLORS.info },
      { icon: '⚙️', label: 'Settings', route: '/settings', color: COLORS.textSecondary },
      { icon: 'ℹ️', label: 'About ReLoop', route: '/about', color: COLORS.textSecondary },
      { icon: '🚪', label: 'Logout', route: null, color: COLORS.error, isLogout: true },
    ],
  },
];

type MenuItem = {
  icon: string;
  label: string;
  route: string | null;
  color: string;
  badge?: string;
  isLogout?: boolean;
};

export default function ProfileScreen(): React.JSX.Element {
  const handlePress = (item: MenuItem) => {
    if (item.isLogout) {
      Alert.alert('Logout?', 'Are you sure you want to log out of ReLoop?', [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', style: 'destructive' },
      ]);
      return;
    }
    if (item.route) router.push(item.route as never);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar style="dark" />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Hero */}
        <View style={styles.hero}>
          <View style={styles.avatarWrap}>
            <View style={styles.avatarCircle}>
              <Text style={styles.avatarEmoji}>{USER.avatar}</Text>
            </View>
            <TouchableOpacity
              style={styles.editBadge}
              activeOpacity={0.85}
              onPress={() => router.push('/edit-profile' as never)}
            >
              <Text style={styles.editBadgeIcon}>✏️</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.name}>{USER.name}</Text>
          <View style={styles.levelPill}>
            <Text style={styles.levelText}>⭐ {USER.level}</Text>
          </View>
          <Text style={styles.joinDate}>{USER.joinDate}</Text>
        </View>

        {/* Stats Row */}
        <GlassCard variant="elevated" padding={SPACING.lg} style={styles.statsCard}>
          <View style={styles.statsRow}>
            {STATS.map((stat, i) => (
              <React.Fragment key={stat.label}>
                <View style={styles.statItem}>
                  <Text style={styles.statIcon}>{stat.icon}</Text>
                  <Text style={styles.statValue}>{stat.value}</Text>
                  <Text style={styles.statLabel}>{stat.label}</Text>
                </View>
                {i < STATS.length - 1 && <View style={styles.statDivider} />}
              </React.Fragment>
            ))}
          </View>
        </GlassCard>

        {/* Menu Sections */}
        {MENU_SECTIONS.map((section) => (
          <View key={section.title} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <GlassCard padding={SPACING.xs}>
              {section.items.map((item, idx) => (
                <React.Fragment key={item.label}>
                  <TouchableOpacity
                    style={styles.menuRow}
                    activeOpacity={0.7}
                    onPress={() => handlePress(item as MenuItem)}
                  >
                    <View style={[styles.menuIconBg, { backgroundColor: item.color + '20' }]}>
                      <Text style={styles.menuIcon}>{item.icon}</Text>
                    </View>
                    <Text
                      style={[
                        styles.menuLabel,
                        (item as MenuItem).isLogout && { color: COLORS.error },
                      ]}
                    >
                      {item.label}
                    </Text>
                    {(item as MenuItem).badge ? (
                      <View style={styles.menuBadge}>
                        <Text style={styles.menuBadgeText}>{(item as MenuItem).badge}</Text>
                      </View>
                    ) : !(item as MenuItem).isLogout ? (
                      <Text style={styles.menuArrow}>→</Text>
                    ) : null}
                  </TouchableOpacity>
                  {idx < section.items.length - 1 && <View style={styles.menuDivider} />}
                </React.Fragment>
              ))}
            </GlassCard>
          </View>
        ))}

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  scroll: { flex: 1 },
  content: { paddingHorizontal: SPACING.base },

  // Hero
  hero: { alignItems: 'center', paddingVertical: SPACING.xl },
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
  editBadge: {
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
  editBadgeIcon: { fontSize: 14 },
  name: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZES['2xl'],
    color: COLORS.text,
    textAlign: 'center',
    marginTop: SPACING.md,
  },
  levelPill: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.md,
    paddingVertical: 5,
    marginTop: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.borderStrong,
  },
  levelText: { fontFamily: FONTS.semiBold, fontSize: FONT_SIZES.sm, color: COLORS.primary },
  joinDate: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: SPACING.xs,
  },

  // Stats
  statsCard: { marginTop: SPACING.base },
  statsRow: { flexDirection: 'row', alignItems: 'center' },
  statItem: { flex: 1, alignItems: 'center', gap: 2 },
  statIcon: { fontSize: 24, marginBottom: 2 },
  statValue: { fontFamily: FONTS.bold, fontSize: FONT_SIZES.md, color: COLORS.primary },
  statLabel: { fontFamily: FONTS.regular, fontSize: FONT_SIZES.xs, color: COLORS.textSecondary },
  statDivider: { width: 1, height: 44, backgroundColor: COLORS.border },

  // Sections
  section: { marginTop: SPACING.lg },
  sectionTitle: {
    fontFamily: FONTS.semiBold,
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: SPACING.sm,
    marginLeft: SPACING.xs,
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 52,
    paddingHorizontal: SPACING.sm,
    gap: SPACING.md,
  },
  menuIconBg: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuIcon: { fontSize: 20 },
  menuLabel: { flex: 1, fontFamily: FONTS.medium, fontSize: FONT_SIZES.base, color: COLORS.text },
  menuArrow: { fontFamily: FONTS.regular, fontSize: FONT_SIZES.md, color: COLORS.textSecondary },
  menuBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.successLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuBadgeText: { fontFamily: FONTS.bold, fontSize: FONT_SIZES.sm, color: COLORS.success },
  menuDivider: { height: 1, backgroundColor: COLORS.border, marginLeft: 64 },
});
