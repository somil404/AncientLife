import React, { useMemo } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Sparkles } from 'lucide-react-native';
import { AncientButton } from '@/components/ui/AncientButton';
import { COLORS, RADII, SPACING } from '@/constants/theme';
import { useGameStore } from '@/store/useGameStore';
import { ChronicleEntry } from '@/types/game';

interface YearGroup {
  age: number;
  year: number;
  entries: ChronicleEntry[];
}

export default function LifeJournalScreen() {
  const character = useGameStore((s) => s.character);
  const pendingEvent = useGameStore((s) => s.pendingEvent);
  const lastFeedback = useGameStore((s) => s.lastFeedback);
  const resolveEventChoice = useGameStore((s) => s.resolveEventChoice);
  const clearFeedback = useGameStore((s) => s.clearFeedback);

  const groupedByAge = useMemo<YearGroup[]>(() => {
    if (!character) return [];
    const map = new Map<number, YearGroup>();
    // Display chronologically oldest -> newest so latest year is right at the bottom near +Age
    const chronological = [...character.chronicle].reverse();
    for (const entry of chronological) {
      const existing = map.get(entry.age);
      if (existing) {
        existing.entries.push(entry);
      } else {
        map.set(entry.age, {
          age: entry.age,
          year: entry.year,
          entries: [entry],
        });
      }
    }
    return Array.from(map.values());
  }, [character]);

  if (!character) return null;

  return (
    <View style={styles.container}>
      {lastFeedback ? (
        <Pressable onPress={clearFeedback} style={styles.toast}>
          <Text style={styles.toastText}>{lastFeedback}</Text>
        </Pressable>
      ) : null}

      <ScrollView
        contentContainerStyle={styles.journalContent}
        showsVerticalScrollIndicator={false}
      >
        {groupedByAge.map((group) => (
          <View key={group.age} style={styles.yearBlock}>
            <Text style={styles.ageHeading}>
              Age: {group.age} {group.age === 1 ? 'year' : 'years'}
              <Text style={styles.yearSub}> · Year {group.year}</Text>
            </Text>
            {group.entries.map((entry) => (
              <Text key={entry.id} style={styles.entryLine}>
                {entry.category === 'milestone' || entry.category === 'birth' ? (
                  <Text style={styles.entryBold}>{entry.title}: </Text>
                ) : null}
                {entry.description}
              </Text>
            ))}
          </View>
        ))}

        <View style={styles.energyFooter}>
          <Text style={styles.energyNote}>
            Remaining actions this year: {character.energy}/{character.maxEnergy} · Tap{' '}
            <Text style={styles.energyHighlight}>+ Age</Text> below to advance a year
          </Text>
        </View>
      </ScrollView>

      {/* Interactive Life Decision Modal */}
      <Modal
        visible={Boolean(pendingEvent)}
        transparent
        animationType="fade"
        onRequestClose={() => {}}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <View style={styles.modalBadge}>
              <Sparkles size={14} color={COLORS.gold} />
              <Text style={styles.modalBadgeText}>AGE {character.age} EVENT</Text>
            </View>
            <Text style={styles.modalTitle}>{pendingEvent?.title}</Text>
            <Text style={styles.modalDesc}>{pendingEvent?.description}</Text>

            <View style={styles.choiceList}>
              {pendingEvent?.choices.map((choice, idx) => (
                <AncientButton
                  key={choice.id}
                  label={choice.label}
                  variant={idx === 0 ? 'secondary' : 'outline'}
                  size="md"
                  onPress={() => void resolveEventChoice(choice)}
                />
              ))}
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.surface,
  },
  toast: {
    backgroundColor: COLORS.jadeSoft,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.divider,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
  },
  toastText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.jadeDark,
  },
  journalContent: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.xl,
  },
  yearBlock: {
    marginBottom: SPACING.lg,
  },
  ageHeading: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.blue,
    marginBottom: 4,
  },
  yearSub: {
    fontSize: 12,
    fontWeight: '400',
    color: COLORS.inkMuted,
  },
  entryLine: {
    fontSize: 14,
    lineHeight: 20,
    color: COLORS.ink,
    marginBottom: 4,
  },
  entryBold: {
    fontWeight: '700',
    color: COLORS.burgundy,
  },
  energyFooter: {
    marginTop: SPACING.sm,
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.divider,
  },
  energyNote: {
    fontSize: 12,
    color: COLORS.inkMuted,
  },
  energyHighlight: {
    fontWeight: '700',
    color: COLORS.jade,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: SPACING.lg,
  },
  modalCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    padding: SPACING.xl,
    borderWidth: 1,
    borderColor: COLORS.divider,
  },
  modalBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: SPACING.xs,
  },
  modalBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.gold,
    letterSpacing: 0.8,
  },
  modalTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: COLORS.ink,
    marginBottom: SPACING.sm,
  },
  modalDesc: {
    fontSize: 14,
    lineHeight: 21,
    color: COLORS.inkSecondary,
    marginBottom: SPACING.lg,
  },
  choiceList: {
    gap: SPACING.sm,
  },
});
