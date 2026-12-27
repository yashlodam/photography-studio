/**
 * Format duration strings or seconds consistently (e.g. "03:45" or "3m 45s").
 */
export function formatDuration(input) {
  if (!input && input !== 0) return '';
  if (typeof input === 'string') return input;
  const totalSeconds = Math.max(0, Math.floor(Number(input)));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}
