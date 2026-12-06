import React from 'react';
import { Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { COLORS, RADII, SPACING } from '@/constants/theme';

interface AncientButtonProps {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'gold' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  icon?: React.ReactNode;
  subtitle?: string;
  style?: ViewStyle;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function AncientButton({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  icon,
  subtitle,
  style,
}: AncientButtonProps) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    if (!disabled) {
      scale.set(withTiming(0.97, { duration: 80 }));
    }
  };

  const handlePressOut = () => {
    scale.set(withTiming(1, { duration: 110 }));
  };

  const isLightText = variant === 'primary' || variant === 'secondary';

  return (
    <AnimatedPressable
      onPress={disabled ? undefined : onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      style={[
        styles.base,
        styles[variant],
        styles[`size_${size}`],
        disabled && styles.disabled,
        animatedStyle,
        style,
      ]}
    >
      <View style={styles.row}>
        {icon ? <View style={styles.iconWrap}>{icon}</View> : null}
        <View style={styles.textWrap}>
          <Text
            style={[
              styles.label,
              styles[`label_${size}`],
              isLightText ? styles.lightText : styles.darkText,
              variant === 'ghost' && styles.ghostText,
              disabled && styles.disabledText,
            ]}
          >
            {label}
          </Text>
          {subtitle ? (
            <Text
              style={[
                styles.subtitle,
                isLightText ? styles.lightSubtitle : styles.darkSubtitle,
              ]}
            >
              {subtitle}
            </Text>
          ) : null}
        </View>
      </View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: RADII.sm,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: {
    backgroundColor: COLORS.burgundy,
    borderColor: COLORS.burgundy,
  },
  secondary: {
    backgroundColor: COLORS.jade,
    borderColor: COLORS.jade,
  },
  gold: {
    backgroundColor: COLORS.goldBright,
    borderColor: COLORS.gold,
  },
  outline: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.divider,
  },
  ghost: {
    backgroundColor: 'transparent',
    borderColor: 'transparent',
  },
  size_sm: {
    paddingVertical: SPACING.xs + 3,
    paddingHorizontal: SPACING.md,
  },
  size_md: {
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
  },
  size_lg: {
    paddingVertical: SPACING.md + 3,
    paddingHorizontal: SPACING.xl,
  },
  disabled: {
    opacity: 0.45,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrap: {
    marginRight: SPACING.sm,
  },
  textWrap: {
    alignItems: 'center',
  },
  label: {
    fontWeight: '700',
  },
  label_sm: {
    fontSize: 13,
  },
  label_md: {
    fontSize: 15,
  },
  label_lg: {
    fontSize: 16,
  },
  lightText: {
    color: COLORS.inkLight,
  },
  darkText: {
    color: COLORS.ink,
  },
  ghostText: {
    color: COLORS.burgundy,
  },
  disabledText: {
    color: COLORS.inkMuted,
  },
  subtitle: {
    fontSize: 11,
    marginTop: 2,
  },
  lightSubtitle: {
    color: 'rgba(255,255,255,0.82)',
  },
  darkSubtitle: {
    color: COLORS.inkSecondary,
  },
});
