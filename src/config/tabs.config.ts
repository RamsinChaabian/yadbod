// src/config/tabs.config.ts
export type TabId =
  | 'biography'
  | 'gallery'
  | 'timeline'
  | 'navigate'
  | 'contacts'
  | 'candles'
  | 'shared-memories';

export interface TabConfig {
  id: TabId;
  label: string;
  icon: string;
  enabled: boolean;
  order: number;
  ariaLabel: string;
}

export const tabsConfig = {
  tabs: [
    { id: 'biography',       label: 'زندگی',         icon: 'user',     enabled: true, order: 1, ariaLabel: 'زندگی‌نامه' },
    { id: 'gallery',         label: 'خاطرات',        icon: 'image',    enabled: true, order: 2, ariaLabel: 'گالری خاطرات' },
    { id: 'shared-memories', label: 'همراهان',       icon: 'users',    enabled: true, order: 3, ariaLabel: 'عکس‌ها و ویدیوهای مشترک با مرحوم' },
    { id: 'timeline',        label: 'تایم‌لاین',      icon: 'clock',    enabled: true, order: 4, ariaLabel: 'تایم‌لاین زندگی' },
    { id: 'navigate',        label: 'آرامگاه', icon: 'map-pin',  enabled: true, order: 5, ariaLabel: 'مسیریابی و یافتن آرامگاه' },
    { id: 'candles',         label: 'شمع',    icon: 'candle',   enabled: true, order: 6, ariaLabel: 'روشن کردن شمع یادبود' },
    { id: 'contacts',        label: 'تماس',          icon: 'phone',    enabled: true, order: 7, ariaLabel: 'تماس با اقوام' },
  ] as TabConfig[],
} as const;

export type TabsConfig = typeof tabsConfig;