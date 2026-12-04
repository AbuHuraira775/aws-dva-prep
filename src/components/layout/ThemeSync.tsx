import { useLayoutEffect } from 'react';
import { selectTheme, useUiStore } from '@/stores/uiStore';

export function ThemeSync() {
  const theme = useUiStore(selectTheme);

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.style.colorScheme = theme;
  }, [theme]);

  return null;
}
