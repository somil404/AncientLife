import React from 'react';
import { Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { COLORS, FONTS, RADII, SHADOWS, SPACING } from '@/constants/theme';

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
      scale.set(withTiming(0.97, { duration: 90 }));
    }
  };

  const handlePressOut = () => {
    scale.set(withTiming(1, { duration: 120 }));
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
    borderRadius: RADII.md,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.card,
  },
  primary: {
    backgroundColor: COLORS.burgundy,
    borderColor: COLORS.gold,
  },
  secondary: {
    backgroundColor: COLORS.jade,
    borderColor: COLORS.bronze,
  },
  gold: {
    backgroundColor: COLORS.goldBright,
    borderColor: COLORS.borderDark,
  },
  outline: {
    backgroundColor: COLORS.parchmentLight,
    borderColor: COLORS.bronze,
  },
  ghost: {
    backgroundColor: 'transparent',
    borderColor: 'transparent',
    shadowOpacity: 0,
    elevation: 0,
  },
  size_sm: {
    paddingVertical: SPACING.xs + 2,
    paddingHorizontal: SPACING.md,
  },
  size_md: {
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
  },
  size_lg: {
    paddingVertical: SPACING.lg - 1,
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
    fontFamily: FONTS.serif,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  label_sm: {
    fontSize: 13,
  },
  label_md: {
    fontSize: 15,
  },
  label_lg: {
    fontSize: 17,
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
    color: COLORS.goldSoft,
  },
  darkSubtitle: {
    color: COLORS.inkSecondary,
  },
});
