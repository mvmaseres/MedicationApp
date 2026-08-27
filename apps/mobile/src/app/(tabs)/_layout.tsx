import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Tabs } from 'expo-router';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Medicación',
          tabBarAccessibilityLabel: 'Abrir Medicación',
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="medication" color={color} size={size} />
          ),
        }}
      />

      <Tabs.Screen
        name="reminders"
        options={{
          title: 'Recordatorios',
          tabBarAccessibilityLabel: 'Abrir Recordatorios',
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="alarm" color={color} size={size} />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: 'Perfil',
          tabBarAccessibilityLabel: 'Abrir Perfil',
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="person" color={color} size={size} />
          ),
        }}
      />
    </Tabs>
  );
}