// @reloop/mobile-app — Login screen placeholder
import React from 'react';
import { View, Text, TextInput, StyleSheet, Pressable, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';

export default function LoginScreen(): React.JSX.Element {
  const router = useRouter();

  // TODO: wire up react-hook-form + zod validation
  // TODO: implement actual login via auth use-case

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.inner}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.logo}>ReLoop ♻️</Text>
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>Sign in to continue recycling</Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          <TextInput
            style={styles.input}
            placeholder="Email or Phone Number"
            keyboardType="email-address"
            autoCapitalize="none"
            placeholderTextColor="#9CA3AF"
          />
          <TextInput
            style={styles.input}
            placeholder="Password"
            secureTextEntry
            placeholderTextColor="#9CA3AF"
          />

          <Pressable style={styles.forgotWrap}>
            <Text style={styles.forgot}>Forgot password?</Text>
          </Pressable>

          <Pressable style={styles.button}>
            <Text style={styles.buttonText}>Sign In</Text>
          </Pressable>

          <View style={styles.dividerRow}>
            <View style={styles.divider} />
            <Text style={styles.dividerText}>or</Text>
            <View style={styles.divider} />
          </View>

          <Pressable style={styles.googleButton}>
            <Text style={styles.googleText}>Continue with Google</Text>
          </Pressable>
        </View>

        {/* Footer */}
        <Pressable onPress={() => router.push('/(auth)/register')}>
          <Text style={styles.registerLink}>
            Don't have an account?{' '}
            <Text style={styles.registerLinkBold}>Register</Text>
          </Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container:        { flex: 1, backgroundColor: '#fff' },
  inner:            { flex: 1, padding: 24, justifyContent: 'center' },
  header:           { alignItems: 'center', marginBottom: 40 },
  logo:             { fontSize: 28, fontWeight: '700', color: '#10B981' },
  title:            { fontSize: 24, fontWeight: '700', color: '#111827', marginTop: 8 },
  subtitle:         { fontSize: 14, color: '#6B7280', marginTop: 4 },
  form:             { gap: 12 },
  input:            { borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 10, padding: 14, fontSize: 15, color: '#111827', backgroundColor: '#F9FAFB' },
  forgotWrap:       { alignItems: 'flex-end' },
  forgot:           { color: '#10B981', fontSize: 13 },
  button:           { backgroundColor: '#10B981', borderRadius: 10, padding: 16, alignItems: 'center' },
  buttonText:       { color: '#fff', fontWeight: '600', fontSize: 16 },
  dividerRow:       { flexDirection: 'row', alignItems: 'center', gap: 8 },
  divider:          { flex: 1, height: 1, backgroundColor: '#E5E7EB' },
  dividerText:      { color: '#9CA3AF', fontSize: 13 },
  googleButton:     { borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 10, padding: 16, alignItems: 'center' },
  googleText:       { fontSize: 15, fontWeight: '500', color: '#374151' },
  registerLink:     { textAlign: 'center', color: '#6B7280', marginTop: 24, fontSize: 14 },
  registerLinkBold: { color: '#10B981', fontWeight: '600' },
});
