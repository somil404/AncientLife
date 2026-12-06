import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS } from '@/constants/theme';
import { formatCurrency } from '@/utils/currency';

interface CurrencyDisplayProps {
  coppers: number;
  label?: string;
  compact?: boolean;
}

export function CurrencyDisplay({
  coppers,
  label = 'Purse Balance',
  compact = false,
}: CurrencyDisplayProps) {
  return (
    <View style={styles.container}>
      <Text style={[styles.amount, compact && styles.amountCompact]}>
        {formatCurrency(coppers)}
      </Text>
      {!compact ? <Text style={styles.label}>{label}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'flex-end',
  },
  amount: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.jade,
  },
  amountCompact: {
    fontSize: 14,
  },
  label: {
    fontSize: 11,
    color: COLORS.inkMuted,
  },
});
