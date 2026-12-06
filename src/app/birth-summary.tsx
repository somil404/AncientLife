import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Baby, MapPin, RefreshCw, ScrollText, Users } from 'lucide-react-native';
import { AncientButton } from '@/components/ui/AncientButton';
import { AncientCard } from '@/components/ui/AncientCard';
import { AttributeBar } from '@/components/ui/AttributeBar';
import { CurrencyDisplay } from '@/components/ui/CurrencyDisplay';
import { ParchmentBackground } from '@/components/ui/ParchmentBackground';
import { COLORS, FONTS, RADII, SPACING } from '@/constants/theme';
import { FAMILY_BACKGROUNDS } from '@/data/backgrounds';
import { getKingdomById, getProvinceById } from '@/data/world';
import { useGameStore } from '@/store/useGameStore';

export default function BirthSummaryScreen() {
  const pendingDraft = useGameStore((s) => s.pendingDraft);
  const createDraftLife = useGameStore((s) => s.createDraftLife);
  const confirmBirth = useGameStore((s) => s.confirmBirth);

  if (!pendingDraft) {
    return (
      <ParchmentBackground edges={['top', 'bottom', 'left', 'right']}>
        <View style={styles.emptyWrap}>
          <Text style={styles.emptyText}>No birth scroll prepared.</Text>
          <AncientButton
            label="Return to New Life"
            onPress={() => router.replace('/new-life')}
          />
        </View>
      </ParchmentBackground>
    );
  }

  const kingdom = getKingdomById(pendingDraft.kingdomId);
  const province = getProvinceById(pendingDraft.kingdomId, pendingDraft.provinceId);
  const bg = FAMILY_BACKGROUNDS[pendingDraft.backgroundId];

  const handleReroll = () => {
    createDraftLife({
      givenName: pendingDraft.givenName,
      gender: pendingDraft.gender,
    });
  };

  const handleBeginLife = async () => {
    await confirmBirth();
    router.replace('/(tabs)');
  };

  return (
    <ParchmentBackground edges={['top', 'bottom', 'left', 'right']}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Birth Proclamation */}
        <AncientCard
          variant="imperial"
          title={`${pendingDraft.givenName} ${pendingDraft.familyName}`}
          subtitle={pendingDraft.birthDateLabel}
          rightSlot={<CurrencyDisplay coppers={pendingDraft.attributes.wealth} compact />}
        >
          <View style={styles.badgeRow}>
            <View style={styles.classBadge}>
              <Baby size={14} color={COLORS.inkLight} />
              <Text style={styles.classBadgeText}>{bg.title}</Text>
            </View>
            <View style={styles.secondaryBadge}>
              <Text style={styles.secondaryBadgeText}>
                {pendingDraft.socialClass}
              </Text>
            </View>
          </View>

          <View style={styles.locationRow}>
            <MapPin size={15} color={COLORS.burgundy} />
            <Text style={styles.locationText}>
              Born in {pendingDraft.settlementName} ({pendingDraft.settlementType}), {province.name}, {kingdom.name}
            </Text>
          </View>

          <Text style={styles.loreDesc}>{bg.description}</Text>

          <View style={styles.traitsRow}>
            {pendingDraft.personalityTraits.map((trait) => (
              <View key={trait} style={styles.traitPill}>
                <Text style={styles.traitText}>{trait}</Text>
              </View>
            ))}
          </View>
        </AncientCard>

        {/* Household & Kin */}
        <AncientCard
          title="Household & Lineage"
          subtitle={`Family Vocation: ${pendingDraft.familyOccupation}`}
          rightSlot={<Users size={18} color={COLORS.bronze} />}
        >
          {pendingDraft.relationships.map((rel) => (
            <View key={rel.id} style={styles.relRow}>
              <View style={styles.relInfo}>
                <Text style={styles.relName}>{rel.name}</Text>
                <Text style={styles.relRole}>
                  {rel.role.toUpperCase()} · Age {rel.age} · {rel.occupation}
                </Text>
              </View>
              <Text style={styles.relAffection}>Bond {rel.affection}%</Text>
            </View>
          ))}
        </AncientCard>

        {/* Initial Attributes */}
        <AncientCard
          title="Inborn Attributes"
          subtitle="Your early strengths and circumstances"
        >
          <AttributeBar label="Health" value={pendingDraft.attributes.health} compact />
          <AttributeBar
            label="Intelligence"
            value={pendingDraft.attributes.intelligence}
            compact
          />
          <AttributeBar label="Strength" value={pendingDraft.attributes.strength} compact />
          <AttributeBar label="Charisma" value={pendingDraft.attributes.charisma} compact />
          <AttributeBar
            label="Social Status"
            value={pendingDraft.attributes.socialStatus}
            accentColor={COLORS.burgundy}
            compact
          />
          <AttributeBar
            label="Luck"
            value={pendingDraft.attributes.luck}
            accentColor={COLORS.info}
            compact
          />
        </AncientCard>

        {/* Actions */}
        <View style={styles.actions}>
          <AncientButton
            label="Begin Life in Aethoria"
            variant="primary"
            size="lg"
            icon={<ScrollText size={19} color={COLORS.goldSoft} />}
            onPress={() => void handleBeginLife()}
          />
          <AncientButton
            label="Re-roll Destiny"
            variant="outline"
            size="md"
            icon={<RefreshCw size={16} color={COLORS.ink} />}
            onPress={handleReroll}
          />
        </View>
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
  emptyWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.md,
    padding: SPACING.xl,
  },
  emptyText: {
    fontFamily: FONTS.serif,
    fontSize: 16,
    color: COLORS.ink,
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  classBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: COLORS.burgundy,
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: 4,
    borderRadius: RADII.pill,
  },
  classBadgeText: {
    color: COLORS.inkLight,
    fontSize: 12,
    fontWeight: '700',
  },
  secondaryBadge: {
    backgroundColor: COLORS.goldSoft,
    borderWidth: 1,
    borderColor: COLORS.gold,
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: 4,
    borderRadius: RADII.pill,
  },
  secondaryBadgeText: {
    color: COLORS.ink,
    fontSize: 12,
    fontWeight: '600',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
    marginBottom: SPACING.sm,
  },
  locationText: {
    flex: 1,
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.ink,
    lineHeight: 18,
  },
  loreDesc: {
    fontSize: 13,
    lineHeight: 19,
    color: COLORS.inkSecondary,
    marginBottom: SPACING.sm,
  },
  traitsRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  traitPill: {
    backgroundColor: COLORS.parchmentDark,
    borderWidth: 1,
    borderColor: COLORS.bronzeLight,
    borderRadius: RADII.sm,
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: 3,
  },
  traitText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.inkSecondary,
  },
  relRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 7,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.parchmentDark,
  },
  relInfo: {
    flex: 1,
    paddingRight: SPACING.sm,
  },
  relName: {
    fontFamily: FONTS.serif,
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.ink,
  },
  relRole: {
    fontSize: 11,
    color: COLORS.inkMuted,
    marginTop: 1,
  },
  relAffection: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.jade,
  },
  actions: {
    gap: SPACING.sm,
    marginTop: SPACING.xs,
  },
});
