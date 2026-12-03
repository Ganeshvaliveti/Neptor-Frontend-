import { useState, useEffect } from 'react';

const STORAGE_KEY = 'neptor-theme-mode';

function resolveTheme(mode) {
  if (mode === 'light' || mode === 'dark') return mode;
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
}

export function useThemeMode() {
  const [mode, setMode] = useState(() => {
    if (typeof window === 'undefined') return 'system';
    return localStorage.getItem(STORAGE_KEY) || 'system';
  });

  const resolved = resolveTheme(mode);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, mode);
    document.documentElement.setAttribute('data-theme', resolved);
  }, [mode, resolved]);

  const cycleMode = () => {
    setMode((prev) => (prev === 'light' ? 'dark' : prev === 'dark' ? 'system' : 'light'));
  };

  return { mode, resolved, setMode, cycleMode };
}
