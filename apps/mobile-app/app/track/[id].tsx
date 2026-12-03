// @reloop/mobile-app — Live Driver Tracking Screen (premium UI)
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { GlassCard, ScreenHeader, EmeraldButton } from '@/components/ui';
import { COLORS, FONTS, FONT_SIZES, SPACING, RADIUS, SHADOWS } from '@/theme/design-system';

const { width } = Dimensions.get('window');

export default function LiveTrackingScreen(): React.JSX.Element {
  const { id } = useLocalSearchParams();
  const [eta, setEta] = useState(12); // minutes
  const [status, setStatus] = useState<'assigned' | 'en_route' | 'arrived'>('assigned');

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setStatus('en_route');
      setEta(8);
    }, 4000);

    const timer2 = setTimeout(() => {
      setStatus('arrived');
      setEta(0);
    }, 9000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  const getStatusLabel = () => {
    switch (status) {
      case 'assigned':
        return 'Partner Assigned';
      case 'en_route':
        return 'Driver is En Route';
      case 'arrived':
        return 'Driver has Arrived';
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <StatusBar style="dark" />
      <ScreenHeader title={`Track Pickup ${id ? '#' + id : ''}`} showBack />

      {/* Mock Map Canvas */}
      <View style={styles.mapContainer}>
        {/* Simulating Map elements visually with modern styled shapes */}
        <View style={styles.mapGridLineH1} />
        <View style={styles.mapGridLineH2} />
        <View style={styles.mapGridLineV1} />
        <View style={styles.mapGridLineV2} />

        {/* Route Line */}
        <View style={styles.routeLine} />

        {/* User Location Marker */}
        <View style={[styles.marker, styles.userMarker]}>
          <View style={styles.markerPulse} />
          <Text style={styles.markerEmoji}>🏠</Text>
        </View>

        {/* Driver Location Marker */}
        <View
          style={[
            styles.marker,
            styles.driverMarker,
            status === 'en_route' && styles.driverMarkerMoving,
            status === 'arrived' && styles.driverMarkerArrived,
          ]}
        >
          <Text style={styles.markerEmoji}>🛵</Text>
        </View>

        {/* Floating ETA Card */}
        <GlassCard padding={12} style={styles.etaCard}>
          <Text style={styles.etaLabel}>Estimated Arrival</Text>
          <Text style={styles.etaTime}>{eta > 0 ? `${eta} mins` : 'Arrived!'}</Text>
        </GlassCard>
      </View>

      {/* Driver & Tracking Status Container */}
      <View style={styles.detailsContainer}>
        {/* Status Stepper */}
        <View style={styles.stepper}>
          <View style={[styles.stepDot, styles.stepDotActive]} />
          <View style={[styles.stepLine, status !== 'assigned' && styles.stepLineActive]} />
          <View style={[styles.stepDot, status !== 'assigned' && styles.stepDotActive]} />
          <View style={[styles.stepLine, status === 'arrived' && styles.stepLineActive]} />
          <View style={[styles.stepDot, status === 'arrived' && styles.stepDotActive]} />
        </View>
        <Text style={styles.statusTitle}>{getStatusLabel()}</Text>

        {/* Driver Profile */}
        <GlassCard padding={16} style={styles.driverCard}>
          <View style={styles.driverRow}>
            <View style={styles.avatarCircle}>
              <Text style={styles.avatarEmoji}>🧑‍✈️</Text>
            </View>
            <View style={styles.driverInfo}>
              <Text style={styles.driverName}>Ramesh Kumar</Text>
              <Text style={styles.driverRating}>⭐ 4.9 · ReLoop Partner</Text>
              <Text style={styles.vehicleNo}>KA-01-AB-1234 (Honda Activa)</Text>
            </View>
            <View style={styles.contactActions}>
              <TouchableOpacity style={styles.iconBtn}>
                <Text style={styles.iconBtnText}>📞</Text>
              </TouchableOpacity>
            </View>
          </View>
        </GlassCard>

        {/* Security & Verification Card */}
        <GlassCard variant="green" padding={16} style={styles.securityCard}>
          <View style={styles.securityRow}>
            <View style={styles.flex1}>
              <Text style={styles.securityTitle}>Secure verification OTP</Text>
              <Text style={styles.securitySubtitle}>Share this with driver after waste weight verification.</Text>
              <Text style={styles.otp}>4 8 9 2</Text>
            </View>
            <View style={styles.qrPlaceholder}>
              <Text style={styles.qrEmoji}>🔳</Text>
              <Text style={styles.qrLabel}>Scan QR</Text>
            </View>
          </View>
        </GlassCard>

        {/* CTA to complete pickup (for prototyping/simulating flow) */}
        <EmeraldButton
          title="Simulate Pickup Completed"
          variant="secondary"
          size="md"
          onPress={() => router.replace('/pickup-completed' as never)}
          style={styles.simulateBtn}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  flex1: { flex: 1 },

  // Map Canvas
  mapContainer: {
    flex: 1.2,
    backgroundColor: '#E8F5E9',
    position: 'relative',
    overflow: 'hidden',
  },
  mapGridLineH1: { position: 'absolute', top: '30%', left: 0, right: 0, height: 20, backgroundColor: '#FFFFFF', opacity: 0.8 },
  mapGridLineH2: { position: 'absolute', top: '70%', left: 0, right: 0, height: 30, backgroundColor: '#FFFFFF', opacity: 0.8 },
  mapGridLineV1: { position: 'absolute', left: '25%', top: 0, bottom: 0, width: 25, backgroundColor: '#FFFFFF', opacity: 0.8 },
  mapGridLineV2: { position: 'absolute', left: '70%', top: 0, bottom: 0, width: 20, backgroundColor: '#FFFFFF', opacity: 0.8 },
  routeLine: {
    position: 'absolute',
    left: '26%',
    top: '32%',
    width: '46%',
    height: 8,
    backgroundColor: COLORS.primary,
    borderRadius: 4,
    transform: [{ rotate: '45deg' }],
    opacity: 0.6,
  },
  marker: {
    position: 'absolute',
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.md,
  },
  userMarker: {
    top: '25%',
    left: '20%',
    backgroundColor: '#FFFFFF',
  },
  markerPulse: {
    position: 'absolute',
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 2,
    borderColor: COLORS.primary,
    opacity: 0.4,
  },
  driverMarker: {
    bottom: '22%',
    right: '25%',
    backgroundColor: COLORS.primary,
  },
  driverMarkerMoving: {
    bottom: '45%',
    right: '45%',
  },
  driverMarkerArrived: {
    top: '27%',
    left: '32%',
  },
  markerEmoji: { fontSize: 22 },
  etaCard: {
    position: 'absolute',
    top: SPACING.md,
    right: SPACING.base,
    alignItems: 'center',
  },
  etaLabel: { fontFamily: FONTS.regular, fontSize: 10, color: COLORS.textSecondary },
  etaTime: { fontFamily: FONTS.bold, fontSize: FONT_SIZES.md, color: COLORS.primary },

  // Stepper & Details
  detailsContainer: {
    flex: 1,
    paddingHorizontal: SPACING.base,
    paddingVertical: SPACING.md,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: RADIUS['2xl'],
    borderTopRightRadius: RADIUS['2xl'],
    marginTop: -20,
    ...SHADOWS.xl,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginVertical: SPACING.xs,
  },
  stepDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.border,
  },
  stepDotActive: {
    backgroundColor: COLORS.primary,
  },
  stepLine: {
    width: 80,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.border,
  },
  stepLineActive: {
    backgroundColor: COLORS.primary,
  },
  statusTitle: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZES.lg,
    color: COLORS.text,
    textAlign: 'center',
    marginVertical: SPACING.xs,
  },
  driverCard: {
    marginVertical: SPACING.xs,
  },
  driverRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  avatarCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarEmoji: { fontSize: 26 },
  driverInfo: { flex: 1, gap: 2 },
  driverName: { fontFamily: FONTS.semiBold, fontSize: FONT_SIZES.base, color: COLORS.text },
  driverRating: { fontFamily: FONTS.medium, fontSize: FONT_SIZES.xs, color: COLORS.primary },
  vehicleNo: { fontFamily: FONTS.regular, fontSize: 11, color: COLORS.textSecondary },
  contactActions: { flexDirection: 'row', gap: SPACING.xs },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBtnText: { fontSize: 18 },

  securityCard: {
    marginVertical: SPACING.xs,
  },
  securityRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.md },
  securityTitle: { fontFamily: FONTS.semiBold, fontSize: FONT_SIZES.sm, color: COLORS.text },
  securitySubtitle: { fontFamily: FONTS.regular, fontSize: 10, color: COLORS.textSecondary, lineHeight: 14, marginTop: 2 },
  otp: { fontFamily: FONTS.bold, fontSize: FONT_SIZES.xl, color: COLORS.primary, marginTop: SPACING.sm, letterSpacing: 6 },
  qrPlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    borderRadius: RADIUS.md,
    padding: 8,
    backgroundColor: '#FFFFFF',
    width: 72,
    height: 72,
  },
  qrEmoji: { fontSize: 26 },
  qrLabel: { fontFamily: FONTS.medium, fontSize: 8, color: COLORS.primary, marginTop: 2 },
  simulateBtn: { marginTop: SPACING.sm },
});
