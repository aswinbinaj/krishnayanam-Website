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

export const EventCard: React.FC<EventCardProps> = ({ event, viewMode = "card" }) => {
  const { locale, getLocalized, t } = useLanguage();
  const { showToast } = useToastStore();

  const handleDownloadICS = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    try {
      const title = getLocalized(event.title);
      const description = getLocalized(event.description);
      const venue = `${getLocalized(event.venueName)}, ${getLocalized(event.venueAddress)}`;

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

  const formattedDate = new Date(event.startDate).toLocaleDateString(
    locale === "ml" ? "ml-IN" : "en-US",
    {
      year: "numeric",
      month: "short",
      day: "numeric",
    }
  );

  if (viewMode === "list") {
    return (
      <div className="group relative flex flex-col sm:flex-row items-start sm:items-center justify-between p-5 sm:p-6 rounded-2xl bg-[#FFFDF8] dark:bg-[#181916] border border-[#1A1A1A]/8 dark:border-white/10 hover:border-[#3E7D32] transition-all duration-300 gap-4">
        <div className="flex items-start gap-4">
          <div className="flex flex-col items-center justify-center w-16 h-16 rounded-xl bg-[#3E7D32]/10 text-[#1F4D2B] dark:bg-[#F4B400]/15 dark:text-[#F4B400] shrink-0 font-bold text-center p-2">
            <span className="text-xl font-heading leading-none">
              {new Date(event.startDate).getDate()}
            </span>
            <span className="text-[10px] uppercase tracking-wider mt-0.5">
              {new Date(event.startDate).toLocaleDateString(locale === "ml" ? "ml-IN" : "en-US", { month: "short" })}
            </span>
          </div>
          <div>
            <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#F4B400]/15 text-[#D99A00] dark:text-[#F4B400] mb-1">
              {event.category.toUpperCase()}
            </span>
            <Link href={`/events/${event.slug}`}>
              <h3 className="font-heading text-lg sm:text-xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE] group-hover:text-[#3E7D32] dark:group-hover:text-[#F4B400] transition-colors">
                {getLocalized(event.title)}
              </h3>
            </Link>
            <div className="flex flex-wrap items-center gap-3 text-xs text-[#737373] dark:text-[#B3B0A6] mt-1">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#3E7D32]" />
                {getLocalized(event.venueName)}
              </span>
              {event.startTime && (
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#3E7D32]" />
                  {event.startTime}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 self-end sm:self-center">
          <button
            onClick={handleDownloadICS}
            title={t.common.addToCalendar}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium border border-[#1A1A1A]/10 dark:border-white/10 hover:bg-[#3E7D32]/10 hover:text-[#1F4D2B] dark:hover:text-[#F4B400] transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t.common.addToCalendar}</span>
          </button>
          <Link
            href={`/events/${event.slug}`}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-[#3E7D32] hover:bg-[#1F4D2B] text-white transition-colors"
          >
            <span>{t.common.viewDetails}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="group relative flex flex-col rounded-2xl overflow-hidden bg-[#FFFDF8] dark:bg-[#181916] border border-[#1A1A1A]/8 dark:border-white/10 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      {/* Featured Image */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100 dark:bg-stone-900">
        <Image
          src={event.featuredImage}
          alt={getLocalized(event.title)}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {/* Date badge */}
        <div className="absolute top-3 left-3 px-3 py-1.5 rounded-xl bg-white/95 dark:bg-black/90 backdrop-blur-md shadow-md text-center">
          <div className="font-heading text-lg font-bold text-[#1F4D2B] dark:text-[#F4B400] leading-none">
            {new Date(event.startDate).getDate()}
          </div>
          <div className="text-[10px] font-semibold uppercase tracking-wider text-[#1A1A1A] dark:text-white mt-0.5">
            {new Date(event.startDate).toLocaleDateString(locale === "ml" ? "ml-IN" : "en-US", { month: "short" })}
          </div>
        </div>

        {/* Category tag */}
        <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-black/60 text-white backdrop-blur-md">
          {event.category}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5 sm:p-6 justify-between">
        <div>
          <Link href={`/events/${event.slug}`}>
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE] group-hover:text-[#3E7D32] dark:group-hover:text-[#F4B400] transition-colors line-clamp-2 mb-2">
              {getLocalized(event.title)}
            </h3>
          </Link>
          <p className="text-xs sm:text-sm text-[#525252] dark:text-[#B3B0A6] line-clamp-2 mb-4 leading-relaxed">
            {getLocalized(event.description)}
          </p>

          <div className="space-y-1.5 text-xs text-[#737373] dark:text-[#B3B0A6] mb-5">
            <div className="flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 text-[#3E7D32]" />
              <span>{formattedDate} {event.endDate ? `– ${new Date(event.endDate).toLocaleDateString(locale === "ml" ? "ml-IN" : "en-US", { month: "short", day: "numeric" })}` : ""}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#3E7D32]" />
              <span className="truncate">{getLocalized(event.venueName)}</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-[#1A1A1A]/6 dark:border-white/10 gap-2">
          <button
            onClick={handleDownloadICS}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium border border-[#1A1A1A]/10 dark:border-white/10 hover:bg-[#3E7D32]/10 hover:text-[#1F4D2B] dark:hover:text-[#F4B400] transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>.ics</span>
          </button>

          <Link
            href={`/events/${event.slug}`}
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#3E7D32] hover:bg-[#1F4D2B] text-white transition-colors"
          >
            <span>{t.common.viewDetails}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};
