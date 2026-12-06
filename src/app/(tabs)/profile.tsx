import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { ArrowLeft, Home, Settings } from 'lucide-react-native';
import { AncientButton } from '@/components/ui/AncientButton';
import { AncientCard } from '@/components/ui/AncientCard';
import { AttributeBar } from '@/components/ui/AttributeBar';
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
        <Text style={styles.backText}>Back to Journal</Text>
      </Pressable>

      <AncientCard
        title={`${character.givenName} ${character.familyName}`}
        subtitle={`${character.socialClass} · ${bg.title}`}
      >
        <Text style={styles.line}>Birth: {character.birthDateLabel}</Text>
        <Text style={styles.line}>
          Home: {character.settlementName}, {province.name} ({kingdom.name})
        </Text>
        <Text style={styles.line}>Education: {character.educationLevel}</Text>
        <Text style={styles.line}>Vocation: {character.occupation}</Text>
        <Text style={styles.line}>
          Personality: {character.personalityTraits.join(' · ')}
        </Text>
      </AncientCard>

      <AncientCard title="All Attributes">
        <AttributeBar label="Happiness" value={a.happiness} inline />
        <AttributeBar label="Health" value={a.health} inline />
        <AttributeBar label="Intellect" value={a.intelligence} inline />
        <AttributeBar label="Strength" value={a.strength} inline />
        <AttributeBar label="Charisma" value={a.charisma} inline />
        <AttributeBar label="Discipline" value={a.discipline} inline />
        <AttributeBar label="Creativity" value={a.creativity} inline />
        <AttributeBar label="Appearance" value={a.appearance} inline />
        <AttributeBar
          label="Reputation"
          value={a.reputation}
          accentColor={COLORS.blue}
          inline
        />
        <AttributeBar
          label="Status"
          value={a.socialStatus}
          accentColor={COLORS.burgundy}
          inline
        />
        <AttributeBar
          label="Luck"
          value={a.luck}
          accentColor={COLORS.gold}
          inline
        />
      </AncientCard>

      <View style={styles.actionsRow}>
        <AncientButton
          label="Settings"
          variant="outline"
          icon={<Settings size={15} color={COLORS.ink} />}
          onPress={() => router.push('/settings')}
          style={styles.halfBtn}
        />
        <AncientButton
          label="Main Menu"
          variant="outline"
          icon={<Home size={15} color={COLORS.ink} />}
          onPress={() => router.replace('/menu')}
          style={styles.halfBtn}
        />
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
