// @reloop/mobile-app — Pickup tab screen stub
import React from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

export default function PickupScreen(): React.JSX.Element {
  const router = useRouter();

  // TODO: fetch scheduled pickups from API
  // TODO: implement schedule pickup use-case

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.heading}>Pickups</Text>
        </View>

        <Pressable style={styles.scheduleButton}>
          <Text style={styles.scheduleIcon}>➕</Text>
          <Text style={styles.scheduleText}>Schedule a Pickup</Text>
        </Pressable>

        {/* Active Pickups Placeholder */}
        <Text style={styles.sectionLabel}>Scheduled</Text>
        <View style={styles.emptyCard}>
          <Text style={styles.emptyIcon}>🚛</Text>
          <Text style={styles.emptyTitle}>No scheduled pickups</Text>
          <Text style={styles.emptySubtitle}>Tap the button above to schedule your first pickup.</Text>
        </View>

        <Text style={styles.sectionLabel}>Completed</Text>
        <View style={styles.emptyCard}>
          <Text style={styles.emptyIcon}>✅</Text>
          <Text style={styles.emptyTitle}>No completed pickups yet</Text>
          <Text style={styles.emptySubtitle}>Your pickup history will appear here.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:           { flex: 1, backgroundColor: '#fff' },
  container:      { flex: 1, padding: 20 },
  header:         { marginBottom: 20 },
  heading:        { fontSize: 22, fontWeight: '700', color: '#111827' },
  scheduleButton: { backgroundColor: '#10B981', borderRadius: 12, padding: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 24 },
  scheduleIcon:   { fontSize: 20, color: '#fff' },
  scheduleText:   { fontSize: 16, fontWeight: '600', color: '#fff' },
  sectionLabel:   { fontSize: 14, fontWeight: '600', color: '#6B7280', marginBottom: 12, textTransform: 'uppercase', letterSpacing: 0.5 },
  emptyCard:      { backgroundColor: '#F9FAFB', borderRadius: 12, padding: 24, alignItems: 'center', marginBottom: 20, borderWidth: 1, borderColor: '#E5E7EB' },
  emptyIcon:      { fontSize: 40, marginBottom: 8 },
  emptyTitle:     { fontSize: 15, fontWeight: '600', color: '#374151', marginBottom: 4 },
  emptySubtitle:  { fontSize: 13, color: '#9CA3AF', textAlign: 'center', lineHeight: 18 },
});
