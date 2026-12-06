import React, { useEffect } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Tabs, router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Compass, Info, Menu, User } from 'lucide-react-native';
import { DynamicTabBar } from '@/components/navigation/DynamicTabBar';
import { CurrencyDisplay } from '@/components/ui/CurrencyDisplay';
import { COLORS, FONTS, SPACING } from '@/constants/theme';
import { getKingdomById } from '@/data/world';
import { getLifeStage } from '@/game/aging/lifeStage';
import { useGameStore } from '@/store/useGameStore';

export default function TabsLayout() {
  const character = useGameStore((s) => s.character);

  useEffect(() => {
    if (!character) {
      router.replace('/menu');
    }
  }, [character]);

  if (!character) {
    return null;
  }

  const stage = getLifeStage(character.age);
  const kingdom = getKingdomById(character.kingdomId);

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.shell}>
      {/* Top Crimson Game Header */}
      <View style={styles.topHeader}>
        <Pressable
          onPress={() => router.push('/menu')}
          hitSlop={10}
          style={styles.headerIconBtn}
          accessibilityLabel="Open menu"
        >
          <Menu size={22} color={COLORS.headerText} />
        </Pressable>

        <View style={styles.brandRow}>
          <Compass size={18} color={COLORS.headerGold} />
          <Text style={styles.brandTitle}>ANCIENT LIFE</Text>
        </View>

        <Pressable
          onPress={() => router.navigate('/(tabs)/profile')}
          hitSlop={10}
          style={styles.headerIconBtn}
          accessibilityLabel="Character profile"
        >
          <User size={21} color={COLORS.headerText} />
        </Pressable>
      </View>

      {/* Clean Character Identity Strip */}
      <Pressable
        onPress={() => router.navigate('/(tabs)/profile')}
        style={styles.identityStrip}
      >
        <View style={styles.identityLeft}>
          <View style={styles.crestCircle}>
            <Text style={styles.crestInitial}>
              {character.givenName.charAt(0).toUpperCase()}
            </Text>
          </View>
          <View style={styles.identityText}>
            <View style={styles.nameRow}>
              <Text style={styles.charName} numberOfLines={1}>
                {character.givenName} {character.familyName}
              </Text>
              <Info size={14} color={COLORS.blue} />
            </View>
            <Text style={styles.charMeta} numberOfLines={1}>
              Age {character.age} · {character.occupation} · {character.settlementName}
            </Text>
            <Text style={styles.charStage} numberOfLines={1}>
              {stage.label} · {kingdom.name}
            </Text>
          </View>
        </View>

        <CurrencyDisplay coppers={character.attributes.wealth} />
      </Pressable>

      {/* Main Content Tabs */}
      <View style={styles.body}>
        <Tabs
          tabBar={(props) => <DynamicTabBar {...props} />}
          screenOptions={{ headerShown: false }}
        >
          <Tabs.Screen name="index" />
          <Tabs.Screen name="stage" />
          <Tabs.Screen name="world" />
          <Tabs.Screen name="relationships" />
          <Tabs.Screen name="activities" />
          <Tabs.Screen name="profile" />
        </Tabs>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  shell: {
    flex: 1,
    backgroundColor: COLORS.headerBg,
  },
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.headerBg,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm + 2,
  },
  headerIconBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  brandTitle: {
    fontFamily: FONTS.serif,
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.headerGold,
    letterSpacing: 1.2,
  },
  identityStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.surface,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm + 2,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.divider,
    gap: SPACING.sm,
  },
  identityLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  crestCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.burgundy,
    borderWidth: 2,
    borderColor: COLORS.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  crestInitial: {
    fontFamily: FONTS.serif,
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.headerGold,
  },
  identityText: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  charName: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.blue,
  },
  charMeta: {
    fontSize: 12,
    color: COLORS.inkSecondary,
    marginTop: 1,
  },
  charStage: {
    fontSize: 11,
    color: COLORS.inkMuted,
  },
  body: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
});
