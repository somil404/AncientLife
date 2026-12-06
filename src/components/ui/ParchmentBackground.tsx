import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { SafeAreaView, Edge } from 'react-native-safe-area-context';
import { COLORS } from '@/constants/theme';

interface ParchmentBackgroundProps {
  children: React.ReactNode;
  edges?: Edge[];
  style?: ViewStyle;
  showFrame?: boolean;
}

export function ParchmentBackground({
  children,
  edges = ['top', 'left', 'right'],
  style,
  showFrame = true,
}: ParchmentBackgroundProps) {
  return (
    <SafeAreaView edges={edges} style={[styles.safeArea, style]}>
      {showFrame ? (
        <View style={styles.outerFrame}>
          <View style={styles.topTrim} />
          <View style={styles.content}>{children}</View>
        </View>
      ) : (
        <View style={styles.content}>{children}</View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.parchment,
  },
  outerFrame: {
    flex: 1,
    backgroundColor: COLORS.parchment,
  },
  topTrim: {
    height: 3,
    backgroundColor: COLORS.bronze,
    opacity: 0.55,
  },
  content: {
    flex: 1,
  },
});
