// @reloop/mobile-app — Rewards screen stub
import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function RewardsScreen(): React.JSX.Element {
  // TODO: fetch eco points balance and available rewards from API

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.container}>
        <Text style={styles.heading}>Rewards</Text>

        {/* Points Balance */}
        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Your Eco Points</Text>
          <Text style={styles.balanceValue}>—</Text>
          <Text style={styles.balanceSub}>Points</Text>
        </View>

        {/* Available Rewards */}
        <Text style={styles.sectionLabel}>Available Rewards</Text>
        <View style={styles.emptyCard}>
          <Text style={styles.emptyIcon}>🏆</Text>
          <Text style={styles.emptyTitle}>No rewards yet</Text>
          <Text style={styles.emptySubtitle}>Recycle more to unlock amazing rewards!</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:          { flex: 1, backgroundColor: '#fff' },
  container:     { flex: 1, padding: 20 },
  heading:       { fontSize: 22, fontWeight: '700', color: '#111827', marginBottom: 20 },
  balanceCard:   { backgroundColor: '#ECFDF5', borderRadius: 16, padding: 24, alignItems: 'center', marginBottom: 24 },
  balanceLabel:  { fontSize: 14, color: '#059669', marginBottom: 4 },
  balanceValue:  { fontSize: 48, fontWeight: '700', color: '#065F46' },
  balanceSub:    { fontSize: 14, color: '#059669', marginTop: 2 },
  sectionLabel:  { fontSize: 14, fontWeight: '600', color: '#6B7280', marginBottom: 12, textTransform: 'uppercase', letterSpacing: 0.5 },
  emptyCard:     { backgroundColor: '#F9FAFB', borderRadius: 12, padding: 24, alignItems: 'center', borderWidth: 1, borderColor: '#E5E7EB' },
  emptyIcon:     { fontSize: 40, marginBottom: 8 },
  emptyTitle:    { fontSize: 15, fontWeight: '600', color: '#374151', marginBottom: 4 },
  emptySubtitle: { fontSize: 13, color: '#9CA3AF', textAlign: 'center' },
});
