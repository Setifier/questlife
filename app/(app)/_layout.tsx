import { Tabs } from 'expo-router';
import { Colors } from '../../src/constants/theme';

export default function AppLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: Colors.backgroundCard,
          borderTopColor: Colors.border,
        },
        tabBarActiveTintColor: Colors.gold,
        tabBarInactiveTintColor: Colors.grey500,
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Accueil' }} />
      <Tabs.Screen name="quests" options={{ title: 'Quêtes' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profil' }} />
    </Tabs>
  );
}
