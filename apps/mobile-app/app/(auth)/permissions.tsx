// @reloop/mobile-app — Permissions Screen (premium UI)
import { router } from 'expo-router';
import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';

import { GlassCard, EmeraldButton, ScreenWrapper, ScreenHeader } from '@/components/ui';
import { COLORS, FONTS, FONT_SIZES, SPACING, RADIUS, SHADOWS } from '@/theme/design-system';

export default function PermissionsScreen(): React.JSX.Element {
  const [cameraGranted, setCameraGranted] = useState(false);
  const [locationGranted, setLocationGranted] = useState(false);

  const requestCamera = () => {
    // Mock request
    setTimeout(() => {
      setCameraGranted(true);
    }, 600);
  };

  const requestLocation = () => {
    // Mock request
    setTimeout(() => {
      setLocationGranted(true);
    }, 600);
  };

  const handleContinue = () => {
    if (!cameraGranted || !locationGranted) {
      Alert.alert(
        'Permissions Needed',
        'Please grant both Camera and Location permissions to use all features of ReLoop.'
      );
      return;
    }
    router.replace('/(tabs)');
  };

  return (
    <ScreenWrapper scrollable={false} statusBarStyle="dark-content">
      <ScreenHeader title="Permissions" showBack={false} />

      <View style={styles.container}>
        <Text style={styles.title}>Enable Smart Features</Text>
        <Text style={styles.subtitle}>
          ReLoop requires the following permissions to scan waste and schedule pick-ups.
        </Text>

        <View style={styles.cardsWrap}>
          {/* Camera Permission Card */}
          <GlassCard padding={16} style={styles.permCard}>
            <View style={styles.iconCircle}>
              <Text style={styles.emoji}>📷</Text>
            </View>
            <View style={styles.info}>
              <Text style={styles.cardTitle}>Camera Permission</Text>
              <Text style={styles.cardDesc}>
                Needed to scan and identify recyclable waste using our AI Scanner.
              </Text>
            </View>
            <EmeraldButton
              title={cameraGranted ? 'Granted ✓' : 'Allow'}
              variant={cameraGranted ? 'outline' : 'primary'}
              size="sm"
              fullWidth={false}
              onPress={requestCamera}
              disabled={cameraGranted}
              style={styles.actionBtn}
            />
          </GlassCard>

          {/* Location Permission Card */}
          <GlassCard padding={16} style={styles.permCard}>
            <View style={styles.iconCircle}>
              <Text style={styles.emoji}>📍</Text>
            </View>
            <View style={styles.info}>
              <Text style={styles.cardTitle}>Location Permission</Text>
              <Text style={styles.cardDesc}>
                Needed to locate nearby pick-up partners and calculate navigation routes.
              </Text>
            </View>
            <EmeraldButton
              title={locationGranted ? 'Granted ✓' : 'Allow'}
              variant={locationGranted ? 'outline' : 'primary'}
              size="sm"
              fullWidth={false}
              onPress={requestLocation}
              disabled={locationGranted}
              style={styles.actionBtn}
            />
          </GlassCard>
        </View>

        <EmeraldButton
          title="Continue to Dashboard →"
          variant="primary"
          size="lg"
          onPress={handleContinue}
          style={styles.continueBtn}
        />
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: SPACING.base,
    paddingBottom: SPACING.xl,
  },
  title: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZES['2xl'],
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: SPACING.xs,
  },
  subtitle: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: SPACING.xl,
    paddingHorizontal: SPACING.base,
  },
  cardsWrap: {
    flex: 1,
    gap: SPACING.md,
  },
  permCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.base,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: {
    fontSize: 22,
  },
  info: {
    flex: 1,
    gap: 2,
  },
  cardTitle: {
    fontFamily: FONTS.semiBold,
    fontSize: FONT_SIZES.base,
    color: COLORS.text,
  },
  cardDesc: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    lineHeight: 16,
  },
  actionBtn: {
    minWidth: 80,
  },
  continueBtn: {
    marginTop: 'auto',
  },
});
