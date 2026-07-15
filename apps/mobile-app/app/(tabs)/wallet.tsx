// @reloop/mobile-app — Wallet tab screen stub
import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

export default function WalletScreen(): React.JSX.Element {
  // TODO: fetch wallet balance and transactions from API

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.heading}>Wallet</Text>

        {/* Balance Card */}
        <LinearGradient colors={['#10B981', '#047857']} style={styles.balanceCard} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
          <Text style={styles.balanceLabel}>Eco Points Balance</Text>
          <Text style={styles.balanceValue}>—</Text>
          <Text style={styles.balanceUnit}>points</Text>
        </LinearGradient>

        {/* Transaction List Placeholder */}
        <Text style={styles.sectionLabel}>Transactions</Text>
        <View style={styles.emptyCard}>
          <Text style={styles.emptyIcon}>💸</Text>
          <Text style={styles.emptyTitle}>No transactions yet</Text>
          <Text style={styles.emptySubtitle}>Earn points by scheduling pickups.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:         { flex: 1, backgroundColor: '#fff' },
  container:    { flex: 1, padding: 20 },
  heading:      { fontSize: 22, fontWeight: '700', color: '#111827', marginBottom: 20 },
  balanceCard:  { borderRadius: 16, padding: 24, marginBottom: 24, alignItems: 'center' },
  balanceLabel: { fontSize: 14, color: 'rgba(255,255,255,0.8)', marginBottom: 4 },
  balanceValue: { fontSize: 48, fontWeight: '700', color: '#fff' },
  balanceUnit:  { fontSize: 14, color: 'rgba(255,255,255,0.8)', marginTop: 2 },
  sectionLabel: { fontSize: 14, fontWeight: '600', color: '#6B7280', marginBottom: 12, textTransform: 'uppercase', letterSpacing: 0.5 },
  emptyCard:    { backgroundColor: '#F9FAFB', borderRadius: 12, padding: 24, alignItems: 'center', borderWidth: 1, borderColor: '#E5E7EB' },
  emptyIcon:    { fontSize: 40, marginBottom: 8 },
  emptyTitle:   { fontSize: 15, fontWeight: '600', color: '#374151', marginBottom: 4 },
  emptySubtitle: { fontSize: 13, color: '#9CA3AF', textAlign: 'center' },
});
