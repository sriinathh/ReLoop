// @reloop/mobile-app — Complete profile screen: name, avatar upload, address
import React from 'react';
import { View, Text, TextInput, StyleSheet, Pressable, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

export default function CompleteProfileScreen(): React.JSX.Element {
  const router = useRouter();

  // TODO: implement avatar upload via expo-image-picker
  // TODO: submit profile via user use-case

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.inner}>
      <Text style={styles.title}>Complete Your Profile</Text>
      <Text style={styles.subtitle}>Help us personalise your recycling journey</Text>

      {/* Avatar Placeholder */}
      <Pressable style={styles.avatarWrap}>
        <View style={styles.avatar}>
          <Text style={styles.avatarIcon}>👤</Text>
        </View>
        <Text style={styles.uploadLabel}>Upload Photo</Text>
      </Pressable>

      <View style={styles.form}>
        <TextInput style={styles.input} placeholder="Full Name" placeholderTextColor="#9CA3AF" />
        <TextInput style={styles.input} placeholder="Address Line 1" placeholderTextColor="#9CA3AF" />
        <TextInput style={styles.input} placeholder="City" placeholderTextColor="#9CA3AF" />
        <TextInput style={styles.input} placeholder="Pincode" keyboardType="number-pad" placeholderTextColor="#9CA3AF" />
      </View>

      <Pressable style={styles.button} onPress={() => router.replace('/(tabs)')}>
        <Text style={styles.buttonText}>Save & Continue</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:   { flex: 1, backgroundColor: '#fff' },
  inner:       { padding: 24, paddingBottom: 48 },
  title:       { fontSize: 24, fontWeight: '700', color: '#111827', textAlign: 'center', marginTop: 16 },
  subtitle:    { fontSize: 14, color: '#6B7280', textAlign: 'center', marginTop: 4, marginBottom: 24 },
  avatarWrap:  { alignItems: 'center', marginBottom: 24 },
  avatar:      { width: 96, height: 96, borderRadius: 48, backgroundColor: '#ECFDF5', alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#10B981' },
  avatarIcon:  { fontSize: 40 },
  uploadLabel: { marginTop: 8, color: '#10B981', fontWeight: '500', fontSize: 14 },
  form:        { gap: 12, marginBottom: 24 },
  input:       { borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 10, padding: 14, fontSize: 15, color: '#111827', backgroundColor: '#F9FAFB' },
  button:      { backgroundColor: '#10B981', borderRadius: 10, padding: 16, alignItems: 'center' },
  buttonText:  { color: '#fff', fontWeight: '600', fontSize: 16 },
});
