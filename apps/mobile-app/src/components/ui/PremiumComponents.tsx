// @reloop/mobile-app — Premium components: OTPInput, ProgressDots, ScreenWrapper,
// ScreenHeader, SectionTitle, StatCard, QuickActionCard, TransactionItem
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useRef } from 'react';
import type {
  ViewStyle,
  TextStyle} from 'react-native';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Platform,
} from 'react-native';

import { COLORS, FONTS, FONT_SIZES, RADIUS, SHADOWS, SPACING, SCREEN } from '@/theme/design-system';

// ─────────────────────────────────────────────────────────────────────────────
// OTPInput
// ─────────────────────────────────────────────────────────────────────────────

interface OTPInputProps {
  length?: number;
  value: string;
  onChange: (val: string) => void;
  style?: ViewStyle;
}

export function OTPInput({ length = 6, value, onChange, style }: OTPInputProps) {
  const inputRef = useRef<TextInput>(null);
  const digits = Array.from({ length }, (_, i) => value[i] ?? '');

  return (
    <TouchableOpacity activeOpacity={1} onPress={() => inputRef.current?.focus()} style={style}>
      <View style={otpStyles.row}>
        {digits.map((digit, i) => (
          <View
            key={i}
            style={[
              otpStyles.box,
              digit ? otpStyles.filled : null,
              i === value.length ? otpStyles.active : null,
            ]}
          >
            <Text style={otpStyles.digit}>{digit}</Text>
            {!digit && i === value.length && <View style={otpStyles.cursor} />}
          </View>
        ))}
      </View>
      <TextInput
        ref={inputRef}
        value={value}
        onChangeText={(t) => onChange(t.slice(0, length))}
        keyboardType="number-pad"
        maxLength={length}
        style={otpStyles.hiddenInput}
        autoFocus
      />
    </TouchableOpacity>
  );
}

const otpStyles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 10, justifyContent: 'center' },
  box: {
    width: 52,
    height: 60,
    borderRadius: RADIUS.md,
    borderWidth: 2,
    borderColor: COLORS.borderInput,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.xs,
  },
  filled: { borderColor: COLORS.primary, backgroundColor: COLORS.primaryLighter },
  active: { borderColor: COLORS.primary, backgroundColor: '#FFFFFF', ...SHADOWS.sm },
  digit: { fontFamily: FONTS.bold, fontSize: FONT_SIZES['3xl'], color: COLORS.text },
  cursor: {
    width: 2,
    height: 24,
    backgroundColor: COLORS.primary,
    borderRadius: 1,
  },
  hiddenInput: {
    position: 'absolute',
    width: 1,
    height: 1,
    opacity: 0,
  },
});

// ─────────────────────────────────────────────────────────────────────────────
// ProgressDots
// ─────────────────────────────────────────────────────────────────────────────

interface ProgressDotsProps {
  count: number;
  active: number;
  style?: ViewStyle;
  color?: string;
}

export function ProgressDots({ count, active, style, color = COLORS.primary }: ProgressDotsProps) {
  return (
    <View style={[progressStyles.row, style]}>
      {Array.from({ length: count }, (_, i) => (
        <View
          key={i}
          style={[
            progressStyles.dot,
            { backgroundColor: i === active ? color : COLORS.border },
            i === active && progressStyles.activeDot,
          ]}
        />
      ))}
    </View>
  );
}

const progressStyles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  dot: { height: 8, borderRadius: 4, width: 8 },
  activeDot: { width: 24 },
});

// ─────────────────────────────────────────────────────────────────────────────
// ScreenWrapper
// ─────────────────────────────────────────────────────────────────────────────

interface ScreenWrapperProps {
  children: React.ReactNode;
  style?: ViewStyle;
  scrollable?: boolean;
  statusBarStyle?: 'light-content' | 'dark-content';
  backgroundColor?: string;
  contentContainerStyle?: ViewStyle;
  edges?: ('top' | 'bottom' | 'left' | 'right')[];
}

