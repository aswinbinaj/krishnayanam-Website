"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  badge?: string;
  title: string;
  subtitle?: string;
  breadcrumbs?: BreadcrumbItem[];
  compact?: boolean;
  children?: React.ReactNode;
}

export const PageHero: React.FC<PageHeroProps> = ({
  badge,
  title,
  subtitle,
  breadcrumbs,
  compact = false,
  children,
}) => {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden pt-28 pb-14 sm:pt-36 sm:pb-20 border-b border-[#1A1A1A]/8 dark:border-white/10 bg-gradient-to-b from-[#FFFDF8] via-[#F4EEDA]/40 to-[#FBF7EC] dark:from-[#141512] dark:via-[#191A16] dark:to-[#111210]">
      {/* Faint, slowly rotating mandala watermark in hero background */}
      <div className="absolute -top-24 -right-24 sm:-top-32 sm:-right-32 w-80 h-80 sm:w-[480px] sm:h-[480px] opacity-[0.06] dark:opacity-[0.08] pointer-events-none select-none animate-spin-slow">
        <Image
          src="/assets/logo.svg"
          alt="Sacred Mandala Watermark"
          fill
          className="object-contain"
          priority
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Breadcrumbs */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumbs"
            className="flex items-center gap-2 text-xs text-[#737373] dark:text-[#B3B0A6] mb-5 overflow-x-auto py-1"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-1 hover:text-[#3E7D32] dark:hover:text-[#F4B400] transition-colors shrink-0"
            >
              <Home className="w-3.5 h-3.5" />
              <span>{t.nav.home}</span>
            </Link>
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={idx}>
                <ChevronRight className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className="hover:text-[#3E7D32] dark:hover:text-[#F4B400] transition-colors truncate max-w-[200px]"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="font-semibold text-[#1A1A1A] dark:text-[#F6F4EE] truncate max-w-[250px]">
                    {crumb.label}
                  </span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}

        <div className="max-w-3xl">
          {badge && (
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider uppercase mb-3 bg-[#3E7D32]/10 text-[#1F4D2B] dark:bg-[#F4B400]/15 dark:text-[#F4B400]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F4B400] animate-pulse" />
              <span>{badge}</span>
            </div>
          )}

          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE] tracking-tight leading-[1.18] mb-4">
            {title}
          </h1>

          {subtitle && (
            <p className="text-base sm:text-lg md:text-xl text-[#525252] dark:text-[#B3B0A6] font-normal leading-relaxed">
              {subtitle}
            </p>
          )}

          {children && <div className="mt-6">{children}</div>}
        </div>
      </div>
    </section>
  );
};
