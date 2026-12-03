// @reloop/mobile-app — Typed TextInput wrapper with label, error, helper text, icons
import React from 'react';
import type { TextInputProps, ViewStyle } from 'react-native';
import { View, Text, TextInput, StyleSheet } from 'react-native';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerStyle?: ViewStyle;
}

export function Input({
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  containerStyle,
  ...rest
}: InputProps): React.JSX.Element {
  const hasError = Boolean(error);

  return (
    <View style={[styles.container, containerStyle]}>
      {label && <Text style={styles.label}>{label}</Text>}

      <View style={[styles.inputRow, hasError && styles.inputError]}>
        {leftIcon && <View style={styles.iconLeft}>{leftIcon}</View>}
        <TextInput
          style={[styles.input, leftIcon ? styles.inputWithLeft : null, rightIcon ? styles.inputWithRight : null]}
          placeholderTextColor="#9CA3AF"
          {...rest}
        />
        {rightIcon && <View style={styles.iconRight}>{rightIcon}</View>}
      </View>

      {hasError && <Text style={styles.error}>{error}</Text>}
      {!hasError && helperText && <Text style={styles.helper}>{helperText}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container:     { gap: 4 },
  label:         { fontSize: 13, fontWeight: '500', color: '#374151' },
  inputRow:      { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 10, backgroundColor: '#F9FAFB' },
  inputError:    { borderColor: '#EF4444' },
  input:         { flex: 1, padding: 14, fontSize: 15, color: '#111827' },
  inputWithLeft: { paddingLeft: 8 },
  inputWithRight:{ paddingRight: 8 },
  iconLeft:      { paddingLeft: 12 },
  iconRight:     { paddingRight: 12 },
  error:         { fontSize: 12, color: '#EF4444' },
  helper:        { fontSize: 12, color: '#6B7280' },
});
