import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Crown, MapPin, Navigation } from 'lucide-react-native';
import { AncientButton } from '@/components/ui/AncientButton';
import { AncientCard } from '@/components/ui/AncientCard';
import { ParchmentBackground } from '@/components/ui/ParchmentBackground';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { COLORS, FONTS, RADII, SPACING } from '@/constants/theme';
import { KINGDOMS } from '@/data/world';
import { useGameStore } from '@/store/useGameStore';

export default function WorldScreen() {
  const character = useGameStore((s) => s.character);
  const lastFeedback = useGameStore((s) => s.lastFeedback);
  const travelToSettlement = useGameStore((s) => s.travelToSettlement);

  const [selectedKingdomId, setSelectedKingdomId] = useState(
    () => character?.kingdomId ?? KINGDOMS[0].id
  );

  if (!character) return null;

  const selectedKingdom =
    KINGDOMS.find((k) => k.id === selectedKingdomId) ?? KINGDOMS[0];

  return (
    <ParchmentBackground>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.screenTitle}>World of Aethoria</Text>
        <Text style={styles.screenSubtitle}>
          Current Location: {character.settlementName} ({character.settlementType})
        </Text>

        {lastFeedback ? (
          <View style={styles.feedbackBox}>
            <Text style={styles.feedbackText}>{lastFeedback}</Text>
          </View>
        ) : null}

        {/* Kingdom Selector Tabs */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.kingdomTabs}
        >
          {KINGDOMS.map((k) => {
            const active = k.id === selectedKingdom.id;
            const isHome = k.id === character.kingdomId;
            return (
              <Pressable
                key={k.id}
                onPress={() => setSelectedKingdomId(k.id)}
                style={[styles.kingdomChip, active && styles.kingdomChipActive]}
              >
                <Text
                  style={[
                    styles.kingdomChipText,
                    active && styles.kingdomChipTextActive,
                  ]}
                >
                  {k.name.replace('Kingdom of ', '').replace('Duchy of ', '').replace('League of ', '').replace('Principality of ', '')}
                  {isHome ? ' ★' : ''}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Kingdom Overview */}
        <AncientCard
          variant="imperial"
          title={selectedKingdom.name}
          subtitle={selectedKingdom.epithet}
          rightSlot={<Crown size={18} color={COLORS.gold} />}
        >
          <Text style={styles.detailText}>
            Ruler: {selectedKingdom.rulerTitle} {selectedKingdom.rulerName}
          </Text>
          <Text style={styles.detailText}>Capital: {selectedKingdom.capital}</Text>
          <Text style={styles.detailText}>
            Faith & Festival: {selectedKingdom.religion} · {selectedKingdom.majorFestival}
          </Text>
          <Text style={styles.detailText}>Laws: {selectedKingdom.lawNote}</Text>
          <Text style={styles.economyNote}>{selectedKingdom.economySummary}</Text>
        </AncientCard>

        <SectionHeader
          title="Provinces & Settlements"
          subtitle="Independent travel unlocks at Age 12"
        />

        {selectedKingdom.provinces.map((prov) => (
          <AncientCard
            key={prov.id}
            title={prov.name}
            subtitle={`${prov.climate} · ${prov.economyFocus}`}
          >
            <View style={styles.settlementList}>
              {prov.settlements.map((s) => {
                const isHere = character.settlementName === s.name;
                return (
                  <View key={s.name} style={styles.settlementRow}>
                    <View style={styles.settlementInfo}>
                      <View style={styles.settlementTitleRow}>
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
                        !isHere ? (
                          <Navigation size={12} color={COLORS.inkLight} />
                        ) : undefined
                      }
                      onPress={() =>
                        void travelToSettlement(
                          selectedKingdom.id,
                          prov.id,
                          s.name,
                          s.type,
                          s.travelCostCoppers
                        )
                      }
                    />
                  </View>
                );
              })}
            </View>
          </AncientCard>
        ))}
      </ScrollView>
    </ParchmentBackground>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xxl,
    gap: SPACING.md,
  },
  screenTitle: {
    fontFamily: FONTS.serif,
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.ink,
  },
  screenSubtitle: {
    fontSize: 12,
    color: COLORS.inkMuted,
  },
  feedbackBox: {
    backgroundColor: COLORS.goldSoft,
    borderWidth: 1,
    borderColor: COLORS.gold,
    borderRadius: RADII.md,
    padding: SPACING.md,
  },
  feedbackText: {
    fontSize: 13,
    color: COLORS.ink,
    fontWeight: '600',
  },
  kingdomTabs: {
    gap: SPACING.sm,
    paddingVertical: 2,
  },
  kingdomChip: {
    backgroundColor: COLORS.parchmentLight,
    borderWidth: 1.5,
    borderColor: COLORS.bronze,
    borderRadius: RADII.pill,
    paddingHorizontal: SPACING.md,
    paddingVertical: 7,
  },
  kingdomChipActive: {
    backgroundColor: COLORS.burgundy,
    borderColor: COLORS.gold,
  },
  kingdomChipText: {
    fontFamily: FONTS.serif,
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.ink,
  },
  kingdomChipTextActive: {
    color: COLORS.inkLight,
  },
  detailText: {
    fontSize: 12,
    lineHeight: 18,
    color: COLORS.ink,
    marginBottom: 2,
  },
  economyNote: {
    fontSize: 12,
    lineHeight: 17,
    color: COLORS.inkSecondary,
    marginTop: 6,
    fontStyle: 'italic',
  },
  settlementList: {
    gap: SPACING.sm,
  },
  settlementRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.parchment,
    borderWidth: 1,
    borderColor: COLORS.bronzeLight,
    borderRadius: RADII.sm,
    padding: SPACING.sm,
    gap: SPACING.sm,
  },
  settlementInfo: {
    flex: 1,
  },
  settlementTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  settlementName: {
    fontFamily: FONTS.serif,
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.ink,
  },
  settlementSpec: {
    fontSize: 11,
    color: COLORS.inkMuted,
    marginTop: 2,
  },
});
