// @reloop/mobile-app — Aadhaar verification screen: upload front/back, OCR TODO
import React from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';

type Side = 'front' | 'back';

interface DocumentUploadCardProps {
  side: Side;
  uploaded: boolean;
  onPress: () => void;
}

function DocumentUploadCard({ side, uploaded, onPress }: DocumentUploadCardProps): React.JSX.Element {
  return (
    <Pressable style={[styles.uploadCard, uploaded && styles.uploadCardDone]} onPress={onPress}>
      <Text style={styles.uploadCardIcon}>{uploaded ? '✅' : '📄'}</Text>
      <Text style={styles.uploadCardLabel}>
        {uploaded ? 'Uploaded' : `Upload Aadhaar ${side === 'front' ? 'Front' : 'Back'}`}
      </Text>
    </Pressable>
  );
}

export default function AadhaarVerificationScreen(): React.JSX.Element {
  const [frontUploaded, setFrontUploaded] = React.useState(false);
  const [backUploaded, setBackUploaded] = React.useState(false);

  // TODO: implement image picker integration
  // TODO: implement OCR extraction via AI service
  // TODO: submit Aadhaar data via verification use-case

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.inner}>
      <Text style={styles.title}>Aadhaar Verification</Text>
      <Text style={styles.subtitle}>
        Upload both sides of your Aadhaar card to verify your identity.
      </Text>

      <View style={styles.cards}>
        <DocumentUploadCard
          side="front"
          uploaded={frontUploaded}
          onPress={() => setFrontUploaded(true)}
        />
        <DocumentUploadCard
          side="back"
          uploaded={backUploaded}
          onPress={() => setBackUploaded(true)}
        />
      </View>

      <Pressable
        style={[styles.button, !(frontUploaded && backUploaded) && styles.buttonDisabled]}
        disabled={!(frontUploaded && backUploaded)}
      >
        <Text style={styles.buttonText}>Verify Identity</Text>
      </Pressable>

      <Text style={styles.note}>
        Your Aadhaar details are encrypted and used only for KYC compliance.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:       { flex: 1, backgroundColor: '#fff' },
  inner:           { padding: 24, paddingBottom: 48 },
  title:           { fontSize: 24, fontWeight: '700', color: '#111827', textAlign: 'center', marginTop: 16 },
  subtitle:        { fontSize: 14, color: '#6B7280', textAlign: 'center', marginTop: 6, marginBottom: 32, lineHeight: 20 },
  cards:           { gap: 16, marginBottom: 32 },
  uploadCard:      { borderWidth: 2, borderColor: '#E5E7EB', borderRadius: 12, borderStyle: 'dashed', padding: 32, alignItems: 'center', gap: 8 },
  uploadCardDone:  { borderColor: '#10B981', backgroundColor: '#ECFDF5' },
  uploadCardIcon:  { fontSize: 36 },
  uploadCardLabel: { fontSize: 15, fontWeight: '500', color: '#374151' },
  button:          { backgroundColor: '#10B981', borderRadius: 10, padding: 16, alignItems: 'center' },
  buttonDisabled:  { backgroundColor: '#D1D5DB' },
  buttonText:      { color: '#fff', fontWeight: '600', fontSize: 16 },
  note:            { marginTop: 16, fontSize: 12, color: '#9CA3AF', textAlign: 'center', lineHeight: 18 },
});
