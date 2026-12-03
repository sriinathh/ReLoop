// @reloop/mobile-app — 404 not-found screen
import { useRouter } from 'expo-router';
import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';

export default function NotFound(): React.JSX.Element {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.code}>404</Text>
      <Text style={styles.title}>Page Not Found</Text>
      <Text style={styles.subtitle}>{"The screen you're looking for doesn't exist."}</Text>
      <Pressable style={styles.button} onPress={() => router.back()}>
        <Text style={styles.buttonText}>Go Back</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container:   { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, backgroundColor: '#fff' },
  code:        { fontSize: 72, fontWeight: '700', color: '#10B981' },
  title:       { fontSize: 22, fontWeight: '600', marginTop: 8, color: '#111827' },
  subtitle:    { fontSize: 14, color: '#6B7280', marginTop: 4, textAlign: 'center' },
  button:      { marginTop: 24, backgroundColor: '#10B981', paddingHorizontal: 24, paddingVertical: 12, borderRadius: 8 },
  buttonText:  { color: '#fff', fontSize: 14, fontWeight: '600' },
});
