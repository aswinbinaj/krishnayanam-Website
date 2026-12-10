"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/i18n/LanguageContext";
import { siteConfig } from "@/data/site";
import { PageHero } from "@/components/ui/PageHero";
import { LocalizedString } from "@/types";
import { Phone, Mail, MapPin, ChevronRight } from "lucide-react";

export interface PolicySection {
  title: LocalizedString;
  paragraphs?: {
    ml: string[];
    en: string[];
  };
  bullets?: {
    ml: string[];
    en: string[];
  };
}

interface PolicyLayoutProps {
  activePath: string;
  badge: LocalizedString;
  title: LocalizedString;
  subtitle: LocalizedString;
  breadcrumbLabel: LocalizedString;
  effectiveDate: LocalizedString;
  intro: LocalizedString;
  sections: PolicySection[];
}

export const PolicyLayout: React.FC<PolicyLayoutProps> = ({
  activePath,
  badge,
  title,
  subtitle,
  breadcrumbLabel,
  effectiveDate,
  intro,
  sections,
}) => {
  const { locale, getLocalized } = useLanguage();

  return (
    <div className="flex flex-col">
      <PageHero
        badge={getLocalized(badge)}
        title={getLocalized(title)}
        subtitle={getLocalized(subtitle)}
        breadcrumbs={[{ label: getLocalized(breadcrumbLabel) }]}
      />

      {/* Main Content Container aligned cleanly to PageHero (max-w-7xl) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Primary Policy Document */}
          <article className="lg:col-span-8 rounded-3xl bg-[#FFFDF8] dark:bg-[#181916] border border-[#1A1A1A]/8 dark:border-white/10 p-6 sm:p-10 shadow-sm space-y-8">
            <div className="pb-6 border-b border-[#1A1A1A]/8 dark:border-white/10 space-y-3">
              <p className="text-xs sm:text-sm font-medium text-[#737373] dark:text-[#B3B0A6]">
                {getLocalized(effectiveDate)}
              </p>
              <p className="text-sm sm:text-base text-[#525252] dark:text-[#CFCAC0] leading-relaxed">
                {getLocalized(intro)}
              </p>
            </div>

            <div className="space-y-8">
              {sections.map((section, idx) => (
                <section key={idx} className="space-y-3">
                  <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE] leading-snug">
                    {idx + 1}. {getLocalized(section.title)}
                  </h2>

                  {section.paragraphs &&
                    section.paragraphs[locale].map((paragraph, pIdx) => (
                      <p
                        key={pIdx}
                        className="text-sm sm:text-base text-[#525252] dark:text-[#CFCAC0] leading-relaxed"
                      >
                        {paragraph}
                      </p>
                    ))}

                  {section.bullets && section.bullets[locale].length > 0 && (
                    <ul className="list-disc pl-5 space-y-2 pt-1 text-sm sm:text-base text-[#525252] dark:text-[#CFCAC0] leading-relaxed marker:text-[#F4B400]">
                      {section.bullets[locale].map((item, bIdx) => (
                        <li key={bIdx}>{item}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>
          </article>

          {/* Right Sticky Sidebar: Policy Switcher & Legal Contact */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <div className="rounded-3xl bg-[#FFFDF8] dark:bg-[#181916] border border-[#1A1A1A]/8 dark:border-white/10 p-6 sm:p-7 space-y-4">
              <h3 className="font-heading text-lg font-bold text-[#1A1A1A] dark:text-[#F6F4EE] pb-3 border-b border-[#1A1A1A]/8 dark:border-white/10">
                {locale === "ml" ? "മറ്റു നയങ്ങൾ" : "Policies & Legal"}
              </h3>

              <nav aria-label="Legal Policies" className="space-y-2">
                {siteConfig.footerLinks.legal.map((item) => {
                  const isActive = activePath === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center justify-between px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                        isActive
                          ? "bg-[#F4B400]/12 text-[#D99A00] dark:text-[#F4B400] border border-[#F4B400]/35"
                          : "text-[#525252] dark:text-[#B3B0A6] hover:text-[#1A1A1A] dark:hover:text-[#F6F4EE] hover:bg-black/5 dark:hover:bg-white/[0.04] border border-transparent"
                      }`}
                    >
                      <span>{getLocalized(item.label)}</span>
                      <ChevronRight className="w-4 h-4 shrink-0" />
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="rounded-3xl bg-[#FFFDF8] dark:bg-[#181916] border border-[#1A1A1A]/8 dark:border-white/10 p-6 sm:p-7 space-y-4">
              <h3 className="font-heading text-lg font-bold text-[#1A1A1A] dark:text-[#F6F4EE] pb-3 border-b border-[#1A1A1A]/8 dark:border-white/10">
                {locale === "ml" ? "ഔദ്യോഗിക വിലാസം" : "Trust Contact"}
              </h3>

              <div className="space-y-1">
                <div className="font-heading text-base font-bold text-[#1A1A1A] dark:text-[#F6F4EE]">
                  {getLocalized(siteConfig.fullName)}
                </div>
                <div className="text-xs font-medium text-[#737373] dark:text-[#B3B0A6]">
                  Reg. No. {siteConfig.registrationNumber}
                </div>
              </div>

              <div className="space-y-3 pt-2 text-xs sm:text-sm text-[#525252] dark:text-[#B3B0A6]">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#3E7D32] shrink-0 mt-0.5" />
                  <span className="leading-relaxed">
                    {getLocalized(siteConfig.officeLocation.address)}
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#3E7D32] shrink-0" />
                  <a
                    href={`tel:${siteConfig.contacts.helpline.replace(/\s+/g, "")}`}
                    className="hover:text-[#F4B400] transition-colors"
                  >
                    {siteConfig.contacts.helpline}
                  </a>
                </div>

                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#3E7D32] shrink-0" />
                  <a
                    href={`mailto:${siteConfig.contacts.email}`}
                    className="hover:text-[#F4B400] transition-colors"
                  >
                    {siteConfig.contacts.email}
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
