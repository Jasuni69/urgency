import { formatDistanceToNow, format, differenceInMinutes, differenceInHours, differenceInDays } from 'date-fns';

// Format a duration in minutes to a human-readable string
export function formatDuration(minutes: number): string {
  if (minutes < 60) {
    return `${minutes} min`;
  }

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (hours < 24) {
    if (remainingMinutes === 0) {
      return `${hours}h`;
    }
    return `${hours}h ${remainingMinutes}m`;
  }

  const days = Math.floor(hours / 24);
  const remainingHours = hours % 24;

  if (remainingHours === 0) {
    return `${days}d`;
  }
  return `${days}d ${remainingHours}h`;
}

// Format countdown time remaining
export function formatCountdown(targetTime: number, now = Date.now()): string {
  const diff = targetTime - now;

  if (diff <= 0) {
    return 'Ready';
  }

  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (days > 0) {
    const remainingHours = hours % 24;
    return `${days}d ${remainingHours}h`;
  }

  if (hours > 0) {
    const remainingMinutes = minutes % 60;
    return `${hours}h ${remainingMinutes}m`;
  }

  if (minutes > 0) {
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  }

  return `${seconds}s`;
}

// Format XP number with abbreviation for large numbers
export function formatXP(xp: number): string {
  if (xp >= 1000000) {
    return `${(xp / 1000000).toFixed(1)}M`;
  }
  if (xp >= 1000) {
    return `${(xp / 1000).toFixed(1)}K`;
  }
  return xp.toString();
}

// Format currency (euros)
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-EU', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

// Format a date relative to now
export function formatRelativeTime(timestamp: number): string {
  return formatDistanceToNow(timestamp, { addSuffix: true });
}

// Format a date for display
export function formatDate(timestamp: number): string {
  return format(timestamp, 'MMM d, yyyy');
}

// Format a date with time
export function formatDateTime(timestamp: number): string {
  return format(timestamp, 'MMM d, yyyy h:mm a');
}

// Format streak count
export function formatStreak(days: number): string {
  if (days === 0) {
    return 'No streak';
  }
  if (days === 1) {
    return '1 day';
  }
  return `${days} days`;
}

// Format percentage
export function formatPercentage(value: number, decimals = 0): string {
  return `${(value * 100).toFixed(decimals)}%`;
}

// Get progress percentage from expiration
export function getTimerProgress(createdAt: number, expiresAt: number, now = Date.now()): number {
  const total = expiresAt - createdAt;
  const elapsed = now - createdAt;
  return Math.min(1, Math.max(0, elapsed / total));
}

// Format timer for category default display
export function formatCategoryTimer(minutes: number): string {
  if (minutes < 60) {
    return `${minutes} minutes`;
  }

  const hours = minutes / 60;
  if (hours < 24) {
    return hours === 1 ? '1 hour' : `${hours} hours`;
  }

  const days = hours / 24;
  return days === 1 ? '1 day' : `${days} days`;
}
