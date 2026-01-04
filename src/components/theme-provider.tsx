"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';

export type Theme = "light" | "dark" | "system";
export type ColorTheme = "default" | "rose" | "blue" | "green" | "pink";

type ThemeProviderProps = {
  children: React.ReactNode;
  defaultTheme?: Theme;
  defaultColorTheme?: ColorTheme;
  storageKey?: string;
  colorStorageKey?: string;
};

type ThemeProviderState = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  colorTheme: ColorTheme;
  setColorTheme: (theme: ColorTheme) => void;
};

const initialState: ThemeProviderState = {
  theme: "system",
  setTheme: () => null,
  colorTheme: "default",
  setColorTheme: () => null,
};

const ThemeProviderContext = createContext<ThemeProviderState>(initialState);

export function ThemeProvider({
  children,
  defaultTheme = "system",
  defaultColorTheme = "default",
  storageKey = "ui-theme",
  colorStorageKey = "ui-color-theme",
}: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === 'undefined') {
      return defaultTheme;
    }
    try {
      return (localStorage.getItem(storageKey) as Theme | null) || defaultTheme;
    } catch (e) {
      return defaultTheme;
    }
  });

  const [colorTheme, setColorTheme] = useState<ColorTheme>(() => {
    if (typeof window === 'undefined') {
      return defaultColorTheme;
    }
    try {
      return (localStorage.getItem(colorStorageKey) as ColorTheme | null) || defaultColorTheme;
    } catch (e) {
      return defaultColorTheme;
    }
  });

  useEffect(() => {
    const root = window.document.documentElement;
    
    // Clear all theme-related classes
    root.classList.forEach(className => {
      if (className.startsWith('theme-')) {
        root.classList.remove(className);
      }
    });
    root.classList.remove("light", "dark");


    const effectiveTheme = theme === "system" 
      ? window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
      : theme;

    root.classList.add(effectiveTheme);
    root.classList.add(`theme-${colorTheme}-${effectiveTheme}`);

  }, [theme, colorTheme]);

  const handleSetTheme = useCallback((newTheme: Theme) => {
    try {
      localStorage.setItem(storageKey, newTheme);
      setTheme(newTheme);
    } catch (e) {
      // localStorage is not available
    }
  }, [storageKey]);

  const handleSetColorTheme = useCallback((newColorTheme: ColorTheme) => {
    try {
      localStorage.setItem(colorStorageKey, newColorTheme);
      setColorTheme(newColorTheme);
    } catch (e) {
      // localStorage is not available
    }
  }, [colorStorageKey]);

  const value = {
    theme,
    setTheme: handleSetTheme,
    colorTheme,
    setColorTheme: handleSetColorTheme,
  };

  return (
    <ThemeProviderContext.Provider value={value}>
      {children}
    </ThemeProviderContext.Provider>
  );
}

export const useTheme = () => {
  const context = useContext(ThemeProviderContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
