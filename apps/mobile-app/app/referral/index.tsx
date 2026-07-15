// @reloop/mobile-app — Referral screen stub: code display, share, stats
import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ReferralScreen(): React.JSX.Element {
  // TODO: fetch referral code and stats from API
  // TODO: implement share via Share API

  const referralCode = '— — — —';

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.container}>
        <Text style={styles.heading}>Refer & Earn</Text>
        <Text style={styles.subtitle}>Invite friends and earn 100 eco-points per referral!</Text>

        {/* Referral Code */}
        <View style={styles.codeCard}>
          <Text style={styles.codeLabel}>Your Referral Code</Text>
          <Text style={styles.code}>{referralCode}</Text>
          <Pressable style={styles.shareButton}>
            <Text style={styles.shareText}>Share Code</Text>
          </Pressable>
        </View>

        {/* Referral Stats */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>—</Text>
            <Text style={styles.statLabel}>Referrals</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>—</Text>
            <Text style={styles.statLabel}>Points Earned</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:         { flex: 1, backgroundColor: '#fff' },
  container:    { flex: 1, padding: 20 },
  heading:      { fontSize: 22, fontWeight: '700', color: '#111827', marginBottom: 4 },
  subtitle:     { fontSize: 14, color: '#6B7280', marginBottom: 24, lineHeight: 20 },
  codeCard:     { backgroundColor: '#ECFDF5', borderRadius: 16, padding: 24, alignItems: 'center', marginBottom: 24, gap: 12 },
  codeLabel:    { fontSize: 13, color: '#059669' },
  code:         { fontSize: 28, fontWeight: '700', color: '#065F46', letterSpacing: 4 },
  shareButton:  { backgroundColor: '#10B981', borderRadius: 10, paddingVertical: 12, paddingHorizontal: 32 },
  shareText:    { color: '#fff', fontWeight: '600', fontSize: 15 },
  statsRow:     { flexDirection: 'row', gap: 12 },
  statCard:     { flex: 1, backgroundColor: '#F9FAFB', borderRadius: 12, padding: 20, alignItems: 'center', borderWidth: 1, borderColor: '#E5E7EB' },
  statValue:    { fontSize: 28, fontWeight: '700', color: '#111827' },
  statLabel:    { fontSize: 12, color: '#6B7280', marginTop: 4 },
});
