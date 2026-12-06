import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { ArrowLeft, Baby, BookOpen, Briefcase } from 'lucide-react-native';
import { AncientButton } from '@/components/ui/AncientButton';
import { AncientCard } from '@/components/ui/AncientCard';
import { COLORS, SPACING } from '@/constants/theme';
import { getLifeStage } from '@/game/aging/lifeStage';
import { useGameStore } from '@/store/useGameStore';

export default function StageScreen() {
  const character = useGameStore((s) => s.character);
  const performBasicActivity = useGameStore((s) => s.performBasicActivity);

  if (!character) return null;

  const stage = getLifeStage(character.age);

  const renderIcon = () => {
    if (stage.firstTabMode === 'infant')
      return <Baby size={20} color={COLORS.burgundy} />;
    if (stage.firstTabMode === 'school')
      return <BookOpen size={20} color={COLORS.jade} />;
    return <Briefcase size={20} color={COLORS.blue} />;
  };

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
        <Text style={styles.backText}>Back to Life Journal</Text>
      </Pressable>

      <AncientCard
        title={`${stage.firstTabLabel} · ${stage.label}`}
        subtitle={stage.ageRange}
        rightSlot={renderIcon()}
      >
        <Text style={styles.summary}>{stage.summary}</Text>
        <View style={styles.infoList}>
          <Text style={styles.infoItem}>
            <Text style={styles.infoLabel}>Current Role: </Text>
            {character.occupation}
          </Text>
          <Text style={styles.infoItem}>
            <Text style={styles.infoLabel}>Education: </Text>
            {character.educationLevel}
          </Text>
          <Text style={styles.infoItem}>
            <Text style={styles.infoLabel}>Family Vocation: </Text>
            {character.familyOccupation}
          </Text>
          <Text style={styles.infoItem}>
            <Text style={styles.infoLabel}>Traits: </Text>
            {character.personalityTraits.join(' · ')}
          </Text>
        </View>

        <View style={styles.actionWrap}>
          {stage.firstTabMode === 'infant' ? (
            <AncientButton
              label="Rest & Play at Home (-1 Energy)"
              variant="secondary"
              disabled={character.energy <= 0}
              onPress={() => {
                void performBasicActivity('rest');
                router.navigate('/(tabs)');
              }}
            />
          ) : null}

          {stage.firstTabMode === 'school' ? (
            <AncientButton
              label="Study Classical Scrolls (-1 Energy)"
              variant="secondary"
              disabled={character.energy <= 0}
              onPress={() => {
                void performBasicActivity('study');
                router.navigate('/(tabs)');
              }}
            />
          ) : null}

          {stage.firstTabMode === 'career' ? (
            <AncientButton
              label="Work for Daily Coin (-1 Energy)"
              variant="secondary"
              disabled={character.energy <= 0}
              onPress={() => {
                void performBasicActivity('chores');
                router.navigate('/(tabs)');
              }}
            />
          ) : null}
        </View>
      </AncientCard>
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
  summary: {
    fontSize: 14,
    lineHeight: 20,
    color: COLORS.inkSecondary,
    marginBottom: SPACING.md,
  },
  infoList: {
    gap: 6,
    marginBottom: SPACING.md,
  },
  infoItem: {
    fontSize: 13,
    color: COLORS.ink,
  },
  infoLabel: {
    fontWeight: '700',
    color: COLORS.inkSecondary,
  },
  actionWrap: {
    marginTop: SPACING.xs,
  },
});
