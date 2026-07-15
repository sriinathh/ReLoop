// @reloop/mobile-app — Support screen stub: FAQ, create ticket button, ticket list
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface FaqItem {
  q: string;
  a: string;
}

const FAQS: FaqItem[] = [
  { q: 'How do I schedule a pickup?',     a: 'Go to the Pickup tab and tap "Schedule a Pickup" to book your slot.' },
  { q: 'What materials can I recycle?',   a: 'We accept paper, plastics, metals, e-waste, and glass. Use the AI Scanner for confirmation.' },
  { q: 'How are eco-points calculated?',  a: 'You earn 10 points per kg of recyclable material successfully collected.' },
  { q: 'How do I redeem my points?',      a: 'Visit the Rewards section to browse and redeem available vouchers and offers.' },
];

export default function SupportScreen(): React.JSX.Element {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  // TODO: fetch support tickets from API
  // TODO: implement create ticket flow

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.heading}>Support</Text>
      </View>

      <ScrollView style={styles.container}>
        <Pressable style={styles.ticketButton}>
          <Text style={styles.ticketText}>✉️  Create Support Ticket</Text>
        </Pressable>

        <Text style={styles.sectionLabel}>Frequently Asked Questions</Text>
        {FAQS.map((item, i) => (
          <Pressable
            key={i}
            style={styles.faqItem}
            onPress={() => setExpandedIndex(expandedIndex === i ? null : i)}
          >
            <View style={styles.faqHeader}>
              <Text style={styles.faqQ}>{item.q}</Text>
              <Text style={styles.faqChevron}>{expandedIndex === i ? '▲' : '▼'}</Text>
            </View>
            {expandedIndex === i && <Text style={styles.faqA}>{item.a}</Text>}
          </Pressable>
        ))}

        <Text style={styles.sectionLabel}>My Tickets</Text>
        <View style={styles.emptyCard}>
          <Text style={styles.emptyIcon}>📩</Text>
          <Text style={styles.emptyTitle}>No tickets yet</Text>
          <Text style={styles.emptySubtitle}>Create a ticket if you need help with anything.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:          { flex: 1, backgroundColor: '#fff' },
  header:        { padding: 20, borderBottomWidth: 1, borderBottomColor: '#E5E7EB' },
  heading:       { fontSize: 22, fontWeight: '700', color: '#111827' },
  container:     { flex: 1, padding: 20 },
  ticketButton:  { backgroundColor: '#10B981', borderRadius: 10, padding: 16, alignItems: 'center', marginBottom: 24 },
  ticketText:    { color: '#fff', fontWeight: '600', fontSize: 15 },
  sectionLabel:  { fontSize: 12, fontWeight: '600', color: '#9CA3AF', marginBottom: 12, textTransform: 'uppercase', letterSpacing: 0.5 },
  faqItem:       { borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 10, padding: 14, marginBottom: 8 },
  faqHeader:     { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  faqQ:          { fontSize: 14, fontWeight: '600', color: '#374151', flex: 1, marginRight: 8 },
  faqChevron:    { fontSize: 12, color: '#9CA3AF', marginTop: 2 },
  faqA:          { fontSize: 13, color: '#6B7280', marginTop: 8, lineHeight: 20 },
  emptyCard:     { backgroundColor: '#F9FAFB', borderRadius: 12, padding: 24, alignItems: 'center', borderWidth: 1, borderColor: '#E5E7EB' },
  emptyIcon:     { fontSize: 40, marginBottom: 8 },
  emptyTitle:    { fontSize: 15, fontWeight: '600', color: '#374151', marginBottom: 4 },
  emptySubtitle: { fontSize: 13, color: '#9CA3AF', textAlign: 'center' },
});
