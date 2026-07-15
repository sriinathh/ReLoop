// @reloop/mobile-app — Profile tab screen stub
import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

interface MenuItem {
  icon: string;
  label: string;
  route: string;
}

const MENU_ITEMS: MenuItem[] = [
  { icon: '🎁', label: 'Rewards',       route: '/rewards' },
  { icon: '📋', label: 'History',       route: '/history' },
  { icon: '🔗', label: 'Refer & Earn',  route: '/referral' },
  { icon: '⚙️', label: 'Settings',      route: '/settings' },
  { icon: '🆘', label: 'Support',       route: '/support' },
];

export default function ProfileScreen(): React.JSX.Element {
  const router = useRouter();

  // TODO: load profile from Redux / API
  // TODO: implement logout action

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Avatar & Name */}
        <View style={styles.hero}>
          <View style={styles.avatar}>
            <Text style={styles.avatarIcon}>👤</Text>
          </View>
          <Text style={styles.name}>— —</Text>
          <Text style={styles.email}>—</Text>
        </View>

        {/* Eco Stats */}
        <View style={styles.statsRow}>
          {[
            { label: 'Recycled', value: '—', unit: 'kg' },
            { label: 'CO₂ Saved', value: '—', unit: 'kg' },
            { label: 'Points', value: '—', unit: 'pts' },
          ].map((s) => (
            <View key={s.label} style={styles.statItem}>
              <Text style={styles.statValue}>{s.value}</Text>
              <Text style={styles.statUnit}>{s.unit}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* Menu */}
        <View style={styles.menu}>
          {MENU_ITEMS.map((item) => (
            <Pressable key={item.label} style={styles.menuItem} onPress={() => router.push(item.route as never)}>
              <Text style={styles.menuIcon}>{item.icon}</Text>
              <Text style={styles.menuLabel}>{item.label}</Text>
              <Text style={styles.menuChevron}>›</Text>
            </Pressable>
          ))}
        </View>

        <Pressable style={styles.logoutButton}>
          <Text style={styles.logoutText}>Sign Out</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:         { flex: 1, backgroundColor: '#fff' },
  container:    { flex: 1, padding: 20 },
  hero:         { alignItems: 'center', marginBottom: 24 },
  avatar:       { width: 88, height: 88, borderRadius: 44, backgroundColor: '#ECFDF5', alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#10B981', marginBottom: 12 },
  avatarIcon:   { fontSize: 40 },
  name:         { fontSize: 20, fontWeight: '700', color: '#111827' },
  email:        { fontSize: 14, color: '#6B7280', marginTop: 2 },
  statsRow:     { flexDirection: 'row', backgroundColor: '#ECFDF5', borderRadius: 12, padding: 16, marginBottom: 24 },
  statItem:     { flex: 1, alignItems: 'center' },
  statValue:    { fontSize: 20, fontWeight: '700', color: '#065F46' },
  statUnit:     { fontSize: 11, color: '#059669' },
  statLabel:    { fontSize: 11, color: '#6B7280', marginTop: 2 },
  menu:         { backgroundColor: '#F9FAFB', borderRadius: 12, borderWidth: 1, borderColor: '#E5E7EB', overflow: 'hidden', marginBottom: 24 },
  menuItem:     { flexDirection: 'row', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: '#E5E7EB' },
  menuIcon:     { fontSize: 20, width: 32 },
  menuLabel:    { flex: 1, fontSize: 15, color: '#374151', fontWeight: '500' },
  menuChevron:  { fontSize: 20, color: '#9CA3AF' },
  logoutButton: { borderWidth: 1, borderColor: '#EF4444', borderRadius: 10, padding: 16, alignItems: 'center' },
  logoutText:   { color: '#EF4444', fontSize: 15, fontWeight: '600' },
});
