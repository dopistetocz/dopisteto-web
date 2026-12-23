import { useEffect } from 'react';
import type { ThemeColors } from '../lib/types';

/** Přebarví celý web podle barev varianty. Ostatní odstíny se dopočítají v index.css. */
export function applyTheme(colors: ThemeColors) {
  const root = document.documentElement.style;
  root.setProperty('--paper', colors.paper);
  root.setProperty('--accent', colors.accent);
  root.setProperty('--ink', colors.ink);
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', colors.paper);
}

export function resetTheme() {
  const root = document.documentElement.style;
  root.removeProperty('--paper');
  root.removeProperty('--accent');
  root.removeProperty('--ink');
}

export function useTheme(colors: ThemeColors) {
  useEffect(() => {
    applyTheme(colors);
    return resetTheme;
  }, [colors]);
}
