// src/navigation/MainTabNavigator.jsx
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from '../screens/HomeScreen';
import SearchScreen from '../screens/SearchScreen';
import LibraryScreen from '../screens/LibraryScreen';
import PlaylistScreen from '../screens/PlaylistScreen';
import { colors } from '../constants/colors';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const makeStack = (name, component) => () => (
  <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
    <Stack.Screen name={name} component={component} />
    <Stack.Screen name="Playlist" component={PlaylistScreen} />
  </Stack.Navigator>
);

const tabs = [
  { name: 'HomeTab', label: 'Главная', icon: 'home-outline', component: makeStack('Home', HomeScreen) },
  { name: 'SearchTab', label: 'Поиск', icon: 'search-outline', component: makeStack('Search', SearchScreen) },
  { name: 'LibraryTab', label: 'Медиатека', icon: 'library-outline', component: makeStack('Library', LibraryScreen) },
];

export default function MainTabNavigator() {
  const { bottom } = useSafeAreaInsets();
  return (
    <Tab.Navigator screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: colors.PRIMARY,
      tabBarInactiveTintColor: colors.TEXT_MUTED,
      tabBarStyle: { height: 64 + bottom, borderTopColor: colors.BORDER },
    }}>
      {tabs.map((t) => (
        <Tab.Screen key={t.name} name={t.name} component={t.component}
          options={{ tabBarLabel: t.label, tabBarIcon: ({ color, size }) => <Ionicons name={t.icon} color={color} size={size} /> }} />
      ))}
    </Tab.Navigator>
  );
}