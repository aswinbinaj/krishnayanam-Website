"use client";

import React, { useEffect, Suspense } from "react";
import { LanguageProvider } from "@/i18n/LanguageContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { ToastContainer } from "@/components/layout/ToastContainer";

export const AppProviders: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  useEffect(() => {
    // Krishnayanam runs exclusively in dark mode
    document.documentElement.classList.add("dark");
    document.documentElement.setAttribute("data-theme", "dark");
    // Clear any previous theme preference so user local storage doesn't conflict
    try {
      localStorage.removeItem("krishnayanam_theme");
    } catch {
      // Ignore local storage error
    }
  }, []);

  return (
    <LanguageProvider>
      <div className="flex flex-col min-h-screen bg-[#111210] text-[#F6F4EE]">
        <Suspense fallback={<div className="h-16 sm:h-20" />}>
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
