import { Tabs } from 'expo-router';
import { View } from 'react-native';
import { LayoutDashboard, BookText, ShoppingCart, Settings } from 'lucide-react-native';

const TAB_ICON_SIZE = 24;
const TAB_ICON_COLOR_FOCUSED = '#6A3B06';
const TAB_ICON_COLOR_DEFAULT = '#856A4B';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: TAB_ICON_COLOR_FOCUSED,
        tabBarInactiveTintColor: TAB_ICON_COLOR_DEFAULT,
        tabBarStyle: {
          backgroundColor: '#FFF8E1',
          borderTopWidth: 1,
          borderTopColor: '#EFE5D5',
          height: 60,
          paddingBottom: 5,
        },
        tabBarLabelStyle: {
          fontFamily: 'inter-medium',
          fontSize: 11,
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Dashboard',
          tabBarIcon: ({ color, focused }) => (
            <LayoutDashboard size={TAB_ICON_SIZE} color={color} strokeWidth={focused ? 2.5 : 2} />
          ),
        }}
      />
      <Tabs.Screen
        name="reports"
        options={{
          title: 'Reports',
          tabBarIcon: ({ color, focused }) => (
            <BookText size={TAB_ICON_SIZE} color={color} strokeWidth={focused ? 2.5 : 2} />
          ),
        }}
      />
      <Tabs.Screen
        name="purchases"
        options={{
          title: 'Purchases',
          tabBarIcon: ({ color, focused }) => (
            <ShoppingCart size={TAB_ICON_SIZE} color={color} strokeWidth={focused ? 2.5 : 2} />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarIcon: ({ color, focused }) => (
            <Settings size={TAB_ICON_SIZE} color={color} strokeWidth={focused ? 2.5 : 2} />
          ),
        }}
      />
    </Tabs>
  );
}
