import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import { COLORS, RADII, SHADOWS, SPACING } from '@/constants/theme';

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
  return (
    <View
      style={[
        styles.card,
        variant === 'elevated' && styles.elevated,
        variant === 'inset' && styles.inset,
        variant === 'imperial' && styles.imperial,
        style,
      ]}
    >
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
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: COLORS.divider,
    padding: SPACING.md + 2,
    ...SHADOWS.card,
  },
  elevated: {
    ...SHADOWS.elevated,
  },
  inset: {
    backgroundColor: COLORS.surfaceMuted,
    shadowOpacity: 0,
    elevation: 0,
  },
  imperial: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.gold,
    borderWidth: 1.5,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.sm,
    paddingBottom: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.divider,
  },
  headerText: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.ink,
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