export function ScreenWrapper({
  children,
  style,
  scrollable = true,
  statusBarStyle = 'dark-content',
  backgroundColor = COLORS.background,
  contentContainerStyle,
}: ScreenWrapperProps) {
  const content = scrollable ? (
    <ScrollView
      style={{ flex: 1 }}
      contentContainerStyle={[
        { paddingHorizontal: SCREEN.paddingHorizontal, paddingBottom: SCREEN.paddingBottom },
        contentContainerStyle,
      ]}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      {children}
    </ScrollView>
  ) : (
    <View style={[{ flex: 1, paddingHorizontal: SCREEN.paddingHorizontal }, contentContainerStyle]}>
      {children}
    </View>
  );

  return (
    <SafeAreaView style={[wrapperStyles.safe, { backgroundColor }, style]}>
      <StatusBar barStyle={statusBarStyle} backgroundColor={backgroundColor} />
      {content}
    </SafeAreaView>
  );
}

const wrapperStyles = StyleSheet.create({
  safe: { flex: 1 },
});

// ─────────────────────────────────────────────────────────────────────────────
// ScreenHeader
// ─────────────────────────────────────────────────────────────────────────────

interface ScreenHeaderProps {
  title?: string;
  subtitle?: string;
  showBack?: boolean;
  rightAction?: React.ReactNode;
  style?: ViewStyle;
  titleStyle?: TextStyle;
  onBack?: () => void;
  light?: boolean;
}

export function ScreenHeader({
  title,
  subtitle,
  showBack = true,
  rightAction,
  style,
  titleStyle,
  onBack,
  light = false,
}: ScreenHeaderProps) {
  const router = useRouter();
  const textColor = light ? COLORS.textInverse : COLORS.text;
  const iconBg = light ? 'rgba(255,255,255,0.20)' : 'rgba(22,196,91,0.08)';
  const iconColor = light ? '#FFFFFF' : COLORS.primary;

  return (
    <View style={[headerStyles.container, style]}>
      <View style={headerStyles.left}>
        {showBack && (
          <TouchableOpacity
            onPress={onBack ?? (() => router.back())}
            style={[headerStyles.backBtn, { backgroundColor: iconBg }]}
            activeOpacity={0.8}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Text style={{ color: iconColor, fontSize: 18, fontFamily: FONTS.semiBold }}>←</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={headerStyles.center}>
        {title && (
          <Text style={[headerStyles.title, { color: textColor }, titleStyle]} numberOfLines={1}>
            {title}
          </Text>
        )}
        {subtitle && <Text style={[headerStyles.subtitle, { color: light ? 'rgba(255,255,255,0.75)' : COLORS.textSecondary }]}>{subtitle}</Text>}
      </View>

      <View style={headerStyles.right}>{rightAction}</View>
    </View>
  );
}

const headerStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.base,
    paddingVertical: SPACING.md,
    minHeight: 60,
  },
  left: { width: 48, alignItems: 'flex-start' },
  center: { flex: 1, alignItems: 'center' },
  right: { width: 48, alignItems: 'flex-end' },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontFamily: FONTS.semiBold, fontSize: FONT_SIZES.lg, color: COLORS.text },
  subtitle: { fontFamily: FONTS.regular, fontSize: FONT_SIZES.sm, color: COLORS.textSecondary, marginTop: 1 },
});

// ─────────────────────────────────────────────────────────────────────────────
// SectionTitle
// ─────────────────────────────────────────────────────────────────────────────

interface SectionTitleProps {
  title: string;
  action?: string;
  onAction?: () => void;
  style?: ViewStyle;
}

