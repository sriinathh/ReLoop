// @reloop/mobile-app — EmptyState with illustration placeholder, title, subtitle, action button
import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';

interface EmptyStateProps {
  /** Illustration emoji or ReactNode placeholder */
  illustration?: React.ReactNode | string;
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({
  illustration = '🗂️',
  title,
  subtitle,
  actionLabel,
  onAction,
}: EmptyStateProps): React.JSX.Element {
  return (
    <View style={styles.container}>
      {typeof illustration === 'string' ? (
        <Text style={styles.emoji}>{illustration}</Text>
      ) : (
        illustration
      )}
      <Text style={styles.title}>{title}</Text>
      {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      {actionLabel && onAction && (
        <Pressable style={styles.button} onPress={onAction}>
          <Text style={styles.buttonText}>{actionLabel}</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container:  { alignItems: 'center', justifyContent: 'center', padding: 32 },
  emoji:      { fontSize: 56, marginBottom: 16 },
  title:      { fontSize: 18, fontWeight: '600', color: '#374151', textAlign: 'center', marginBottom: 8 },
  subtitle:   { fontSize: 14, color: '#9CA3AF', textAlign: 'center', lineHeight: 20 },
  button:     { marginTop: 16, backgroundColor: '#10B981', borderRadius: 10, paddingVertical: 12, paddingHorizontal: 24 },
  buttonText: { color: '#fff', fontWeight: '600', fontSize: 14 },
});
