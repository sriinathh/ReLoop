// @reloop/mobile-app — Custom tab bar component (slot for future custom tab bar)
import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';

interface TabBarItem {
  key: string;
  label: string;
  icon: string;
  activeIcon: string;
}

interface TabBarProps {
  items: TabBarItem[];
  activeKey: string;
  onPress: (key: string) => void;
}

/**
 * CustomTabBar — a custom bottom tab bar that can be wired to Expo Router.
 * TODO: replace emoji icons with actual SVG icons (react-native-svg)
 */
export function CustomTabBar({ items, activeKey, onPress }: TabBarProps): React.JSX.Element {
  return (
    <View style={styles.container}>
      {items.map((item) => {
        const isActive = item.key === activeKey;
        return (
          <Pressable
            key={item.key}
            style={styles.tab}
            onPress={() => onPress(item.key)}
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
          >
            <Text style={styles.icon}>{isActive ? item.activeIcon : item.icon}</Text>
            <Text style={[styles.label, isActive && styles.labelActive]}>{item.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container:   { flexDirection: 'row', backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#E5E7EB', paddingBottom: 6, paddingTop: 4 },
  tab:         { flex: 1, alignItems: 'center', paddingVertical: 4 },
  icon:        { fontSize: 22 },
  label:       { fontSize: 11, fontWeight: '500', color: '#9CA3AF', marginTop: 2 },
  labelActive: { color: '#10B981' },
});
