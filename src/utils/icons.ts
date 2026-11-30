/**
 * نقشه نام نمادها به ایموجی
 * بعداً می‌توان با SVG جایگزین کرد.
 */
export const iconMap: Record<string, string> = {
  user: '👤',
  users: '🤝',
  'heart-handshake': '🤝',
  image: '🖼️',
  clock: '⏱️',
  'map-pin': '📍',
  camera: '📷',
  phone: '📞',
  candle: '🕯️',
};

export function getIcon(name: string): string {
  return iconMap[name] ?? '•';
}