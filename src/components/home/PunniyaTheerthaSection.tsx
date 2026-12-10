"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/i18n/LanguageContext";
import {
  useTheerthaYathraStore,
  TheerthaYathraCard,
  defaultYathraImage,
} from "@/store/theerthaYathraStore";
import {
  Compass,
  Calendar,
  Clock,
  MapPin,
  Sparkles,
  ArrowRight,
  X,
  PhoneCall,
  CheckCircle2,
} from "lucide-react";

export const PunniyaTheerthaSection: React.FC = () => {
  const { locale, getLocalized } = useLanguage();
  const { cards } = useTheerthaYathraStore();
  const [mounted, setMounted] = useState(false);
  const [selectedCard, setSelectedCard] = useState<TheerthaYathraCard | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const publishedCards = mounted ? cards.filter((c) => c.isPublished) : [];

  const getStatusBadge = (status: TheerthaYathraCard["status"]) => {
    if (status === "open") {
      return {
        label: locale === "ml" ? "രജിസ്ട്രേഷൻ ആരംഭിച്ചു • Open" : "Open",
        className:
          "bg-[#3E7D32]/20 text-[#8CE99A] border border-[#3E7D32]/50",
      };
    }
    if (status === "closed") {
      return {
        label: locale === "ml" ? "അവസാനിച്ചു • Closed" : "Closed",
        className: "bg-stone-800 text-stone-300 border border-stone-600",
      };
    }
    return {
      label: locale === "ml" ? "ഉടൻ വരുന്നു • Coming Soon" : "Coming Soon",
      className:
        "bg-[#F4B400]/20 text-[#F4B400] border border-[#F4B400]/45",
    };
  };

  return (
    <section
      id="punniya-theertha-yathrakal"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full"
    >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10 sm:mb-12 gap-4">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-[#3E7D32]/15 text-[#8CE99A] border border-[#3E7D32]/30">
              <Compass className="w-3.5 h-3.5 text-[#F4B400]" />
              <span>{locale === "ml" ? "തീർത്ഥാടനം" : "Sacred Pilgrimages"}</span>
            </span>

            {/* Prominent Coming Soon Label */}
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-extrabold tracking-wider uppercase bg-[#F4B400] text-[#111210] shadow-sm">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Coming Soon</span>
            </span>
          </div>

          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE]">
            {locale === "ml"
              ? "പുണ്യ തീർത്ഥ യാത്രകൾ (Punniya Theertha Yathrakal)"
              : "Punniya Theertha Yathrakal"}
          </h2>

          <p className="text-sm sm:text-base text-[#525252] dark:text-[#CFCAC0] max-w-2xl leading-relaxed">
            {locale === "ml"
              ? "ഭാരതത്തിലെ പുണ്യക്ഷേത്രങ്ങളിലേക്കും തീർത്ഥാടന കേന്ദ്രങ്ങളിലേക്കുമുള്ള കൃഷ്ണായനത്തിന്റെ ആത്മീയ യാത്രകൾ ഉടൻ ആരംഭിക്കുന്നു."
              : "Sacred spiritual pilgrimage journeys organized by Krishnayanam to revered temples and holy sanctuaries across India."}
          </p>
        </div>

        <Link
          href="/contact"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border border-[#F4B400]/40 text-[#F4B400] hover:bg-[#F4B400] hover:text-[#111210] transition-colors shrink-0"
        >
          <span>{locale === "ml" ? "അന്വേഷണങ്ങൾക്ക്" : "Enquire for Upcoming Trips"}</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Published Cards Grid or Default Coming Soon Showcase */}
      {publishedCards.length === 0 ? (
        <div className="relative overflow-hidden rounded-3xl bg-[#181916] border border-[#F4B400]/30 p-6 sm:p-10 shadow-xl">
          <div className="absolute -top-20 -right-20 w-72 h-72 bg-[#F4B400]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 relative aspect-[16/10] rounded-2xl overflow-hidden border border-white/10 bg-stone-900">
              <Image
                src={defaultYathraImage}
                alt="Punniya Theertha Yathrakal"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute top-3 left-3 px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider bg-[#F4B400] text-[#111210] shadow-md">
                Coming Soon
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#F4B400]/15 text-[#F4B400] border border-[#F4B400]/30">
                <Sparkles className="w-3.5 h-3.5" />
                <span>
                  {locale === "ml" ? "ഉടൻ വരുന്നു • Coming Soon" : "Coming Soon"}
                </span>
              </span>

              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#F6F4EE]">
                {locale === "ml"
                  ? "പുണ്യ തീർത്ഥ യാത്രകൾ — വിവരങ്ങൾ ഉടൻ പ്രഖ്യാപിക്കുന്നതാണ്"
                  : "Punniya Theertha Yathrakal — Details Will Be Announced Soon"}
              </h3>

              <p className="text-sm sm:text-base text-[#DDD9CE] leading-relaxed">
                {locale === "ml"
                  ? "ഭാരതത്തിലെ പുണ്യക്ഷേത്രങ്ങളിലേക്കുള്ള കൃഷ്ണായനത്തിന്റെ തീർത്ഥാടന യാത്രകളുടെ വിശദാംശങ്ങളും തീയതികളും ഉടൻ പ്രഖ്യാപിക്കുന്നതാണ്."
                  : "Sacred pilgrimage journeys curated by Krishnayanam. Schedules, destinations, and registration details will be announced soon."}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/programs/theerthayathra-pilgrimage"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-[#3E7D32] hover:bg-[#276239] text-white transition-colors"
                >
                  <span>{locale === "ml" ? "കൂടുതൽ വിവരങ്ങൾ" : "About Our Pilgrimages"}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {publishedCards.map((card) => {
            const badge = getStatusBadge(card.status);
            return (
              <div
                key={card.id}
                className="group relative flex flex-col rounded-3xl overflow-hidden bg-[#181916] border border-white/10 hover:border-[#F4B400]/50 shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-900 border-b border-white/10">
                  <Image
                    src={card.imageUrl || defaultYathraImage}
                    alt={getLocalized(card.title)}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                  <div
                    className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold backdrop-blur-md ${badge.className}`}
                  >
                    {badge.label}
                  </div>
                </div>

                <div className="flex flex-col flex-1 p-5 sm:p-6 justify-between">
                  <div>
                    <h3 className="font-heading text-xl font-bold text-[#FAF7F0] group-hover:text-[#F4B400] transition-colors mb-2 leading-snug">
                      {getLocalized(card.title)}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#DDD9CE] line-clamp-3 leading-relaxed mb-4">
                      {getLocalized(card.shortDescription)}
                    </p>

                    <div className="space-y-1.5 text-xs text-[#B3B0A6] mb-5">
                      {getLocalized(card.destination) && (
                        <div className="flex items-center gap-2">
                          <MapPin className="w-3.5 h-3.5 text-[#F4B400] shrink-0" />
                          <span className="truncate">{getLocalized(card.destination)}</span>
                        </div>
                      )}
                      {getLocalized(card.dateLabel) && (
                        <div className="flex items-center gap-2">
                          <Calendar className="w-3.5 h-3.5 text-[#3E7D32] shrink-0" />
                          <span>{getLocalized(card.dateLabel)}</span>
                        </div>
                      )}
                      {getLocalized(card.duration) && (
                        <div className="flex items-center gap-2">
                          <Clock className="w-3.5 h-3.5 text-[#F4B400] shrink-0" />
                          <span>{getLocalized(card.duration)}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setSelectedCard(card)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-[#F4B400] hover:bg-[#D99A00] text-[#111210] transition-colors"
                    >
                      <span>{locale === "ml" ? "വിശദാംശങ്ങൾ കാണുക" : "View Details"}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Detail Modal for Admin-Managed Cards */}
      {selectedCard && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="w-full max-w-2xl rounded-3xl bg-[#181916] border border-[#F4B400]/40 overflow-hidden shadow-2xl my-auto">
            <div className="relative aspect-[16/9] w-full bg-stone-900">
              <Image
                src={selectedCard.imageUrl || defaultYathraImage}
                alt={getLocalized(selectedCard.title)}
                fill
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedCard(null)}
                aria-label="Close details"
                className="absolute top-3 right-3 p-2 rounded-full bg-black/70 text-white hover:bg-black transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <div
                className={`absolute bottom-3 left-3 px-3 py-1 rounded-full text-xs font-bold backdrop-blur-md ${
                  getStatusBadge(selectedCard.status).className
                }`}
              >
                {getStatusBadge(selectedCard.status).label}
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div>
                <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#F6F4EE] mb-2">
                  {getLocalized(selectedCard.title)}
                </h3>
                <div className="flex flex-wrap gap-4 text-xs sm:text-sm text-[#DDD9CE]">
                  {getLocalized(selectedCard.destination) && (
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-[#F4B400]" />
                      {getLocalized(selectedCard.destination)}
                    </span>
                  )}
                  {getLocalized(selectedCard.dateLabel) && (
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-[#8CE99A]" />
                      {getLocalized(selectedCard.dateLabel)}
                    </span>
                  )}
                  {getLocalized(selectedCard.duration) && (
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-[#F4B400]" />
                      {getLocalized(selectedCard.duration)}
                    </span>
                  )}
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#DDD9CE] leading-relaxed whitespace-pre-line">
                {getLocalized(selectedCard.fullDetails) ||
                  getLocalized(selectedCard.shortDescription)}
              </p>

              {selectedCard.highlights && selectedCard.highlights.length > 0 && (
                <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#F4B400]">
                    {locale === "ml" ? "പ്രധാന സവിശേഷതകൾ" : "Yathra Highlights"}
                  </h4>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-[#EAE6DD]">
                    {selectedCard.highlights.map((hl, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#3E7D32] shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                {selectedCard.contactPhone && (
                  <a
                    href={`tel:${selectedCard.contactPhone.replace(/\s+/g, "")}`}
                    className="flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold bg-[#3E7D32] hover:bg-[#276239] text-white flex items-center justify-center gap-2 transition-colors"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>
                      {locale === "ml"
                        ? `വിളിക്കൂ: ${selectedCard.contactPhone}`
                        : `Call Helpline: ${selectedCard.contactPhone}`}
                    </span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedCard(null)}
                  className="px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold border border-white/15 text-[#F6F4EE] hover:bg-white/5"
                >
                  {locale === "ml" ? "അടയ്ക്കുക" : "Close"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
