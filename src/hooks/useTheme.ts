import { useColorScheme } from 'react-native';
import { colors } from '../constants/theme';
import { useStatsStore } from '../stores/statsStore';

export function useTheme() {
  const systemColorScheme = useColorScheme();
  const { settings } = useStatsStore();

  const isDark =
    settings.darkMode === 'system'
      ? systemColorScheme === 'dark'
      : settings.darkMode === 'dark';

  const theme = isDark ? colors.dark : colors.light;

  return {
    isDark,
    colors: {
      ...theme,
      primary: colors.primary,
      primaryLight: colors.primaryLight,
      primaryDark: colors.primaryDark,
      success: colors.success,
      successLight: colors.successLight,
      warning: colors.warning,
      warningLight: colors.warningLight,
      danger: colors.danger,
      dangerLight: colors.dangerLight,
      category: colors.category,
    },
  };
}
