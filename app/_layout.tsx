import FontAwesome from '@expo/vector-icons/FontAwesome';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import 'react-native-reanimated';

import { useColorScheme } from 'react-native';
import { useImpulseStore } from '../src/stores/impulseStore';
import { useCategoryStore } from '../src/stores/categoryStore';
import { useStatsStore } from '../src/stores/statsStore';
import { colors } from '../src/constants/theme';

export {
  ErrorBoundary,
} from 'expo-router';

export const unstable_settings = {
  initialRouteName: '(tabs)',
};

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
    ...FontAwesome.font,
  });

  const loadImpulses = useImpulseStore((state) => state.loadImpulses);
  const loadCategories = useCategoryStore((state) => state.loadCategories);
  const loadStats = useStatsStore((state) => state.loadStats);
  const impulsesLoaded = useImpulseStore((state) => state.isLoaded);
  const categoriesLoaded = useCategoryStore((state) => state.isLoaded);
  const statsLoaded = useStatsStore((state) => state.isLoaded);

  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    loadImpulses();
    loadCategories();
    loadStats();
  }, []);

  useEffect(() => {
    if (loaded && impulsesLoaded && categoriesLoaded && statsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded, impulsesLoaded, categoriesLoaded, statsLoaded]);

  if (!loaded || !impulsesLoaded || !categoriesLoaded || !statsLoaded) {
    return null;
  }

  return <RootLayoutNav />;
}

function RootLayoutNav() {
  const colorScheme = useColorScheme();
  const { settings } = useStatsStore();

  const isDark =
    settings.darkMode === 'system'
      ? colorScheme === 'dark'
      : settings.darkMode === 'dark';

  const theme = isDark
    ? {
        ...DarkTheme,
        colors: {
          ...DarkTheme.colors,
          primary: colors.primary,
          background: colors.dark.background,
          card: colors.dark.surface,
          text: colors.dark.text,
          border: colors.dark.border,
        },
      }
    : {
        ...DefaultTheme,
        colors: {
          ...DefaultTheme.colors,
          primary: colors.primary,
          background: colors.light.background,
          card: colors.light.surface,
          text: colors.light.text,
          border: colors.light.border,
        },
      };

  return (
    <ThemeProvider value={theme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="add-impulse"
          options={{
            presentation: 'modal',
            title: 'Log Impulse',
          }}
        />
        <Stack.Screen
          name="resolve"
          options={{
            presentation: 'modal',
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="category-edit"
          options={{
            presentation: 'modal',
            title: 'Edit Category',
          }}
        />
      </Stack>
    </ThemeProvider>
  );
}
