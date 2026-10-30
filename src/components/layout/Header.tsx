"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/i18n/LanguageContext";
import { useCartStore } from "@/store/cartStore";
import { siteConfig } from "@/data/site";
import {
  ShoppingBag,
  Menu,
  X,
  Heart,
  Globe,
  Home,
  Info,
  Sparkles,
  Calendar,
  Flame,
  Image as ImageIcon,
  PhoneCall,
  Phone,
  ChevronRight,
} from "lucide-react";

export const Header: React.FC = () => {
  const pathname = usePathname();
  const { locale, toggleLocale, t } = useLanguage();
  const { getItemCount, toggleCart } = useCartStore();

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

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { href: "/about", label: t.nav.about, icon: Info },
    { href: "/programs", label: t.nav.programs, icon: Sparkles },
    { href: "/events", label: t.nav.events, icon: Calendar },
    { href: "/panchamahayagam", label: t.nav.panchamahayagam, icon: Flame, highlight: true },
    { href: "/store", label: t.nav.store, icon: ShoppingBag },
    { href: "/gallery", label: t.nav.gallery, icon: ImageIcon },
    { href: "/contact", label: t.nav.contact, icon: PhoneCall },
  ];

  const cartCount = mounted ? getItemCount() : 0;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-[#111210]/95 backdrop-blur-md shadow-[0_4px_24px_-4px_rgba(0,0,0,0.5)] py-2 sm:py-3.5 border-b border-white/[0.08]"
            : "bg-[#111210]/85 sm:bg-[#111210]/40 backdrop-blur-md py-2.5 sm:py-4 border-b border-white/[0.06]"
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-2 sm:gap-4">
            {/* Brand Logo & Title */}
            <Link
              href="/"
              className="flex items-center gap-2 sm:gap-3 group focus:outline-none min-w-0 shrink"
              aria-label="Krishnayanam Home"
            >
              <div className="relative w-9 h-9 sm:w-11 sm:h-11 shrink-0 rounded-full p-0.5 border border-[#F4B400]/30 bg-[#F4B400]/10 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/assets/logo.png"
                  alt="Krishnayanam Sacred Lotus Mandala Logo"
                  fill
                  className="object-contain p-0.5"
                  priority
                />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-heading text-[15px] sm:text-xl font-bold tracking-tight text-[#F6F4EE] leading-tight truncate group-hover:text-[#F4B400] transition-colors">
                  {locale === "ml" ? "കൃഷ്ണായനം" : "KRISHNAYANAM"}
                </span>
                <span className="text-[9.5px] sm:text-[11px] font-semibold tracking-wide text-[#F4B400] leading-tight truncate">
                  {locale === "ml" ? "ആത്മീയ ചാരിറ്റബിൾ ട്രസ്റ്റ്" : "Spiritual & Charity Trust, Kollam"}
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
                        ? "text-[#F4B400] font-semibold hover:bg-[#F4B400]/10"
                        : isActive
                        ? "text-[#F4B400] font-semibold bg-white/[0.08]"
                        : "text-[#F6F4EE]/80 hover:text-[#F4B400] hover:bg-white/[0.06]"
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

            {/* Right Side Actions */}
            <div className="flex items-center gap-1 sm:gap-2.5 shrink-0">
              {/* Language Toggle: compact EN/മല pill */}
              <button
                onClick={toggleLocale}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-semibold bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.1] text-[#F6F4EE] transition-all active:scale-95"
                aria-label="Toggle language Malayalam or English"
              >
                <Globe className="w-3.5 h-3.5 text-[#F4B400] shrink-0" />
                <span className="font-bold text-[11px] sm:text-xs tracking-wide">
                  {locale === "ml" ? "EN" : "മല"}
                </span>
              </button>

              {/* Cart Drawer Trigger */}
              <button
                onClick={toggleCart}
                aria-label="View Shopping Cart"
                className="relative p-2 rounded-xl text-[#F6F4EE] hover:bg-white/[0.08] active:scale-95 transition-all"
              >
                <ShoppingBag className="w-5 h-5 text-[#F6F4EE]" />
                {cartCount > 0 && (
                  <span className="absolute 0 top-0.5 right-0.5 min-w-4 h-4 px-1 rounded-full bg-[#F4B400] text-[#111210] text-[10px] font-extrabold flex items-center justify-center shadow-md animate-in zoom-in">
                    {cartCount > 99 ? "99+" : cartCount}
                  </span>
                )}
              </button>

              {/* Donate Button (Tablet and Desktop) */}
              <Link
                href="/donate"
                className="hidden sm:inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-[#3E7D32] hover:bg-[#276239] text-white shadow-[0_2px_12px_rgba(62,125,50,0.3)] hover:shadow-lg active:scale-95 transition-all"
              >
                <Heart className="w-3.5 h-3.5 fill-current" />
                <span>{t.common.donate}</span>
              </Link>

              {/* Mobile Menu Trigger */}
              <button
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open Navigation Menu"
                className="lg:hidden p-2 rounded-xl text-[#F6F4EE] hover:bg-white/[0.08] active:scale-95 transition-all"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity animate-in fade-in duration-200"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Drawer Sheet */}
          <div
            role="dialog"
            aria-modal="true"
            className="relative ml-auto w-full max-w-sm sm:max-w-md bg-[#111210] border-l border-white/10 shadow-2xl flex flex-col justify-between overflow-y-auto p-5 sm:p-6 animate-in slide-in-from-right duration-250 z-10"
          >
            {/* Mobile Menu Header */}
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-white/10">
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2.5"
                >
                  <div className="relative w-9 h-9 shrink-0 rounded-full p-0.5 border border-[#F4B400]/30 bg-[#F4B400]/10">
                    <Image
                      src="/assets/logo.png"
                      alt="Krishnayanam Logo"
                      fill
                      className="object-contain p-0.5"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-heading text-base font-bold text-[#F6F4EE] leading-tight">
                      {locale === "ml" ? "കൃഷ്ണായനം" : "KRISHNAYANAM"}
                    </span>
                    <span className="text-[10px] text-[#F4B400] font-medium leading-tight">
                      {locale === "ml" ? "കൊല്ലം, കേരളം" : "Kollam, Kerala"}
                    </span>
                  </div>
                </Link>

                <button
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close Mobile Menu"
                  className="p-2 rounded-full bg-white/[0.08] text-white hover:bg-white/[0.15] active:scale-95 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Nav Links with Icons */}
              <div className="flex flex-col py-4 space-y-1.5">
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                    pathname === "/"
                      ? "bg-[#F4B400]/15 text-[#F4B400] border border-[#F4B400]/30"
                      : "text-[#F6F4EE]/90 hover:text-white hover:bg-white/[0.06]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Home className="w-4 h-4 text-[#F4B400]" />
                    <span>{t.nav.home}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 opacity-40" />
                </Link>

                {navLinks.map((link) => {
                  const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`);
                  const Icon = link.icon;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                        link.highlight
                          ? "bg-[#F4B400]/15 text-[#F4B400] border border-[#F4B400]/40 font-bold"
                          : isActive
                          ? "bg-white/[0.08] text-[#F4B400] font-bold"
                          : "text-[#F6F4EE]/90 hover:text-white hover:bg-white/[0.06]"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="w-4 h-4 text-[#F4B400]" />
                        <span>{link.label}</span>
                      </div>
                      {link.highlight ? (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#F4B400] text-[#111210] font-extrabold tracking-wide">
                          2026
                        </span>
                      ) : (
                        <ChevronRight className="w-4 h-4 opacity-40" />
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Quick Actions at the bottom of the Drawer */}
            <div className="pt-4 border-t border-white/10 space-y-3 mt-4">
              <Link
                href="/donate"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold bg-[#3E7D32] hover:bg-[#276239] text-white text-center shadow-[0_2px_12px_rgba(62,125,50,0.3)] active:scale-[0.98] transition-all"
              >
                <Heart className="w-4 h-4 fill-current text-white" />
                <span>{t.common.donateNow}</span>
              </Link>

              <button
                onClick={toggleLocale}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-white/10 text-xs font-semibold text-[#F6F4EE] hover:bg-white/[0.06] active:scale-[0.98] transition-all"
              >
                <Globe className="w-4 h-4 text-[#F4B400] shrink-0" />
                <span>{locale === "ml" ? "Switch to English (EN)" : "മലയാളത്തിലേക്ക് മാറ്റുക (ML)"}</span>
              </button>

              <div className="pt-2 flex items-center justify-between text-[11px] text-[#B3B0A6]">
                <a
                  href={`tel:${siteConfig.contacts.helpline.replace(/\s+/g, "")}`}
                  className="flex items-center gap-1.5 hover:text-[#F4B400] transition-colors"
                >
                  <Phone className="w-3 h-3 text-[#3E7D32]" />
                  <span>{siteConfig.contacts.helpline}</span>
                </a>
                <span>{siteConfig.officeLocation.name[locale]}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
