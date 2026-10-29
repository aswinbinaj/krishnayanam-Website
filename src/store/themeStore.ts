import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface ThemeState {
  isDark: boolean;
  toggleTheme: () => void;
  setTheme: (dark: boolean) => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      isDark: false,
      toggleTheme: () =>
        set((state) => {
          const next = !state.isDark;
          if (typeof document !== "undefined") {
            if (next) {
              document.documentElement.classList.add("dark");
              document.documentElement.setAttribute("data-theme", "dark");
            } else {
              document.documentElement.classList.remove("dark");
              document.documentElement.removeAttribute("data-theme");
            }
          }
          return { isDark: next };
        }),
      setTheme: (isDark) =>
        set(() => {
          if (typeof document !== "undefined") {
            if (isDark) {
              document.documentElement.classList.add("dark");
              document.documentElement.setAttribute("data-theme", "dark");
            } else {
              document.documentElement.classList.remove("dark");
              document.documentElement.removeAttribute("data-theme");
            }
          }
          return { isDark };
        }),
    }),
    {
      name: "krishnayanam_theme",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
