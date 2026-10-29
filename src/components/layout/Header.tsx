"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/i18n/LanguageContext";
import { useCartStore } from "@/store/cartStore";
import { useThemeStore } from "@/store/themeStore";
import { siteConfig } from "@/data/site";
import {
  ShoppingBag,
  Moon,
  Sun,
  Menu,
  X,
  Heart,
  Globe,
  ChevronDown,
} from "lucide-react";

export const Header: React.FC = () => {
  const pathname = usePathname();
  const { locale, toggleLocale, t } = useLanguage();
  const { getItemCount, toggleCart } = useCartStore();
  const { isDark, toggleTheme } = useThemeStore();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { href: "/about", label: t.nav.about },
    { href: "/programs", label: t.nav.programs },
    { href: "/events", label: t.nav.events },
    { href: "/panchamahayagam", label: t.nav.panchamahayagam, highlight: true },
    { href: "/store", label: t.nav.store },
    { href: "/gallery", label: t.nav.gallery },
    { href: "/contact", label: t.nav.contact },
  ];

  const cartCount = mounted ? getItemCount() : 0;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-[#FBF7EC]/95 dark:bg-[#111210]/95 backdrop-blur-md shadow-[0_4px_20px_-4px_rgba(0,0,0,0.06)] dark:shadow-[0_4px_24px_-4px_rgba(0,0,0,0.4)] py-3"
            : "bg-transparent py-4 sm:py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo & Title */}
            <Link
              href="/"
              className="flex items-center gap-3 group focus:outline-none"
              aria-label="Krishnayanam Home"
            >
              <div className="relative w-10 h-10 sm:w-12 sm:h-12 shrink-0 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/assets/logo.png"
                  alt="Krishnayanam Sacred Lotus Mandala Logo"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <div className="flex flex-col">
                <span className="font-heading text-lg sm:text-xl font-bold tracking-tight text-[#1A1A1A] dark:text-[#F6F4EE] leading-none">
                  {locale === "ml" ? "കൃഷ്ണായനം" : "KRISHNAYANAM"}
                </span>
                <span className="text-[10px] sm:text-[11px] font-medium tracking-wide text-[#3E7D32] dark:text-[#F4B400] mt-0.5">
                  {locale === "ml" ? "ആത്മീയ ചാരിറ്റബിൾ ട്രസ്റ്റ്, കൊല്ലം" : "Spiritual & Charity Trust, Kollam"}
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              {navLinks.map((link) => {
                const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                      link.highlight
                        ? "text-[#D99A00] dark:text-[#F4B400] font-semibold hover:bg-[#F4B400]/10"
                        : isActive
                        ? "text-[#1F4D2B] dark:text-[#F4B400] font-semibold bg-[#3E7D32]/8 dark:bg-white/5"
                        : "text-[#1A1A1A]/80 dark:text-[#F6F4EE]/80 hover:text-[#1F4D2B] dark:hover:text-[#F4B400] hover:bg-black/5 dark:hover:bg-white/5"
                    }`}
                  >
                    {link.label}
                    {link.highlight && (
                      <span className="absolute -top-1 right-1 w-2 h-2 rounded-full bg-[#F4B400] animate-ping" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right Side Actions: Language, DarkMode, Cart, Donate Button */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Language Toggle */}
              <button
                onClick={toggleLocale}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold border border-[#1A1A1A]/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5 text-[#1A1A1A] dark:text-[#F6F4EE] transition-colors"
                aria-label="Toggle language Malayalam or English"
              >
                <Globe className="w-3.5 h-3.5 text-[#3E7D32] dark:text-[#F4B400]" />
                <span className="font-bold">{locale === "ml" ? "English" : "മലയാളം"}</span>
              </button>

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                aria-label="Toggle Dark Mode"
                className="p-2 rounded-xl text-[#1A1A1A] dark:text-[#F6F4EE] hover:bg-black/5 dark:hover:bg-white/5 border border-transparent hover:border-[#1A1A1A]/10 dark:hover:border-white/10 transition-colors"
              >
                {mounted && isDark ? (
                  <Sun className="w-4 h-4 text-[#F4B400]" />
                ) : (
                  <Moon className="w-4 h-4 text-stone-700" />
                )}
              </button>

              {/* Cart Drawer Trigger */}
              <button
                onClick={toggleCart}
                aria-label="View Shopping Cart"
                className="relative p-2 rounded-xl text-[#1A1A1A] dark:text-[#F6F4EE] hover:bg-black/5 dark:hover:bg-white/5 border border-transparent hover:border-[#1A1A1A]/10 dark:hover:border-white/10 transition-colors"
              >
                <ShoppingBag className="w-4 h-4" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#F4B400] text-[#1A1A1A] text-[10px] font-bold flex items-center justify-center shadow-sm">
                    {cartCount > 99 ? "99+" : cartCount}
                  </span>
                )}
              </button>

              {/* Donate Button (Prominent) */}
              <Link
                href="/donate"
                className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-[#3E7D32] hover:bg-[#1F4D2B] text-white shadow-md hover:shadow-lg transition-all duration-200"
              >
                {t.common.donate}
              </Link>

              {/* Mobile Menu Trigger */}
              <button
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open Navigation Menu"
                className="lg:hidden p-2 rounded-xl text-[#1A1A1A] dark:text-[#F6F4EE] hover:bg-black/5 dark:hover:bg-white/5"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 lg:hidden flex flex-col bg-[#FBF7EC] dark:bg-[#111210] p-6 overflow-y-auto animate-in fade-in duration-200"
        >
          {/* Mobile Menu Header */}
          <div className="flex items-center justify-between pb-6 border-b border-[#1A1A1A]/8 dark:border-white/10">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3"
            >
              <div className="relative w-10 h-10">
                <Image
                  src="/assets/logo.png"
                  alt="Krishnayanam Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-heading text-lg font-bold text-[#1A1A1A] dark:text-[#F6F4EE]">
                  {locale === "ml" ? "കൃഷ്ണായനം" : "KRISHNAYANAM"}
                </span>
                <span className="text-[10px] text-[#3E7D32] dark:text-[#F4B400]">
                  {locale === "ml" ? "കൊല്ലം, കേരളം" : "Kollam, Kerala"}
                </span>
              </div>
            </Link>

            <button
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close Mobile Menu"
              className="p-2.5 rounded-full bg-black/5 dark:bg-white/10 text-[#1A1A1A] dark:text-white"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Mobile Nav Links */}
          <div className="flex flex-col py-6 space-y-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-4 py-3.5 rounded-2xl text-base font-semibold transition-colors ${
                    link.highlight
                      ? "bg-[#F4B400]/15 text-[#D99A00] dark:text-[#F4B400]"
                      : isActive
                      ? "bg-[#3E7D32]/10 text-[#1F4D2B] dark:text-[#F4B400]"
                      : "text-[#1A1A1A] dark:text-[#F6F4EE] hover:bg-black/5 dark:hover:bg-white/5"
                  }`}
                >
                  <span>{link.label}</span>
                  {link.highlight && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-[#F4B400] text-black font-bold">
                      2026
                    </span>
                  )}
                </Link>
              );
            })}
          </div>

          {/* Quick Actions in Mobile Overlay */}
          <div className="pt-4 border-t border-[#1A1A1A]/8 dark:border-white/10 space-y-3 mt-auto">
            <Link
              href="/donate"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center py-3.5 rounded-2xl font-bold bg-[#3E7D32] text-white text-center shadow-md"
            >
              {t.common.donateNow}
            </Link>

            <div className="flex items-center justify-between pt-2">
              <button
                onClick={toggleLocale}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#1A1A1A]/10 dark:border-white/10 text-sm font-semibold text-[#1A1A1A] dark:text-[#F6F4EE]"
              >
                <Globe className="w-4 h-4 text-[#3E7D32]" />
                <span>{locale === "ml" ? "Switch to English" : "മലയാളത്തിലേക്ക് മാറ്റുക"}</span>
              </button>

              <button
                onClick={toggleTheme}
                className="p-2.5 rounded-xl border border-[#1A1A1A]/10 dark:border-white/10 text-[#1A1A1A] dark:text-[#F6F4EE]"
              >
                {mounted && isDark ? <Sun className="w-5 h-5 text-[#F4B400]" /> : <Moon className="w-5 h-5 text-stone-700" />}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
