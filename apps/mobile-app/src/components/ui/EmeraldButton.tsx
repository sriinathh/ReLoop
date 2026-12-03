// @reloop/mobile-app — EmeraldButton: primary CTA with gradient + variants
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import type {
  ViewStyle,
  TextStyle} from 'react-native';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  View,
} from 'react-native';

import { COLORS, FONTS, FONT_SIZES, RADIUS, SHADOWS } from '@/theme/design-system';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'white' | 'danger';
type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

interface EmeraldButtonProps {
  title: string;
  onPress?: () => void;
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

const HEIGHTS: Record<ButtonSize, number> = {
  xs: 36,
  sm: 44,
  md: 52,
  lg: 58,
  xl: 64,
};

const FONT_SIZE_MAP: Record<ButtonSize, number> = {
  xs: FONT_SIZES.xs,
  sm: FONT_SIZES.sm,
  md: FONT_SIZES.base,
  lg: FONT_SIZES.md,
  xl: FONT_SIZES.lg,
};

export function EmeraldButton({
  title,
  onPress,
  loading = false,
  disabled = false,
  style,
  textStyle,
  variant = 'primary',
  size = 'lg',
  leftIcon,
  rightIcon,
  fullWidth = true,
}: EmeraldButtonProps) {
  const height = HEIGHTS[size];
  const fontSize = FONT_SIZE_MAP[size];
  const isDisabled = disabled || loading;
  const widthStyle: ViewStyle = fullWidth ? { alignSelf: 'stretch' } : {};

  if (variant === 'primary') {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={isDisabled}
        activeOpacity={0.85}
        style={[{ borderRadius: RADIUS['3xl'], opacity: isDisabled ? 0.6 : 1 }, widthStyle, SHADOWS.button, style]}
      >
        <LinearGradient
          colors={COLORS.gradientPrimary}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.buttonInner, { height }]}
        >
          {leftIcon && <View style={styles.iconLeft}>{leftIcon}</View>}
          {loading ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : (
            <Text style={[styles.primaryText, { fontSize }, textStyle]}>{title}</Text>
          )}
          {rightIcon && <View style={styles.iconRight}>{rightIcon}</View>}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  if (variant === 'secondary') {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={isDisabled}
        activeOpacity={0.85}
        style={[{ borderRadius: RADIUS['3xl'], opacity: isDisabled ? 0.6 : 1 }, widthStyle, SHADOWS.sm, style]}
      >
        <LinearGradient
          colors={['#E8FBF0', '#F0FDF4']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.buttonInner, { height, borderWidth: 1.5, borderColor: COLORS.borderStrong }]}
        >
          {leftIcon && <View style={styles.iconLeft}>{leftIcon}</View>}
          {loading ? (
            <ActivityIndicator color={COLORS.primary} size="small" />
          ) : (
            <Text style={[styles.secondaryText, { fontSize }, textStyle]}>{title}</Text>
          )}
          {rightIcon && <View style={styles.iconRight}>{rightIcon}</View>}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  if (variant === 'outline') {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={isDisabled}
        activeOpacity={0.85}
        style={[
          styles.outlineButton,
          { height, borderRadius: RADIUS['3xl'], opacity: isDisabled ? 0.6 : 1 },
          widthStyle,
          style,
        ]}
      >
        {leftIcon && <View style={styles.iconLeft}>{leftIcon}</View>}
        {loading ? (
          <ActivityIndicator color={COLORS.primary} size="small" />
        ) : (
          <Text style={[styles.outlineText, { fontSize }, textStyle]}>{title}</Text>
        )}
        {rightIcon && <View style={styles.iconRight}>{rightIcon}</View>}
      </TouchableOpacity>
    );
  }

  if (variant === 'white') {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={isDisabled}
        activeOpacity={0.9}
        style={[
          styles.whiteButton,
          { height, borderRadius: RADIUS['3xl'], opacity: isDisabled ? 0.6 : 1 },
          widthStyle,
          SHADOWS.md,
          style,
        ]}
      >
        {leftIcon && <View style={styles.iconLeft}>{leftIcon}</View>}
        {loading ? (
          <ActivityIndicator color={COLORS.primary} size="small" />
        ) : (
          <Text style={[styles.whiteButtonText, { fontSize }, textStyle]}>{title}</Text>
        )}
        {rightIcon && <View style={styles.iconRight}>{rightIcon}</View>}
      </TouchableOpacity>
    );
  }

  if (variant === 'danger') {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={isDisabled}
        activeOpacity={0.85}
        style={[
          styles.dangerButton,
          { height, borderRadius: RADIUS['3xl'], opacity: isDisabled ? 0.6 : 1 },
          widthStyle,
          style,
        ]}
      >
        {loading ? (
          <ActivityIndicator color="#fff" size="small" />
        ) : (
          <Text style={[styles.primaryText, { fontSize }, textStyle]}>{title}</Text>
        )}
      </TouchableOpacity>
    );
  }

  // ghost
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.85}
      style={[
        styles.ghostButton,
        { height, borderRadius: RADIUS['3xl'], opacity: isDisabled ? 0.6 : 1 },
        widthStyle,
        style,
      ]}
    >
      {leftIcon && <View style={styles.iconLeft}>{leftIcon}</View>}
      {loading ? (
        <ActivityIndicator color={COLORS.primary} size="small" />
      ) : (
        <Text style={[styles.ghostText, { fontSize }, textStyle]}>{title}</Text>
      )}
      {rightIcon && <View style={styles.iconRight}>{rightIcon}</View>}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  buttonInner: {
    borderRadius: RADIUS['3xl'],
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  primaryText: {
    color: '#FFFFFF',
    fontFamily: FONTS.semiBold,
    letterSpacing: 0.3,
  },
  secondaryText: {
    color: COLORS.primary,
    fontFamily: FONTS.semiBold,
    letterSpacing: 0.3,
  },
  outlineButton: {
    borderWidth: 2,
    borderColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    backgroundColor: 'transparent',
  },
  outlineText: {
    color: COLORS.primary,
    fontFamily: FONTS.semiBold,
  },
  whiteButton: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  whiteButtonText: {
    color: COLORS.primary,
    fontFamily: FONTS.semiBold,
  },
  ghostButton: {
    backgroundColor: COLORS.greenTint10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  ghostText: {
    color: COLORS.primary,
    fontFamily: FONTS.semiBold,
  },
  dangerButton: {
    backgroundColor: COLORS.error,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  iconLeft: { marginRight: 8 },
  iconRight: { marginLeft: 8 },
});
