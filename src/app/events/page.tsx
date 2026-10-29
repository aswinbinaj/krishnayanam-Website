"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/i18n/LanguageContext";
import { PageHero } from "@/components/ui/PageHero";
import { EventCard } from "@/components/ui/EventCard";
import { eventsData } from "@/data/events";
import { LayoutGrid, List, Calendar as CalendarIcon, Clock, MapPin } from "lucide-react";

export default function EventsPage() {
  const { locale, getLocalized, t } = useLanguage();
  const [viewMode, setViewMode] = useState<"card" | "timeline" | "list">("card");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", label: { ml: "എല്ലാ പരിപാടികളും", en: "All Events" } },
    { id: "yagam", label: { ml: "മഹാ യജ്ഞങ്ങൾ", en: "Vedic Yagas" } },
    { id: "celebration", label: { ml: "വാർഷികാഘോഷം", en: "Celebrations" } },
    { id: "competition", label: { ml: "വിജ്ഞാന മത്സരങ്ങൾ", en: "Competitions" } },
    { id: "camp", label: { ml: "മെഡിക്കൽ ക്യാമ്പുകൾ", en: "Medical Camps" } },
    { id: "satsang", label: { ml: "സത്സംഗം & നാമജപം", en: "Satsangs" } },
  ];

  const filteredEvents =
    selectedCategory === "all"
      ? eventsData
      : eventsData.filter((e) => e.category === selectedCategory);

  return (
    <div className="flex flex-col">
      <PageHero
        badge={locale === "ml" ? "ആത്മീയ കലണ്ടർ" : "Spiritual Calendar"}
        title={locale === "ml" ? "പരിപാടികളും നാൾവഴികളും" : "Events & Gatherings"}
        subtitle={
          locale === "ml"
            ? "പഞ്ചമഹായജ്ഞം, വാർഷിക ദിനാഘോഷം, ക്വിസ് മത്സരങ്ങൾ, പ്രതിമാസ സത്സംഗങ്ങൾ എന്നിവയുടെ വിശദാംശങ്ങൾ."
            : "Join us in our upcoming Vedic rituals, health camps, youth festivals, and daily community satsangs."
        }
        breadcrumbs={[{ label: t.nav.events }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 w-full">
        {/* Controls: Category Filter Chips & View Mode Switcher */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-10 pb-6 border-b border-[#1A1A1A]/8 dark:border-white/10">
          {/* Category Chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none w-full md:w-auto">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                    isSelected
                      ? "bg-[#3E7D32] text-white shadow-sm"
                      : "bg-[#FFFDF8] dark:bg-[#181916] text-[#1A1A1A] dark:text-[#F6F4EE] border border-[#1A1A1A]/10 dark:border-white/10 hover:border-[#3E7D32]"
                  }`}
                >
                  {getLocalized(cat.label)}
                </button>
              );
            })}
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center p-1.5 rounded-2xl bg-[#FFFDF8] dark:bg-[#181916] border border-[#1A1A1A]/10 dark:border-white/10 shrink-0 self-end md:self-auto">
            <button
              onClick={() => setViewMode("card")}
              aria-label="Grid View"
              className={`p-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                viewMode === "card"
                  ? "bg-[#3E7D32] text-white"
                  : "text-stone-600 dark:text-stone-300 hover:text-black dark:hover:text-white"
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
              <span className="hidden sm:inline">Grid</span>
            </button>

            <button
              onClick={() => setViewMode("list")}
              aria-label="List View"
              className={`p-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                viewMode === "list"
                  ? "bg-[#3E7D32] text-white"
                  : "text-stone-600 dark:text-stone-300 hover:text-black dark:hover:text-white"
              }`}
            >
              <List className="w-4 h-4" />
              <span className="hidden sm:inline">List</span>
            </button>

            <button
              onClick={() => setViewMode("timeline")}
              aria-label="Timeline View"
              className={`p-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                viewMode === "timeline"
                  ? "bg-[#3E7D32] text-white"
                  : "text-stone-600 dark:text-stone-300 hover:text-black dark:hover:text-white"
              }`}
            >
              <CalendarIcon className="w-4 h-4" />
              <span className="hidden sm:inline">Timeline</span>
            </button>
          </div>
        </div>

        {/* Dynamic Views */}
        {viewMode === "card" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredEvents.map((evt) => (
              <EventCard key={evt.id} event={evt} viewMode="card" />
            ))}
          </div>
        )}

        {viewMode === "list" && (
          <div className="space-y-4 max-w-4xl mx-auto">
            {filteredEvents.map((evt) => (
              <EventCard key={evt.id} event={evt} viewMode="list" />
            ))}
          </div>
        )}

        {viewMode === "timeline" && (
          <div className="relative max-w-3xl mx-auto pl-6 sm:pl-8 border-l-2 border-[#3E7D32]/30 space-y-12 py-4">
            {filteredEvents.map((evt, idx) => (
              <div key={evt.id} className="relative group">
                {/* Timeline node bullet */}
                <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-5 h-5 rounded-full bg-[#3E7D32] border-4 border-[#FBF7EC] dark:border-[#111210] shadow" />

                <div className="p-6 rounded-2xl bg-[#FFFDF8] dark:bg-[#181916] border border-[#1A1A1A]/8 dark:border-white/10 shadow-sm hover:border-[#3E7D32] transition-colors">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-mono font-bold text-[#D99A00]">
                      {new Date(evt.startDate).toLocaleDateString(locale === "ml" ? "ml-IN" : "en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </span>
                    <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-[#3E7D32]/10 text-[#1F4D2B] dark:bg-[#F4B400]/15 dark:text-[#F4B400]">
                      {evt.category}
                    </span>
                  </div>

                  <Link href={`/events/${evt.slug}`}>
                    <h3 className="font-heading text-xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE] group-hover:text-[#3E7D32] transition-colors mb-2">
                      {getLocalized(evt.title)}
                    </h3>
                  </Link>

                  <p className="text-xs sm:text-sm text-[#525252] dark:text-[#B3B0A6] mb-4">
                    {getLocalized(evt.description)}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-[#737373] dark:text-[#B3B0A6]">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#3E7D32]" />
                      {getLocalized(evt.venueName)}
                    </span>
                    {evt.startTime && (
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#3E7D32]" />
                        {evt.startTime}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
