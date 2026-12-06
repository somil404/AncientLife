import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { BookOpen, Coins, Dumbbell, Moon, Zap } from 'lucide-react-native';
import { AncientButton } from '@/components/ui/AncientButton';
import { AncientCard } from '@/components/ui/AncientCard';
import { ParchmentBackground } from '@/components/ui/ParchmentBackground';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { COLORS, FONTS, RADII, SPACING } from '@/constants/theme';
import { useGameStore } from '@/store/useGameStore';

interface ActivityOption {
  id: 'rest' | 'study' | 'exercise' | 'chores';
  title: string;
  category: string;
  minAge: number;
  effectText: string;
  description: string;
}

const ACTIVITIES: ActivityOption[] = [
  {
    id: 'rest',
    title: 'Rest & Recover',
    category: 'Daily Life',
    minAge: 0,
    effectText: '+4 Health · +5 Happiness',
    description: 'Take quiet refuge from toil and restore body and spirit.',
  },
  {
    id: 'exercise',
    title: 'Physical Conditioning',
    category: 'Training',
    minAge: 4,
    effectText: '+3 Strength · +2 Health',
    description: 'Run the village paths, lift timber, and build endurance.',
  },
  {
    id: 'study',
    title: 'Study Classical Scrolls',
    category: 'Education',
    minAge: 5,
    effectText: '+3 Intelligence · +2 Discipline',
    description: 'Read histories, practice calligraphy, and master sums.',
  },
  {
    id: 'chores',
    title: 'Labor & Odd Jobs',
    category: 'Work & Trade',
    minAge: 6,
    effectText: '+12 to 22c · +2 Discipline',
    description: 'Haul water, mend fences, or assist local stalls for copper.',
  },
];

export default function ActivitiesScreen() {
  const character = useGameStore((s) => s.character);
  const lastFeedback = useGameStore((s) => s.lastFeedback);
  const performBasicActivity = useGameStore((s) => s.performBasicActivity);

  if (!character) return null;

  const renderIcon = (id: ActivityOption['id']) => {
    if (id === 'rest') return <Moon size={18} color={COLORS.info} />;
    if (id === 'study') return <BookOpen size={18} color={COLORS.jade} />;
    if (id === 'exercise') return <Dumbbell size={18} color={COLORS.burgundy} />;
    return <Coins size={18} color={COLORS.gold} />;
  };

  return (
    <ParchmentBackground>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.screenTitle}>Activities</Text>
            <Text style={styles.screenSubtitle}>
              Age-appropriate pursuits in {character.settlementName}
            </Text>
          </View>
          <View style={styles.energyBadge}>
            <Zap size={14} color={COLORS.gold} />
            <Text style={styles.energyText}>
              {character.energy}/{character.maxEnergy}
            </Text>
          </View>
        </View>

        {lastFeedback ? (
          <View style={styles.feedbackBox}>
            <Text style={styles.feedbackText}>{lastFeedback}</Text>
          </View>
        ) : null}

        <SectionHeader title="Available Pursuits" />

        {ACTIVITIES.map((act) => {
          const unlocked = character.age >= act.minAge;
          const canDo = unlocked && character.energy > 0;
          return (
            <AncientCard
              key={act.id}
              title={act.title}
              subtitle={`${act.category} · ${unlocked ? act.effectText : `Unlocks at Age ${act.minAge}`}`}
              rightSlot={renderIcon(act.id)}
            >
              <Text style={styles.desc}>{act.description}</Text>
              <AncientButton
                label={
                  !unlocked
                    ? `Requires Age ${act.minAge}`
                    : character.energy <= 0
                      ? 'Out of Energy'
                      : 'Perform (-1 Energy)'
                }
                variant={canDo ? 'secondary' : 'outline'}
                size="sm"
                disabled={!canDo}
                onPress={() => void performBasicActivity(act.id)}
              />
            </AncientCard>
          );
        })}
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
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
  energyBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: COLORS.parchmentLight,
    borderWidth: 1.5,
    borderColor: COLORS.gold,
    borderRadius: RADII.pill,
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
  },
  energyText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.ink,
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
  desc: {
    fontSize: 13,
    lineHeight: 18,
    color: COLORS.inkSecondary,
    marginBottom: SPACING.sm,
  },
});
