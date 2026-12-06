import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import { COLORS, FONTS, RADII, SHADOWS, SPACING } from '@/constants/theme';

interface AncientCardProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  rightSlot?: React.ReactNode;
  variant?: 'default' | 'elevated' | 'inset' | 'imperial';
  style?: ViewStyle;
}

export function AncientCard({
  children,
  title,
  subtitle,
  rightSlot,
  variant = 'default',
  style,
}: AncientCardProps) {
  const containerStyle = [
    styles.card,
    variant === 'elevated' && styles.elevated,
    variant === 'inset' && styles.inset,
    variant === 'imperial' && styles.imperial,
    style,
  ];

  return (
    <View style={containerStyle}>
      <View style={[styles.innerBorder, variant === 'imperial' && styles.imperialInnerBorder]}>
        {(title || subtitle || rightSlot) && (
          <View style={styles.header}>
            <View style={styles.headerText}>
              {title ? <Text style={styles.title}>{title}</Text> : null}
              {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
            </View>
            {rightSlot ? <View style={styles.rightSlot}>{rightSlot}</View> : null}
          </View>
        )}
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.parchmentLight,
    borderRadius: RADII.md,
    borderWidth: 1.5,
    borderColor: COLORS.bronze,
    padding: 3,
    ...SHADOWS.card,
  },
  elevated: {
    ...SHADOWS.elevated,
    borderColor: COLORS.gold,
  },
  inset: {
    backgroundColor: COLORS.parchmentDark,
    borderColor: COLORS.bronzeLight,
    shadowOpacity: 0,
    elevation: 0,
  },
  imperial: {
    backgroundColor: COLORS.parchmentLight,
    borderColor: COLORS.burgundy,
    ...SHADOWS.elevated,
  },
  innerBorder: {
    borderWidth: 1,
    borderColor: COLORS.bronzeLight,
    borderRadius: RADII.sm,
    padding: SPACING.md,
  },
  imperialInnerBorder: {
    borderColor: COLORS.gold,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.sm,
    paddingBottom: SPACING.xs + 2,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.bronzeLight,
  },
  headerText: {
    flex: 1,
  },
  title: {
    fontFamily: FONTS.serif,
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.ink,
    letterSpacing: 0.3,
  },
  subtitle: {
    fontSize: 12,
    color: COLORS.inkMuted,
    marginTop: 2,
  },
  rightSlot: {
    marginLeft: SPACING.sm,
  },
});
