// @reloop/mobile-app — Register screen placeholder
import React from 'react';
import { View, Text, TextInput, StyleSheet, Pressable, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

export default function RegisterScreen(): React.JSX.Element {
  const router = useRouter();

  // TODO: wire up react-hook-form + zod validation
  // TODO: implement registration via auth use-case

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.inner} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>Join the recycling revolution</Text>
        </View>

        <View style={styles.form}>
          <TextInput style={styles.input} placeholder="Full Name" placeholderTextColor="#9CA3AF" />
          <TextInput style={styles.input} placeholder="Email Address" keyboardType="email-address" autoCapitalize="none" placeholderTextColor="#9CA3AF" />
          <TextInput style={styles.input} placeholder="Phone Number" keyboardType="phone-pad" placeholderTextColor="#9CA3AF" />
          <TextInput style={styles.input} placeholder="Password" secureTextEntry placeholderTextColor="#9CA3AF" />
          <TextInput style={styles.input} placeholder="Confirm Password" secureTextEntry placeholderTextColor="#9CA3AF" />

          <Pressable style={styles.button}>
            <Text style={styles.buttonText}>Create Account</Text>
          </Pressable>
        </View>

        <Pressable onPress={() => router.back()}>
          <Text style={styles.loginLink}>
            Already have an account?{' '}
            <Text style={styles.loginLinkBold}>Sign In</Text>
          </Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container:     { flex: 1, backgroundColor: '#fff' },
  inner:         { padding: 24, paddingBottom: 48 },
  header:        { alignItems: 'center', marginBottom: 32, marginTop: 40 },
  title:         { fontSize: 24, fontWeight: '700', color: '#111827' },
  subtitle:      { fontSize: 14, color: '#6B7280', marginTop: 4 },
  form:          { gap: 12 },
  input:         { borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 10, padding: 14, fontSize: 15, color: '#111827', backgroundColor: '#F9FAFB' },
  button:        { backgroundColor: '#10B981', borderRadius: 10, padding: 16, alignItems: 'center', marginTop: 8 },
  buttonText:    { color: '#fff', fontWeight: '600', fontSize: 16 },
  loginLink:     { textAlign: 'center', color: '#6B7280', marginTop: 24, fontSize: 14 },
  loginLinkBold: { color: '#10B981', fontWeight: '600' },
});
