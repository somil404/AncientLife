import React, { useEffect } from 'react';
import { Tabs, router } from 'expo-router';
import { DynamicTabBar } from '@/components/navigation/DynamicTabBar';
import { useGameStore } from '@/store/useGameStore';

export default function TabsLayout() {
  const character = useGameStore((s) => s.character);

  useEffect(() => {
    if (!character) {
      router.replace('/menu');
    }
  }, [character]);

  if (!character) {
    return null;
  }

  return (
    <Tabs
      tabBar={(props) => <DynamicTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tabs.Screen name="index" />
      <Tabs.Screen name="activities" />
      <Tabs.Screen name="relationships" />
      <Tabs.Screen name="world" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
}
