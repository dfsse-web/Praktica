import { useEffect } from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import MainTabNavigator from './src/navigation/MainTabNavigator';
import CreatePlaylistScreen from './src/screens/CreatePlaylistScreen';
import LoginScreen from './src/screens/LoginScreen';
import { useMusicStore } from './src/store/useMusicStore';
import { colors } from './src/constants/colors';

const Root = createNativeStackNavigator();
const theme = { ...DefaultTheme, colors: { ...DefaultTheme.colors, background: colors.BACKGROUND, primary: colors.PRIMARY } };

export default function App() {
  useEffect(() => { useMusicStore.getState().load(); }, []);

  return (
    <SafeAreaProvider>
      <NavigationContainer theme={theme}>
        <Root.Navigator screenOptions={{ headerShown: false }}>
          <Root.Screen name="Tabs" component={MainTabNavigator} />
          <Root.Screen name="CreatePlaylist" component={CreatePlaylistScreen}
            options={{ presentation: 'transparentModal', animation: 'none' }} />
          <Root.Screen name="Login" component={LoginScreen} />
        </Root.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
