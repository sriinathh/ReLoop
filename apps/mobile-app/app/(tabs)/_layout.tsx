// @reloop/mobile-app — Tab navigator with custom bottom bar + floating scanner button
import { LinearGradient } from 'expo-linear-gradient';
import { Tabs } from 'expo-router';
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

import { COLORS, FONTS, FONT_SIZES, SHADOWS, RADIUS } from '@/theme/design-system';

const TABS = [
  { name: 'index', icon: '🏠', label: 'Home' },
  { name: 'scanner', icon: '📷', label: 'Scanner' },
  { name: 'pickup', icon: '📦', label: 'Pickup' },
  { name: 'wallet', icon: '💰', label: 'Wallet' },
  { name: 'profile', icon: '👤', label: 'Profile' },
];

// Minimal shape of the tab bar props we consume (avoids a direct dependency on
// @react-navigation/bottom-tabs, which is only a transitive dep under expo-router).
type TabBarProps = {
  state: {
    index: number;
    routes: { key: string; name: string }[];
  };
  navigation: any;
};

function CustomTabBar({ state, navigation }: TabBarProps): React.JSX.Element {
  return (
    <View style={styles.bar}>
      {state.routes.map((route, index) => {
        const tab = TABS.find((t) => t.name === route.name);
        if (!tab) return null;

        const isFocused = state.index === index;
        const isScanner = index === 1;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        // Special elevated scanner button
        if (isScanner) {
          return (
            <TouchableOpacity
              key={route.key}
              onPress={onPress}
              activeOpacity={0.85}
              style={styles.scannerTab}
            >
              <LinearGradient
                colors={COLORS.gradientPrimary}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.scannerButton}
              >
                <Text style={styles.scannerIcon}>{tab.icon}</Text>
              </LinearGradient>
              <Text style={[styles.label, isFocused && styles.labelActive]}>{tab.label}</Text>
            </TouchableOpacity>
          );
        }

        const color = isFocused ? COLORS.primary : COLORS.textTertiary;
        return (
          <TouchableOpacity
            key={route.key}
            onPress={onPress}
            activeOpacity={0.7}
            style={styles.tab}
          >
            <Text style={[styles.icon, { opacity: isFocused ? 1 : 0.5 }]}>{tab.icon}</Text>
            <Text style={[styles.label, { color }]}>{tab.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

export default function TabsLayout(): React.JSX.Element {
  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <CustomTabBar {...props} />}
    >
      {TABS.map((tab) => (
        <Tabs.Screen key={tab.name} name={tab.name} />
      ))}
    </Tabs>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-around',
    height: 80,
    paddingTop: 10,
    paddingBottom: 16,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: RADIUS['2xl'],
    borderTopRightRadius: RADIUS['2xl'],
    shadowColor: '#16C45B',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 18,
    elevation: 12,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  icon: { fontSize: 22 },
  label: {
    fontFamily: FONTS.medium,
    fontSize: FONT_SIZES['2xs'],
    color: COLORS.textTertiary,
  },
  labelActive: { color: COLORS.primary },
  scannerTab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 4,
  },
  scannerButton: {
    width: 58,
    height: 58,
    borderRadius: RADIUS.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -28,
    borderWidth: 4,
    borderColor: '#FFFFFF',
    ...SHADOWS.button,
  },
  scannerIcon: { fontSize: 26 },
});