export function SectionTitle({ title, action, onAction, style }: SectionTitleProps) {
  return (
    <View style={[sectionStyles.row, style]}>
      <Text style={sectionStyles.title}>{title}</Text>
      {action && (
        <TouchableOpacity onPress={onAction} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <Text style={sectionStyles.action}>{action}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const sectionStyles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: SPACING.md },
  title: { fontFamily: FONTS.semiBold, fontSize: FONT_SIZES.md, color: COLORS.text },
  action: { fontFamily: FONTS.medium, fontSize: FONT_SIZES.sm, color: COLORS.primary },
});

// ─────────────────────────────────────────────────────────────────────────────
// StatCard — wallet balance, eco points, etc.
// ─────────────────────────────────────────────────────────────────────────────

interface StatCardProps {
  label: string;
  value: string;
  icon: string;
  color?: string;
  bgColor?: string;
  style?: ViewStyle;
  small?: boolean;
}

export function StatCard({ label, value, icon, color = COLORS.primary, bgColor, style, small = false }: StatCardProps) {
  return (
    <View style={[statStyles.card, style]}>
      <View style={[statStyles.iconBg, { backgroundColor: bgColor ?? COLORS.primaryLighter }]}>
        <Text style={[statStyles.icon, { fontSize: small ? 18 : 22 }]}>{icon}</Text>
      </View>
      <Text style={[statStyles.value, { color, fontSize: small ? FONT_SIZES.lg : FONT_SIZES['2xl'] }]}>{value}</Text>
      <Text style={[statStyles.label, { fontSize: small ? FONT_SIZES.xs : FONT_SIZES.sm }]}>{label}</Text>
    </View>
  );
}

const statStyles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.9)',
    padding: SPACING.base,
    alignItems: 'flex-start',
    gap: SPACING.xs,
    ...SHADOWS.card,
  },
  iconBg: {
    width: 40,
    height: 40,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.xs,
  },
  icon: { },
  value: { fontFamily: FONTS.bold, color: COLORS.text },
  label: { fontFamily: FONTS.regular, color: COLORS.textSecondary },
});

// ─────────────────────────────────────────────────────────────────────────────
// QuickActionCard — Home quick actions grid
// ─────────────────────────────────────────────────────────────────────────────

interface QuickActionProps {
  icon: string;
  label: string;
  color?: string;
  bgColor?: string;
  onPress?: () => void;
}

export function QuickAction({ icon, label, color = COLORS.primary, bgColor, onPress }: QuickActionProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={qaStyles.container}
    >
      <View style={[qaStyles.iconBg, { backgroundColor: bgColor ?? COLORS.primaryLighter }]}>
        <Text style={qaStyles.icon}>{icon}</Text>
      </View>
      <Text style={qaStyles.label} numberOfLines={2}>{label}</Text>
    </TouchableOpacity>
  );
}

const qaStyles = StyleSheet.create({
  container: { alignItems: 'center', gap: SPACING.sm, width: 72 },
  iconBg: {
    width: 60,
    height: 60,
    borderRadius: RADIUS.lg,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.sm,
  },
  icon: { fontSize: 26 },
  label: {
    fontFamily: FONTS.medium,
    fontSize: FONT_SIZES.xs,
    color: COLORS.text,
    textAlign: 'center',
    lineHeight: 14,
  },
});

// ─────────────────────────────────────────────────────────────────────────────
// TransactionItem — Wallet transaction row
// ─────────────────────────────────────────────────────────────────────────────

interface TransactionItemProps {
  icon: string;
  title: string;
  subtitle: string;
  amount: string;
  isCredit?: boolean;
  date?: string;
  style?: ViewStyle;
}

export function TransactionItem({
  icon,
  title,
  subtitle,
  amount,
  isCredit = true,
  date,
  style,
}: TransactionItemProps) {
  return (
    <View style={[txStyles.row, style]}>
      <View style={txStyles.iconBg}>
        <Text style={txStyles.icon}>{icon}</Text>
      </View>
      <View style={txStyles.info}>
        <Text style={txStyles.title} numberOfLines={1}>{title}</Text>
        <Text style={txStyles.subtitle} numberOfLines={1}>{subtitle}</Text>
        {date && <Text style={txStyles.date}>{date}</Text>}
      </View>
      <Text style={[txStyles.amount, { color: isCredit ? COLORS.success : COLORS.error }]}>
        {isCredit ? '+' : '-'}{amount}
      </Text>
    </View>
  );
}

const txStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  iconBg: {
    width: 48,
    height: 48,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  icon: { fontSize: 22 },
  info: { flex: 1, gap: 2 },
  title: { fontFamily: FONTS.medium, fontSize: FONT_SIZES.base, color: COLORS.text },
  subtitle: { fontFamily: FONTS.regular, fontSize: FONT_SIZES.sm, color: COLORS.textSecondary },
  date: { fontFamily: FONTS.regular, fontSize: FONT_SIZES.xs, color: COLORS.textTertiary, marginTop: 1 },
  amount: { fontFamily: FONTS.semiBold, fontSize: FONT_SIZES.base },
});

// ─────────────────────────────────────────────────────────────────────────────
// NotificationCard
// ─────────────────────────────────────────────────────────────────────────────

interface NotifCardProps {
  icon: string;
  title: string;
  body: string;
  time: string;
  unread?: boolean;
  style?: ViewStyle;
}

export function NotifCard({ icon, title, body, time, unread = false, style }: NotifCardProps) {
  return (
    <View style={[notifStyles.card, unread && notifStyles.unread, style]}>
      <View style={notifStyles.iconBg}>
        <Text style={notifStyles.icon}>{icon}</Text>
      </View>
      <View style={notifStyles.content}>
        <View style={notifStyles.titleRow}>
          <Text style={notifStyles.title} numberOfLines={1}>{title}</Text>
          {unread && <View style={notifStyles.dot} />}
        </View>
        <Text style={notifStyles.body} numberOfLines={2}>{body}</Text>
        <Text style={notifStyles.time}>{time}</Text>
      </View>
    </View>
  );
}

const notifStyles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    gap: SPACING.md,
    padding: SPACING.base,
    backgroundColor: '#FFFFFF',
    borderRadius: RADIUS.xl,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    marginBottom: SPACING.md,
    ...SHADOWS.xs,
  },
  unread: {
    backgroundColor: COLORS.primaryLighter,
    borderColor: COLORS.borderStrong,
  },
  iconBg: {
    width: 48,
    height: 48,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  icon: { fontSize: 22 },
  content: { flex: 1, gap: 3 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  title: { flex: 1, fontFamily: FONTS.semiBold, fontSize: FONT_SIZES.base, color: COLORS.text },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.primary, flexShrink: 0 },
  body: { fontFamily: FONTS.regular, fontSize: FONT_SIZES.sm, color: COLORS.textSecondary, lineHeight: 18 },
  time: { fontFamily: FONTS.regular, fontSize: FONT_SIZES.xs, color: COLORS.textTertiary },
});

// ─────────────────────────────────────────────────────────────────────────────
// PickupStatusCard
// ─────────────────────────────────────────────────────────────────────────────

type PickupStatus = 'scheduled' | 'assigned' | 'en_route' | 'arrived' | 'completed' | 'cancelled';

const STATUS_CONFIG: Record<PickupStatus, { label: string; color: string; bg: string; icon: string }> = {
  scheduled: { label: 'Scheduled', color: COLORS.info, bg: COLORS.infoLight, icon: '📅' },
  assigned: { label: 'Partner Assigned', color: COLORS.warning, bg: COLORS.warningLight, icon: '🤝' },
  en_route: { label: 'On the Way', color: COLORS.primary, bg: COLORS.primaryLighter, icon: '🛵' },
  arrived: { label: 'Arrived', color: COLORS.success, bg: COLORS.successLight, icon: '📍' },
  completed: { label: 'Completed', color: COLORS.success, bg: COLORS.successLight, icon: '✅' },
  cancelled: { label: 'Cancelled', color: COLORS.error, bg: COLORS.errorLight, icon: '❌' },
};

interface PickupCardProps {
  title: string;
  date: string;
  items: string;
  amount: string;
  status: PickupStatus;
  onPress?: () => void;
  style?: ViewStyle;
}

