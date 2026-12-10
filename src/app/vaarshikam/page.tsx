"use client";

import React from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { PageHero } from "@/components/ui/PageHero";
import { Calendar } from "lucide-react";

export default function VaarshikamPage() {
  const { locale, t } = useLanguage();

  return (
    <div className="flex flex-col">
      <PageHero
        badge={locale === "ml" ? "25 ഡിസംബർ 2026" : "25 December 2026"}
        title={locale === "ml" ? "കൃഷ്ണായനം വാർഷികാഘോഷം 2026" : "Krishnayanam Vaarshikam 2026"}
        subtitle={
          locale === "ml"
            ? "വാർഷിക ദിനം: 2026 ഡിസംബർ 25"
            : "Anniversary Date: 25 December 2026"
        }
        breadcrumbs={[{ label: t.nav.vaarshikam }]}
      />

      {/* Anniversary Date Only Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto w-full">
        <div className="p-8 sm:p-12 rounded-3xl bg-[#FFFDF8] dark:bg-[#181916] border border-[#F4B400]/40 shadow-xl text-center space-y-4">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-[#F4B400]/15 border border-[#F4B400]/40 flex items-center justify-center">
            <Calendar className="w-7 h-7 text-[#F4B400]" />
          </div>

          <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#3E7D32]/15 text-[#8CE99A] border border-[#3E7D32]/30">
            {locale === "ml" ? "വാർഷിക തീയതി" : "Anniversary Date"}
          </span>

          <h2 className="font-heading text-3xl sm:text-5xl font-bold text-[#1A1A1A] dark:text-[#F4B400]">
            {locale === "ml" ? "2026 ഡിസംബർ 25" : "25 December 2026"}
          </h2>
        </div>
      </section>
    </div>
  );
}
