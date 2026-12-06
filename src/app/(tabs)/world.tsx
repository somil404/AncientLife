import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { ArrowLeft, MapPin, Navigation } from 'lucide-react-native';
import { AncientButton } from '@/components/ui/AncientButton';
import { AncientCard } from '@/components/ui/AncientCard';
import { COLORS, RADII, SPACING } from '@/constants/theme';
import { KINGDOMS } from '@/data/world';
import { useGameStore } from '@/store/useGameStore';

export default function WorldScreen() {
  const character = useGameStore((s) => s.character);
  const travelToSettlement = useGameStore((s) => s.travelToSettlement);

  const [selectedKingdomId, setSelectedKingdomId] = useState(
    () => character?.kingdomId ?? KINGDOMS[0].id
  );

  if (!character) return null;

  const selectedKingdom =
    KINGDOMS.find((k) => k.id === selectedKingdomId) ?? KINGDOMS[0];

  return (
    <ScrollView
      style={styles.page}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Pressable
        onPress={() => router.navigate('/(tabs)')}
        style={styles.backRow}
      >
        <ArrowLeft size={16} color={COLORS.blue} />
        <Text style={styles.backText}>Back to Journal</Text>
      </Pressable>

      <View>
        <Text style={styles.heading}>World of Aethoria</Text>
        <Text style={styles.sub}>
          Currently in {character.settlementName} · Travel unlocks at Age 12
        </Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chips}
      >
        {KINGDOMS.map((k) => {
          const active = k.id === selectedKingdom.id;
          return (
            <Pressable
              key={k.id}
              onPress={() => setSelectedKingdomId(k.id)}
              style={[styles.chip, active && styles.chipActive]}
            >
              <Text style={[styles.chipText, active && styles.chipTextActive]}>
                {k.name
                  .replace('Kingdom of ', '')
                  .replace('Duchy of ', '')
                  .replace('League of ', '')
                  .replace('Principality of ', '')}
                {k.id === character.kingdomId ? ' ★' : ''}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <AncientCard title={selectedKingdom.name} subtitle={selectedKingdom.epithet}>
        <Text style={styles.infoText}>
          Ruler: {selectedKingdom.rulerTitle} {selectedKingdom.rulerName}
        </Text>
        <Text style={styles.infoText}>
          Festival: {selectedKingdom.majorFestival} · {selectedKingdom.religion}
        </Text>
        <Text style={styles.infoMuted}>{selectedKingdom.economySummary}</Text>
      </AncientCard>

      {selectedKingdom.provinces.map((prov) => (
        <View key={prov.id} style={styles.provCard}>
          <Text style={styles.provTitle}>{prov.name}</Text>
          <Text style={styles.provSub}>{prov.economyFocus}</Text>

          {prov.settlements.map((s) => {
            const isHere = character.settlementName === s.name;
            return (
              <View key={s.name} style={styles.settlementRow}>
                <View style={styles.settlementInfo}>
                  <View style={styles.settlementNameRow}>
                    <MapPin
                      size={14}
                      color={isHere ? COLORS.jade : COLORS.burgundy}
                    />
                    <Text style={styles.settlementName}>
                      {s.name} ({s.type})
                    </Text>
                  </View>
                  <Text style={styles.settlementSpec}>{s.specialty}</Text>
                </View>

                <AncientButton
                  label={isHere ? 'Here' : `${s.travelCostCoppers}c`}
                  variant={isHere ? 'outline' : 'secondary'}
                  size="sm"
                  disabled={isHere || character.age < 12 || character.energy <= 0}
                  icon={
                    !isHere ? <Navigation size={12} color="#FFFFFF" /> : undefined
                  }
                  onPress={() => {
                    void travelToSettlement(
                      selectedKingdom.id,
                      prov.id,
                      s.name,
                      s.type,
                      s.travelCostCoppers
                    );
                    router.navigate('/(tabs)');
                  }}
                />
              </View>
            );
          })}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  content: {
    padding: SPACING.lg,
    gap: SPACING.md,
  },
  backRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  backText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.blue,
  },
  heading: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.ink,
  },
  sub: {
    fontSize: 12,
    color: COLORS.inkMuted,
    marginTop: 2,
  },
  chips: {
    gap: SPACING.sm,
  },
  chip: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.divider,
    borderRadius: RADII.pill,
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
  },
  chipActive: {
    backgroundColor: COLORS.burgundy,
    borderColor: COLORS.burgundy,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.ink,
  },
  chipTextActive: {
    color: '#FFFFFF',
  },
  infoText: {
    fontSize: 13,
    color: COLORS.ink,
    marginBottom: 2,
  },
  infoMuted: {
    fontSize: 12,
    color: COLORS.inkSecondary,
    marginTop: 4,
  },
  provCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: COLORS.divider,
    padding: SPACING.md,
    gap: SPACING.sm,
  },
  provTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.ink,
  },
  provSub: {
    fontSize: 12,
    color: COLORS.inkMuted,
    marginBottom: 2,
  },
  settlementRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.divider,
    gap: SPACING.sm,
  },
  settlementInfo: {
    flex: 1,
  },
  settlementNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  settlementName: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.ink,
  },
  settlementSpec: {
    fontSize: 11,
    color: COLORS.inkMuted,
    marginTop: 2,
  },
});
