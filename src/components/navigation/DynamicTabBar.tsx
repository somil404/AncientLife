import React, { ComponentProps } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Tabs } from 'expo-router';
import {
  Baby,
  BookOpen,
  Briefcase,
  Compass,
  Map,
  User,
  Users,
} from 'lucide-react-native';
import { COLORS, FONTS, RADII, SPACING } from '@/constants/theme';
import { getLifeStage } from '@/game/aging/lifeStage';
import { useGameStore } from '@/store/useGameStore';

type TabBarProps = Parameters<NonNullable<ComponentProps<typeof Tabs>['tabBar']>>[0];

export function DynamicTabBar({
  state,
  emitter,
  navigateToTab,
  insets,
}: TabBarProps) {
  const age = useGameStore((s) => s.character?.age ?? 0);
  const stage = getLifeStage(age);

  const renderIcon = (routeName: string, color: string) => {
    const size = 20;
    switch (routeName) {
      case 'index':
        if (stage.firstTabMode === 'infant') return <Baby size={size} color={color} />;
        if (stage.firstTabMode === 'school') return <BookOpen size={size} color={color} />;
        return <Briefcase size={size} color={color} />;
      case 'activities':
        return <Compass size={size} color={color} />;
      case 'relationships':
        return <Users size={size} color={color} />;
      case 'world':
        return <Map size={size} color={color} />;
      case 'profile':
        return <User size={size} color={color} />;
      default:
        return <Compass size={size} color={color} />;
    }
  };

  const getLabel = (routeName: string): string => {
    switch (routeName) {
      case 'index':
        return stage.firstTabLabel;
      case 'activities':
        return 'Activities';
      case 'relationships':
        return 'Relations';
      case 'world':
        return 'World';
      case 'profile':
        return 'Profile';
      default:
        return routeName;
    }
  };

  return (
    <View
      style={[
        styles.container,
        { paddingBottom: Math.max(insets.bottom, SPACING.sm) },
      ]}
    >
      <View style={styles.topBorder} />
      <View style={styles.row}>
        {state.routes.map((route, index) => {
          const isFocused = state.index === index;
          const color = isFocused ? COLORS.goldBright : COLORS.parchmentDark;

          const onPress = () => {
            const event = emitter.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!isFocused && !event.defaultPrevented) {
              navigateToTab(route.key);
            }
          };

          return (
            <Pressable
              key={route.key}
              onPress={onPress}
              accessibilityRole="tab"
              accessibilityState={{ selected: isFocused }}
              style={[styles.tabItem, isFocused && styles.tabItemActive]}
            >
              {renderIcon(route.name, color)}
              <Text
                numberOfLines={1}
                style={[styles.tabLabel, isFocused && styles.tabLabelActive]}
              >
                {getLabel(route.name)}
              </Text>
              {isFocused ? <View style={styles.activeIndicator} /> : null}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.ink,
    borderTopWidth: 1.5,
    borderTopColor: COLORS.gold,
  },
  topBorder: {
    height: 1,
    backgroundColor: COLORS.bronze,
    opacity: 0.4,
  },
  row: {
    flexDirection: 'row',
    paddingTop: SPACING.xs + 2,
    paddingHorizontal: SPACING.xs,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6,
    borderRadius: RADII.sm,
    position: 'relative',
  },
  tabItemActive: {
    backgroundColor: 'rgba(193, 146, 52, 0.14)',
  },
  tabLabel: {
    fontFamily: FONTS.serif,
    fontSize: 11,
    color: COLORS.parchmentDark,
    marginTop: 3,
    fontWeight: '500',
  },
  tabLabelActive: {
    color: COLORS.goldBright,
    fontWeight: '700',
  },
  activeIndicator: {
    position: 'absolute',
    bottom: 0,
    width: 24,
    height: 2,
    backgroundColor: COLORS.goldBright,
    borderRadius: 1,
  },
});
