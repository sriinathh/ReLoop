// @reloop/mobile-app — AI Scanner tab screen stub
import React from 'react';
import { View, Text, StyleSheet, Pressable, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

export default function ScannerScreen(): React.JSX.Element {
  // TODO: integrate expo-camera for live camera view
  // TODO: integrate AI classification use-case on image capture
  // TODO: display material type, recycling instructions in result card

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.heading}>AI Scanner</Text>
        <Text style={styles.subheading}>Point your camera at a recyclable item</Text>

        {/* Camera View Placeholder */}
        <View style={styles.cameraPlaceholder}>
          <Text style={styles.cameraIcon}>📷</Text>
          <Text style={styles.cameraText}>Camera Preview</Text>
          <View style={styles.scanFrame} />
        </View>

        {/* Scan Button */}
        <Pressable style={styles.scanButton}>
          <Text style={styles.scanButtonText}>Scan Item</Text>
        </Pressable>

        {/* Result Card Placeholder */}
        <View style={styles.resultCard}>
          <Text style={styles.resultTitle}>Scan Result</Text>
          <Text style={styles.resultPlaceholder}>
            {/* TODO: show AI classification result */}
            Scan an item to see its material type and recycling instructions.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:              { flex: 1, backgroundColor: '#fff' },
  container:         { flex: 1, padding: 20, alignItems: 'center' },
  heading:           { fontSize: 22, fontWeight: '700', color: '#111827', alignSelf: 'flex-start' },
  subheading:        { fontSize: 13, color: '#6B7280', alignSelf: 'flex-start', marginBottom: 16 },
  cameraPlaceholder: { width: width - 40, height: width - 40, backgroundColor: '#111827', borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginBottom: 20 },
  cameraIcon:        { fontSize: 48, marginBottom: 8 },
  cameraText:        { color: '#9CA3AF', fontSize: 14 },
  scanFrame:         { position: 'absolute', width: 180, height: 180, borderWidth: 3, borderColor: '#10B981', borderRadius: 12 },
  scanButton:        { backgroundColor: '#10B981', borderRadius: 50, width: 64, height: 64, alignItems: 'center', justifyContent: 'center', marginBottom: 20 },
  scanButtonText:    { color: '#fff', fontSize: 11, fontWeight: '600', textAlign: 'center' },
  resultCard:        { width: '100%', backgroundColor: '#F9FAFB', borderRadius: 12, padding: 16, borderWidth: 1, borderColor: '#E5E7EB' },
  resultTitle:       { fontSize: 15, fontWeight: '600', color: '#111827', marginBottom: 8 },
  resultPlaceholder: { fontSize: 13, color: '#9CA3AF', lineHeight: 20 },
});
