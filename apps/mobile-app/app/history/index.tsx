// @reloop/mobile-app — History screen stub: paginated list of past pickups
import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HistoryScreen(): React.JSX.Element {
  // TODO: fetch paginated pickup history from API
  // TODO: implement infinite scroll / load-more

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.heading}>Pickup History</Text>
      </View>

      <FlatList
        data={[]}
        keyExtractor={(item) => String(item)}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyCard}>
            <Text style={styles.emptyIcon}>📋</Text>
            <Text style={styles.emptyTitle}>No history yet</Text>
            <Text style={styles.emptySubtitle}>Your completed pickups will appear here.</Text>
          </View>
        }
        renderItem={() => null}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:          { flex: 1, backgroundColor: '#fff' },
  header:        { padding: 20, borderBottomWidth: 1, borderBottomColor: '#E5E7EB' },
  heading:       { fontSize: 22, fontWeight: '700', color: '#111827' },
  list:          { padding: 20, flexGrow: 1 },
  emptyCard:     { flex: 1, alignItems: 'center', justifyContent: 'center', paddingTop: 80 },
  emptyIcon:     { fontSize: 48, marginBottom: 8 },
  emptyTitle:    { fontSize: 16, fontWeight: '600', color: '#374151', marginBottom: 4 },
  emptySubtitle: { fontSize: 13, color: '#9CA3AF', textAlign: 'center' },
});
