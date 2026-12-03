// @reloop/mobile-app — Recycling Centers Finder Screen (premium UI)
import { router } from 'expo-router';
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

import { GlassCard, ScreenWrapper, ScreenHeader, SectionTitle, InputField, EmeraldButton } from '@/components/ui';
import { COLORS, FONTS, FONT_SIZES, SPACING, RADIUS, SHADOWS } from '@/theme/design-system';

const CATEGORIES = ['All', 'Plastic', 'Paper', 'Metal', 'E-Waste'] as const;

const CENTERS = [
  {
    id: '1',
    name: 'GreenLife Recycling Hub',
    distance: '1.8 km',
    rating: '4.8',
    materials: ['Plastic', 'Paper', 'Metal'],
    hours: '8:00 AM - 6:00 PM',
  },
  {
    id: '2',
    name: 'E-Waste Solutions India',
    distance: '3.5 km',
    rating: '4.9',
    materials: ['E-Waste', 'Metal'],
    hours: '9:00 AM - 7:00 PM',
  },
  {
    id: '3',
    name: 'Apex Scrap Collectors',
    distance: '4.2 km',
    rating: '4.6',
    materials: ['Paper', 'Metal', 'Glass'],
    hours: '8:00 AM - 5:30 PM',
  },
];

export default function RecyclingCentersScreen(): React.JSX.Element {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCenters = CENTERS.filter((c) => {
    const matchesCategory = activeCategory === 'All' || c.materials.includes(activeCategory);
    const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <ScreenWrapper scrollable statusBarStyle="dark-content">
      <ScreenHeader title="Recycling Centers" showBack />

      {/* Search Input */}
      <GlassCard padding={12} style={styles.searchCard}>
        <InputField
          placeholder="Search by center name..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          leftIcon={<Text style={styles.searchIcon}>🔍</Text>}
          containerStyle={styles.searchField}
        />
      </GlassCard>

      {/* Category Filter Chips */}
      <View style={styles.filterSection}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterScroll}>
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <TouchableOpacity
                key={cat}
                activeOpacity={0.8}
                onPress={() => setActiveCategory(cat)}
                style={[styles.filterChip, active && styles.filterChipActive]}
              >
                <Text style={[styles.filterText, active && styles.filterTextActive]}>{cat}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Centers list */}
      <View style={styles.centersSection}>
        <SectionTitle title="Nearby Centers" />
        {filteredCenters.length > 0 ? (
          filteredCenters.map((center) => (
            <GlassCard key={center.id} padding={18} style={styles.centerCard}>
              <View style={styles.cardHeader}>
                <Text style={styles.centerName} numberOfLines={1}>{center.name}</Text>
                <Text style={styles.ratingText}>⭐ {center.rating}</Text>
              </View>
              <Text style={styles.metaText}>📍 {center.distance} away · ⏱️ {center.hours}</Text>

              {/* Materials accepted pills */}
              <View style={styles.materialsRow}>
                {center.materials.map((m) => (
                  <View key={m} style={styles.materialPill}>
                    <Text style={styles.materialText}>{m}</Text>
                  </View>
                ))}
              </View>

              <View style={styles.btnRow}>
                <EmeraldButton
                  title="View Scrap Prices"
                  variant="outline"
                  size="sm"
                  fullWidth={false}
                  onPress={() => router.push(`/recycling-centers/${center.id}` as never)}
                  style={styles.flexBtn}
                />
                <EmeraldButton
                  title="Navigate ↗"
                  variant="primary"
                  size="sm"
                  fullWidth={false}
                  onPress={() => {}}
                  style={styles.flexBtn}
                />
              </View>
            </GlassCard>
          ))
        ) : (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyEmoji}>🏪</Text>
            <Text style={styles.emptyTitle}>No centers found</Text>
            <Text style={styles.emptySubtitle}>Try searching for another keyword or change filters.</Text>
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

  // Filters
  filterSection: {
    marginTop: SPACING.md,
  },
  filterScroll: {
    gap: SPACING.sm,
    paddingBottom: 4,
  },
  filterChip: {
    paddingHorizontal: SPACING.base,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.full,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
  filterChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  filterText: {
    fontFamily: FONTS.medium,
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
  },
  filterTextActive: {
    color: '#FFFFFF',
  },

  // Centers list
  centersSection: {
    marginTop: SPACING.lg,
  },
  centerCard: {
    marginBottom: SPACING.md,
    gap: SPACING.sm,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  centerName: {
    flex: 1,
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZES.base,
    color: COLORS.text,
  },
  ratingText: {
    fontFamily: FONTS.semiBold,
    fontSize: FONT_SIZES.sm,
    color: COLORS.primary,
  },
  metaText: {
    fontFamily: FONTS.regular,
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
  },
  materialsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginVertical: 2,
  },
  materialPill: {
    backgroundColor: COLORS.primaryLighter,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: RADIUS.sm,
  },
  materialText: {
    fontFamily: FONTS.medium,
    fontSize: 9,
    color: COLORS.primary,
  },
  btnRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginTop: SPACING.xs,
  },
  flexBtn: {
    flex: 1,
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
