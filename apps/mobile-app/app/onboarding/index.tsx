// @reloop/mobile-app — Onboarding flow: 3 slides, progress dots, Get Started CTA
import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

interface Slide {
  title: string;
  subtitle: string;
}

const SLIDES: Slide[] = [
  {
    title: 'Recycle Smarter',
    subtitle: 'ReLoop uses AI to identify recyclable materials from a simple photo scan.',
  },
  {
    title: 'Schedule Pickups',
    subtitle: 'Book doorstep pickup for your recyclables — convenient and eco-friendly.',
  },
  {
    title: 'Earn Eco Rewards',
    subtitle: 'Get eco-points for every kg recycled. Redeem for vouchers and discounts.',
  },
];

export default function Onboarding(): React.JSX.Element {
  const [activeIndex, setActiveIndex] = useState(0);
  const router = useRouter();

  const isLast = activeIndex === SLIDES.length - 1;
  const slide = SLIDES[activeIndex];

  function handleNext(): void {
    if (isLast) {
      router.replace('/(auth)/login');
    } else {
      setActiveIndex((prev) => prev + 1);
    }
  }

  return (
    <View style={styles.container}>
      {/* Illustration placeholder */}
      <View style={styles.illustration}>
        <Text style={styles.illustrationText}>🌿</Text>
      </View>

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.title}>{slide.title}</Text>
        <Text style={styles.subtitle}>{slide.subtitle}</Text>
      </View>

      {/* Progress dots */}
      <View style={styles.dots}>
        {SLIDES.map((_, i) => (
          <View
            key={i}
            style={[styles.dot, i === activeIndex && styles.dotActive]}
          />
        ))}
      </View>

      {/* CTA */}
      <Pressable style={styles.button} onPress={handleNext}>
        <Text style={styles.buttonText}>{isLast ? 'Get Started' : 'Next'}</Text>
      </Pressable>

      {!isLast && (
        <Pressable onPress={() => router.replace('/(auth)/login')}>
          <Text style={styles.skip}>Skip</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container:        { flex: 1, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', padding: 24 },
  illustration:     { width: width * 0.7, height: width * 0.7, backgroundColor: '#ECFDF5', borderRadius: width * 0.35, alignItems: 'center', justifyContent: 'center', marginBottom: 40 },
  illustrationText: { fontSize: 80 },
  content:          { alignItems: 'center', marginBottom: 32 },
  title:            { fontSize: 26, fontWeight: '700', color: '#111827', textAlign: 'center' },
  subtitle:         { fontSize: 15, color: '#6B7280', textAlign: 'center', marginTop: 12, lineHeight: 22 },
  dots:             { flexDirection: 'row', gap: 8, marginBottom: 32 },
  dot:              { width: 8, height: 8, borderRadius: 4, backgroundColor: '#D1D5DB' },
  dotActive:        { width: 24, backgroundColor: '#10B981' },
  button:           { backgroundColor: '#10B981', borderRadius: 12, paddingVertical: 16, paddingHorizontal: 48, width: '100%', alignItems: 'center' },
  buttonText:       { color: '#fff', fontSize: 16, fontWeight: '600' },
  skip:             { marginTop: 16, color: '#6B7280', fontSize: 14 },
});
