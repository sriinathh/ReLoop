// @reloop/mobile-app — Support Center Screen (premium UI)
import { router } from 'expo-router';
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, LayoutAnimation, Platform, UIManager } from 'react-native';

import { GlassCard, ScreenWrapper, ScreenHeader, SectionTitle, InputField } from '@/components/ui';
import { COLORS, FONTS, FONT_SIZES, SPACING, RADIUS, SHADOWS } from '@/theme/design-system';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const FAQS = [
  {
    q: 'What types of waste does ReLoop accept?',
    a: 'We accept paper, cardboard, PET plastics, glass bottles, metal cans, and electronic e-waste. Items should be empty and rinsed.',
  },
  {
    q: 'How does the pricing value estimation work?',
    a: 'Our AI scanner detects the object and category, estimates its volume, and multiplies it by the current market scrap rate per kg in your area.',
  },
  {
    q: 'How can I withdraw my earnings?',
    a: 'You can transfer funds instantly from your ReLoop wallet directly to any valid UPI address or traditional bank account starting from a minimum of ₹50.',
  },
];

export default function SupportScreen(): React.JSX.Element {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const toggleExpand = (index: number) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  const filteredFaqs = FAQS.filter(
    (faq) =>
      faq.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.a.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <ScreenWrapper scrollable statusBarStyle="dark-content">
      <ScreenHeader title="Help & Support" showBack />

      {/* Search help articles */}
      <GlassCard padding={12} style={styles.searchCard}>
        <InputField
          placeholder="Search support articles..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          leftIcon={<Text style={styles.searchIcon}>🔍</Text>}
          containerStyle={styles.searchField}
        />
      </GlassCard>

      {/* Core support channels */}
      <View style={styles.section}>
        <SectionTitle title="Connect With Us" />
        <View style={styles.channelsRow}>
          <TouchableOpacity
            style={styles.channelCardWrapper}
            activeOpacity={0.85}
            onPress={() => router.push('/support/chat' as never)}
          >
            <GlassCard padding={16} style={styles.channelCard}>
              <Text style={styles.channelEmoji}>🤖</Text>
              <Text style={styles.channelTitle}>Chat with AI</Text>
              <Text style={styles.channelDesc}>Instant automated eco assistance</Text>
            </GlassCard>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.channelCardWrapper}
            activeOpacity={0.85}
            onPress={() => {}}
          >
            <GlassCard padding={16} style={styles.channelCard}>
              <Text style={styles.channelEmoji}>🎫</Text>
              <Text style={styles.channelTitle}>Raise Ticket</Text>
              <Text style={styles.channelDesc}>Get help from human agent</Text>
            </GlassCard>
          </TouchableOpacity>
        </View>
      </View>

      {/* FAQ Accordion */}
      <View style={styles.section}>
        <SectionTitle title="Frequently Asked Questions" />
        {filteredFaqs.length > 0 ? (
          filteredFaqs.map((faq, idx) => {
            const isExpanded = expandedIndex === idx;
            return (
              <GlassCard key={idx} padding={0} style={styles.faqCard}>
                <TouchableOpacity
                  style={styles.faqHeader}
                  activeOpacity={0.85}
                  onPress={() => toggleExpand(idx)}
                >
                  <Text style={styles.faqQuestion}>{faq.q}</Text>
                  <Text style={[styles.arrow, isExpanded && styles.arrowRotated]}>↓</Text>
                </TouchableOpacity>
                {isExpanded && (
                  <View style={styles.faqBody}>
                    <Text style={styles.faqAnswer}>{faq.a}</Text>
                  </View>
                )}
              </GlassCard>
            );
          })
        ) : (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyEmoji}>❓</Text>
            <Text style={styles.emptyTitle}>No FAQs match your query</Text>
            <Text style={styles.emptySubtitle}>Try changing your search terms or raise a ticket.</Text>
          </View>
        )}
      </View>

      <View style={{ height: 100 }} />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  searchCard: {
    marginVertical: SPACING.xs,
  },
  searchField: {
    marginBottom: 0,
  },
  searchIcon: {
    fontSize: 16,
  },

  // Channels
  section: {
    marginTop: SPACING.lg,
  },
  channelsRow: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  channelCardWrapper: {
    flex: 1,
  },
  channelCard: {
    alignItems: 'center',
    gap: 4,
    height: 140,
    justifyContent: 'center',
  },
  channelEmoji: {
    fontSize: 32,
    marginBottom: SPACING.xs,
  },
  channelTitle: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZES.sm,
    color: COLORS.text,
  },
  channelDesc: {
    fontFamily: FONTS.regular,
    fontSize: 10,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },

  // FAQ Accordion
  faqCard: {
    marginBottom: SPACING.sm,
    overflow: 'hidden',
  },
  faqHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SPACING.base,
    gap: SPACING.md,
  },
  faqQuestion: {
    flex: 1,
    fontFamily: FONTS.semiBold,
    fontSize: FONT_SIZES.sm,
    color: COLORS.text,
  },
  arrow: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZES.base,
    color: COLORS.primary,
  },
  arrowRotated: {
    transform: [{ rotate: '180deg' }],
  },
  faqBody: {
    paddingHorizontal: SPACING.base,
    paddingBottom: SPACING.base,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: SPACING.sm,
    backgroundColor: COLORS.surface,
  },
  faqAnswer: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },

  emptyContainer: {
    paddingVertical: SPACING['4xl'],
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.xs,
  },
  emptyEmoji: {
    fontSize: 48,
  },
  emptyTitle: {
    fontFamily: FONTS.semiBold,
    fontSize: FONT_SIZES.base,
    color: COLORS.text,
  },
  emptySubtitle: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
});
