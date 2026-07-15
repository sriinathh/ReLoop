// @reloop/mobile-app — Live tracking screen stub for a specific pickup [id]
import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';

type PickupStatus = 'confirmed' | 'assigned' | 'en_route' | 'arrived' | 'completed';

interface Step {
  status: PickupStatus;
  label: string;
  emoji: string;
}

const STEPS: Step[] = [
  { status: 'confirmed', label: 'Confirmed',   emoji: '✅' },
  { status: 'assigned',  label: 'Partner Assigned', emoji: '🙋' },
  { status: 'en_route',  label: 'En Route',    emoji: '🚛' },
  { status: 'arrived',   label: 'Arrived',     emoji: '📍' },
  { status: 'completed', label: 'Completed',   emoji: '🎉' },
];

export default function TrackScreen(): React.JSX.Element {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  // TODO: fetch pickup details by id from API
  // TODO: integrate real-time tracking via WebSocket / SSE
  const activeStep: PickupStatus = 'confirmed';
  const activeIndex = STEPS.findIndex((s) => s.status === activeStep);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </Pressable>
        <Text style={styles.heading}>Track Pickup</Text>
      </View>

      <ScrollView style={styles.container}>
        {/* Map Placeholder */}
        <View style={styles.mapPlaceholder}>
          <Text style={styles.mapIcon}>🗺️</Text>
          <Text style={styles.mapText}>Live Map</Text>
          {/* TODO: integrate react-native-maps */}
        </View>

        {/* Status Stepper */}
        <Text style={styles.sectionLabel}>Pickup Status</Text>
        <View style={styles.stepper}>
          {STEPS.map((step, index) => {
            const isComplete = index < activeIndex;
            const isActive   = index === activeIndex;
            return (
              <View key={step.status} style={styles.stepRow}>
                <View style={[styles.stepDot, isComplete && styles.stepDotDone, isActive && styles.stepDotActive]}>
                  <Text style={styles.stepEmoji}>{step.emoji}</Text>
                </View>
                <Text style={[styles.stepLabel, isActive && styles.stepLabelActive]}>{step.label}</Text>
              </View>
            );
          })}
        </View>

        {/* Partner Info Card */}
        <Text style={styles.sectionLabel}>Pickup Partner</Text>
        <View style={styles.partnerCard}>
          <Text style={styles.partnerIcon}>🧑‍🔧</Text>
          <View>
            <Text style={styles.partnerName}>— Awaiting Assignment —</Text>
            {/* TODO: show partner name, rating, phone */}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:              { flex: 1, backgroundColor: '#fff' },
  header:            { flexDirection: 'row', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: '#E5E7EB' },
  backButton:        { marginRight: 12 },
  backIcon:          { fontSize: 22, color: '#374151' },
  heading:           { fontSize: 18, fontWeight: '700', color: '#111827' },
  container:         { flex: 1, padding: 20 },
  mapPlaceholder:    { height: 200, backgroundColor: '#D1FAE5', borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginBottom: 24 },
  mapIcon:           { fontSize: 48 },
  mapText:           { color: '#059669', fontSize: 14, marginTop: 4 },
  sectionLabel:      { fontSize: 14, fontWeight: '600', color: '#6B7280', marginBottom: 12, textTransform: 'uppercase', letterSpacing: 0.5 },
  stepper:           { gap: 16, marginBottom: 24 },
  stepRow:           { flexDirection: 'row', alignItems: 'center', gap: 12 },
  stepDot:           { width: 40, height: 40, borderRadius: 20, backgroundColor: '#F3F4F6', alignItems: 'center', justifyContent: 'center' },
  stepDotDone:       { backgroundColor: '#D1FAE5' },
  stepDotActive:     { backgroundColor: '#10B981' },
  stepEmoji:         { fontSize: 18 },
  stepLabel:         { fontSize: 14, color: '#6B7280' },
  stepLabelActive:   { color: '#10B981', fontWeight: '600' },
  partnerCard:       { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#F9FAFB', borderRadius: 12, padding: 16, borderWidth: 1, borderColor: '#E5E7EB' },
  partnerIcon:       { fontSize: 36 },
  partnerName:       { fontSize: 15, fontWeight: '500', color: '#374151' },
});
