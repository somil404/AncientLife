import React, { useState } from 'react';
import {
  Alert,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { router } from 'expo-router';
import {
  BookOpen,
  Compass,
  Play,
  PlusCircle,
  Settings,
  Trash2,
  X,
} from 'lucide-react-native';
import { AncientButton } from '@/components/ui/AncientButton';
import { AncientCard } from '@/components/ui/AncientCard';
import { ParchmentBackground } from '@/components/ui/ParchmentBackground';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { COLORS, FONTS, RADII, SPACING } from '@/constants/theme';
import { AETHORIA_WORLD, KINGDOMS } from '@/data/world';
import { useGameStore } from '@/store/useGameStore';
import { formatCurrency } from '@/utils/currency';

export default function MainMenuScreen() {
  const savedLives = useGameStore((s) => s.savedLives);
  const loadLife = useGameStore((s) => s.loadLife);
  const deleteLife = useGameStore((s) => s.deleteLife);
  const [loreVisible, setLoreVisible] = useState(false);

  const handleContinue = async (id: string) => {
    const ok = await loadLife(id);
    if (ok) {
      router.replace('/(tabs)');
    }
  };

  const handleDelete = (id: string, name: string) => {
    Alert.alert(
      'Erase Chronicle',
      `Remove the saved life of ${name}? This cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Erase',
          style: 'destructive',
          onPress: () => {
            void deleteLife(id);
          },
        },
      ]
    );
  };

  return (
    <ParchmentBackground edges={['top', 'bottom', 'left', 'right']}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Crest & Title */}
        <View style={styles.hero}>
          <View style={styles.crestBadge}>
            <Compass size={30} color={COLORS.goldBright} strokeWidth={1.7} />
          </View>
          <Text style={styles.eraText}>{AETHORIA_WORLD.eraName.toUpperCase()}</Text>
          <Text style={styles.title}>Ancient Life</Text>
          <Text style={styles.subtitle}>Chronicles of {AETHORIA_WORLD.worldName}</Text>
          <Text style={styles.tagline}>
            Every cradle is cast by fate. Study, labor, wed, rise in court, and forge a lineage across generations.
          </Text>
        </View>

        {/* Primary Actions */}
        <View style={styles.actions}>
          <AncientButton
            label="Begin a New Life"
            subtitle="Roll your lineage, birthplace & destiny"
            variant="primary"
            size="lg"
            icon={<PlusCircle size={20} color={COLORS.goldSoft} />}
            onPress={() => router.push('/new-life')}
          />

          <View style={styles.secondaryRow}>
            <AncientButton
              label="World Lore"
              variant="outline"
              size="md"
              icon={<BookOpen size={17} color={COLORS.ink} />}
              onPress={() => setLoreVisible(true)}
              style={styles.halfBtn}
            />
            <AncientButton
              label="Settings"
              variant="outline"
              size="md"
              icon={<Settings size={17} color={COLORS.ink} />}
              onPress={() => router.push('/settings')}
              style={styles.halfBtn}
            />
          </View>
        </View>

        {/* Saved Lives */}
        <SectionHeader
          title="Saved Chronicles"
          subtitle={
            savedLives.length > 0
              ? 'Resume an ongoing life in Aethoria'
              : 'No chronicles recorded yet'
          }
        />

        {savedLives.length === 0 ? (
          <AncientCard variant="inset">
            <Text style={styles.emptyText}>
              Your family archives stand empty. Begin a new life above to record your first chronicle in SQLite storage.
            </Text>
          </AncientCard>
        ) : (
          <View style={styles.savedList}>
            {savedLives.map((life) => (
              <AncientCard
                key={life.id}
                title={life.fullName}
                subtitle={`Age ${life.age} · ${life.socialClass} · ${life.settlementName}`}
                rightSlot={
                  <Pressable
                    onPress={() => handleDelete(life.id, life.fullName)}
                    hitSlop={10}
                    accessibilityLabel={`Delete ${life.fullName}`}
                  >
                    <Trash2 size={18} color={COLORS.danger} />
                  </Pressable>
                }
              >
                <View style={styles.lifeMetaRow}>
                  <Text style={styles.metaText}>{life.kingdomName}</Text>
                  <Text style={styles.metaText}>{formatCurrency(life.wealth)}</Text>
                </View>
                <Text style={styles.occupationText}>Vocation: {life.occupation}</Text>
                <AncientButton
                  label="Continue Life"
                  variant="secondary"
                  size="sm"
                  icon={<Play size={15} color={COLORS.inkLight} />}
                  onPress={() => void handleContinue(life.id)}
                  style={styles.continueBtn}
                />
              </AncientCard>
            ))}
          </View>
        )}

        <Text style={styles.footerNote}>
          Offline Simulation · Local SQLite Save · v1.0 Phase 1
        </Text>
      </ScrollView>

      {/* World Lore Modal */}
      <Modal
        visible={loreVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setLoreVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Realms of Aethoria</Text>
              <Pressable onPress={() => setLoreVisible(false)} hitSlop={10}>
                <X size={22} color={COLORS.ink} />
              </Pressable>
            </View>
            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={styles.loreIntro}>
                Set in the {AETHORIA_WORLD.eraName}, Aethoria spans four distinct realms connected by river barges, mountain roads, and coastal caravans. {AETHORIA_WORLD.currencyNote}.
              </Text>
              {KINGDOMS.map((k) => (
                <View key={k.id} style={styles.kingdomLoreCard}>
                  <Text style={styles.kingdomTitle}>{k.name}</Text>
                  <Text style={styles.kingdomEpithet}>{k.epithet}</Text>
                  <Text style={styles.kingdomDetail}>
                    Ruler: {k.rulerTitle} {k.rulerName} · Capital: {k.capital}
                  </Text>
                  <Text style={styles.kingdomDetail}>
                    Tradition: {k.religion} ({k.majorFestival})
                  </Text>
                  <Text style={styles.kingdomDetail}>{k.economySummary}</Text>
                </View>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </ParchmentBackground>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xxl,
  },
  hero: {
    alignItems: 'center',
    paddingVertical: SPACING.lg,
  },
  crestBadge: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: COLORS.burgundy,
    borderWidth: 2,
    borderColor: COLORS.gold,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.md,
  },
  eraText: {
    fontSize: 11,
    letterSpacing: 2.5,
    color: COLORS.inkMuted,
    fontWeight: '700',
  },
  title: {
    fontFamily: FONTS.serif,
    fontSize: 34,
    fontWeight: '700',
    color: COLORS.ink,
    marginTop: 2,
  },
  subtitle: {
    fontFamily: FONTS.serif,
    fontSize: 17,
    color: COLORS.burgundy,
    fontStyle: 'italic',
    marginBottom: SPACING.sm,
  },
  tagline: {
    textAlign: 'center',
    fontSize: 13,
    lineHeight: 19,
    color: COLORS.inkSecondary,
    paddingHorizontal: SPACING.sm,
  },
  actions: {
    gap: SPACING.md,
    marginBottom: SPACING.lg,
  },
  secondaryRow: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  halfBtn: {
    flex: 1,
  },
  emptyText: {
    textAlign: 'center',
    fontSize: 13,
    lineHeight: 19,
    color: COLORS.inkSecondary,
  },
  savedList: {
    gap: SPACING.md,
  },
  lifeMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  metaText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.inkSecondary,
  },
  occupationText: {
    fontSize: 12,
    color: COLORS.inkMuted,
    marginBottom: SPACING.sm,
  },
  continueBtn: {
    marginTop: 2,
  },
  footerNote: {
    textAlign: 'center',
    fontSize: 11,
    color: COLORS.inkMuted,
    marginTop: SPACING.xl,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(42, 29, 19, 0.55)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    maxHeight: '82%',
    backgroundColor: COLORS.parchment,
    borderTopLeftRadius: RADII.lg,
    borderTopRightRadius: RADII.lg,
    borderTopWidth: 2,
    borderColor: COLORS.gold,
    padding: SPACING.lg,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.bronzeLight,
    marginBottom: SPACING.md,
  },
  modalTitle: {
    fontFamily: FONTS.serif,
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.ink,
  },
  loreIntro: {
    fontSize: 13,
    lineHeight: 19,
    color: COLORS.inkSecondary,
    marginBottom: SPACING.md,
  },
  kingdomLoreCard: {
    backgroundColor: COLORS.parchmentLight,
    borderWidth: 1,
    borderColor: COLORS.bronze,
    borderRadius: RADII.md,
    padding: SPACING.md,
    marginBottom: SPACING.md,
  },
  kingdomTitle: {
    fontFamily: FONTS.serif,
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.ink,
  },
  kingdomEpithet: {
    fontSize: 12,
    fontStyle: 'italic',
    color: COLORS.burgundy,
    marginBottom: 6,
  },
  kingdomDetail: {
    fontSize: 12,
    lineHeight: 17,
    color: COLORS.inkSecondary,
    marginBottom: 3,
  },
});
