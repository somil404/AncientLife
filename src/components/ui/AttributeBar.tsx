import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { COLORS, FONTS, RADII, SPACING } from '@/constants/theme';

interface AttributeBarProps {
  label: string;
  value: number;
  maxValue?: number;
  description?: string;
  icon?: React.ReactNode;
  accentColor?: string;
  compact?: boolean;
}

function getSemanticBarColor(ratio: number, accentColor?: string): string {
  if (accentColor) return accentColor;
  if (ratio >= 0.7) return COLORS.jade;
  if (ratio >= 0.4) return COLORS.gold;
  return COLORS.danger;
}

export function AttributeBar({
  label,
  value,
  maxValue = 100,
  description,
  icon,
  accentColor,
  compact = false,
}: AttributeBarProps) {
  const clamped = Math.max(0, Math.min(maxValue, value));
  const ratio = maxValue > 0 ? clamped / maxValue : 0;
  const progress = useSharedValue(ratio);

  useEffect(() => {
    progress.value = withTiming(ratio, { duration: 350 });
  }, [ratio, progress]);

  const fillStyle = useAnimatedStyle(() => ({
    width: `${Math.round(progress.value * 100)}%`,
  }));

  const barColor = getSemanticBarColor(ratio, accentColor);

  return (
    <View style={[styles.container, compact && styles.compact]}>
      <View style={styles.labelRow}>
        <View style={styles.leftLabel}>
          {icon ? <View style={styles.icon}>{icon}</View> : null}
          <Text style={[styles.label, compact && styles.labelCompact]}>{label}</Text>
        </View>
        <Text style={styles.valueText}>
          {Math.round(clamped)}
          <Text style={styles.maxText}>/{maxValue}</Text>
        </Text>
      </View>

      <View style={[styles.track, compact && styles.trackCompact]}>
        <Animated.View
          style={[styles.fill, { backgroundColor: barColor }, fillStyle]}
        />
      </View>

      {description && !compact ? (
        <Text style={styles.description}>{description}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: SPACING.md,
  },
  compact: {
    marginBottom: SPACING.sm,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  leftLabel: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    marginRight: 6,
  },
  label: {
    fontFamily: FONTS.serif,
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.ink,
  },
  labelCompact: {
    fontSize: 13,
  },
  valueText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.ink,
  },
  maxText: {
    fontSize: 11,
    fontWeight: '400',
    color: COLORS.inkMuted,
  },
  track: {
    height: 10,
    backgroundColor: COLORS.parchmentDark,
    borderRadius: RADII.pill,
    borderWidth: 1,
    borderColor: COLORS.bronzeLight,
    overflow: 'hidden',
  },
  trackCompact: {
    height: 7,
  },
  fill: {
    height: '100%',
    borderRadius: RADII.pill,
  },
  description: {
    fontSize: 11,
    color: COLORS.inkMuted,
    marginTop: 3,
  },
});
