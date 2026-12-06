import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Gift, MessageCircle, Users } from 'lucide-react-native';
import { AncientButton } from '@/components/ui/AncientButton';
import { AncientCard } from '@/components/ui/AncientCard';
import { AttributeBar } from '@/components/ui/AttributeBar';
import { ParchmentBackground } from '@/components/ui/ParchmentBackground';
import { COLORS, FONTS, RADII, SPACING } from '@/constants/theme';
import { useGameStore } from '@/store/useGameStore';

export default function RelationshipsScreen() {
  const character = useGameStore((s) => s.character);
  const lastFeedback = useGameStore((s) => s.lastFeedback);
  const interactWithRelation = useGameStore((s) => s.interactWithRelation);

  if (!character) return null;

  return (
    <ParchmentBackground>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.screenTitle}>Family & Relations</Text>
          <Text style={styles.screenSubtitle}>
            House of {character.familyName} · {character.relationships.length} close ties
          </Text>
        </View>

        {lastFeedback ? (
          <View style={styles.feedbackBox}>
            <Text style={styles.feedbackText}>{lastFeedback}</Text>
          </View>
        ) : null}

        {character.relationships.map((rel) => (
          <AncientCard
            key={rel.id}
            title={rel.name}
            subtitle={`${rel.role.toUpperCase()} · Age ${rel.age} · ${rel.occupation}`}
            rightSlot={<Users size={17} color={COLORS.bronze} />}
          >
            <Text style={styles.traitText}>Temperament: {rel.personality}</Text>
            <AttributeBar
              label="Affection"
              value={rel.affection}
              accentColor={COLORS.burgundy}
              compact
            />
            <AttributeBar
              label="Trust"
              value={rel.trust}
              accentColor={COLORS.jade}
              compact
            />

            <View style={styles.btnRow}>
              <AncientButton
                label="Converse"
                variant="outline"
                size="sm"
                icon={<MessageCircle size={14} color={COLORS.ink} />}
                disabled={character.energy <= 0}
                onPress={() => void interactWithRelation(rel.id, 'talk')}
                style={styles.halfBtn}
              />
              <AncientButton
                label="Gift (15c)"
                variant="secondary"
                size="sm"
                icon={<Gift size={14} color={COLORS.inkLight} />}
                disabled={character.energy <= 0 || character.attributes.wealth < 15}
                onPress={() => void interactWithRelation(rel.id, 'gift')}
                style={styles.halfBtn}
              />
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
  header: {
    marginBottom: 2,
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
  traitText: {
    fontSize: 12,
    color: COLORS.inkSecondary,
    marginBottom: SPACING.sm,
  },
  btnRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginTop: SPACING.xs,
  },
  halfBtn: {
    flex: 1,
  },
});
