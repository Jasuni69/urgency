import { useState, useEffect, useCallback, useRef } from 'react';

interface UseCountdownOptions {
  targetTime: number;
  onExpire?: () => void;
  updateInterval?: number;
}

interface CountdownState {
  timeRemaining: number;
  isExpired: boolean;
  progress: number;
}

export function useCountdown({
  targetTime,
  onExpire,
  updateInterval = 1000,
}: UseCountdownOptions): CountdownState {
  const [timeRemaining, setTimeRemaining] = useState(() => {
    return Math.max(0, targetTime - Date.now());
  });
  const [isExpired, setIsExpired] = useState(() => Date.now() >= targetTime);
  const onExpireRef = useRef(onExpire);
  const hasExpiredRef = useRef(isExpired);

  // Keep onExpire ref up to date
  useEffect(() => {
    onExpireRef.current = onExpire;
  }, [onExpire]);

  useEffect(() => {
    // Calculate initial state
    const now = Date.now();
    const remaining = Math.max(0, targetTime - now);
    const expired = remaining <= 0;

    setTimeRemaining(remaining);
    setIsExpired(expired);

    if (expired) {
      if (!hasExpiredRef.current) {
        hasExpiredRef.current = true;
        onExpireRef.current?.();
      }
      return;
    }

    hasExpiredRef.current = false;

    const interval = setInterval(() => {
      const now = Date.now();
      const remaining = Math.max(0, targetTime - now);

      setTimeRemaining(remaining);

      if (remaining <= 0) {
        setIsExpired(true);
        if (!hasExpiredRef.current) {
          hasExpiredRef.current = true;
          onExpireRef.current?.();
        }
        clearInterval(interval);
      }
    }, updateInterval);

    return () => clearInterval(interval);
  }, [targetTime, updateInterval]);

  // Calculate progress (0 = just started, 1 = expired)
  const startTime = targetTime - (targetTime - Date.now() + timeRemaining);
  const totalDuration = targetTime - startTime;
  const progress = totalDuration > 0 ? 1 - timeRemaining / totalDuration : 1;

  return {
    timeRemaining,
    isExpired,
    progress: Math.min(1, Math.max(0, progress)),
  };
}

// Hook for multiple countdowns (e.g., list of impulses)
export function useMultipleCountdowns(
  targetTimes: { id: string; expiresAt: number }[],
  updateInterval = 1000
) {
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(Date.now());
    }, updateInterval);

    return () => clearInterval(interval);
  }, [updateInterval]);

  return targetTimes.map(({ id, expiresAt }) => ({
    id,
    timeRemaining: Math.max(0, expiresAt - now),
    isExpired: now >= expiresAt,
  }));
}
