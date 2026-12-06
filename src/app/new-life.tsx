import React, { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { router } from 'expo-router';
import { ArrowLeft, Dices, Sparkles } from 'lucide-react-native';
import { AncientButton } from '@/components/ui/AncientButton';
import { AncientCard } from '@/components/ui/AncientCard';
import { ParchmentBackground } from '@/components/ui/ParchmentBackground';
import { COLORS, RADII, SPACING } from '@/constants/theme';
import { randomGivenName } from '@/game/character/generator';
import { useGameStore } from '@/store/useGameStore';
import { Gender } from '@/types/game';

export default function NewLifeScreen() {
  const createDraftLife = useGameStore((s) => s.createDraftLife);
  const [gender, setGender] = useState<Gender>('male');
  const [givenName, setGivenName] = useState<string>(() =>
    randomGivenName('male')
  );

  const handleGenderChange = (nextGender: Gender) => {
    setGender(nextGender);
    setGivenName(randomGivenName(nextGender));
  };

  const handleCastFate = () => {
    createDraftLife({
      givenName: givenName.trim() || randomGivenName(gender),
      gender,
    });
    router.push('/birth-summary');
  };

  return (
    <ParchmentBackground edges={['top', 'bottom', 'left', 'right']}>
      <View style={styles.topBar}>
        <Pressable
          onPress={() => router.back()}
          style={styles.backBtn}
          hitSlop={10}
        >
          <ArrowLeft size={20} color="#FFFFFF" />
        </Pressable>
        <Text style={styles.headerTitle}>New Life</Text>
        <View style={styles.spacer} />
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <AncientCard title="Create Your Character">
          <Text style={styles.label}>Gender</Text>
          <View style={styles.genderRow}>
            {(['male', 'female'] as const).map((option) => {
              const selected = gender === option;
              return (
                <Pressable
                  key={option}
                  onPress={() => handleGenderChange(option)}
                  style={[styles.chip, selected && styles.chipActive]}
                >
                  <Text
                    style={[styles.chipText, selected && styles.chipTextActive]}
                  >
                    {option === 'male' ? 'Male' : 'Female'}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <Text style={styles.label}>Given Name</Text>
          <View style={styles.nameRow}>
            <TextInput
              value={givenName}
              onChangeText={setGivenName}
              placeholder="Enter given name"
              placeholderTextColor={COLORS.inkMuted}
              maxLength={20}
              style={styles.input}
            />
            <Pressable
              onPress={() => setGivenName(randomGivenName(gender))}
              style={styles.diceBtn}
              accessibilityLabel="Randomize name"
            >
              <Dices size={20} color={COLORS.ink} />
            </Pressable>
          </View>

          <Text style={styles.note}>
            Your family background, kingdom, parents, and initial stats are randomly rolled at birth.
          </Text>
        </AncientCard>

        <AncientButton
          label="Roll Birth & Begin"
          variant="secondary"
          size="lg"
          icon={<Sparkles size={18} color="#FFFFFF" />}
          onPress={handleCastFate}
        />
      </ScrollView>
    </ParchmentBackground>
  );
}

const styles = StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.headerBg,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
  },
  backBtn: {
    width: 36,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  spacer: {
    width: 36,
  },
  content: {
    padding: SPACING.lg,
    gap: SPACING.lg,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.inkSecondary,
    marginBottom: 6,
    marginTop: SPACING.xs,
  },
  genderRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  chip: {
    flex: 1,
    paddingVertical: SPACING.sm + 2,
    borderRadius: RADII.sm,
    borderWidth: 1,
    borderColor: COLORS.divider,
    backgroundColor: COLORS.bg,
    alignItems: 'center',
  },
  chipActive: {
    backgroundColor: COLORS.burgundy,
    borderColor: COLORS.burgundy,
  },
  chipText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.ink,
  },
  chipTextActive: {
    color: '#FFFFFF',
  },
  nameRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    alignItems: 'center',
  },
  input: {
    flex: 1,
    backgroundColor: COLORS.bg,
    borderWidth: 1,
    borderColor: COLORS.divider,
    borderRadius: RADII.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm + 2,
    fontSize: 15,
    color: COLORS.ink,
  },
  diceBtn: {
    width: 42,
    height: 42,
    borderRadius: RADII.sm,
    backgroundColor: COLORS.surfaceMuted,
    borderWidth: 1,
    borderColor: COLORS.divider,
    alignItems: 'center',
    justifyContent: 'center',
  },
  note: {
    fontSize: 12,
    lineHeight: 18,
    color: COLORS.inkMuted,
    marginTop: SPACING.md,
  },
});
