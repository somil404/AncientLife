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
import { SectionHeader } from '@/components/ui/SectionHeader';
import { COLORS, FONTS, RADII, SPACING } from '@/constants/theme';
import { BACKGROUND_LIST } from '@/data/backgrounds';
import { randomGivenName } from '@/game/character/generator';
import { useGameStore } from '@/store/useGameStore';
import { Gender } from '@/types/game';

export default function NewLifeScreen() {
  const createDraftLife = useGameStore((s) => s.createDraftLife);
  const [gender, setGender] = useState<Gender>('male');
  const [givenName, setGivenName] = useState<string>(() => randomGivenName('male'));

  const handleGenderChange = (nextGender: Gender) => {
    setGender(nextGender);
    setGivenName(randomGivenName(nextGender));
  };

  const handleRandomizeName = () => {
    setGivenName(randomGivenName(gender));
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
          <ArrowLeft size={20} color={COLORS.ink} />
          <Text style={styles.backText}>Menu</Text>
        </Pressable>
        <Text style={styles.headerTitle}>New Life</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <AncientCard
          title="Soul & Name"
          subtitle="Choose your given name and gender; fate assigns your family & homeland."
        >
          <Text style={styles.fieldLabel}>Gender</Text>
          <View style={styles.genderRow}>
            {(['male', 'female'] as const).map((option) => {
              const selected = gender === option;
              return (
                <Pressable
                  key={option}
                  onPress={() => handleGenderChange(option)}
                  style={[styles.genderChip, selected && styles.genderChipActive]}
                >
                  <Text
                    style={[
                      styles.genderText,
                      selected && styles.genderTextActive,
                    ]}
                  >
                    {option === 'male' ? 'Son of Aethoria' : 'Daughter of Aethoria'}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <Text style={styles.fieldLabel}>Given Name</Text>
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
              onPress={handleRandomizeName}
              style={styles.diceBtn}
              accessibilityLabel="Randomize name"
            >
              <Dices size={20} color={COLORS.ink} />
            </Pressable>
          </View>
        </AncientCard>

        <SectionHeader
          title="The Wheel of Birth"
          subtitle="Backgrounds are weighted by Aethorian society—not every life starts equal"
        />

        <AncientCard variant="inset">
          <View style={styles.oddsGrid}>
            {BACKGROUND_LIST.map((bg) => (
              <View key={bg.id} style={styles.oddsItem}>
                <Text style={styles.oddsTitle}>{bg.title}</Text>
                <Text style={styles.oddsChance}>{bg.weight}% chance</Text>
              </View>
            ))}
          </View>
          <Text style={styles.oddsNote}>
            Your family surname, parents, birthplace, starting wealth, and natal traits will be woven by chance upon birth.
          </Text>
        </AncientCard>

        <AncientButton
          label="Cast the Lots of Birth"
          subtitle="Enter the mortal realm of Aethoria"
          variant="primary"
          size="lg"
          icon={<Sparkles size={19} color={COLORS.goldSoft} />}
          onPress={handleCastFate}
          style={styles.cta}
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
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.bronzeLight,
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    width: 72,
  },
  backText: {
    fontSize: 14,
    color: COLORS.ink,
    fontWeight: '600',
  },
  headerTitle: {
    fontFamily: FONTS.serif,
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.ink,
  },
  headerSpacer: {
    width: 72,
  },
  scrollContent: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xxl,
    gap: SPACING.md,
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.inkSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: 6,
    marginTop: SPACING.xs,
  },
  genderRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  genderChip: {
    flex: 1,
    paddingVertical: SPACING.sm + 2,
    borderRadius: RADII.sm,
    borderWidth: 1.5,
    borderColor: COLORS.bronze,
    backgroundColor: COLORS.parchment,
    alignItems: 'center',
  },
  genderChipActive: {
    backgroundColor: COLORS.burgundy,
    borderColor: COLORS.gold,
  },
  genderText: {
    fontFamily: FONTS.serif,
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.ink,
  },
  genderTextActive: {
    color: COLORS.inkLight,
  },
  nameRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    alignItems: 'center',
  },
  input: {
    flex: 1,
    backgroundColor: COLORS.parchment,
    borderWidth: 1.5,
    borderColor: COLORS.bronze,
    borderRadius: RADII.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm + 2,
    fontFamily: FONTS.serif,
    fontSize: 16,
    color: COLORS.ink,
  },
  diceBtn: {
    width: 44,
    height: 44,
    borderRadius: RADII.sm,
    backgroundColor: COLORS.goldSoft,
    borderWidth: 1.5,
    borderColor: COLORS.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  oddsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  oddsItem: {
    width: '48%',
    backgroundColor: COLORS.parchmentLight,
    borderWidth: 1,
    borderColor: COLORS.bronzeLight,
    borderRadius: RADII.sm,
    padding: SPACING.sm,
  },
  oddsTitle: {
    fontFamily: FONTS.serif,
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.ink,
  },
  oddsChance: {
    fontSize: 11,
    color: COLORS.burgundy,
    fontWeight: '600',
    marginTop: 2,
  },
  oddsNote: {
    fontSize: 12,
    lineHeight: 17,
    color: COLORS.inkSecondary,
    marginTop: SPACING.md,
  },
  cta: {
    marginTop: SPACING.sm,
  },
});
