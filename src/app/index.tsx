import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { Compass } from 'lucide-react-native';
import { ParchmentBackground } from '@/components/ui/ParchmentBackground';
import { COLORS, FONTS, SPACING } from '@/constants/theme';
import { useGameStore } from '@/store/useGameStore';

export default function SplashScreen() {
  const initialized = useGameStore((s) => s.initialized);
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.92);

  useEffect(() => {
    opacity.value = withTiming(1, { duration: 600 });
    scale.value = withTiming(1, { duration: 650 });
  }, [opacity, scale]);

  useEffect(() => {
    if (!initialized) return;
    const timer = setTimeout(() => {
      router.replace('/menu');
    }, 950);
    return () => clearTimeout(timer);
  }, [initialized]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  return (
    <ParchmentBackground edges={['top', 'bottom', 'left', 'right']}>
      <View style={styles.container}>
        <Animated.View style={[styles.emblemWrap, animatedStyle]}>
          <View style={styles.sealOuter}>
            <View style={styles.sealInner}>
              <Compass size={44} color={COLORS.goldBright} strokeWidth={1.6} />
            </View>
          </View>

          <Text style={styles.kicker}>CHRONICLES OF</Text>
          <Text style={styles.title}>AETHORIA</Text>
          <View style={styles.divider} />
          <Text style={styles.subtitle}>Ancient Life Simulation</Text>
        </Animated.View>

        <Text style={styles.loadingText}>Unrolling the ancestral scrolls...</Text>
      </View>
    </ParchmentBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.xl,
  },
  emblemWrap: {
    alignItems: 'center',
  },
  sealOuter: {
    width: 108,
    height: 108,
    borderRadius: 54,
    backgroundColor: COLORS.burgundy,
    borderWidth: 3,
    borderColor: COLORS.gold,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.xl,
  },
  sealInner: {
    width: 88,
    height: 88,
    borderRadius: 44,
    borderWidth: 1,
    borderColor: COLORS.goldSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  kicker: {
    fontSize: 12,
    letterSpacing: 4,
    color: COLORS.inkSecondary,
    fontWeight: '600',
    marginBottom: 4,
  },
  title: {
    fontFamily: FONTS.serif,
    fontSize: 38,
    fontWeight: '700',
    color: COLORS.ink,
    letterSpacing: 3,
  },
  divider: {
    width: 90,
    height: 2,
    backgroundColor: COLORS.gold,
    marginVertical: SPACING.md,
  },
  subtitle: {
    fontFamily: FONTS.serif,
    fontSize: 15,
    color: COLORS.inkSecondary,
    fontStyle: 'italic',
  },
  loadingText: {
    position: 'absolute',
    bottom: 48,
    fontSize: 12,
    color: COLORS.inkMuted,
    letterSpacing: 0.5,
  },
});
