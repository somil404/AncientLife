import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { ArrowLeft, BookOpen, Coins, Dumbbell, Moon } from 'lucide-react-native';
import { AncientButton } from '@/components/ui/AncientButton';
import { COLORS, RADII, SPACING } from '@/constants/theme';
import { useGameStore } from '@/store/useGameStore';

interface ActivityOption {
  id: 'rest' | 'study' | 'exercise' | 'chores';
  title: string;
  minAge: number;
  effectText: string;
  description: string;
}

const ACTIVITIES: ActivityOption[] = [
  {
    id: 'rest',
    title: 'Rest & Meditate',
    minAge: 0,
    effectText: '+4 Health · +5 Happiness',
    description: 'Take quiet refuge to restore body and peace of mind.',
  },
  {
    id: 'exercise',
    title: 'Physical Conditioning',
    minAge: 4,
    effectText: '+3 Strength · +2 Health',
    description: 'Run paths, spar, and build physical endurance.',
  },
  {
    id: 'study',
    title: 'Study at the Library',
    minAge: 5,
    effectText: '+3 Intellect · +2 Discipline',
    description: 'Read classical scrolls, histories, and sums.',
  },
  {
    id: 'chores',
    title: 'Labor & Errands',
    minAge: 6,
    effectText: '+12 to 22c · +2 Discipline',
    description: 'Assist local artisans and stalls for copper.',
  },
];

export default function ActivitiesScreen() {
  const character = useGameStore((s) => s.character);
  const performBasicActivity = useGameStore((s) => s.performBasicActivity);

  if (!character) return null;

  const renderIcon = (id: ActivityOption['id']) => {
    if (id === 'rest') return <Moon size={18} color={COLORS.blue} />;
    if (id === 'study') return <BookOpen size={18} color={COLORS.jade} />;
    if (id === 'exercise') return <Dumbbell size={18} color={COLORS.burgundy} />;
    return <Coins size={18} color={COLORS.gold} />;
  };

  return (
    <ScrollView
      style={styles.page}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.topRow}>
        <Pressable
          onPress={() => router.navigate('/(tabs)')}
          style={styles.backRow}
        >
          <ArrowLeft size={16} color={COLORS.blue} />
          <Text style={styles.backText}>Journal</Text>
        </Pressable>
        <Text style={styles.energyText}>
          Energy: {character.energy}/{character.maxEnergy}
        </Text>
      </View>

      <Text style={styles.heading}>Activities</Text>

      <View style={styles.listCard}>
        {ACTIVITIES.map((act, index) => {
          const unlocked = character.age >= act.minAge;
          const canDo = unlocked && character.energy > 0;
          return (
            <View
              key={act.id}
              style={[styles.row, index === ACTIVITIES.length - 1 && styles.lastRow]}
            >
              <View style={styles.iconCircle}>{renderIcon(act.id)}</View>
              <View style={styles.rowInfo}>
                <Text style={styles.rowTitle}>{act.title}</Text>
                <Text style={styles.rowMeta}>
                  {unlocked ? act.effectText : `Unlocks at Age ${act.minAge}`}
                </Text>
                <Text style={styles.rowDesc}>{act.description}</Text>
              </View>
              <AncientButton
                label={!unlocked ? `Age ${act.minAge}` : 'Do'}
                variant={canDo ? 'secondary' : 'outline'}
                size="sm"
                disabled={!canDo}
                onPress={() => {
                  void performBasicActivity(act.id);
                  router.navigate('/(tabs)');
                }}
              />
            </View>
          );
        })}
      </View>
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
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
  energyText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.inkSecondary,
  },
  heading: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.ink,
  },
  listCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: COLORS.divider,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.divider,
    gap: SPACING.md,
  },
  lastRow: {
    borderBottomWidth: 0,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowInfo: {
    flex: 1,
  },
  rowTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.ink,
  },
  rowMeta: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.jade,
    marginTop: 1,
  },
  rowDesc: {
    fontSize: 12,
    color: COLORS.inkMuted,
    marginTop: 2,
  },
});
