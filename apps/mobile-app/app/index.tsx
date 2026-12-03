// @reloop/mobile-app — Premium splash screen inspired by the provided reference
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect } from 'react';
import { Dimensions, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Defs, Path, RadialGradient, Stop } from 'react-native-svg';

import { COLORS, FONTS, RADIUS, SHADOWS, SPACING } from '@/theme/design-system';

const { width } = Dimensions.get('window');

const FEATURES = [
  { icon: '🎁', label: 'Earn Rewards', top: 254, left: 30 },
  { icon: '⌁', label: 'AI Scanner', top: 206, right: 28 },
  { icon: '🚚', label: 'Track Pickup', bottom: 182, left: 20 },
  { icon: '🌿', label: 'Save Earth', bottom: 180, right: 20 },
] as const;

function DecorativeLeaf({ style }: { style: object }): React.JSX.Element {
  return (
    <View style={[styles.leaf, style]}>
      <View style={styles.leafShape} />
    </View>
  );
}

function FloatingCard({
  icon,
  label,
  top,
  bottom,
  left,
  right,
}: (typeof FEATURES)[number]): React.JSX.Element {
  return (
    <View style={[styles.floatingCard, { top, bottom, left, right }]}>
      <View style={styles.floatingIconWrap}>
        <Text style={styles.floatingIcon}>{icon}</Text>
      </View>
      <Text style={styles.floatingLabel}>{label}</Text>
    </View>
  );
}

function HeroGlobe(): React.JSX.Element {
  return (
    <View style={styles.heroWrap}>
      <View style={styles.arc} />
      <View style={styles.globeRing} />

      <Svg width={300} height={300} viewBox="0 0 300 300" style={styles.globeSvg}>
        <Defs>
          <RadialGradient id="globeGrad" cx="35%" cy="30%" rx="70%" ry="70%">
            <Stop offset="0%" stopColor="#D9FFD0" />
            <Stop offset="50%" stopColor="#4FD15A" />
            <Stop offset="100%" stopColor="#0B8E45" />
          </RadialGradient>
        </Defs>
        <Circle cx="150" cy="150" r="120" fill="url(#globeGrad)" />
        <Path
          d="M65 133c13-17 29-26 46-28 7 0 14 2 19 6 5 4 8 10 8 17 0 9-6 17-15 21-10 4-19 10-26 19-7 10-9 21-5 34-23-16-35-41-27-69Z"
          fill="#87E74E"
          opacity="0.95"
        />
        <Path
          d="M144 74c16 0 30 6 39 17 6 7 8 15 6 24-3 13-15 22-29 25-10 2-17 8-21 17-2 5-4 10-4 16-2-13-1-24 5-33 5-10 12-18 22-24 9-5 13-11 13-19 0-10-7-18-17-22-6-1-11-1-14-1Z"
          fill="#27A744"
          opacity="0.95"
        />
        <Path
          d="M213 104c15 8 26 18 33 31 9 16 11 33 5 50-4 14-11 25-20 34-6-18-17-35-34-47-13-10-19-22-18-35 1-17 13-29 34-33Z"
          fill="#97F06B"
          opacity="0.88"
        />
        <Path
          d="M180 192c20 4 35 13 48 28 10 12 17 27 18 43-11 10-27 17-46 21-17 3-34 2-50-2 2-16 5-30 11-41 7-14 10-28 8-42 4-5 8-8 11-7Z"
          fill="#54D62B"
          opacity="0.9"
        />
      </Svg>

      <View style={styles.binShadow} />
      <View style={styles.bin}>
        <View style={styles.binLip} />
        <View style={styles.recycleMark}>
          <Text style={styles.recycleMarkText}>♻</Text>
        </View>
        <View style={styles.binLeafBadge}>
          <Text style={styles.binLeaf}>🌿</Text>
        </View>
        <View style={styles.scrapTray}>
          <Text style={styles.scrapEmoji}>🧴</Text>
          <Text style={styles.scrapEmoji}>📄</Text>
          <Text style={styles.scrapEmoji}>🥫</Text>
          <Text style={styles.scrapEmoji}>🫙</Text>
        </View>
      </View>

      <View style={styles.orbit} />
      <View style={styles.orbitGlow} />
    </View>
  );
}

