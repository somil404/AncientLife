import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Coins } from 'lucide-react-native';
import { COLORS, RADII, SPACING } from '@/constants/theme';
import { splitCurrency } from '@/utils/currency';

interface CurrencyDisplayProps {
  coppers: number;
  compact?: boolean;
}

export function CurrencyDisplay({ coppers, compact = false }: CurrencyDisplayProps) {
  const { sovereigns, silvers, remainderCoppers } = splitCurrency(coppers);

  return (
    <View style={[styles.container, compact && styles.compact]}>
      <Coins size={compact ? 14 : 16} color={COLORS.gold} />
      <Text style={[styles.text, compact && styles.textCompact]}>
        {sovereigns > 0 ? `${sovereigns}g ` : ''}
        {silvers > 0 || sovereigns > 0 ? `${silvers}s ` : ''}
        {remainderCoppers}c
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.goldSoft,
    borderWidth: 1,
    borderColor: COLORS.gold,
    borderRadius: RADII.pill,
    paddingHorizontal: SPACING.md,
    paddingVertical: 5,
    gap: 5,
  },
  compact: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
  },
  text: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.ink,
  },
  textCompact: {
    fontSize: 12,
  },
});
