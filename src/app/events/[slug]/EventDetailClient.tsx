"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { eventsData } from "@/data/events";
import { useLanguage } from "@/i18n/LanguageContext";
import { useToastStore } from "@/store/toastStore";
import { PageHero } from "@/components/ui/PageHero";
import {
  Calendar,
  Clock,
  MapPin,
  Download,
  PhoneCall,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

export default function EventDetailClient({ slug }: { slug: string }) {
  const { locale, getLocalized, t } = useLanguage();
  const { showToast } = useToastStore();

  const event = eventsData.find((e) => e.slug === slug);

  if (!event) {
    notFound();
  }

  const handleDownloadICS = () => {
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

      showToast(locale === "ml" ? "കലണ്ടർ ഇവന്റ് ഡൗൺലോഡ് ചെയ്തു" : "Calendar (.ics) downloaded", "success");
    } catch {
      showToast(locale === "ml" ? "ഡൗൺലോഡ് പരാജയപ്പെട്ടു" : "Download failed", "error");
    }
  };

  const formattedDate = new Date(event.startDate).toLocaleDateString(
    locale === "ml" ? "ml-IN" : "en-US",
    {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    }
  );

  return (
    <div className="flex flex-col">
      <PageHero
        badge={event.category.toUpperCase()}
        title={getLocalized(event.title)}
        subtitle={getLocalized(event.tagline)}
        breadcrumbs={[
          { label: t.nav.events, href: "/events" },
          { label: getLocalized(event.title) },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-10">
            <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden shadow-xl bg-stone-100 dark:bg-stone-900">
              <Image
                src={event.featuredImage}
                alt={getLocalized(event.title)}
                fill
                className="object-cover"
                priority
              />
            </div>

            <div className="space-y-4">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE]">
                {locale === "ml" ? "വിശദാംശങ്ങൾ" : "About the Event"}
              </h2>
              <p className="text-base sm:text-lg text-[#525252] dark:text-[#B3B0A6] leading-relaxed">
                {getLocalized(event.description)}
              </p>
            </div>

            {/* Highlights / Additional Services */}
            {event.highlights && event.highlights[locale].length > 0 && (
              <div className="p-6 sm:p-8 rounded-3xl bg-[#FFFDF8] dark:bg-[#181916] border border-[#1A1A1A]/8 dark:border-white/10 space-y-4">
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE]">
                  {locale === "ml" ? "പ്രധാന സേവനങ്ങൾ" : "Included Services & Specialties"}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {event.highlights[locale].map((item, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-black/30 border border-white/10 flex items-start gap-3 text-sm font-medium text-[#F6F4EE]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#F4B400] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Schedule Timeline */}
            {!event.dateOnly && !event.hideScheduleAndVenue && event.scheduleTimeline && event.scheduleTimeline.length > 0 && (
              <div className="p-6 sm:p-8 rounded-3xl bg-[#FFFDF8] dark:bg-[#181916] border border-[#1A1A1A]/8 dark:border-white/10 space-y-6">
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE]">
                  {locale === "ml" ? "ദിവസേനയുള്ള ചടങ്ങുകൾ" : "Program Schedule Flow"}
                </h3>

                <div className="space-y-4">
                  {event.scheduleTimeline.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-white/70 dark:bg-black/30 border border-[#1A1A1A]/5 flex items-start gap-4"
                    >
                      <span className="font-mono text-xs font-bold text-[#3E7D32] dark:text-[#F4B400] w-24 shrink-0">
                        {item.time}
                      </span>
                      <div>
                        <h4 className="font-heading text-base font-bold text-[#1A1A1A] dark:text-[#F6F4EE] mb-1">
                          {getLocalized(item.title)}
                        </h4>
                        {item.description && (
                          <p className="text-xs text-[#525252] dark:text-[#B3B0A6]">
                            {getLocalized(item.description)}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Action Sidebar */}
          <div className="space-y-6">
            <div className="p-6 sm:p-8 rounded-3xl bg-[#FFFDF8] dark:bg-[#181916] border border-[#1A1A1A]/8 dark:border-white/10 shadow-lg space-y-6 sticky top-28">
              <h3 className="font-heading text-xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE] pb-3 border-b border-[#1A1A1A]/8 dark:border-white/10">
                {event.dateOnly
                  ? locale === "ml"
                    ? "വാർഷിക തീയതി"
                    : "Anniversary Date"
                  : event.hideScheduleAndVenue
                  ? locale === "ml"
                    ? "പങ്കാളിയാകാം"
                    : "Get Involved"
                  : locale === "ml"
                  ? "സമയവും വേദിയും"
                  : "Time & Venue"}
              </h3>

              {!event.hideScheduleAndVenue && (
                <div className="space-y-4 text-xs sm:text-sm">
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-[#3E7D32] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold block text-[#1A1A1A] dark:text-[#F6F4EE]">
                        {locale === "ml" ? "തീയതി" : "Date"}
                      </span>
                      <span className="text-[#737373] dark:text-[#B3B0A6]">{formattedDate}</span>
                    </div>
                  </div>

                  {!event.dateOnly && event.startTime && (
                    <div className="flex items-start gap-3">
                      <Clock className="w-5 h-5 text-[#3E7D32] shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold block text-[#1A1A1A] dark:text-[#F6F4EE]">
                          {locale === "ml" ? "സമയം" : "Time"}
                        </span>
                        <span className="text-[#737373] dark:text-[#B3B0A6]">
                          {event.startTime} {event.endTime ? `– ${event.endTime}` : ""}
                        </span>
                      </div>
                    </div>
                  )}

                  {!event.dateOnly && event.venueName && (
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-[#3E7D32] shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold block text-[#1A1A1A] dark:text-[#F6F4EE]">
                          {getLocalized(event.venueName)}
                        </span>
                        {event.venueAddress && (
                          <span className="text-[#737373] dark:text-[#B3B0A6]">
                            {getLocalized(event.venueAddress)}
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div className={`${!event.hideScheduleAndVenue ? "pt-4 border-t border-[#1A1A1A]/8 dark:border-white/10" : ""} space-y-3`}>
                {!event.hideScheduleAndVenue && (
                  <button
                    onClick={handleDownloadICS}
                    className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl text-xs sm:text-sm font-semibold border-2 border-[#3E7D32] text-[#1F4D2B] dark:text-[#F4B400] dark:border-[#F4B400] hover:bg-[#3E7D32] hover:text-white dark:hover:bg-[#F4B400] dark:hover:text-black transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>{t.common.addToCalendar}</span>
                  </button>
                )}

                {event.registrationUrl && (
                  <Link
                    href={event.registrationUrl}
                    className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl text-sm font-bold bg-[#3E7D32] hover:bg-[#1F4D2B] text-white shadow-md transition-colors text-center"
                  >
                    <span>{event.ctaText ? getLocalized(event.ctaText) : t.common.registerNow}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                )}

                {event.contactHelpline && (
                  <a
                    href={`tel:${event.contactHelpline}`}
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs text-[#737373] hover:underline"
                  >
                    <PhoneCall className="w-3.5 h-3.5 text-[#3E7D32]" />
                    <span>Helpline: {event.contactHelpline}</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
