"use client";

import React, { useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { PageHero } from "@/components/ui/PageHero";
import { ProgramCard } from "@/components/ui/ProgramCard";
import { programsData, programCategories } from "@/data/programs";

export default function ProgramsPage() {
  const { locale, getLocalized, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredPrograms =
    selectedCategory === "all"
      ? programsData
      : programsData.filter((p) => p.category === selectedCategory);

  return (
    <div className="flex flex-col">
      <PageHero
        badge={locale === "ml" ? "സേവന ധർമ്മങ്ങൾ" : "Core Initiatives"}
        title={locale === "ml" ? "കൃഷ്ണായനം സമഗ്ര പദ്ധതികൾ" : "Krishnayanam Seva Programs"}
        subtitle={
          locale === "ml"
            ? "ആത്മീയത, ജീവകാരുണ്യം, വിജ്ഞാനം, സംസ്കാരം, സൗജന്യ ചികിത്സ, പുണ്യയാത്രകൾ എന്നീ ആറ് മേഖലകളിലൂടെ."
            : "Spiritual Yagas, Community Annadanam, Scholastic Competitions, Classical Culture, Healthcare Camps, and Pilgrimages."
        }
        breadcrumbs={[{ label: t.nav.programs }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 w-full">
        {/* Category Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none">
          {programCategories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-200 ${
                  isSelected
                    ? "bg-[#3E7D32] text-white shadow-md"
                    : "bg-[#FFFDF8] dark:bg-[#181916] text-[#1A1A1A] dark:text-[#F6F4EE] border border-[#1A1A1A]/10 dark:border-white/10 hover:border-[#3E7D32]"
                }`}
              >
                {getLocalized(cat.label)}
              </button>
            );
          })}
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPrograms.map((prog) => (
            <ProgramCard key={prog.id} program={prog} editorial />
          ))}
        </div>
      </div>
    </div>
  );
}
