"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/i18n/LanguageContext";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Countdown } from "@/components/ui/Countdown";
import { ProgramCard } from "@/components/ui/ProgramCard";
import { EventCard } from "@/components/ui/EventCard";
import { ProductCard } from "@/components/ui/ProductCard";
import { programsData } from "@/data/programs";
import { eventsData } from "@/data/events";
import { productsData } from "@/data/products";
import { galleryItems } from "@/data/gallery";
import { siteConfig } from "@/data/site";
import {
  ArrowRight,
  Sparkles,
  Heart,
  Calendar,
  Flame,
  ChevronRight,
  ChevronLeft,
  Crown,
  Trophy,
  Clock,
} from "lucide-react";

export default function HomePage() {
  const { locale, getLocalized, t } = useLanguage();
  const scrollContainerRef = React.useRef<HTMLDivElement>(null);

  const scrollEvents = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === "left" ? -360 : 360;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  const featuredPrograms = programsData.slice(0, 6);
  const upcomingEvents = eventsData.slice(0, 4);
  const featuredProducts = productsData.slice(0, 4);
  const galleryStrip = galleryItems.slice(0, 6);

  return (
    <div className="flex flex-col min-h-screen">
      {/* =========================================================================
          1. FULL-SCREEN HERO SECTION WITH SLOW MANDALA ROTATION
          ========================================================================= */}
      <section className="relative min-h-[calc(100svh-4rem)] sm:min-h-screen flex items-center justify-center overflow-hidden pt-20 sm:pt-28 md:pt-36 pb-12 sm:pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#FFFDF8] via-[#F4EEDA]/40 to-[#FBF7EC] dark:from-[#111210] dark:via-[#161713] dark:to-[#111210]">
        {/* Soft Sacred Background Watermark with Slow Mandala Rotation */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden [mask-image:radial-gradient(circle_at_center,black_45%,transparent_85%)]">
          <div className="relative w-[300px] h-[300px] sm:w-[560px] sm:h-[560px] md:w-[720px] md:h-[720px] opacity-[0.05] dark:opacity-[0.07] filter contrast-75 dark:contrast-100 animate-spin-slow">
            <Image
              src="/assets/logo.svg"
              alt="Sacred Mandala Watermark"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>

        {/* Ambient Warm Golden Temple Glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 sm:w-96 h-64 sm:h-96 bg-[#F4B400]/12 dark:bg-[#F4B400]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 py-1.5 sm:px-4 sm:py-1.5 rounded-full text-[11px] sm:text-xs md:text-sm font-semibold tracking-wide bg-[#3E7D32]/10 dark:bg-[#F4B400]/15 text-[#1F4D2B] dark:text-[#F4B400] mb-5 sm:mb-6 shadow-sm border border-[#3E7D32]/15 dark:border-[#F4B400]/20 max-w-full">
            <Flame className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#F4B400] shrink-0 animate-pulse" />
            <span className="truncate">{t.hero.badge}</span>
          </div>

          {/* Hero Main Heading with Fluid Typography */}
          <h1 className="font-heading hero-title font-bold text-[#1A1A1A] dark:text-[#F6F4EE] tracking-tight mb-4 sm:mb-6 max-w-4xl px-1 sm:px-0">
            {t.hero.title}
          </h1>

          {/* Subtitle */}
          <p className="font-body text-sm sm:text-base md:text-lg lg:text-xl text-[#4A4A4A] dark:text-[#CFCAC0] max-w-2xl mb-8 sm:mb-10 leading-relaxed font-normal px-2 sm:px-0">
            {t.hero.subtitle}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full sm:w-auto max-w-sm sm:max-w-none">
            <Link
              href="/panchamahayagam"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3 sm:px-7 sm:py-3.5 rounded-xl sm:rounded-2xl text-sm sm:text-base font-bold bg-[#3E7D32] hover:bg-[#1F4D2B] text-white shadow-[0_8px_20px_-6px_rgba(62,125,50,0.35)] hover:shadow-xl active:scale-[0.98] transition-all duration-200 group"
            >
              <span>{t.hero.primaryCta}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              href="/donate"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 sm:px-7 sm:py-3.5 rounded-xl sm:rounded-2xl text-sm sm:text-base font-bold bg-[#F4B400] hover:bg-[#D99A00] text-[#1A1A1A] shadow-[0_8px_20px_-6px_rgba(244,180,0,0.3)] hover:shadow-lg active:scale-[0.98] transition-all duration-200"
            >
              <Heart className="w-4 h-4 fill-current text-[#1A1A1A]" />
              <span>{t.hero.secondaryCta}</span>
            </Link>
          </div>

          {/* Quick trust metrics */}
          <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-[#1A1A1A]/8 dark:border-white/10 w-full max-w-2xl">
            <div className="grid grid-cols-3 gap-2 sm:gap-4 text-center items-center">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#3E7D32] shrink-0" />
                <span className="text-[11px] sm:text-xs text-[#737373] dark:text-[#B3B0A6] font-medium leading-tight">
                  {locale === "ml" ? "സ്ഥാപനം: 2012" : "Est. 2012"}
                </span>
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 border-x border-[#1A1A1A]/8 dark:border-white/10 px-1 sm:px-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F4B400] shrink-0" />
                <span className="text-[11px] sm:text-xs text-[#737373] dark:text-[#B3B0A6] font-medium leading-tight">
                  {locale === "ml" ? "രജി.: 2015 ഡിസം. 25" : "Reg. Dec 25, 2015"}
                </span>
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1F4D2B] dark:bg-[#F4B400] shrink-0" />
                <span className="text-[11px] sm:text-xs text-[#737373] dark:text-[#B3B0A6] font-medium leading-tight">
                  {locale === "ml" ? "സൗത്ത് മൈനാഗപ്പള്ളി, കൊല്ലം" : "South Mynagappally, Kollam"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. COUNTDOWN TO PANCHAMAHAYAGAM (19 NOV 2026) & INITIATIVE SPOTLIGHTS
          ========================================================================= */}
      <section className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-8">
        <Countdown targetDate="2026-11-19T05:00:00+05:30" />

        {/* Dual Spotlight: Panchamahayagam Offerings & Knowledge Quest 2026 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4">
          {/* Panchamahayagam Card */}
          <div className="p-6 sm:p-8 rounded-3xl bg-[#181916] border border-[#F4B400]/40 shadow-xl flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#F4B400]/10 rounded-full blur-2xl pointer-events-none" />
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="p-1.5 rounded-lg bg-[#F4B400]/15 text-[#F4B400]">
                  <Flame className="w-4 h-4 text-[#F4B400]" />
                </span>
                <span className="text-xs font-bold text-[#F4B400] uppercase tracking-wider">
                  {locale === "ml" ? "നവംബർ 19 മുതൽ 23 വരെ" : "November 19 to 23, 2026"}
                </span>
              </div>

              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#F6F4EE] mb-2">
                {locale === "ml" ? "കൃഷ്ണായനം പഞ്ചമഹായാഗം 2026" : "Krishnayanam Panchamahayagam 2026"}
              </h3>
              <p className="text-xs sm:text-sm text-[#B3B0A6] leading-relaxed mb-6">
                {locale === "ml"
                  ? "നവഗ്രഹയാഗം, പുരുഷസൂക്തയാഗം, രുദ്രയാഗം, സരസ്വതിയാഗം, കുബേരയാഗം എന്നിവയിൽ പങ്കുചേരാം."
                  : "Participate in five Vedic Yagas in a single consecrated Yagashala."}
              </p>

              <div className="grid grid-cols-2 gap-2.5 text-xs mb-6">
                <Link
                  href="/panchamahayagam#yajamanan"
                  className="p-3 rounded-xl bg-white/[0.04] border border-white/10 hover:border-[#F4B400]/50 transition-colors"
                >
                  <span className="font-bold text-[#F4B400] block">1️⃣ യാഗയജമാനൻ</span>
                  <span className="text-[11px] text-[#B3B0A6]">₹4,000 മുതൽ</span>
                </Link>
                <Link
                  href="/panchamahayagam#offerings"
                  className="p-3 rounded-xl bg-white/[0.04] border border-white/10 hover:border-[#F4B400]/50 transition-colors"
                >
                  <span className="font-bold text-[#F4B400] block">2️⃣ പൂജകൾ</span>
                  <span className="text-[11px] text-[#B3B0A6]">₹30 മുതൽ</span>
                </Link>
                <Link
                  href="/panchamahayagam#single-day"
                  className="p-3 rounded-xl bg-white/[0.04] border border-white/10 hover:border-[#F4B400]/50 transition-colors"
                >
                  <span className="font-bold text-[#F4B400] block">3️⃣ ഒരു ദിവസത്തെ യാഗം</span>
                  <span className="text-[11px] text-[#B3B0A6]">₹300 മുതൽ</span>
                </Link>
                <Link
                  href="/panchamahayagam#sarvvadhikari"
                  className="p-3 rounded-xl bg-white/[0.04] border border-white/10 hover:border-[#F4B400]/50 transition-colors"
                >
                  <span className="font-bold text-[#F4B400] block">4️⃣ സർവ്വാധികാരി</span>
                  <span className="text-[11px] text-[#B3B0A6]">₹5,00,000</span>
                </Link>
              </div>
            </div>

            <Link
              href="/panchamahayagam"
              className="w-full py-3 rounded-xl text-xs sm:text-sm font-bold bg-[#F4B400] hover:bg-[#D99A00] text-[#111210] flex items-center justify-center gap-2 transition-colors active:scale-95"
            >
              <span>{locale === "ml" ? "പഞ്ചമഹായാഗം വിശദാംശങ്ങൾ & രജിസ്ട്രേഷൻ" : "View Details & Register"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Knowledge Quest 2026 Card */}
          <div className="p-6 sm:p-8 rounded-3xl bg-[#181916] border border-[#3E7D32]/50 shadow-xl flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#3E7D32]/10 rounded-full blur-2xl pointer-events-none" />
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="p-1.5 rounded-lg bg-[#3E7D32]/20 text-[#3E7D32]">
                  <Trophy className="w-4 h-4 text-[#F4B400]" />
                </span>
                <span className="text-xs font-bold text-[#F4B400] uppercase tracking-wider">
                  {locale === "ml" ? "ക്യാഷ് പ്രൈസ് ₹3 ലക്ഷത്തിലധികം" : "Over ₹3 Lakhs Cash Prizes"}
                </span>
              </div>

              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#F6F4EE] mb-2">
                {locale === "ml" ? "കൃഷ്ണായനം നോളജ് ക്വസ്റ്റ് 2026" : "Krishnayanam Knowledge Quest 2026"}
              </h3>
              <p className="text-xs sm:text-sm text-[#B3B0A6] leading-relaxed mb-6">
                {locale === "ml"
                  ? "സ്കൂൾ-കോളേജ് വിദ്യാർത്ഥികൾക്കും പൊതുജനങ്ങൾക്കും PSC ഉദ്യോഗാർത്ഥികൾക്കുമായി മൊബൈൽ ഓൺലൈൻ പൊതുവിജ്ഞാന മത്സരം."
                  : "All-Kerala mobile online general knowledge exam with 100 questions in 60 minutes across district centers."}
              </p>

              <div className="grid grid-cols-3 gap-2 text-center text-xs mb-6">
                <div className="p-3 rounded-xl bg-black/40 border border-white/10">
                  <span className="text-[10px] text-[#B3B0A6] block uppercase">{locale === "ml" ? "ഫീസ്" : "Fee"}</span>
                  <span className="font-bold text-[#F4B400] text-sm">₹100</span>
                </div>
                <div className="p-3 rounded-xl bg-black/40 border border-white/10">
                  <span className="text-[10px] text-[#B3B0A6] block uppercase">{locale === "ml" ? "ചോദ്യങ്ങൾ" : "Questions"}</span>
                  <span className="font-bold text-[#F6F4EE] text-sm">100 Qns</span>
                </div>
                <div className="p-3 rounded-xl bg-black/40 border border-white/10">
                  <span className="text-[10px] text-[#B3B0A6] block uppercase">{locale === "ml" ? "അവസാന തീയതി" : "Deadline"}</span>
                  <span className="font-bold text-[#F4B400] text-xs">ഡിസം. 31</span>
                </div>
              </div>
            </div>

            <Link
              href="/quest"
              className="w-full py-3 rounded-xl text-xs sm:text-sm font-bold bg-[#3E7D32] hover:bg-[#276239] text-white flex items-center justify-center gap-2 transition-colors active:scale-95"
            >
              <span>{locale === "ml" ? "ക്വസ്റ്റിൽ രജിസ്റ്റർ ചെയ്യാം (₹100)" : "Register for Knowledge Quest (₹100)"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. "WHAT WE DO": THE 6 CATEGORIES AS LARGE EDITORIAL CARDS
          ========================================================================= */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <SectionHeading
          preTitle={t.whatWeDo.sectionPre}
          title={t.whatWeDo.title}
          subtitle={t.whatWeDo.subtitle}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {featuredPrograms.map((prog) => (
            <ProgramCard key={prog.id} program={prog} editorial />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/programs"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-semibold border-2 border-[#3E7D32] text-[#1F4D2B] dark:text-[#F4B400] dark:border-[#F4B400] hover:bg-[#3E7D32] hover:text-white dark:hover:bg-[#F4B400] dark:hover:text-black transition-all"
          >
            <span>{t.common.viewAll}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* =========================================================================
          4. UPCOMING EVENTS AS A HORIZONTAL SCROLL TIMELINE
          ========================================================================= */}
      <section className="py-16 sm:py-24 bg-[#F4EEDA]/40 dark:bg-[#151613] border-y border-[#1A1A1A]/6 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider uppercase mb-3 bg-[#3E7D32]/10 text-[#1F4D2B] dark:bg-[#F4B400]/15 dark:text-[#F4B400]">
                <span>{t.upcomingEvents.sectionPre}</span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE]">
                {t.upcomingEvents.title}
              </h2>
            </div>

            <div className="flex items-center gap-3">
              {/* Desktop Scroll Arrows */}
              <div className="hidden sm:flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => scrollEvents("left")}
                  className="w-9 h-9 rounded-full flex items-center justify-center border border-[#1A1A1A]/10 dark:border-white/10 bg-[#FFFDF8] dark:bg-[#161714] text-[#1A1A1A] dark:text-[#FAF7F0] hover:bg-[#3E7D32] hover:text-white dark:hover:bg-[#F4B400] dark:hover:text-black transition-colors shadow-xs"
                  aria-label="Scroll left"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollEvents("right")}
                  className="w-9 h-9 rounded-full flex items-center justify-center border border-[#1A1A1A]/10 dark:border-white/10 bg-[#FFFDF8] dark:bg-[#161714] text-[#1A1A1A] dark:text-[#FAF7F0] hover:bg-[#3E7D32] hover:text-white dark:hover:bg-[#F4B400] dark:hover:text-black transition-colors shadow-xs"
                  aria-label="Scroll right"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <Link
                href="/events"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F4D2B] dark:text-[#F4B400] hover:underline"
              >
                <span>{t.common.viewAll}</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Horizontal scroll container with scrollbar completely removed */}
          <div
            ref={scrollContainerRef}
            className="flex gap-5 sm:gap-6 overflow-x-auto pb-4 pt-2 snap-x snap-mandatory no-scrollbar scroll-smooth"
            style={{ WebkitOverflowScrolling: "touch" }}
          >
            {upcomingEvents.map((evt) => (
              <div
                key={evt.id}
                className="w-[84vw] max-w-[340px] sm:w-[360px] shrink-0 snap-start"
              >
                <EventCard event={evt} viewMode="card" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. IMPACT NUMBERS (EDITABLE DATA DRIVEN)
          ========================================================================= */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <SectionHeading
          preTitle={t.impact.sectionPre}
          title={t.impact.title}
          subtitle={t.impact.subtitle}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteConfig.impactStats.map((stat, idx) => (
            <div
              key={idx}
              className="relative p-6 sm:p-8 rounded-3xl bg-[#FFFDF8] dark:bg-[#181916] border border-[#1A1A1A]/8 dark:border-white/10 text-center hover:border-[#F4B400] transition-colors"
            >
              <div className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1F4D2B] dark:text-[#F4B400] mb-2">
                {stat.value}
              </div>
              <div className="text-sm font-semibold text-[#1A1A1A] dark:text-[#F6F4EE] mb-2">
                {getLocalized(stat.label)}
              </div>
              <div className="text-xs sm:text-sm text-[#444] dark:text-[#DDD9CE] leading-relaxed">
                {getLocalized(stat.desc)}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          6. FEATURED STORE PRODUCTS
          ========================================================================= */}
      <section className="py-16 sm:py-24 bg-[#F4EEDA]/40 dark:bg-[#151613] border-y border-[#1A1A1A]/6 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
            <SectionHeading
              preTitle={t.storePreview.sectionPre}
              title={t.storePreview.title}
              subtitle={t.storePreview.subtitle}
              alignment="left"
              className="mb-0"
            />

            <Link
              href="/store"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-[#3E7D32] hover:bg-[#1F4D2B] text-white transition-colors shrink-0"
            >
              <span>{locale === "ml" ? "സ്റ്റോർ സന്ദർശിക്കൂ" : "Explore Sacred Store"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          7. GALLERY STRIP & COMMUNITY MOMENTS
          ========================================================================= */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <SectionHeading
          preTitle={t.galleryPreview.sectionPre}
          title={t.galleryPreview.title}
          subtitle={t.galleryPreview.subtitle}
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 mb-8">
          {galleryStrip.map((item) => (
            <Link
              key={item.id}
              href="/gallery"
              className="group relative aspect-square rounded-2xl overflow-hidden bg-stone-100 dark:bg-stone-900 block"
            >
              <Image
                src={item.imageUrl}
                alt={getLocalized(item.title)}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-2.5">
                <span className="text-[10px] text-white line-clamp-1 font-medium">
                  {getLocalized(item.title)}
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#1F4D2B] dark:text-[#F4B400] hover:underline"
          >
            <span>{t.common.viewAll}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
