import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { Edge, SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '@/constants/theme';

interface ParchmentBackgroundProps {
  children: React.ReactNode;
  edges?: Edge[];
  style?: ViewStyle;
}

export function ParchmentBackground({
  children,
  edges = ['top', 'left', 'right'],
  style,
}: ParchmentBackgroundProps) {
  return (
    <SafeAreaView edges={edges} style={[styles.safeArea, style]}>
      <View style={styles.content}>{children}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  content: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
});
