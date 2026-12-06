import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Play, RefreshCw } from 'lucide-react-native';
import { AncientButton } from '@/components/ui/AncientButton';
import { AncientCard } from '@/components/ui/AncientCard';
import { AttributeBar } from '@/components/ui/AttributeBar';
import { ParchmentBackground } from '@/components/ui/ParchmentBackground';
import { COLORS, SPACING } from '@/constants/theme';
import { FAMILY_BACKGROUNDS } from '@/data/backgrounds';
import { getKingdomById } from '@/data/world';
import { useGameStore } from '@/store/useGameStore';
import { formatCurrency } from '@/utils/currency';

export default function BirthSummaryScreen() {
  const pendingDraft = useGameStore((s) => s.pendingDraft);
  const createDraftLife = useGameStore((s) => s.createDraftLife);
  const confirmBirth = useGameStore((s) => s.confirmBirth);

  if (!pendingDraft) {
    return (
      <ParchmentBackground edges={['top', 'bottom', 'left', 'right']}>
        <View style={styles.emptyWrap}>
          <Text style={styles.emptyText}>No character generated yet.</Text>
          <AncientButton
            label="Back to New Life"
            onPress={() => router.replace('/new-life')}
          />
        </View>
      </ParchmentBackground>
    );
  }

  const kingdom = getKingdomById(pendingDraft.kingdomId);
  const bg = FAMILY_BACKGROUNDS[pendingDraft.backgroundId];

  const handleStart = async () => {
    await confirmBirth();
    router.replace('/(tabs)');
  };

  return (
    <ParchmentBackground edges={['top', 'bottom', 'left', 'right']}>
      <View style={styles.topBar}>
        <Text style={styles.headerTitle}>Birth Certificate</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <AncientCard
          title={`${pendingDraft.givenName} ${pendingDraft.familyName}`}
          subtitle={`${bg.title} (${pendingDraft.socialClass})`}
        >
          <Text style={styles.line}>
            Born in {pendingDraft.settlementName}, {kingdom.name}
          </Text>
          <Text style={styles.line}>Date: {pendingDraft.birthDateLabel}</Text>
          <Text style={styles.line}>
            Starting Purse: {formatCurrency(pendingDraft.attributes.wealth)}
          </Text>
          <Text style={styles.desc}>{bg.description}</Text>

          <View style={styles.statsWrap}>
            <AttributeBar
              label="Happiness"
              value={pendingDraft.attributes.happiness}
              inline
            />
            <AttributeBar
              label="Health"
              value={pendingDraft.attributes.health}
              inline
            />
            <AttributeBar
              label="Intellect"
              value={pendingDraft.attributes.intelligence}
              inline
            />
            <AttributeBar
              label="Strength"
              value={pendingDraft.attributes.strength}
              inline
            />
          </View>
        </AncientCard>

        <AncientButton
          label="Start Living"
          variant="secondary"
          size="lg"
          icon={<Play size={18} color="#FFFFFF" />}
          onPress={() => void handleStart()}
        />

        <AncientButton
          label="Re-roll Destiny"
          variant="outline"
          size="md"
          icon={<RefreshCw size={16} color={COLORS.ink} />}
          onPress={() =>
            createDraftLife({
              givenName: pendingDraft.givenName,
              gender: pendingDraft.gender,
            })
          }
        />
      </ScrollView>
    </ParchmentBackground>
  );
}

const styles = StyleSheet.create({
  topBar: {
    alignItems: 'center',
    backgroundColor: COLORS.headerBg,
    paddingVertical: SPACING.md,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  content: {
    padding: SPACING.lg,
    gap: SPACING.md,
  },
  emptyWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.md,
  },
  emptyText: {
    fontSize: 15,
    color: COLORS.ink,
  },
  line: {
    fontSize: 13,
    color: COLORS.ink,
    marginBottom: 3,
  },
  desc: {
    fontSize: 13,
    lineHeight: 19,
    color: COLORS.inkSecondary,
    marginTop: SPACING.sm,
    marginBottom: SPACING.md,
  },
  statsWrap: {
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.divider,
  },
});
