import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { ArrowLeft, Gift, MessageCircle } from 'lucide-react-native';
import { AncientButton } from '@/components/ui/AncientButton';
import { AttributeBar } from '@/components/ui/AttributeBar';
import { COLORS, RADII, SPACING } from '@/constants/theme';
import { useGameStore } from '@/store/useGameStore';

export default function RelationshipsScreen() {
  const character = useGameStore((s) => s.character);
  const interactWithRelation = useGameStore((s) => s.interactWithRelation);

  if (!character) return null;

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

      <View>
        <Text style={styles.heading}>Relationships</Text>
        <Text style={styles.sub}>
          House of {character.familyName} · {character.relationships.length} kin
        </Text>
      </View>

      <View style={styles.listCard}>
        {character.relationships.map((rel, idx) => (
          <View
            key={rel.id}
            style={[
              styles.row,
              idx === character.relationships.length - 1 && styles.lastRow,
            ]}
          >
            <View style={styles.rowHeader}>
              <View>
                <Text style={styles.relName}>{rel.name}</Text>
                <Text style={styles.relRole}>
                  {rel.role.charAt(0).toUpperCase() + rel.role.slice(1)} · Age{' '}
                  {rel.age} · {rel.occupation}
                </Text>
              </View>
            </View>

            <AttributeBar
              label="Relationship"
              value={rel.affection}
              inline
            />

            <View style={styles.btnRow}>
              <AncientButton
                label="Spend Time"
                variant="outline"
                size="sm"
                icon={<MessageCircle size={13} color={COLORS.ink} />}
                disabled={character.energy <= 0}
                onPress={() => {
                  void interactWithRelation(rel.id, 'talk');
                  router.navigate('/(tabs)');
                }}
                style={styles.halfBtn}
              />
              <AncientButton
                label="Gift (15c)"
                variant="secondary"
                size="sm"
                icon={<Gift size={13} color="#FFFFFF" />}
                disabled={character.energy <= 0 || character.attributes.wealth < 15}
                onPress={() => {
                  void interactWithRelation(rel.id, 'gift');
                  router.navigate('/(tabs)');
                }}
                style={styles.halfBtn}
              />
            </View>
          </View>
        ))}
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
  heading: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.ink,
  },
  sub: {
    fontSize: 12,
    color: COLORS.inkMuted,
    marginTop: 2,
  },
  listCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: COLORS.divider,
    overflow: 'hidden',
  },
  row: {
    padding: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.divider,
    gap: SPACING.sm,
  },
  lastRow: {
    borderBottomWidth: 0,
  },
  rowHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  relName: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.ink,
  },
  relRole: {
    fontSize: 12,
    color: COLORS.inkMuted,
    marginTop: 1,
  },
  btnRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  halfBtn: {
    flex: 1,
  },
});
