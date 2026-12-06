import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Home, Settings } from 'lucide-react-native';
import { AncientButton } from '@/components/ui/AncientButton';
import { AncientCard } from '@/components/ui/AncientCard';
import { AttributeBar } from '@/components/ui/AttributeBar';
import { CurrencyDisplay } from '@/components/ui/CurrencyDisplay';
import { ParchmentBackground } from '@/components/ui/ParchmentBackground';
import { COLORS, SPACING } from '@/constants/theme';
import { FAMILY_BACKGROUNDS } from '@/data/backgrounds';
import { getKingdomById, getProvinceById } from '@/data/world';
import { useGameStore } from '@/store/useGameStore';

export default function ProfileScreen() {
  const character = useGameStore((s) => s.character);

  if (!character) return null;

  const bg = FAMILY_BACKGROUNDS[character.backgroundId];
  const kingdom = getKingdomById(character.kingdomId);
  const province = getProvinceById(character.kingdomId, character.provinceId);
  const a = character.attributes;

  return (
    <ParchmentBackground>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <AncientCard
          variant="imperial"
          title={`${character.givenName} ${character.familyName}`}
          subtitle={`${character.gender === 'male' ? 'Male' : 'Female'} · Age ${character.age} · ${character.socialClass}`}
          rightSlot={<CurrencyDisplay coppers={a.wealth} compact />}
        >
          <Text style={styles.line}>Lineage: {bg.title}</Text>
          <Text style={styles.line}>Birth: {character.birthDateLabel}</Text>
          <Text style={styles.line}>
            Residence: {character.settlementName}, {province.name} ({kingdom.name})
          </Text>
          <Text style={styles.line}>Education: {character.educationLevel}</Text>
          <Text style={styles.line}>Vocation: {character.occupation}</Text>
          <Text style={styles.line}>
            Traits: {character.personalityTraits.join(' · ')}
          </Text>
        </AncientCard>

        <AncientCard
          title="Character Attributes"
          subtitle="Attributes shape examinations, trade, combat, and standing"
        >
          <AttributeBar
            label="Health"
            value={a.health}
            description="Vitality and resistance to illness or injury."
          />
          <AttributeBar
            label="Intelligence"
            value={a.intelligence}
            description="Improves study speed and government examination results."
            accentColor={COLORS.info}
          />
          <AttributeBar
            label="Strength"
            value={a.strength}
            description="Affects farming output, labor wages, and military duties."
            accentColor={COLORS.jade}
          />
          <AttributeBar
            label="Charisma"
            value={a.charisma}
            description="Strengthens persuasion, trade deals, and relationships."
            accentColor={COLORS.gold}
          />
          <AttributeBar
            label="Discipline"
            value={a.discipline}
            description="Improves training consistency and scholarly endurance."
          />
          <AttributeBar
            label="Creativity"
            value={a.creativity}
            description="Supports artisan craft quality and artistic renown."
          />
          <AttributeBar
            label="Appearance"
            value={a.appearance}
            description="Influences first impressions and noble courtship."
          />
          <AttributeBar
            label="Reputation"
            value={a.reputation}
            description="Your public name across local towns and guilds."
            accentColor={COLORS.burgundy}
          />
          <AttributeBar
            label="Social Status"
            value={a.socialStatus}
            description="Standing within Aethoria’s estates and royal courts."
            accentColor={COLORS.burgundy}
          />
          <AttributeBar
            label="Happiness"
            value={a.happiness}
            description="Emotional fulfillment and household harmony."
          />
          <AttributeBar
            label="Luck"
            value={a.luck}
            description="Subtle fortune in caravans, harvests, and sudden windfalls."
            accentColor={COLORS.info}
          />
        </AncientCard>

        <View style={styles.actionsRow}>
          <AncientButton
            label="Settings"
            variant="outline"
            icon={<Settings size={16} color={COLORS.ink} />}
            onPress={() => router.push('/settings')}
            style={styles.halfBtn}
          />
          <AncientButton
            label="Main Menu"
            variant="outline"
            icon={<Home size={16} color={COLORS.ink} />}
            onPress={() => router.replace('/menu')}
            style={styles.halfBtn}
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
  line: {
    fontSize: 13,
    lineHeight: 19,
    color: COLORS.ink,
    marginBottom: 2,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  halfBtn: {
    flex: 1,
  },
});
