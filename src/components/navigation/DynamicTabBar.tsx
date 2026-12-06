import React, { ComponentProps } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Tabs } from 'expo-router';
import {
  Baby,
  BookOpen,
  Briefcase,
  Compass,
  Heart,
  Map,
  Plus,
} from 'lucide-react-native';
import { AttributeBar } from '@/components/ui/AttributeBar';
import { COLORS, SPACING } from '@/constants/theme';
import { getLifeStage } from '@/game/aging/lifeStage';
import { useGameStore } from '@/store/useGameStore';

type TabBarProps = Parameters<
  NonNullable<ComponentProps<typeof Tabs>['tabBar']>
>[0];

export function DynamicTabBar({
  state,
  navigateToTab,
  insets,
}: TabBarProps) {
  const character = useGameStore((s) => s.character);
  const advanceYear = useGameStore((s) => s.advanceYear);

  const age = character?.age ?? 0;
  const stage = getLifeStage(age);
  const activeRouteName = state.routes[state.index]?.name ?? 'index';

  const findRoute = (name: string) =>
    state.routes.find((r) => r.name === name);

  const handleDockPress = (routeName: string) => {
    const target =
      activeRouteName === routeName ? findRoute('index') : findRoute(routeName);
    if (target) {
      navigateToTab(target.key);
    }
  };

  const handleAgePress = async () => {
    await advanceYear();
    const journalRoute = findRoute('index');
    if (journalRoute && activeRouteName !== 'index') {
      navigateToTab(journalRoute.key);
    }
  };

  const renderStageIcon = (color: string) => {
    if (stage.firstTabMode === 'infant') return <Baby size={19} color={color} />;
    if (stage.firstTabMode === 'school')
      return <BookOpen size={19} color={color} />;
    return <Briefcase size={19} color={color} />;
  };

  const renderDockBtn = (
    routeName: string,
    label: string,
    iconNode: (color: string) => React.ReactNode
  ) => {
    const focused = activeRouteName === routeName;
    const iconColor = focused ? COLORS.dockActive : '#FFFFFF';
    const circleBg = focused ? COLORS.burgundy : '#2B5B84';

    return (
      <Pressable
        key={routeName}
        onPress={() => handleDockPress(routeName)}
        style={styles.dockSlot}
        accessibilityRole="tab"
        accessibilityState={{ selected: focused }}
      >
        <View style={[styles.circleIcon, { backgroundColor: circleBg }]}>
          {iconNode(iconColor)}
        </View>
        <Text
          numberOfLines={1}
          style={[styles.dockLabel, focused && styles.dockLabelActive]}
        >
          {label}
        </Text>
      </Pressable>
    );
  };

  return (
    <View
      style={[
        styles.wrapper,
        { paddingBottom: Math.max(insets.bottom, SPACING.sm) },
      ]}
    >
      {/* Navy Action Dock with Raised Center +Age */}
      <View style={styles.dockBar}>
        {renderDockBtn('stage', stage.firstTabLabel, renderStageIcon)}
        {renderDockBtn('world', 'World', (c) => <Map size={19} color={c} />)}

        {/* Center Hero +Age Button */}
        <View style={styles.centerSlot}>
          <Pressable
            onPress={() => void handleAgePress()}
            style={({ pressed }) => [
              styles.ageCircle,
              pressed && styles.ageCirclePressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel="Advance one year"
          >
            <Plus size={26} color="#FFFFFF" strokeWidth={2.6} />
            <Text style={styles.ageLabel}>Age</Text>
          </Pressable>
        </View>

        {renderDockBtn('relationships', 'Relations', (c) => (
          <Heart size={19} color={c} />
        ))}
        {renderDockBtn('activities', 'Activities', (c) => (
          <Compass size={19} color={c} />
        ))}
      </View>

      {/* 4 Clean Core Stat Bars */}
      {character ? (
        <Pressable
          onPress={() => {
            const profileRoute = findRoute('profile');
            if (profileRoute) navigateToTab(profileRoute.key);
          }}
          style={styles.statsPanel}
        >
          <AttributeBar
            label="Happiness"
            value={character.attributes.happiness}
            inline
          />
          <AttributeBar
            label="Health"
            value={character.attributes.health}
            inline
          />
          <AttributeBar
            label="Intellect"
            value={character.attributes.intelligence}
            inline
          />
          <AttributeBar
            label="Strength"
            value={character.attributes.strength}
            inline
          />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.divider,
  },
  dockBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.dockBg,
    paddingHorizontal: SPACING.xs,
    paddingVertical: SPACING.sm,
    borderTopWidth: 2,
    borderTopColor: COLORS.gold,
  },
  dockSlot: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  circleIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.28)',
  },
  dockLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.dockText,
  },
  dockLabelActive: {
    color: COLORS.dockActive,
    fontWeight: '700',
  },
  centerSlot: {
    width: 82,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ageCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: COLORS.jade,
    borderWidth: 3,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -22,
    marginBottom: -8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 5,
    elevation: 6,
  },
  ageCirclePressed: {
    transform: [{ scale: 0.94 }],
    backgroundColor: COLORS.jadeDark,
  },
  ageLabel: {
    fontSize: 12,
    fontWeight: '800',
    color: '#FFFFFF',
    marginTop: -2,
  },
  statsPanel: {
    backgroundColor: COLORS.surface,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.xs,
  },
});
