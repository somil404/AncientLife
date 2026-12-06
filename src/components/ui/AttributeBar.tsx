import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { COLORS, RADII, SPACING } from '@/constants/theme';

interface AttributeBarProps {
  label: string;
  value: number;
  maxValue?: number;
  description?: string;
  icon?: React.ReactNode;
  accentColor?: string;
  compact?: boolean;
  inline?: boolean;
}

function getSemanticBarColor(ratio: number, accentColor?: string): string {
  if (accentColor) return accentColor;
  if (ratio >= 0.65) return COLORS.jade;
  if (ratio >= 0.35) return COLORS.amber;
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
  inline = false,
}: AttributeBarProps) {
  const clamped = Math.max(0, Math.min(maxValue, value));
  const ratio = maxValue > 0 ? clamped / maxValue : 0;
  const progress = useSharedValue(ratio);

  useEffect(() => {
    progress.value = withTiming(ratio, { duration: 300 });
  }, [ratio, progress]);

  const fillStyle = useAnimatedStyle(() => ({
    width: `${Math.round(progress.value * 100)}%`,
  }));

  const barColor = getSemanticBarColor(ratio, accentColor);

  if (inline) {
    return (
      <View style={styles.inlineRow}>
        <Text style={styles.inlineLabel} numberOfLines={1}>
          {label}
        </Text>
        <View style={styles.inlineTrack}>
          <Animated.View
            style={[styles.inlineFill, { backgroundColor: barColor }, fillStyle]}
          />
          <Text style={styles.inlinePct}>{Math.round(clamped)}%</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, compact && styles.compact]}>
      <View style={styles.labelRow}>
        <View style={styles.leftLabel}>
          {icon ? <View style={styles.icon}>{icon}</View> : null}
          <Text style={[styles.label, compact && styles.labelCompact]}>
            {label}
          </Text>
        </View>
        <Text style={styles.valueText}>{Math.round(clamped)}%</Text>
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
  inlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: 6,
  },
  inlineLabel: {
    width: 82,
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.inkSecondary,
    textAlign: 'right',
  },
  inlineTrack: {
    flex: 1,
    height: 18,
    backgroundColor: COLORS.surfaceMuted,
    borderRadius: 3,
    overflow: 'hidden',
    justifyContent: 'center',
    position: 'relative',
  },
  inlineFill: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    borderRadius: 3,
  },
  inlinePct: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.inkLight,
    textAlign: 'right',
    paddingRight: 7,
    textShadowColor: 'rgba(0,0,0,0.35)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 1,
  },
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
  track: {
    height: 10,
    backgroundColor: COLORS.surfaceMuted,
    borderRadius: RADII.xs,
    overflow: 'hidden',
  },
  trackCompact: {
    height: 7,
  },
  fill: {
    height: '100%',
    borderRadius: RADII.xs,
  },
  description: {
    fontSize: 11,
    color: COLORS.inkMuted,
    marginTop: 3,
  },
});
