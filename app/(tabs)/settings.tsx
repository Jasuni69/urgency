import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Switch,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../src/hooks/useTheme';
import { useStatsStore } from '../../src/stores/statsStore';
import { useCategoryStore } from '../../src/stores/categoryStore';
import { useImpulseStore } from '../../src/stores/impulseStore';
import { spacing, typography, colors, borderRadius } from '../../src/constants/theme';
import { Card } from '../../src/components/ui';

export default function SettingsScreen() {
  const { colors: themeColors } = useTheme();
  const { settings, updateSettings, resetStats } = useStatsStore();
  const { resetToDefaults } = useCategoryStore();

  const handleToggleNotifications = (value: boolean) => {
    updateSettings({ notificationsEnabled: value });
  };

  const handleDarkModeChange = () => {
    const modes: Array<'system' | 'light' | 'dark'> = ['system', 'light', 'dark'];
    const currentIndex = modes.indexOf(settings.darkMode);
    const nextIndex = (currentIndex + 1) % modes.length;
    updateSettings({ darkMode: modes[nextIndex] });
  };

  const handleAutoExpireChange = () => {
    const behaviors: Array<'prompt' | 'resist' | 'indulge'> = [
      'prompt',
      'resist',
      'indulge',
    ];
    const currentIndex = behaviors.indexOf(settings.autoExpireBehavior);
    const nextIndex = (currentIndex + 1) % behaviors.length;
    updateSettings({ autoExpireBehavior: behaviors[nextIndex] });
  };

  const handleResetStats = () => {
    Alert.alert(
      'Reset Stats',
      'Are you sure you want to reset all your stats? This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => resetStats(),
        },
      ]
    );
  };

  const handleResetCategories = () => {
    Alert.alert(
      'Reset Categories',
      'Are you sure you want to reset all categories to defaults? Custom categories will be deleted.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => resetToDefaults(),
        },
      ]
    );
  };

  const darkModeLabel = {
    system: 'System',
    light: 'Light',
    dark: 'Dark',
  };

  const autoExpireLabel = {
    prompt: 'Ask Me',
    resist: 'Auto-Resist',
    indulge: 'Auto-Indulge',
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: themeColors.background }]}
      contentContainerStyle={styles.content}
    >
      <Text style={[styles.sectionTitle, { color: themeColors.textSecondary }]}>
        Preferences
      </Text>

      <Card variant="outlined" padding="none">
        <View style={styles.settingRow}>
          <View style={styles.settingInfo}>
            <Ionicons
              name="notifications-outline"
              size={22}
              color={themeColors.text}
              style={styles.settingIcon}
            />
            <View>
              <Text style={[styles.settingLabel, { color: themeColors.text }]}>
                Notifications
              </Text>
              <Text
                style={[styles.settingHint, { color: themeColors.textSecondary }]}
              >
                Timer alerts and milestones
              </Text>
            </View>
          </View>
          <Switch
            value={settings.notificationsEnabled}
            onValueChange={handleToggleNotifications}
            trackColor={{ false: themeColors.border, true: colors.primary + '80' }}
            thumbColor={
              settings.notificationsEnabled ? colors.primary : themeColors.textTertiary
            }
          />
        </View>

        <View style={[styles.divider, { backgroundColor: themeColors.border }]} />

        <TouchableOpacity
          style={styles.settingRow}
          onPress={handleDarkModeChange}
          activeOpacity={0.7}
        >
          <View style={styles.settingInfo}>
            <Ionicons
              name="moon-outline"
              size={22}
              color={themeColors.text}
              style={styles.settingIcon}
            />
            <View>
              <Text style={[styles.settingLabel, { color: themeColors.text }]}>
                Dark Mode
              </Text>
              <Text
                style={[styles.settingHint, { color: themeColors.textSecondary }]}
              >
                {darkModeLabel[settings.darkMode]}
              </Text>
            </View>
          </View>
          <Ionicons
            name="chevron-forward"
            size={20}
            color={themeColors.textTertiary}
          />
        </TouchableOpacity>

        <View style={[styles.divider, { backgroundColor: themeColors.border }]} />

        <TouchableOpacity
          style={styles.settingRow}
          onPress={handleAutoExpireChange}
          activeOpacity={0.7}
        >
          <View style={styles.settingInfo}>
            <Ionicons
              name="timer-outline"
              size={22}
              color={themeColors.text}
              style={styles.settingIcon}
            />
            <View>
              <Text style={[styles.settingLabel, { color: themeColors.text }]}>
                On Timer Expire
              </Text>
              <Text
                style={[styles.settingHint, { color: themeColors.textSecondary }]}
              >
                {autoExpireLabel[settings.autoExpireBehavior]}
              </Text>
            </View>
          </View>
          <Ionicons
            name="chevron-forward"
            size={20}
            color={themeColors.textTertiary}
          />
        </TouchableOpacity>
      </Card>

      <Text style={[styles.sectionTitle, { color: themeColors.textSecondary }]}>
        Data
      </Text>

      <Card variant="outlined" padding="none">
        <TouchableOpacity
          style={styles.settingRow}
          onPress={handleResetStats}
          activeOpacity={0.7}
        >
          <View style={styles.settingInfo}>
            <Ionicons
              name="refresh-outline"
              size={22}
              color={colors.danger}
              style={styles.settingIcon}
            />
            <View>
              <Text style={[styles.settingLabel, { color: colors.danger }]}>
                Reset Stats
              </Text>
              <Text
                style={[styles.settingHint, { color: themeColors.textSecondary }]}
              >
                Clear all XP, streaks, and stats
              </Text>
            </View>
          </View>
        </TouchableOpacity>

        <View style={[styles.divider, { backgroundColor: themeColors.border }]} />

        <TouchableOpacity
          style={styles.settingRow}
          onPress={handleResetCategories}
          activeOpacity={0.7}
        >
          <View style={styles.settingInfo}>
            <Ionicons
              name="grid-outline"
              size={22}
              color={colors.danger}
              style={styles.settingIcon}
            />
            <View>
              <Text style={[styles.settingLabel, { color: colors.danger }]}>
                Reset Categories
              </Text>
              <Text
                style={[styles.settingHint, { color: themeColors.textSecondary }]}
              >
                Restore default categories
              </Text>
            </View>
          </View>
        </TouchableOpacity>
      </Card>

      <Text style={[styles.sectionTitle, { color: themeColors.textSecondary }]}>
        About
      </Text>

      <Card variant="outlined" padding="md">
        <Text style={[styles.aboutText, { color: themeColors.text }]}>
          Impulse Control App
        </Text>
        <Text style={[styles.versionText, { color: themeColors.textSecondary }]}>
          Version 1.0.0
        </Text>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: spacing.md,
    paddingBottom: spacing.xxl,
  },
  sectionTitle: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.medium,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: spacing.md,
    marginTop: spacing.md,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    marginRight: spacing.md,
  },
  settingLabel: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.medium,
  },
  settingHint: {
    fontSize: typography.size.sm,
    marginTop: 2,
  },
  divider: {
    height: 1,
    marginLeft: spacing.md + 22 + spacing.md,
  },
  aboutText: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.semibold,
    textAlign: 'center',
  },
  versionText: {
    fontSize: typography.size.sm,
    textAlign: 'center',
    marginTop: spacing.xs,
  },
});
