// @reloop/mobile-app — Settings screen stub: theme, language, notifications, account
import React from 'react';
import { View, Text, StyleSheet, ScrollView, Switch, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { setColorScheme } from '@/store';
import type { ColorScheme } from '@/store';

export default function SettingsScreen(): React.JSX.Element {
  const dispatch = useAppDispatch();
  const colorScheme = useAppSelector((s) => s.theme.colorScheme);
  const isDark = colorScheme === 'dark';

  // TODO: implement language change
  // TODO: implement notification preference toggle
  // TODO: implement account deletion flow

  function toggleTheme(): void {
    const next: ColorScheme = isDark ? 'light' : 'dark';
    dispatch(setColorScheme(next));
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.heading}>Settings</Text>
      </View>

      <ScrollView style={styles.container}>
        {/* Appearance */}
        <Text style={styles.sectionLabel}>Appearance</Text>
        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Dark Mode</Text>
            <Switch
              value={isDark}
              onValueChange={toggleTheme}
              trackColor={{ false: '#E5E7EB', true: '#10B981' }}
              thumbColor="#fff"
            />
          </View>
          <View style={[styles.row, styles.rowNoBorder]}>
            <Text style={styles.rowLabel}>Language</Text>
            <Text style={styles.rowValue}>English</Text>
          </View>
        </View>

        {/* Notifications */}
        <Text style={styles.sectionLabel}>Notifications</Text>
        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Push Notifications</Text>
            {/* TODO: wire to notification settings */}
            <Switch
              value={true}
              trackColor={{ false: '#E5E7EB', true: '#10B981' }}
              thumbColor="#fff"
            />
          </View>
          <View style={[styles.row, styles.rowNoBorder]}>
            <Text style={styles.rowLabel}>Email Alerts</Text>
            <Switch
              value={false}
              trackColor={{ false: '#E5E7EB', true: '#10B981' }}
              thumbColor="#fff"
            />
          </View>
        </View>

        {/* Account */}
        <Text style={styles.sectionLabel}>Account</Text>
        <View style={styles.card}>
          <Pressable style={styles.row}>
            <Text style={styles.rowLabel}>Change Password</Text>
            <Text style={styles.chevron}>›</Text>
          </Pressable>
          <Pressable style={[styles.row, styles.rowNoBorder]}>
            <Text style={[styles.rowLabel, styles.danger]}>Delete Account</Text>
            <Text style={styles.chevron}>›</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:         { flex: 1, backgroundColor: '#fff' },
  header:       { padding: 20, borderBottomWidth: 1, borderBottomColor: '#E5E7EB' },
  heading:      { fontSize: 22, fontWeight: '700', color: '#111827' },
  container:    { flex: 1, padding: 20 },
  sectionLabel: { fontSize: 12, fontWeight: '600', color: '#9CA3AF', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.5 },
  card:         { backgroundColor: '#F9FAFB', borderRadius: 12, borderWidth: 1, borderColor: '#E5E7EB', overflow: 'hidden', marginBottom: 24 },
  row:          { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderBottomWidth: 1, borderBottomColor: '#E5E7EB' },
  rowNoBorder:  { borderBottomWidth: 0 },
  rowLabel:     { fontSize: 15, color: '#374151' },
  rowValue:     { fontSize: 14, color: '#9CA3AF' },
  chevron:      { fontSize: 20, color: '#9CA3AF' },
  danger:       { color: '#EF4444' },
});
