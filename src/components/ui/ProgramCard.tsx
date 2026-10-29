"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Program } from "@/types";
import { useLanguage } from "@/i18n/LanguageContext";
import { ArrowRight, Clock, MapPin, Sparkles } from "lucide-react";

interface ProgramCardProps {
  program: Program;
  editorial?: boolean;
}

export const ProgramCard: React.FC<ProgramCardProps> = ({
  program,
  editorial = false,
}) => {
  const { getLocalized, t } = useLanguage();

  if (editorial) {
    return (
      <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-[#FFFDF8] dark:bg-[#161714] border border-[#1A1A1A]/10 dark:border-amber-400/20 p-5 sm:p-7 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_24px_-4px_rgba(0,0,0,0.4)] hover:shadow-2xl hover:border-[#3E7D32]/50 dark:hover:border-amber-400/50 transition-all duration-500">
        {/* Sacred subtle glow watermark on hover */}
        <div className="absolute top-0 right-0 w-56 h-56 bg-[#F4B400]/10 rounded-full blur-3xl pointer-events-none group-hover:bg-[#3E7D32]/15 transition-all duration-500" />

        <div className="relative z-10 flex flex-col">
          {/* Card Top Category Pill & Subtle Sacred Accent */}
          <div className="flex items-center justify-between mb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide bg-[#3E7D32]/10 text-[#1F4D2B] dark:bg-[#F4B400]/15 dark:text-[#FDE047] border border-[#3E7D32]/15 dark:border-[#F4B400]/30 shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[#3E7D32] dark:bg-[#F4B400]" />
              <span>{getLocalized(program.categoryLabel)}</span>
            </span>

            <div className="w-7 h-7 rounded-full flex items-center justify-center bg-black/5 dark:bg-white/5 text-amber-500/80">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Featured Image */}
          <Link
            href={`/programs/${program.slug}`}
            className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden mb-5 bg-stone-100 dark:bg-stone-900 border border-black/5 dark:border-white/10 block group/img"
          >
            <Image
              src={program.featuredImage}
              alt={getLocalized(program.title)}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </Link>

          {/* Title */}
          <Link href={`/programs/${program.slug}`} className="block mb-3">
            <h3 className="font-heading text-lg sm:text-2xl font-bold text-[#1A1A1A] dark:text-[#FAF7F0] group-hover:text-[#3E7D32] dark:group-hover:text-[#F4B400] transition-colors leading-snug">
              {getLocalized(program.title)}
            </h3>
          </Link>

          {/* Description - Optimized for mobile readability */}
          <p className="text-sm sm:text-[15px] text-[#333333] dark:text-[#DDD9CE] leading-relaxed mb-6 font-normal">
            {getLocalized(program.shortDescription)}
          </p>
        </div>

        {/* Footer with Venue & Action button */}
        <div className="relative z-10 pt-4 border-t border-[#1A1A1A]/8 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs sm:text-[13px] text-[#555] dark:text-[#B3B0A6] flex items-center gap-1.5 max-w-[220px]">
            <MapPin className="w-4 h-4 text-[#3E7D32] dark:text-[#F4B400] shrink-0" />
            <span className="truncate">{getLocalized(program.venue)}</span>
          </div>

          <Link
            href={`/programs/${program.slug}`}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-[#3E7D32] hover:bg-[#1F4D2B] text-white dark:bg-[#F4B400] dark:text-[#111] dark:hover:bg-[#D99A00] shadow-sm hover:shadow-md transition-all duration-300"
          >
            <span>{t.common.viewDetails}</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="group relative flex flex-col rounded-2xl overflow-hidden bg-[#FFFDF8] dark:bg-[#161714] border border-[#1A1A1A]/10 dark:border-amber-400/20 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100 dark:bg-stone-900">
        <Image
          src={program.featuredImage}
          alt={getLocalized(program.title)}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold bg-white/95 dark:bg-black/90 backdrop-blur-md text-[#1F4D2B] dark:text-[#F4B400] border border-black/5 dark:border-white/10">
          {getLocalized(program.categoryLabel)}
        </div>
      </div>

      <div className="flex flex-col flex-1 p-5 sm:p-6 justify-between">
        <div>
          <Link href={`/programs/${program.slug}`}>
            <h3 className="font-heading text-lg sm:text-xl font-bold text-[#1A1A1A] dark:text-[#FAF7F0] group-hover:text-[#3E7D32] dark:group-hover:text-[#F4B400] transition-colors line-clamp-2 mb-2 leading-snug">
              {getLocalized(program.title)}
            </h3>
          </Link>
          <p className="text-xs sm:text-sm text-[#333333] dark:text-[#DDD9CE] line-clamp-2 mb-4 leading-relaxed">
            {getLocalized(program.shortDescription)}
          </p>
        </div>

        <div className="pt-4 border-t border-[#1A1A1A]/8 dark:border-white/10 flex items-center justify-between gap-2">
          <div className="text-xs text-[#555] dark:text-[#B3B0A6] flex items-center gap-1 truncate max-w-[170px]">
            <Clock className="w-3.5 h-3.5 text-[#3E7D32] dark:text-[#F4B400] shrink-0" />
            <span className="truncate">{getLocalized(program.schedule)}</span>
          </div>

          <Link
            href={`/programs/${program.slug}`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#3E7D32] text-white hover:bg-[#1F4D2B] dark:bg-[#F4B400] dark:text-[#111] dark:hover:bg-[#D99A00] transition-colors"
          >
            <span>{t.common.viewDetails}</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </div>
  );
};
