"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { EventItem } from "@/types";
import { useLanguage } from "@/i18n/LanguageContext";
import { useToastStore } from "@/store/toastStore";
import { Calendar, MapPin, Clock, ArrowRight, Download } from "lucide-react";

interface EventCardProps {
  event: EventItem;
  viewMode?: "card" | "timeline" | "list";
}

const categoryLabels: Record<string, { ml: string; en: string }> = {
  yagam: { ml: "വേദ യജ്ഞം", en: "Vedic Yagam" },
  celebration: { ml: "വാർഷികാഘോഷം", en: "Annual Festival" },
  competition: { ml: "വിജ്ഞാന മത്സരം", en: "Knowledge Quiz" },
  camp: { ml: "മെഡിക്കൽ ക്യാമ്പ്", en: "Medical Camp" },
  satsang: { ml: "സത്സംഗം", en: "Satsang & Chanting" },
};

export const EventCard: React.FC<EventCardProps> = ({ event, viewMode = "card" }) => {
  const { locale, getLocalized, t } = useLanguage();
  const { showToast } = useToastStore();

  const handleDownloadICS = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    try {
      const title = getLocalized(event.title);
      const description = getLocalized(event.description);
      const venue =
        event.venueName && event.venueAddress && !event.dateOnly && !event.hideScheduleAndVenue
          ? `${getLocalized(event.venueName)}, ${getLocalized(event.venueAddress)}`
          : "";

      const start = event.startDate.replace(/-/g, "") + "T090000";
      const end = (event.endDate ? event.endDate.replace(/-/g, "") : event.startDate.replace(/-/g, "")) + "T180000";

      const icsContent = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Krishnayanam//Events//EN",
        "CALSCALE:GREGORIAN",
        "BEGIN:VEVENT",
        `UID:${event.id}-${Date.now()}@krishnayanam.org`,
        `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").split(".")[0]}Z`,
        `DTSTART:${start}`,
        `DTEND:${end}`,
        `SUMMARY:${title}`,
        `DESCRIPTION:${description}`,
        `LOCATION:${venue}`,
        "STATUS:CONFIRMED",
        "END:VEVENT",
        "END:VCALENDAR",
      ].join("\r\n");

      const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `${event.slug}.ics`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      showToast(locale === "ml" ? "കലണ്ടർ ഇവന്റ് ഡൗൺലോഡ് ചെയ്തു" : "Calendar (.ics) downloaded successfully", "success");
    } catch {
      showToast(locale === "ml" ? "ഡൗൺലോഡ് പരാജയപ്പെട്ടു" : "Download failed", "error");
    }
  };

  const eventDateObj = new Date(event.startDate);
  const formattedDate = eventDateObj.toLocaleDateString(
    locale === "ml" ? "ml-IN" : "en-US",
    {
      year: "numeric",
      month: "short",
      day: "numeric",
    }
  );

  const categoryName = categoryLabels[event.category]
    ? locale === "ml"
      ? categoryLabels[event.category].ml
      : categoryLabels[event.category].en
    : event.category.toUpperCase();

  if (viewMode === "list") {
    return (
      <div className="group relative flex flex-col sm:flex-row items-start sm:items-center justify-between p-5 sm:p-6 rounded-2xl bg-[#FFFDF8] dark:bg-[#161714] border border-[#1A1A1A]/10 dark:border-amber-400/20 hover:border-[#3E7D32] dark:hover:border-amber-400/50 shadow-sm hover:shadow-lg transition-all duration-300 gap-4">
        <div className="flex items-start gap-4">
          <div className="flex flex-col items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-b from-[#FFFDF8] to-[#F4EEDA] dark:from-[#242520] dark:to-[#171815] border border-amber-500/30 text-[#1F4D2B] dark:text-[#F4B400] shrink-0 font-bold text-center p-2 shadow-xs">
            <span className="text-xl font-heading leading-none">
              {eventDateObj.getDate()}
            </span>
            <span className="text-[10px] uppercase font-semibold tracking-wider mt-1 text-[#1A1A1A] dark:text-[#EAE6DD]">
              {eventDateObj.toLocaleDateString(locale === "ml" ? "ml-IN" : "en-US", { month: "short" })}
            </span>
          </div>
          <div>
            <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#F4B400]/15 text-[#8A6200] dark:text-[#FDE047] border border-[#F4B400]/25 mb-1.5">
              {categoryName}
            </span>
            <Link href={`/events/${event.slug}`}>
              <h3 className="font-heading text-lg sm:text-xl font-bold text-[#1A1A1A] dark:text-[#FAF7F0] group-hover:text-[#3E7D32] dark:group-hover:text-[#F4B400] transition-colors leading-snug">
                {getLocalized(event.title)}
              </h3>
            </Link>
            <div className="flex flex-wrap items-center gap-3 text-xs sm:text-[13px] text-[#555] dark:text-[#B3B0A6] mt-1.5">
              {!event.dateOnly && !event.hideScheduleAndVenue && event.venueName && (
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#3E7D32] dark:text-[#F4B400]" />
                  {getLocalized(event.venueName)}
                </span>
              )}
              {!event.dateOnly && !event.hideScheduleAndVenue && event.startTime && (
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#3E7D32] dark:text-[#F4B400]" />
                  {event.startTime}
                </span>
              )}
              {event.dateOnly && (
                <span className="flex items-center gap-1 font-medium text-[#1F4D2B] dark:text-[#F4B400]">
                  <Calendar className="w-3.5 h-3.5" />
                  {formattedDate}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 self-end sm:self-center">
          <button
            onClick={handleDownloadICS}
            title={t.common.addToCalendar}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border border-[#1A1A1A]/15 dark:border-white/15 hover:bg-[#3E7D32]/10 hover:border-[#3E7D32] text-[#1A1A1A] dark:text-[#FAF7F0] transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t.common.addToCalendar}</span>
          </button>
          <Link
            href={`/events/${event.slug}`}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-[#3E7D32] hover:bg-[#1F4D2B] text-white dark:bg-[#F4B400] dark:text-[#111] dark:hover:bg-[#D99A00] transition-colors shadow-xs"
          >
            <span>{t.common.viewDetails}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="group relative flex flex-col rounded-3xl overflow-hidden bg-[#FFFDF8] dark:bg-[#161714] border border-[#1A1A1A]/10 dark:border-amber-400/20 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.06)] dark:shadow-[0_4px_24px_-4px_rgba(0,0,0,0.4)] hover:shadow-2xl hover:-translate-y-1 hover:border-[#3E7D32]/50 dark:hover:border-amber-400/50 transition-all duration-300">
      {/* Featured Image Container */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100 dark:bg-stone-900 border-b border-black/5 dark:border-white/10">
        <Image
          src={event.featuredImage}
          alt={getLocalized(event.title)}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

        {/* Traditional Brass / Gold Plaque Date Badge */}
        <div className="absolute top-3 left-3 px-3 py-1.5 rounded-xl bg-gradient-to-b from-[#FFFDF8] to-[#F4EEDA] dark:from-[#242520] dark:to-[#171815] border border-amber-500/35 backdrop-blur-md shadow-md text-center min-w-[50px]">
          <div className="font-heading text-xl sm:text-2xl font-bold text-[#1F4D2B] dark:text-[#F4B400] leading-none">
            {eventDateObj.getDate()}
          </div>
          <div className="text-[10px] font-bold uppercase tracking-wider text-[#1A1A1A] dark:text-[#EAE6DD] mt-0.5">
            {eventDateObj.toLocaleDateString(locale === "ml" ? "ml-IN" : "en-US", { month: "short" })}
          </div>
        </div>

        {/* Clean, Localized Category Tag */}
        <div className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold tracking-wide bg-black/70 text-amber-300 backdrop-blur-md border border-amber-500/30 shadow-xs">
          {categoryName}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5 sm:p-6 justify-between">
        <div>
          <Link href={`/events/${event.slug}`} className="block mb-2">
            <h3 className="font-heading text-lg sm:text-xl font-bold text-[#1A1A1A] dark:text-[#FAF7F0] group-hover:text-[#3E7D32] dark:group-hover:text-[#F4B400] transition-colors line-clamp-2 leading-snug">
              {getLocalized(event.title)}
            </h3>
          </Link>
          <p className="text-xs sm:text-sm text-[#383838] dark:text-[#DDD9CE] line-clamp-2 mb-4 leading-relaxed font-normal">
            {getLocalized(event.description)}
          </p>

          {!event.hideScheduleAndVenue && (
            <div className="space-y-2 text-xs sm:text-[13px] text-[#555] dark:text-[#B3B0A6] mb-5">
              <div className="flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 text-[#3E7D32] dark:text-[#F4B400] shrink-0" />
                <span className="font-medium text-[#222] dark:text-[#EAE6DD]">
                  {formattedDate} {event.endDate ? `– ${new Date(event.endDate).toLocaleDateString(locale === "ml" ? "ml-IN" : "en-US", { month: "short", day: "numeric" })}` : ""}
                </span>
              </div>
              {!event.dateOnly && event.venueName && (
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#3E7D32] dark:text-[#F4B400] shrink-0" />
                  <span className="truncate">{getLocalized(event.venueName)}</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-[#1A1A1A]/8 dark:border-white/10 gap-2">
          <button
            onClick={handleDownloadICS}
            title={t.common.addToCalendar}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border border-[#1A1A1A]/15 dark:border-white/15 hover:bg-[#3E7D32]/10 hover:border-[#3E7D32] text-[#1A1A1A] dark:text-[#FAF7F0] transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-[#3E7D32] dark:text-[#F4B400]" />
            <span>.ics</span>
          </button>

          <Link
            href={`/events/${event.slug}`}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-[#3E7D32] hover:bg-[#1F4D2B] text-white dark:bg-[#F4B400] dark:text-[#111] dark:hover:bg-[#D99A00] transition-all shadow-xs"
          >
            <span>{t.common.viewDetails}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};
