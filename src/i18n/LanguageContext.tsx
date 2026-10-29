"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Locale } from "@/types";
import { ml } from "./messages/ml";
import { en } from "./messages/en";

type Messages = typeof ml;

interface LanguageContextType {
  locale: Locale;
  setLocale: (loc: Locale) => void;
  toggleLocale: () => void;
  t: Messages;
  getLocalized: (obj?: { ml: string; en: string } | null) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Default language is Malayalam ('ml') as specified in requirements
  const [locale, setLocaleState] = useState<Locale>('ml');
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    try {
      const savedLocale = localStorage.getItem("krishnayanam_locale") as Locale;
      if (savedLocale === 'ml' || savedLocale === 'en') {
        setLocaleState(savedLocale);
      }
    } catch {
      // Ignore localStorage read errors in private browsing
    }
  }, []);

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale);
    try {
      localStorage.setItem("krishnayanam_locale", newLocale);
      document.documentElement.lang = newLocale;
    } catch {
      // Ignore
    }
  };

  const toggleLocale = () => {
    const nextLocale = locale === 'ml' ? 'en' : 'ml';
    setLocale(nextLocale);
  };

  const t = locale === 'ml' ? ml : en;

  const getLocalized = (obj?: { ml: string; en: string } | null): string => {
    if (!obj) return "";
    return obj[locale] || obj.ml || obj.en || "";
  };

  return (
    <LanguageContext.Provider value={{ locale, setLocale, toggleLocale, t, getLocalized }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    // Return fallback if outside provider
    return {
      locale: 'ml',
      setLocale: () => {},
      toggleLocale: () => {},
      t: ml,
      getLocalized: (obj) => (obj ? obj.ml : ""),
    };
  }
  return context;
};
