import { create } from "zustand";

interface ThemeState {
  isDark: boolean;
  toggleTheme: () => void;
  setTheme: (dark: boolean) => void;
}

// Krishnayanam runs exclusively in Dark Mode
export const useThemeStore = create<ThemeState>()(() => ({
  isDark: true,
  toggleTheme: () => {},
  setTheme: () => {},
}));
