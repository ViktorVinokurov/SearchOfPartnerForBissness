import { debounce, throttle } from 'lodash';

/**
 * Форматирование даты
 */
export const formatDate = (date: Date | string): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('ru-RU');
};

/**
 * Debounce функция для поиска
 */
export const debounceSearch = (callback: () => void, delay = 300) => {
  return debounce(callback, delay);
};

/**
 * Throttle функция для событий скролла
 */
export const throttleScroll = throttle((callback: () => void) => {
  callback();
}, 100);
export function formatTime(date: Date): string {
  const now = new Date();
  const isToday = date.toDateString() === now.toDateString();
  if (isToday) {
    return formatTimeRu(date)
  }
  if (date.getTime() > now.getTime() - 7 * 24 * 60 * 60 * 1000) {
    return date.toLocaleDateString('ru-RU', { weekday: 'short' });
  }
  return date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' });
}

export function formatTimeRu(date: Date): string {
  return date.toLocaleTimeString('ru-RU', {
    hour: '2-digit',
    minute: '2-digit',
  });
}
export function getInitials(name: string): string {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}