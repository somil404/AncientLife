import React from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { router } from 'expo-router';
import { ArrowLeft, Trash2 } from 'lucide-react-native';
import { AncientButton } from '@/components/ui/AncientButton';
import { AncientCard } from '@/components/ui/AncientCard';
import { ParchmentBackground } from '@/components/ui/ParchmentBackground';
import { COLORS, FONTS, SPACING } from '@/constants/theme';
import { useGameStore } from '@/store/useGameStore';

export default function SettingsScreen() {
  const settings = useGameStore((s) => s.settings);
  const updateSettings = useGameStore((s) => s.updateSettings);
  const resetAllData = useGameStore((s) => s.resetAllData);

  const handleClearSaves = () => {
    Alert.alert(
      'Erase All Chronicles',
      'This will delete every saved life stored in your local SQLite archive.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Erase All',
          style: 'destructive',
          onPress: () => {
            void resetAllData();
            router.replace('/menu');
          },
        },
      ]
    );
  };

  return (
    <ParchmentBackground edges={['top', 'bottom', 'left', 'right']}>
      <View style={styles.topBar}>
        <Pressable onPress={() => router.back()} style={styles.backBtn} hitSlop={10}>
          <ArrowLeft size={20} color={COLORS.ink} />
          <Text style={styles.backText}>Back</Text>
        </Pressable>
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={styles.spacer} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <AncientCard title="Simulation Preferences" subtitle="Stored locally on device">
          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Auto-Save Progress</Text>
              <Text style={styles.settingDesc}>
                Automatically save to SQLite after aging up or completing actions
              </Text>
            </View>
            <Switch
              value={settings.autoSaveEnabled}
              onValueChange={(val) => void updateSettings({ autoSaveEnabled: val })}
              trackColor={{ false: COLORS.parchmentDeep, true: COLORS.jade }}
              thumbColor={COLORS.parchmentLight}
            />
          </View>

          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Detailed Chronicle</Text>
              <Text style={styles.settingDesc}>
                Include full descriptions for minor seasonal events
              </Text>
            </View>
            <Switch
              value={settings.detailedChronicle}
              onValueChange={(val) => void updateSettings({ detailedChronicle: val })}
              trackColor={{ false: COLORS.parchmentDeep, true: COLORS.jade }}
              thumbColor={COLORS.parchmentLight}
            />
          </View>

          <View style={[styles.settingRow, styles.lastRow]}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Touch Feedback</Text>
              <Text style={styles.settingDesc}>
                Enable tactile vibration cues when advancing years
              </Text>
            </View>
            <Switch
              value={settings.hapticsEnabled}
              onValueChange={(val) => void updateSettings({ hapticsEnabled: val })}
              trackColor={{ false: COLORS.parchmentDeep, true: COLORS.jade }}
              thumbColor={COLORS.parchmentLight}
            />
          </View>
        </AncientCard>

        <AncientCard title="Archive Storage" subtitle="Local SQLite database">
          <AncientButton
            label="Erase All Saved Lives"
            variant="outline"
            icon={<Trash2 size={16} color={COLORS.danger} />}
            onPress={handleClearSaves}
          />
        </AncientCard>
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
  spacer: {
    width: 72,
  },
  content: {
    padding: SPACING.lg,
    gap: SPACING.md,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: SPACING.sm + 2,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.parchmentDark,
  },
  lastRow: {
    borderBottomWidth: 0,
  },
  settingInfo: {
    flex: 1,
    paddingRight: SPACING.md,
  },
  settingLabel: {
    fontFamily: FONTS.serif,
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.ink,
  },
  settingDesc: {
    fontSize: 12,
    color: COLORS.inkMuted,
    marginTop: 2,
  },
});
