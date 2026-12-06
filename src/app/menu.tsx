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
import { ParchmentBackground } from '@/components/ui/ParchmentBackground';
import { COLORS, FONTS, RADII, SPACING } from '@/constants/theme';
import { KINGDOMS } from '@/data/world';
import { useGameStore } from '@/store/useGameStore';
import { formatCurrency } from '@/utils/currency';

export default function MainMenuScreen() {
  const character = useGameStore((s) => s.character);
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
      'Delete Saved Life',
      `Remove the saved life of ${name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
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
      {/* Simple Crimson Header */}
      <View style={styles.topBar}>
        <Compass size={20} color={COLORS.headerGold} />
        <Text style={styles.headerTitle}>ANCIENT LIFE</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.hero}>
          <Text style={styles.title}>Chronicles of Aethoria</Text>
          <Text style={styles.tagline}>
            Live from cradle to elder years in an ancient world of realms, scholars, merchants, and courts.
          </Text>
        </View>

        <View style={styles.actions}>
          {character ? (
            <AncientButton
              label={`Resume: ${character.givenName} ${character.familyName}`}
              subtitle={`Age ${character.age} · ${character.occupation}`}
              variant="secondary"
              size="lg"
              icon={<Play size={18} color="#FFFFFF" />}
              onPress={() => router.replace('/(tabs)')}
            />
          ) : null}

          <AncientButton
            label="Start a New Life"
            variant="primary"
            size="lg"
            icon={<PlusCircle size={18} color="#FFFFFF" />}
            onPress={() => router.push('/new-life')}
          />

          <View style={styles.secondaryRow}>
            <AncientButton
              label="World Lore"
              variant="outline"
              size="md"
              icon={<BookOpen size={16} color={COLORS.ink} />}
              onPress={() => setLoreVisible(true)}
              style={styles.halfBtn}
            />
            <AncientButton
              label="Settings"
              variant="outline"
              size="md"
              icon={<Settings size={16} color={COLORS.ink} />}
              onPress={() => router.push('/settings')}
              style={styles.halfBtn}
            />
          </View>
        </View>

        <Text style={styles.sectionLabel}>SAVED LIVES</Text>

        {savedLives.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>
              No saved lives yet. Tap &ldquo;Start a New Life&rdquo; to begin.
            </Text>
          </View>
        ) : (
          <View style={styles.savedCard}>
            {savedLives.map((life, idx) => (
              <View
                key={life.id}
                style={[
                  styles.lifeRow,
                  idx === savedLives.length - 1 && styles.lastRow,
                ]}
              >
                <Pressable
                  onPress={() => void handleContinue(life.id)}
                  style={styles.lifeMain}
                >
                  <Text style={styles.lifeName}>{life.fullName}</Text>
                  <Text style={styles.lifeMeta}>
                    Age {life.age} · {life.occupation} · {life.settlementName} ·{' '}
                    {formatCurrency(life.wealth)}
                  </Text>
                </Pressable>
                <Pressable
                  onPress={() => handleDelete(life.id, life.fullName)}
                  hitSlop={10}
                  accessibilityLabel={`Delete ${life.fullName}`}
                >
                  <Trash2 size={17} color={COLORS.danger} />
                </Pressable>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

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
              {KINGDOMS.map((k) => (
                <View key={k.id} style={styles.kingdomRow}>
                  <Text style={styles.kingdomTitle}>{k.name}</Text>
                  <Text style={styles.kingdomSub}>
                    {k.rulerTitle} {k.rulerName} · Capital: {k.capital}
                  </Text>
                  <Text style={styles.kingdomDesc}>{k.economySummary}</Text>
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
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: COLORS.headerBg,
    paddingVertical: SPACING.md,
  },
  headerTitle: {
    fontFamily: FONTS.serif,
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.headerGold,
    letterSpacing: 1.2,
  },
  scrollContent: {
    padding: SPACING.lg,
    gap: SPACING.lg,
  },
  hero: {
    alignItems: 'center',
    paddingTop: SPACING.sm,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.ink,
  },
  tagline: {
    textAlign: 'center',
    fontSize: 13,
    lineHeight: 19,
    color: COLORS.inkSecondary,
    marginTop: 4,
  },
  actions: {
    gap: SPACING.sm,
  },
  secondaryRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  halfBtn: {
    flex: 1,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.inkMuted,
    letterSpacing: 0.8,
  },
  emptyBox: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: COLORS.divider,
    padding: SPACING.lg,
  },
  emptyText: {
    textAlign: 'center',
    fontSize: 13,
    color: COLORS.inkMuted,
  },
  savedCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: COLORS.divider,
    overflow: 'hidden',
  },
  lifeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.divider,
    gap: SPACING.sm,
  },
  lastRow: {
    borderBottomWidth: 0,
  },
  lifeMain: {
    flex: 1,
  },
  lifeName: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.blue,
  },
  lifeMeta: {
    fontSize: 12,
    color: COLORS.inkSecondary,
    marginTop: 2,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    maxHeight: '78%',
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: RADII.lg,
    borderTopRightRadius: RADII.lg,
    padding: SPACING.lg,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.divider,
    marginBottom: SPACING.md,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.ink,
  },
  kingdomRow: {
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.divider,
  },
  kingdomTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.ink,
  },
  kingdomSub: {
    fontSize: 12,
    color: COLORS.burgundy,
    marginTop: 2,
  },
  kingdomDesc: {
    fontSize: 12,
    color: COLORS.inkSecondary,
    marginTop: 3,
  },
});
