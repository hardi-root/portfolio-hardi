import { useCallback, useEffect, useState } from 'react';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'theme';

function readInitialTheme(): Theme {
  if (typeof document === 'undefined') return 'light';
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

/*
  Gestion du thème clair / sombre :
  - le choix est mémorisé dans localStorage ;
  - sans choix enregistré, on suit la préférence du système ;
  - une classe temporaire "theme-anim" donne une transition douce des couleurs.
*/
export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(readInitialTheme);

  const applyTheme = useCallback((next: Theme, animate: boolean) => {
    const root = document.documentElement;
    if (animate) {
      root.classList.add('theme-anim');
      window.setTimeout(() => root.classList.remove('theme-anim'), 350);
    }
    root.classList.toggle('dark', next === 'dark');
    setThemeState(next);
  }, []);

  const toggleTheme = useCallback(() => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* stockage indisponible : le thème s'applique quand même pour la session */
    }
    applyTheme(next, true);
  }, [theme, applyTheme]);

  // Suit les changements de préférence système tant que l'utilisateur n'a rien choisi
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e: MediaQueryListEvent) => {
      let saved: string | null = null;
      try {
        saved = localStorage.getItem(STORAGE_KEY);
      } catch {
        saved = null;
      }
      if (!saved) applyTheme(e.matches ? 'dark' : 'light', true);
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, [applyTheme]);

  return { theme, toggleTheme };
}
