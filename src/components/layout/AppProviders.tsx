"use client";

import React, { useEffect, useState, Suspense } from "react";
import { LanguageProvider } from "@/i18n/LanguageContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { ToastContainer } from "@/components/layout/ToastContainer";
import { useThemeStore } from "@/store/themeStore";

export const AppProviders: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isDark } = useThemeStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (isDark) {
      document.documentElement.classList.add("dark");
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      document.documentElement.removeAttribute("data-theme");
    }
  }, [isDark]);

  return (
    <LanguageProvider>
      <div className="flex flex-col min-h-screen">
        <Suspense fallback={<div className="h-20" />}>
          <Header />
        </Suspense>
        <main className="flex-1">{children}</main>
        <Footer />
        <CartDrawer />
        <FloatingWhatsApp />
        <ToastContainer />
      </div>
    </LanguageProvider>
  );
};
