// @reloop/mobile-app — Onboarding: 3 swipeable slides with premium illustrations
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EmeraldButton, ProgressDots } from '@/components/ui';
import { COLORS, FONTS, RADIUS, SHADOWS, SPACING } from '@/theme/design-system';

type FloatBubble = {
  emoji: string;
  top?: number;
  bottom?: number;
  left?: number;
  right?: number;
};

type MiniStat = { icon: string; label: string; value?: string };

type Slide = {
  number: string;
  title: string;
  desc: string;
  illustration: {
    bg: [string, string];
    main: string;
    floats: FloatBubble[];
    stats: MiniStat[];
  };
};

const SLIDES: Slide[] = [
  {
    number: '01',
    title: 'Earn Money\nfrom Waste',
    desc: "Turn your recyclable waste into real money. It's simple, smart and rewarding.",
    illustration: {
      bg: ['#E8FBF0', '#F0FDF4'],
      main: '♻️',
      floats: [
        { emoji: '💰', top: 30, right: 40 },
        { emoji: '📦', bottom: 70, left: 30 },
        { emoji: '📰', top: 80, left: 60 },
        { emoji: '🌿', bottom: 40, right: 20 },
      ],
      stats: [
        { icon: '💵', label: 'You Earned', value: '₹320' },
        { icon: '🌿', label: 'Green Gold' },
      ],
    },
  },
  {
    number: '02',
    title: 'AI Powered\nWaste Scanner',
    desc: 'Scan any recyclable item and let AI identify it, estimate its value and impact.',
    illustration: {
      bg: ['#F0FDF4', '#E8FBF0'],
      main: '📱',
      floats: [
        { emoji: '🤖', top: 20, right: 30 },
        { emoji: '🔍', top: 60, left: 20 },
        { emoji: '🍾', bottom: 50, right: 40 },
      ],
      stats: [
        { icon: '🤖', label: 'Recyclable', value: 'Plastic Bottle' },
        { icon: '💰', label: 'Est. Value', value: '₹18.50' },
      ],
    },
  },
  {
    number: '03',
    title: 'Book & Track\nPickup',
    desc: "Book a pickup at your convenience and track it live. We'll take care of the rest.",
    illustration: {
      bg: ['#E8FBF0', '#F7FFF8'],
      main: '🛵',
      floats: [
        { emoji: '📍', top: 30, right: 50 },
        { emoji: '🗺️', bottom: 60, left: 20 },
        { emoji: '⏱️', top: 70, right: 20 },
      ],
      stats: [
        { icon: '🛵', label: 'Pickup in Progress', value: 'Arriving in 12 min' },
        { icon: '💵', label: 'Earnings', value: '₹128.00' },
      ],
    },
  },
];

export default function OnboardingScreen(): React.JSX.Element {
  const [activeIndex, setActiveIndex] = useState(0);
  const slide = SLIDES[activeIndex];
  const isLast = activeIndex === SLIDES.length - 1;

  const goToAuth = () => router.replace('/(auth)/login');

  const handleNext = () => {
    if (isLast) {
      goToAuth();
    } else {
      setActiveIndex((prev) => prev + 1);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <View style={styles.container}>
        {/* Top row: number + Skip */}
        <View style={styles.topRow}>
          <Text style={styles.number}>{slide.number}</Text>
          <View style={{ flex: 1 }} />
          <TouchableOpacity onPress={goToAuth} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <Text style={styles.skip}>Skip</Text>
          </TouchableOpacity>
        </View>

        {/* Illustration */}
        <LinearGradient colors={slide.illustration.bg} style={styles.illustration}>
          <Text style={styles.mainEmoji}>{slide.illustration.main}</Text>

          {slide.illustration.floats.map((f, i) => (
            <View
              key={i}
              style={[
                styles.floatBubble,
                {
                  top: f.top,
                  bottom: f.bottom,
                  left: f.left,
                  right: f.right,
                },
              ]}
            >
              <Text style={styles.floatEmoji}>{f.emoji}</Text>
            </View>
          ))}

          {/* Mini stats card bottom-right */}
          <View style={styles.statsCard}>
            {slide.illustration.stats.map((s, i) => (
              <View key={i} style={[styles.statRow, i > 0 && styles.statRowDivider]}>
                <Text style={styles.statIcon}>{s.icon}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={styles.statLabel}>{s.label}</Text>
                  {s.value && <Text style={styles.statValue}>{s.value}</Text>}
                </View>
              </View>
            ))}
          </View>
        </LinearGradient>

        {/* Text */}
        <Text style={styles.title}>{slide.title}</Text>
        <Text style={styles.desc}>{slide.desc}</Text>

        {/* Bottom controls */}
        <View style={styles.bottomRow}>
          <ProgressDots count={SLIDES.length} active={activeIndex} />
          <View style={{ flex: 1 }} />
          {isLast ? (
            <EmeraldButton
              title="Get Started →"
              size="lg"
              onPress={goToAuth}
              style={styles.getStarted}
            />
          ) : (
            <TouchableOpacity activeOpacity={0.85} onPress={handleNext} style={styles.nextBtnWrap}>
              <LinearGradient
                colors={COLORS.gradientPrimary}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.nextBtn}
              >
                <Text style={styles.nextArrow}>→</Text>
              </LinearGradient>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  container: {
    flex: 1,
    paddingHorizontal: SPACING.base,
    paddingTop: SPACING.base,
    paddingBottom: SPACING.xl,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.base,
  },
  number: { fontFamily: FONTS.bold, fontSize: 14, color: COLORS.primary },
  skip: { fontFamily: FONTS.medium, fontSize: 14, color: COLORS.textSecondary },
  illustration: {
    height: 360,
    borderRadius: RADIUS['3xl'],
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mainEmoji: { fontSize: 80 },
  floatBubble: {
    position: 'absolute',
    width: 52,
    height: 52,
    borderRadius: RADIUS.lg,
    backgroundColor: 'rgba(255,255,255,0.85)',
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.sm,
  },
  floatEmoji: { fontSize: 26 },
  statsCard: {
    position: 'absolute',
    bottom: 18,
    right: 18,
    backgroundColor: '#FFFFFF',
    borderRadius: RADIUS.lg,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    minWidth: 150,
    ...SHADOWS.card,
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    paddingVertical: 6,
  },
  statRowDivider: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  statIcon: { fontSize: 18 },
  statLabel: { fontFamily: FONTS.regular, fontSize: 10, color: COLORS.textSecondary },
  statValue: { fontFamily: FONTS.semiBold, fontSize: 13, color: COLORS.text },
  title: {
    fontFamily: FONTS.bold,
    fontSize: 30,
    color: '#111827',
    marginTop: 32,
    lineHeight: 38,
  },
  desc: {
    fontFamily: FONTS.regular,
    fontSize: 15,
    color: COLORS.textSecondary,
    lineHeight: 24,
    marginTop: 12,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 'auto',
  },
  getStarted: { flex: 1, marginLeft: SPACING.base },
  nextBtnWrap: {
    borderRadius: 30,
    ...SHADOWS.button,
  },
  nextBtn: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextArrow: { fontSize: 24, color: '#FFFFFF', fontFamily: FONTS.bold },
});
