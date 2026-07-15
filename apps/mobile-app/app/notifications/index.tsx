// @reloop/mobile-app — Notifications screen stub
import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { markAllAsRead } from '@/store';

export default function NotificationsScreen(): React.JSX.Element {
  const dispatch = useAppDispatch();
  const { notifications, unreadCount } = useAppSelector((s) => s.notification);

  // TODO: fetch notifications from API on mount

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.heading}>Notifications</Text>
        {unreadCount > 0 && (
          <Pressable onPress={() => dispatch(markAllAsRead())}>
            <Text style={styles.markRead}>Mark all read</Text>
          </Pressable>
        )}
      </View>

      <ScrollView style={styles.container}>
        {notifications.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyIcon}>🔔</Text>
            <Text style={styles.emptyTitle}>No notifications</Text>
            <Text style={styles.emptySubtitle}>You're all caught up!</Text>
          </View>
        ) : (
          notifications.map((n) => (
            <View key={n.id} style={[styles.notifRow, !n.isRead && styles.notifUnread]}>
              <Text style={styles.notifTitle}>{n.title}</Text>
              <Text style={styles.notifBody}>{n.body}</Text>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:          { flex: 1, backgroundColor: '#fff' },
  header:        { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, borderBottomWidth: 1, borderBottomColor: '#E5E7EB' },
  heading:       { fontSize: 22, fontWeight: '700', color: '#111827' },
  markRead:      { fontSize: 13, color: '#10B981', fontWeight: '500' },
  container:     { flex: 1, padding: 20 },
  notifRow:      { padding: 14, borderRadius: 10, backgroundColor: '#F9FAFB', marginBottom: 8, borderWidth: 1, borderColor: '#E5E7EB' },
  notifUnread:   { backgroundColor: '#ECFDF5', borderColor: '#A7F3D0' },
  notifTitle:    { fontSize: 14, fontWeight: '600', color: '#111827', marginBottom: 2 },
  notifBody:     { fontSize: 13, color: '#6B7280' },
  emptyCard:     { padding: 40, alignItems: 'center' },
  emptyIcon:     { fontSize: 48, marginBottom: 8 },
  emptyTitle:    { fontSize: 16, fontWeight: '600', color: '#374151', marginBottom: 4 },
  emptySubtitle: { fontSize: 13, color: '#9CA3AF' },
});
