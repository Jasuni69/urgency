import { useEffect, useRef, useCallback } from 'react';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { useStatsStore } from '../stores/statsStore';

// Configure notification behavior
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

interface ScheduleNotificationParams {
  title: string;
  body: string;
  triggerAt: number;
  identifier?: string;
  data?: Record<string, unknown>;
}

export function useNotifications() {
  const notificationListener = useRef<Notifications.EventSubscription | null>(null);
  const responseListener = useRef<Notifications.EventSubscription | null>(null);
  const { settings } = useStatsStore();

  useEffect(() => {
    // Request permissions on mount
    requestPermissionsAsync();

    // Listen for incoming notifications
    notificationListener.current = Notifications.addNotificationReceivedListener(
      (notification) => {
        console.log('Notification received:', notification);
      }
    );

    // Listen for user interaction with notifications
    responseListener.current = Notifications.addNotificationResponseReceivedListener(
      (response) => {
        console.log('Notification response:', response);
      }
    );

    return () => {
      if (notificationListener.current) {
        notificationListener.current.remove();
      }
      if (responseListener.current) {
        responseListener.current.remove();
      }
    };
  }, []);

  const requestPermissionsAsync = async () => {
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('default', {
        name: 'Default',
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#6366F1',
      });
    }

    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    return finalStatus === 'granted';
  };

  const requestPermissions = useCallback(async () => {
    return requestPermissionsAsync();
  }, []);

  const scheduleNotification = useCallback(
    async ({
      title,
      body,
      triggerAt,
      identifier,
      data,
    }: ScheduleNotificationParams): Promise<string | null> => {
      if (!settings.notificationsEnabled) {
        return null;
      }

      const secondsUntilTrigger = Math.max(1, (triggerAt - Date.now()) / 1000);

      try {
        const id = await Notifications.scheduleNotificationAsync({
          content: {
            title,
            body,
            data: data || {},
            sound: true,
          },
          trigger: {
            type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
            seconds: secondsUntilTrigger,
          },
          identifier,
        });

        return id;
      } catch (error) {
        console.error('Failed to schedule notification:', error);
        return null;
      }
    },
    [settings.notificationsEnabled]
  );

  const cancelNotification = useCallback(async (identifier: string) => {
    try {
      await Notifications.cancelScheduledNotificationAsync(identifier);
    } catch (error) {
      console.error('Failed to cancel notification:', error);
    }
  }, []);

  const cancelAllNotifications = useCallback(async () => {
    try {
      await Notifications.cancelAllScheduledNotificationsAsync();
    } catch (error) {
      console.error('Failed to cancel all notifications:', error);
    }
  }, []);

  const scheduleImpulseNotification = useCallback(
    async (impulseId: string, categoryName: string, expiresAt: number) => {
      return scheduleNotification({
        title: 'Timer Complete',
        body: `Your ${categoryName} timer is up. Still want it?`,
        triggerAt: expiresAt,
        identifier: `impulse-${impulseId}`,
        data: { type: 'impulse_expired', impulseId },
      });
    },
    [scheduleNotification]
  );

  const sendStreakNotification = useCallback(
    async (categoryName: string, streakDays: number) => {
      if (!settings.notificationsEnabled) return;

      await Notifications.scheduleNotificationAsync({
        content: {
          title: 'Streak Milestone!',
          body: `${streakDays}-day streak on ${categoryName}!`,
          sound: true,
        },
        trigger: null,
      });
    },
    [settings.notificationsEnabled]
  );

  const sendLevelUpNotification = useCallback(
    async (level: number) => {
      if (!settings.notificationsEnabled) return;

      await Notifications.scheduleNotificationAsync({
        content: {
          title: 'Level Up!',
          body: `You reached Level ${level}!`,
          sound: true,
        },
        trigger: null,
      });
    },
    [settings.notificationsEnabled]
  );

  return {
    requestPermissions,
    scheduleNotification,
    cancelNotification,
    cancelAllNotifications,
    scheduleImpulseNotification,
    sendStreakNotification,
    sendLevelUpNotification,
  };
}