export default function SplashScreen(): React.JSX.Element {
  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace('/onboarding');
    }, 2600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      <LinearGradient colors={['#FFFFFF', '#F6FFF8', '#EFFCF2']} style={StyleSheet.absoluteFillObject} />
      <View style={styles.backGlow} />
      <View style={styles.backGlowRight} />
      <View style={styles.haze} />

      <DecorativeLeaf style={styles.leafTopLeft} />
      <DecorativeLeaf style={styles.leafTopRight} />
      <DecorativeLeaf style={styles.leafMidLeft} />
      <DecorativeLeaf style={styles.leafMidRight} />
      <DecorativeLeaf style={styles.leafBottomLeft} />
      <DecorativeLeaf style={styles.leafBottomRight} />

      <View style={styles.content}>
        <View style={styles.statusRow}>
          <Text style={styles.statusTime}>9:41</Text>
          <View style={styles.statusIcons}>
            <View style={styles.statusIconBar} />
            <View style={[styles.statusIconBar, { height: 11 }]} />
            <View style={[styles.statusIconBar, { height: 15 }]} />
            <View style={[styles.statusIconBar, { height: 19 }]} />
          </View>
        </View>

        <View style={styles.brandArea}>
          <View style={styles.brandArc} />
          <View style={styles.brandBadge}>
            <Text style={styles.brandBadgeText}>♻</Text>
          </View>
          <Text style={styles.brand}>
            <Text style={styles.brandDark}>Re</Text>
            <Text style={styles.brandGreen}>Loop</Text>
          </Text>
          <Text style={styles.subtitle}>
            Recycle Smart. Earn More. <Text style={styles.subtitleGreen}>Live Better.</Text>
          </Text>
        </View>

        <View style={styles.centerStage}>
          <HeroGlobe />
          {FEATURES.map((feature) => (
            <FloatingCard key={feature.label} {...feature} />
          ))}
        </View>

        <View style={styles.bottomArea}>
          <Text style={styles.tagline}>
            Your Waste. Your Impact.{'
'}
            <Text style={styles.taglineGreen}>A Greener</Text> Tomorrow.
          </Text>

          <View style={styles.ctaWrap}>
            <View style={styles.ctaGlow} />
            <LinearGradient
              colors={['#32D67A', '#16C45B', '#0D9A47']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.cta}
            >
              <View style={styles.ctaArrowWrap}>
                <Text style={styles.ctaArrow}>→</Text>
              </View>
              <Text style={styles.ctaText}>Let's Get Started</Text>
            </LinearGradient>
          </View>

          <Text style={styles.footer}>
            <Text style={styles.footerHeart}>♥ </Text>
            Join <Text style={styles.footerStrong}>thousands</Text> making a difference
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    overflow: 'hidden',
  },
  backGlow: {
    position: 'absolute',
    width: 420,
    height: 420,
    borderRadius: 9999,
    top: -110,
    left: -120,
    backgroundColor: 'rgba(22, 196, 91, 0.05)',
  },
  backGlowRight: {
    position: 'absolute',
    width: 360,
    height: 360,
    borderRadius: 9999,
    top: 80,
    right: -140,
    backgroundColor: 'rgba(50, 214, 122, 0.06)',
  },
  haze: {
    position: 'absolute',
    left: -30,
    right: -30,
    bottom: -30,
    height: 260,
    backgroundColor: 'rgba(255,255,255,0.78)',
    transform: [{ rotate: '-4deg' }],
  },
  content: {
    flex: 1,
    paddingTop: 54,
    paddingHorizontal: SPACING.base,
    paddingBottom: SPACING.base,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
    paddingHorizontal: 4,
  },
  statusTime: {
    fontFamily: FONTS.semiBold,
    fontSize: 20,
    color: '#111827',
  },
  statusIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statusIconBar: {
    width: 4,
    height: 8,
    borderRadius: 999,
    backgroundColor: '#111827',
  },
  brandArea: {
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 16,
  },
  brandArc: {
    position: 'absolute',
    top: -20,
    width: 260,
    height: 160,
    borderTopWidth: 4,
    borderLeftWidth: 4,
    borderRightWidth: 4,
    borderColor: 'rgba(22, 196, 91, 0.25)',
    borderTopLeftRadius: 160,
    borderTopRightRadius: 160,
    borderBottomLeftRadius: 9999,
    borderBottomRightRadius: 9999,
    opacity: 0.9,
  },
  brandBadge: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: 'rgba(22, 196, 91, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  brandBadgeText: {
    fontSize: 24,
    color: COLORS.primaryDark,
  },
  brand: {
    fontFamily: FONTS.extraBold,
    fontSize: 56,
    lineHeight: 60,
    letterSpacing: -1.2,
  },
  brandDark: {
    color: '#0A6C3B',
    textShadowColor: 'rgba(255,255,255,0.95)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 6,
  },
  brandGreen: {
    color: '#31D34E',
    textShadowColor: 'rgba(13, 154, 71, 0.2)',
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 10,
  },
  subtitle: {
    marginTop: 10,
    fontFamily: FONTS.semiBold,
    fontSize: 18,
    color: '#263238',
    textAlign: 'center',
  },
  subtitleGreen: {
    color: '#16C45B',
  },
  centerStage: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  heroWrap: {
    width: 320,
    height: 470,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arc: {
    position: 'absolute',
    top: 6,
    width: 260,
    height: 260,
    borderRadius: 9999,
    borderWidth: 6,
    borderColor: 'rgba(45, 199, 101, 0.16)',
  },
  globeRing: {
    position: 'absolute',
    top: 20,
    width: 280,
    height: 280,
    borderRadius: 9999,
    borderWidth: 2,
    borderColor: 'rgba(108, 231, 143, 0.35)',
    borderStyle: 'dashed',
  },
  globeSvg: {
    position: 'absolute',
    top: 54,
  },
  binShadow: {
    position: 'absolute',
    bottom: 62,
    width: 140,
    height: 24,
    borderRadius: 9999,
    backgroundColor: 'rgba(13, 154, 71, 0.16)',
    shadowColor: '#0D9A47',
    shadowOpacity: 0.18,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 12 },
  },
  bin: {
    position: 'absolute',
    bottom: 80,
    width: 146,
    height: 170,
    borderRadius: 22,
    backgroundColor: '#16C45B',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.55)',
    alignItems: 'center',
    justifyContent: 'flex-start',
    overflow: 'hidden',
    ...SHADOWS.lg,
  },
  binLip: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 18,
    backgroundColor: '#0D9A47',
  },
  recycleMark: {
    position: 'absolute',
    top: 56,
    width: 50,
    height: 50,
    borderRadius: 15,
    backgroundColor: 'rgba(255,255,255,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  recycleMarkText: {
    fontSize: 30,
    color: '#F7FFF8',
  },
  binLeafBadge: {
    position: 'absolute',
    top: 112,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  binLeaf: {
    fontSize: 20,
  },
  scrapTray: {
    position: 'absolute',
    top: -20,
    left: 16,
    right: 16,
    height: 56,
    backgroundColor: 'rgba(255,255,255,0.38)',
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.65)',
    transform: [{ rotate: '-6deg' }],
  },
  scrapEmoji: {
    fontSize: 20,
  },
  orbit: {
    position: 'absolute',
    bottom: 22,
    width: 280,
    height: 44,
    borderRadius: 9999,
    borderWidth: 3,
    borderColor: 'rgba(210, 255, 109, 0.9)',
    transform: [{ rotate: '-4deg' }],
    opacity: 0.92,
  },
  orbitGlow: {
    position: 'absolute',
    bottom: 10,
    width: 300,
    height: 60,
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: 'rgba(160, 255, 122, 0.5)',
    opacity: 0.55,
  },
  floatingCard: {
    position: 'absolute',
    width: 92,
    minHeight: 84,
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderWidth: 1,
    borderColor: 'rgba(22, 196, 91, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.md,
  },
  floatingIconWrap: {
    width: 34,
    height: 34,
    borderRadius: 12,
    backgroundColor: 'rgba(22, 196, 91, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  floatingIcon: {
    fontSize: 18,
    color: COLORS.primaryDark,
  },
  floatingLabel: {
    fontFamily: FONTS.semiBold,
    fontSize: 11,
    lineHeight: 13,
    color: '#263238',
    textAlign: 'center',
  },
  bottomArea: {
    alignItems: 'center',
    paddingBottom: 6,
  },
  tagline: {
    fontFamily: FONTS.bold,
    fontSize: 27,
    lineHeight: 34,
    color: '#243238',
    textAlign: 'center',
  },
  taglineGreen: {
    color: '#14A84F',
    textDecorationLine: 'underline',
    textDecorationColor: '#16C45B',
  },
  ctaWrap: {
    width: '100%',
    marginTop: 24,
    marginBottom: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaGlow: {
    position: 'absolute',
    width: width * 0.82,
    height: 72,
    borderRadius: RADIUS.full,
    backgroundColor: 'rgba(22, 196, 91, 0.2)',
    shadowColor: '#16C45B',
    shadowOpacity: 0.3,
    shadowRadius: 22,
    shadowOffset: { width: 0, height: 12 },
  },
  cta: {
    width: width * 0.82,
    height: 72,
    borderRadius: RADIUS.full,
    borderWidth: 1.5,
    borderColor: 'rgba(212, 255, 145, 0.95)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    ...SHADOWS.button,
  },
  ctaArrowWrap: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  ctaArrow: {
    fontFamily: FONTS.bold,
    fontSize: 24,
    color: '#12753C',
  },
  ctaText: {
    flex: 1,
    textAlign: 'center',
    fontFamily: FONTS.semiBold,
    fontSize: 19,
    color: '#FFFFFF',
    marginRight: 52,
  },
  footer: {
    fontFamily: FONTS.medium,
    fontSize: 14,
    color: '#475569',
    textAlign: 'center',
  },
  footerHeart: {
    color: '#16C45B',
  },
  footerStrong: {
    color: '#12753C',
    fontFamily: FONTS.semiBold,
  },
  leaf: {
    position: 'absolute',
    width: 52,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0.8,
  },
  leafShape: {
    width: 30,
    height: 18,
    borderTopLeftRadius: 18,
    borderBottomRightRadius: 18,
    borderTopRightRadius: 4,
    borderBottomLeftRadius: 4,
    backgroundColor: 'rgba(88, 214, 86, 0.85)',
    transform: [{ rotate: '-35deg' }],
  },
  leafTopLeft: {
    top: 88,
    left: 22,
    transform: [{ rotate: '-22deg' }],
  },
  leafTopRight: {
    top: 92,
    right: 26,
    transform: [{ rotate: '20deg' }],
  },
  leafMidLeft: {
    top: 345,
    left: 0,
    transform: [{ rotate: '14deg' }],
  },
  leafMidRight: {
    top: 320,
    right: 2,
    transform: [{ rotate: '-10deg' }],
  },
  leafBottomLeft: {
    bottom: 132,
    left: -8,
    transform: [{ rotate: '-18deg' }],
  },
  leafBottomRight: {
    bottom: 112,
    right: -10,
    transform: [{ rotate: '18deg' }],
  },
});
