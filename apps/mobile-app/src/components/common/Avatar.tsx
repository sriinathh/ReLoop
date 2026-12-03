// @reloop/mobile-app — Avatar with image or initials fallback
import React from 'react';
import type { ViewStyle, ImageStyle } from 'react-native';
import { View, Text, Image, StyleSheet } from 'react-native';

interface AvatarProps {
  uri?: string | null;
  name?: string;
  size?: number;
  style?: ViewStyle;
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

export function Avatar({ uri, name = '', size = 40, style }: AvatarProps): React.JSX.Element {
  const initials = getInitials(name || '?');
  const containerStyle: ViewStyle = {
    width: size,
    height: size,
    borderRadius: size / 2,
  };

  if (uri) {
    return (
      <Image
        source={{ uri }}
        style={[styles.image, containerStyle as ImageStyle, style as ImageStyle]}
        accessibilityLabel={name || 'avatar'}
      />
    );
  }

  return (
    <View style={[styles.fallback, containerStyle, style]}>
      <Text style={[styles.initials, { fontSize: size * 0.38 }]}>{initials}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  image:    { resizeMode: 'cover' },
  fallback: { backgroundColor: '#10B981', alignItems: 'center', justifyContent: 'center' },
  initials: { color: '#fff', fontWeight: '700' },
});
