// @reloop/mobile-app — Tab navigator: Home, Scanner, Pickup, Wallet, Profile
import React from 'react';
import { Tabs } from 'expo-router';
import { Text } from 'react-native';

type TabIcon = {
  focused: boolean;
  color: string;
};

function TabIcon({ emoji }: { emoji: string }): React.JSX.Element {
  return <Text style={{ fontSize: 22 }}>{emoji}</Text>;
}

export default function TabsLayout(): React.JSX.Element {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#10B981',
        tabBarInactiveTintColor: '#9CA3AF',
        tabBarStyle: {
          borderTopWidth: 1,
          borderTopColor: '#E5E7EB',
          paddingBottom: 6,
          paddingTop: 4,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '500',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ focused }: TabIcon) => (
            <TabIcon emoji={focused ? '🏠' : '🏡'} />
          ),
        }}
      />
      <Tabs.Screen
        name="scanner"
        options={{
          title: 'Scan',
          tabBarIcon: ({ focused }: TabIcon) => (
            <TabIcon emoji={focused ? '🔍' : '🔎'} />
          ),
        }}
      />
      <Tabs.Screen
        name="pickup"
        options={{
          title: 'Pickup',
          tabBarIcon: ({ focused }: TabIcon) => (
            <TabIcon emoji="🚛" />
          ),
        }}
      />
      <Tabs.Screen
        name="wallet"
        options={{
          title: 'Wallet',
          tabBarIcon: ({ focused }: TabIcon) => (
            <TabIcon emoji="💰" />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ focused }: TabIcon) => (
            <TabIcon emoji="👤" />
          ),
        }}
      />
    </Tabs>
  );
}
