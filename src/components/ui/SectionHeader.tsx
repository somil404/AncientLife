import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS, FONTS, SPACING } from '@/constants/theme';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
}

export function SectionHeader({ title, subtitle }: SectionHeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <View style={styles.line} />
        <Text style={styles.diamond}>◆</Text>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.diamond}>◆</Text>
        <View style={styles.line} />
      </View>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: SPACING.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.bronze,
    opacity: 0.65,
  },
  diamond: {
    fontSize: 9,
    color: COLORS.gold,
    marginHorizontal: 6,
  },
  title: {
    fontFamily: FONTS.serif,
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.ink,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  subtitle: {
    textAlign: 'center',
    fontSize: 12,
    color: COLORS.inkMuted,
    marginTop: 2,
  },
});