export function PickupCard({ title, date, items, amount, status, onPress, style }: PickupCardProps) {
  const cfg = STATUS_CONFIG[status];
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.88} style={[pickupStyles.card, style]}>
      <View style={pickupStyles.topRow}>
        <View style={pickupStyles.titleGroup}>
          <Text style={pickupStyles.title} numberOfLines={1}>{title}</Text>
          <Text style={pickupStyles.date}>{date}</Text>
        </View>
        <View style={[pickupStyles.statusBadge, { backgroundColor: cfg.bg }]}>
          <Text style={pickupStyles.statusIcon}>{cfg.icon}</Text>
          <Text style={[pickupStyles.statusLabel, { color: cfg.color }]}>{cfg.label}</Text>
        </View>
      </View>
      <View style={pickupStyles.divider} />
      <View style={pickupStyles.bottomRow}>
        <Text style={pickupStyles.meta}>📦 {items}</Text>
        <Text style={pickupStyles.amount}>₹{amount}</Text>
      </View>
    </TouchableOpacity>
  );
}

const pickupStyles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.9)',
    padding: SPACING.base,
    marginBottom: SPACING.md,
    gap: SPACING.md,
    ...SHADOWS.card,
  },
  topRow: { flexDirection: 'row', alignItems: 'flex-start', gap: SPACING.sm },
  titleGroup: { flex: 1, gap: 2 },
  title: { fontFamily: FONTS.semiBold, fontSize: FONT_SIZES.base, color: COLORS.text },
  date: { fontFamily: FONTS.regular, fontSize: FONT_SIZES.sm, color: COLORS.textSecondary },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
  },
  statusIcon: { fontSize: 12 },
  statusLabel: { fontFamily: FONTS.medium, fontSize: FONT_SIZES.xs },
  divider: { height: 1, backgroundColor: COLORS.border },
  bottomRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  meta: { fontFamily: FONTS.regular, fontSize: FONT_SIZES.sm, color: COLORS.textSecondary },
  amount: { fontFamily: FONTS.bold, fontSize: FONT_SIZES.md, color: COLORS.primary },
});

// ─────────────────────────────────────────────────────────────────────────────
// EcoStatRow — Eco impact display (CO2, trees, plastic)
// ─────────────────────────────────────────────────────────────────────────────

interface EcoStatRowProps {
  items: { icon: string; value: string; label: string; color: string }[];
  style?: ViewStyle;
}

export function EcoStatRow({ items, style }: EcoStatRowProps) {
  return (
    <View style={[ecoStyles.row, style]}>
      {items.map((item, i) => (
        <View key={i} style={ecoStyles.item}>
          <Text style={ecoStyles.icon}>{item.icon}</Text>
          <Text style={[ecoStyles.value, { color: item.color }]}>{item.value}</Text>
          <Text style={ecoStyles.label}>{item.label}</Text>
        </View>
      ))}
    </View>
  );
}

const ecoStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: SPACING.base,
  },
  item: { alignItems: 'center', gap: SPACING.xs },
  icon: { fontSize: 28 },
  value: { fontFamily: FONTS.bold, fontSize: FONT_SIZES.xl },
  label: { fontFamily: FONTS.regular, fontSize: FONT_SIZES.xs, color: COLORS.textSecondary, textAlign: 'center' },
});

// ─────────────────────────────────────────────────────────────────────────────
// Divider
// ─────────────────────────────────────────────────────────────────────────────

export function Divider({ style }: { style?: ViewStyle }) {
  return <View style={[{ height: 1, backgroundColor: COLORS.border, marginVertical: SPACING.md }, style]} />;
}

// ─────────────────────────────────────────────────────────────────────────────
// DividerText — "or" style divider with text
// ─────────────────────────────────────────────────────────────────────────────

export function DividerText({ text = 'or', style }: { text?: string; style?: ViewStyle }) {
  return (
    <View style={[dividerStyles.row, style]}>
      <View style={dividerStyles.line} />
      <Text style={dividerStyles.text}>{text}</Text>
      <View style={dividerStyles.line} />
    </View>
  );
}

const dividerStyles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: SPACING.md, marginVertical: SPACING.lg },
  line: { flex: 1, height: 1, backgroundColor: COLORS.border },
  text: { fontFamily: FONTS.regular, fontSize: FONT_SIZES.sm, color: COLORS.textTertiary },
});
