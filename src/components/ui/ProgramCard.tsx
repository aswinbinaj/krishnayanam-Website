"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Program } from "@/types";
import { useLanguage } from "@/i18n/LanguageContext";
import { ArrowRight, Clock, MapPin } from "lucide-react";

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
      <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-[#FFFDF8] dark:bg-[#181916] border border-[#1A1A1A]/8 dark:border-white/10 p-6 sm:p-8 hover:shadow-2xl transition-all duration-500">
        {/* Sacred subtle glow watermark on hover */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-[#F4B400]/10 rounded-full blur-3xl pointer-events-none group-hover:bg-[#3E7D32]/15 transition-all duration-500" />

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-6">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#3E7D32]/10 text-[#1F4D2B] dark:bg-[#F4B400]/15 dark:text-[#F4B400]">
              {getLocalized(program.categoryLabel)}
            </span>
            <span className="text-xs font-mono text-[#737373] dark:text-[#B3B0A6]">
              #{program.category.substring(0, 4).toUpperCase()}
            </span>
          </div>

          <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden mb-6 bg-stone-100 dark:bg-stone-900">
            <Image
              src={program.featuredImage}
              alt={getLocalized(program.title)}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-108"
            />
          </div>

          <Link href={`/programs/${program.slug}`}>
            <h3 className="font-heading text-xl sm:text-2xl lg:text-3xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE] group-hover:text-[#3E7D32] dark:group-hover:text-[#F4B400] transition-colors mb-3 leading-snug">
              {getLocalized(program.title)}
            </h3>
          </Link>

          <p className="text-sm sm:text-base text-[#525252] dark:text-[#B3B0A6] line-clamp-3 leading-relaxed mb-6 font-normal">
            {getLocalized(program.shortDescription)}
          </p>
        </div>

        <div className="relative z-10 pt-4 border-t border-[#1A1A1A]/6 dark:border-white/10 flex items-center justify-between">
          <div className="text-xs text-[#737373] dark:text-[#B3B0A6] flex items-center gap-1.5 truncate max-w-[200px]">
            <MapPin className="w-3.5 h-3.5 text-[#3E7D32] shrink-0" />
            <span className="truncate">{getLocalized(program.venue)}</span>
          </div>

          <Link
            href={`/programs/${program.slug}`}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#1F4D2B] dark:text-[#F4B400] group-hover:translate-x-1 transition-transform"
          >
            <span>{t.common.viewDetails}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="group relative flex flex-col rounded-2xl overflow-hidden bg-[#FFFDF8] dark:bg-[#181916] border border-[#1A1A1A]/8 dark:border-white/10 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100 dark:bg-stone-900">
        <Image
          src={program.featuredImage}
          alt={getLocalized(program.title)}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold bg-white/95 dark:bg-black/90 backdrop-blur-md text-[#1F4D2B] dark:text-[#F4B400]">
          {getLocalized(program.categoryLabel)}
        </div>
      </div>

      <div className="flex flex-col flex-1 p-5 sm:p-6 justify-between">
        <div>
          <Link href={`/programs/${program.slug}`}>
            <h3 className="font-heading text-lg sm:text-xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE] group-hover:text-[#3E7D32] dark:group-hover:text-[#F4B400] transition-colors line-clamp-2 mb-2 leading-snug">
              {getLocalized(program.title)}
            </h3>
          </Link>
          <p className="text-xs sm:text-sm text-[#525252] dark:text-[#B3B0A6] line-clamp-2 mb-4 leading-relaxed">
            {getLocalized(program.shortDescription)}
          </p>
        </div>

        <div className="pt-4 border-t border-[#1A1A1A]/6 dark:border-white/10 flex items-center justify-between">
          <div className="text-[11px] text-[#737373] dark:text-[#B3B0A6] flex items-center gap-1 truncate max-w-[170px]">
            <Clock className="w-3.5 h-3.5 text-[#3E7D32] shrink-0" />
            <span className="truncate">{getLocalized(program.schedule)}</span>
          </div>

          <Link
            href={`/programs/${program.slug}`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#1F4D2B] dark:text-[#F4B400]"
          >
            <span>{t.common.viewDetails}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};
