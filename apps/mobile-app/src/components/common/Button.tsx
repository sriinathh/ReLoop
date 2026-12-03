// @reloop/mobile-app — Typed Button component: variants, sizes, loading, icons
import React from 'react';
import type {
  ViewStyle,
  TextStyle,
  PressableProps} from 'react-native';
import {
  Pressable,
  Text,
  ActivityIndicator,
  StyleSheet
} from 'react-native';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends Omit<PressableProps, 'style'> {
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  style?: ViewStyle;
  labelStyle?: TextStyle;
}

const variantStyles: Record<ButtonVariant, { container: ViewStyle; label: TextStyle }> = {
  primary:   { container: { backgroundColor: '#10B981' },                                           label: { color: '#fff' } },
  secondary: { container: { backgroundColor: '#D1FAE5' },                                           label: { color: '#065F46' } },
  outline:   { container: { backgroundColor: 'transparent', borderWidth: 1.5, borderColor: '#10B981' }, label: { color: '#10B981' } },
  ghost:     { container: { backgroundColor: 'transparent' },                                       label: { color: '#10B981' } },
};

const sizeStyles: Record<ButtonSize, { container: ViewStyle; label: TextStyle }> = {
  sm: { container: { paddingVertical: 8,  paddingHorizontal: 16, borderRadius: 8  }, label: { fontSize: 13 } },
  md: { container: { paddingVertical: 12, paddingHorizontal: 24, borderRadius: 10 }, label: { fontSize: 15 } },
  lg: { container: { paddingVertical: 16, paddingHorizontal: 32, borderRadius: 12 }, label: { fontSize: 16 } },
};

export function Button({
  label,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  style,
  labelStyle,
  disabled,
  ...rest
}: ButtonProps): React.JSX.Element {
  const isDisabled = disabled || isLoading;
  const vStyle = variantStyles[variant];
  const sStyle = sizeStyles[size];

  return (
    <Pressable
      {...rest}
      disabled={isDisabled}
      style={[
        styles.base,
        sStyle.container,
        vStyle.container,
        isDisabled && styles.disabled,
        style,
      ]}
    >
      {leftIcon}
      {isLoading ? (
        <ActivityIndicator size="small" color={variant === 'primary' ? '#fff' : '#10B981'} />
      ) : (
        <Text style={[styles.label, sStyle.label, vStyle.label, labelStyle]}>{label}</Text>
      )}
      {rightIcon}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base:     { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  label:    { fontWeight: '600' },
  disabled: { opacity: 0.5 },
});
