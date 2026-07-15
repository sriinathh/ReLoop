// @reloop/mobile-app — OTP verification screen with 6-digit input
import React, { useRef, useState } from 'react';
import { View, Text, TextInput, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';

const OTP_LENGTH = 6;

export default function OtpScreen(): React.JSX.Element {
  const router = useRouter();
  const [otp, setOtp] = useState<string[]>(Array(OTP_LENGTH).fill(''));
  const inputRefs = useRef<(TextInput | null)[]>([]);

  // TODO: implement OTP verification use-case
  // TODO: wire up auto-focus and digit navigation

  function handleChange(text: string, index: number): void {
    const updated = [...otp];
    updated[index] = text.slice(-1);
    setOtp(updated);
    if (text && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  }

  function handleKeyPress(key: string, index: number): void {
    if (key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Verify OTP</Text>
      <Text style={styles.subtitle}>Enter the 6-digit code sent to your number</Text>

      <View style={styles.otpRow}>
        {otp.map((digit, i) => (
          <TextInput
            key={i}
            ref={(el) => { inputRefs.current[i] = el; }}
            style={[styles.otpInput, digit ? styles.otpInputFilled : null]}
            value={digit}
            onChangeText={(text) => handleChange(text, i)}
            onKeyPress={({ nativeEvent }) => handleKeyPress(nativeEvent.key, i)}
            keyboardType="number-pad"
            maxLength={1}
            textAlign="center"
          />
        ))}
      </View>

      <Pressable style={styles.button}>
        <Text style={styles.buttonText}>Verify</Text>
      </Pressable>

      <Pressable style={styles.resend}>
        <Text style={styles.resendText}>Didn't receive? <Text style={styles.resendLink}>Resend OTP</Text></Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container:     { flex: 1, backgroundColor: '#fff', padding: 24, justifyContent: 'center' },
  title:         { fontSize: 24, fontWeight: '700', color: '#111827', textAlign: 'center' },
  subtitle:      { fontSize: 14, color: '#6B7280', textAlign: 'center', marginTop: 8, marginBottom: 32 },
  otpRow:        { flexDirection: 'row', justifyContent: 'center', gap: 10, marginBottom: 32 },
  otpInput:      { width: 48, height: 56, borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 10, fontSize: 22, fontWeight: '700', color: '#111827', backgroundColor: '#F9FAFB' },
  otpInputFilled: { borderColor: '#10B981', backgroundColor: '#ECFDF5' },
  button:        { backgroundColor: '#10B981', borderRadius: 10, padding: 16, alignItems: 'center' },
  buttonText:    { color: '#fff', fontWeight: '600', fontSize: 16 },
  resend:        { marginTop: 20, alignItems: 'center' },
  resendText:    { fontSize: 14, color: '#6B7280' },
  resendLink:    { color: '#10B981', fontWeight: '600' },
});
