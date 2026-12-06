import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import {
  Baby,
  BookOpen,
  Briefcase,
  CalendarPlus,
  Heart,
  MapPin,
  Smile,
  Zap,
} from 'lucide-react-native';
import { AncientButton } from '@/components/ui/AncientButton';
import { AncientCard } from '@/components/ui/AncientCard';
import { AttributeBar } from '@/components/ui/AttributeBar';
import { CurrencyDisplay } from '@/components/ui/CurrencyDisplay';
import { ParchmentBackground } from '@/components/ui/ParchmentBackground';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { COLORS, FONTS, RADII, SPACING } from '@/constants/theme';
import { getKingdomById } from '@/data/world';
import { getLifeStage } from '@/game/aging/lifeStage';
import { useGameStore } from '@/store/useGameStore';

export default function LifeDashboardScreen() {
  const character = useGameStore((s) => s.character);
  const lastFeedback = useGameStore((s) => s.lastFeedback);
  const advanceYear = useGameStore((s) => s.advanceYear);
  const performBasicActivity = useGameStore((s) => s.performBasicActivity);
  const clearFeedback = useGameStore((s) => s.clearFeedback);

  if (!character) return null;

  const stage = getLifeStage(character.age);
  const kingdom = getKingdomById(character.kingdomId);

  const renderStageIcon = () => {
    if (stage.firstTabMode === 'infant') {
      return <Baby size={18} color={COLORS.burgundy} />;
    }
    if (stage.firstTabMode === 'school') {
      return <BookOpen size={18} color={COLORS.jade} />;
    }
    return <Briefcase size={18} color={COLORS.gold} />;
  };

  return (
    <ParchmentBackground>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Header Card */}
        <AncientCard
          variant="imperial"
          title={`${character.givenName} ${character.familyName}`}
          subtitle={`${character.socialClass} · ${character.occupation}`}
          rightSlot={<CurrencyDisplay coppers={character.attributes.wealth} compact />}
        >
          <View style={styles.metaRow}>
            <View style={styles.agePill}>
              <Text style={styles.ageText}>Age {character.age}</Text>
              <Text style={styles.yearText}>· Year {character.currentYear}</Text>
            </View>
            <View style={styles.energyPill}>
              <Zap size={13} color={COLORS.gold} />
              <Text style={styles.energyText}>
                Energy {character.energy}/{character.maxEnergy}
              </Text>
            </View>
          </View>

          <View style={styles.locRow}>
            <MapPin size={14} color={COLORS.burgundy} />
            <Text style={styles.locText}>
              {character.settlementName}, {kingdom.name}
            </Text>
          </View>
        </AncientCard>

        {lastFeedback ? (
          <Pressable onPress={clearFeedback} style={styles.feedbackBanner}>
            <Text style={styles.feedbackText}>{lastFeedback}</Text>
            <Text style={styles.feedbackDismiss}>Tap to dismiss</Text>
          </Pressable>
        ) : null}

        {/* Dynamic Life Stage Card */}
        <AncientCard
          title={stage.label}
          subtitle={`${stage.ageRange} · Active Tab: ${stage.firstTabLabel}`}
          rightSlot={renderStageIcon()}
        >
          <Text style={styles.stageDesc}>{stage.summary}</Text>

          {stage.firstTabMode === 'infant' ? (
            <View style={styles.stageDetails}>
              <Text style={styles.stageDetailLine}>
                Household: {character.familyOccupation} ({character.familyWealthLabel})
              </Text>
              <Text style={styles.stageDetailLine}>
                Traits: {character.personalityTraits.join(' · ')}
              </Text>
              <AncientButton
                label="Play & Rest at Home"
                variant="outline"
                size="sm"
                onPress={() => void performBasicActivity('rest')}
                style={styles.stageActionBtn}
              />
            </View>
          ) : null}

          {stage.firstTabMode === 'school' ? (
            <View style={styles.stageDetails}>
              <Text style={styles.stageDetailLine}>
                Education: {character.educationLevel}
              </Text>
              <Text style={styles.stageDetailLine}>
                Intellect: {character.attributes.intelligence} · Discipline:{' '}
                {character.attributes.discipline}
              </Text>
              <AncientButton
                label="Study Classical Scrolls (-1 Energy)"
                variant="secondary"
                size="sm"
                onPress={() => void performBasicActivity('study')}
                style={styles.stageActionBtn}
              />
            </View>
          ) : null}

          {stage.firstTabMode === 'career' ? (
            <View style={styles.stageDetails}>
              <Text style={styles.stageDetailLine}>
                Current Role: {character.occupation}
              </Text>
              <Text style={styles.stageDetailLine}>
                Reputation: {character.attributes.reputation} · Status:{' '}
                {character.attributes.socialStatus}
              </Text>
              <AncientButton
                label="Work & Earn Coin (-1 Energy)"
                variant="secondary"
                size="sm"
                onPress={() => void performBasicActivity('chores')}
                style={styles.stageActionBtn}
              />
            </View>
          ) : null}
        </AncientCard>

        {/* Core Vitals */}
        <AncientCard title="Vital Signs">
          <AttributeBar
            label="Health"
            value={character.attributes.health}
            icon={<Heart size={14} color={COLORS.danger} />}
            compact
          />
          <AttributeBar
            label="Happiness"
            value={character.attributes.happiness}
            icon={<Smile size={14} color={COLORS.gold} />}
            compact
          />
          <AttributeBar
            label="Intelligence"
            value={character.attributes.intelligence}
            accentColor={COLORS.info}
            compact
          />
          <AttributeBar
            label="Strength"
            value={character.attributes.strength}
            accentColor={COLORS.jade}
            compact
          />
        </AncientCard>

        {/* Age Up CTA */}
        <AncientButton
          label={`Grow Older (Turn Age ${character.age + 1})`}
          subtitle="Advance one year in Aethoria & restore energy"
          variant="primary"
          size="lg"
          icon={<CalendarPlus size={20} color={COLORS.goldSoft} />}
          onPress={() => void advanceYear()}
        />

        {/* Life Chronicle */}
        <SectionHeader
          title="Life Chronicle"
          subtitle="Recorded memories and turning points"
        />

        <View style={styles.chronicleList}>
          {character.chronicle.map((item) => (
            <View key={item.id} style={styles.chronicleItem}>
              <View style={styles.chronicleBadge}>
                <Text style={styles.chronicleAge}>Age {item.age}</Text>
              </View>
              <View style={styles.chronicleBody}>
                <Text style={styles.chronicleTitle}>{item.title}</Text>
                <Text style={styles.chronicleDesc}>{item.description}</Text>
              </View>
            </View>
          ))}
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
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.xs + 2,
  },
  agePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ageText: {
    fontFamily: FONTS.serif,
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.burgundy,
  },
  yearText: {
    fontSize: 13,
    color: COLORS.inkSecondary,
  },
  energyPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.parchmentDark,
    borderWidth: 1,
    borderColor: COLORS.bronzeLight,
    borderRadius: RADII.pill,
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: 3,
  },
  energyText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.ink,
  },
  locRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  locText: {
    fontSize: 12,
    color: COLORS.inkSecondary,
    fontWeight: '600',
  },
  feedbackBanner: {
    backgroundColor: COLORS.jadeSoft,
    borderWidth: 1,
    borderColor: COLORS.jade,
    borderRadius: RADII.md,
    padding: SPACING.md,
  },
  feedbackText: {
    fontSize: 13,
    color: COLORS.ink,
    fontWeight: '600',
  },
  feedbackDismiss: {
    fontSize: 10,
    color: COLORS.jadeDark,
    marginTop: 3,
  },
  stageDesc: {
    fontSize: 13,
    lineHeight: 18,
    color: COLORS.inkSecondary,
    marginBottom: SPACING.sm,
  },
  stageDetails: {
    gap: 4,
  },
  stageDetailLine: {
    fontSize: 12,
    color: COLORS.ink,
    fontWeight: '500',
  },
  stageActionBtn: {
    marginTop: SPACING.sm,
  },
  chronicleList: {
    gap: SPACING.sm,
  },
  chronicleItem: {
    flexDirection: 'row',
    backgroundColor: COLORS.parchmentLight,
    borderWidth: 1,
    borderColor: COLORS.bronzeLight,
    borderRadius: RADII.md,
    padding: SPACING.md,
    gap: SPACING.sm,
  },
  chronicleBadge: {
    backgroundColor: COLORS.parchmentDark,
    borderRadius: RADII.sm,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: COLORS.bronzeLight,
  },
  chronicleAge: {
    fontFamily: FONTS.serif,
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.ink,
  },
  chronicleBody: {
    flex: 1,
  },
  chronicleTitle: {
    fontFamily: FONTS.serif,
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.ink,
  },
  chronicleDesc: {
    fontSize: 12,
    lineHeight: 17,
    color: COLORS.inkSecondary,
    marginTop: 2,
  },
});
