// @reloop/mobile-app — Home tab screen stub
import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useAuth } from '@/hooks';

// TODO: replace with real data from API / Redux

interface StatCardProps {
  label: string;
  value: string;
  unit: string;
  emoji: string;
}

function StatCard({ label, value, unit, emoji }: StatCardProps): React.JSX.Element {
  return (
    <View style={styles.statCard}>
      <Text style={styles.statEmoji}>{emoji}</Text>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statUnit}>{unit}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

export default function HomeScreen(): React.JSX.Element {
  const { userId } = useAuth();
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Greeting */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good morning 👋</Text>
            <Text style={styles.subGreeting}>Ready to recycle today?</Text>
          </View>
          <Pressable onPress={() => router.push('/notifications')}>
            <Text style={styles.bellIcon}>🔔</Text>
          </Pressable>
        </View>

        {/* Eco Stats */}
        <View style={styles.statsSection}>
          <Text style={styles.sectionTitle}>Your Eco Impact</Text>
          <View style={styles.statsRow}>
            <StatCard label="Recycled" value="—" unit="kg" emoji="♻️" />
            <StatCard label="CO₂ Saved" value="—" unit="kg" emoji="🌿" />
            <StatCard label="Eco Points" value="—" unit="pts" emoji="⭐" />
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsRow}>
            <Pressable style={styles.actionButton} onPress={() => router.push('/(tabs)/scanner')}>
              <Text style={styles.actionIcon}>🔍</Text>
              <Text style={styles.actionLabel}>Scan Item</Text>
            </Pressable>
            <Pressable style={styles.actionButton} onPress={() => router.push('/(tabs)/pickup')}>
              <Text style={styles.actionIcon}>🚛</Text>
              <Text style={styles.actionLabel}>Schedule Pickup</Text>
            </Pressable>
            <Pressable style={styles.actionButton} onPress={() => router.push('/rewards')}>
              <Text style={styles.actionIcon}>🏆</Text>
              <Text style={styles.actionLabel}>Rewards</Text>
            </Pressable>
          </View>
        </View>

        {/* Recent Pickup History */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Pickups</Text>
          {/* TODO: render pickup list from API */}
          <View style={styles.emptyHistory}>
            <Text style={styles.emptyText}>No pickups yet. Schedule your first one!</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:         { flex: 1, backgroundColor: '#fff' },
  container:    { flex: 1, paddingHorizontal: 20 },
  header:       { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 16, marginBottom: 24 },
  greeting:     { fontSize: 22, fontWeight: '700', color: '#111827' },
  subGreeting:  { fontSize: 14, color: '#6B7280', marginTop: 2 },
  bellIcon:     { fontSize: 24 },
  statsSection: { marginBottom: 24 },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: '#111827', marginBottom: 12 },
  statsRow:     { flexDirection: 'row', gap: 12 },
  statCard:     { flex: 1, backgroundColor: '#ECFDF5', borderRadius: 12, padding: 12, alignItems: 'center' },
  statEmoji:    { fontSize: 24, marginBottom: 4 },
  statValue:    { fontSize: 20, fontWeight: '700', color: '#065F46' },
  statUnit:     { fontSize: 11, color: '#059669' },
  statLabel:    { fontSize: 11, color: '#6B7280', marginTop: 2 },
  section:      { marginBottom: 24 },
  actionsRow:   { flexDirection: 'row', gap: 12 },
  actionButton: { flex: 1, backgroundColor: '#F9FAFB', borderRadius: 12, padding: 16, alignItems: 'center', borderWidth: 1, borderColor: '#E5E7EB', gap: 6 },
  actionIcon:   { fontSize: 28 },
  actionLabel:  { fontSize: 12, fontWeight: '500', color: '#374151', textAlign: 'center' },
  emptyHistory: { backgroundColor: '#F9FAFB', borderRadius: 12, padding: 24, alignItems: 'center' },
  emptyText:    { color: '#9CA3AF', fontSize: 14, textAlign: 'center' },
});
