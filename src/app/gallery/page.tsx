"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/i18n/LanguageContext";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Lightbox } from "@/components/ui/Lightbox";
import { galleryItems, galleryCategories, youtubeVideos } from "@/data/gallery";
import { Play, Maximize2, ExternalLink } from "lucide-react";

export default function GalleryPage() {
  const { locale, getLocalized, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    selectedCategory === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory);

  const activeItem =
    activeLightboxIndex !== null ? filteredItems[activeLightboxIndex] : null;

  return (
    <div className="flex flex-col">
      <PageHero
        badge={locale === "ml" ? "ദൃശ്യ സ്മരണകൾ" : "Sacred Visuals"}
        title={t.galleryPreview.title}
        subtitle={t.galleryPreview.subtitle}
        breadcrumbs={[{ label: t.nav.gallery }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 w-full">
        {/* Album Category Filter */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none border-b border-[#1A1A1A]/8 dark:border-white/10">
          {galleryCategories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.id);
                  setActiveLightboxIndex(null);
                }}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors ${
                  isSelected
                    ? "bg-[#3E7D32] text-white shadow-sm"
                    : "bg-transparent text-stone-600 dark:text-stone-300 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5"
                }`}
              >
                {getLocalized(cat.label)}
              </button>
            );
          })}
        </div>

        {/* Masonry / Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              onClick={() => setActiveLightboxIndex(index)}
              className="group relative rounded-3xl overflow-hidden bg-stone-100 dark:bg-stone-900 border border-[#1A1A1A]/8 dark:border-white/10 shadow-sm cursor-pointer hover:shadow-xl transition-all"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={item.imageUrl}
                  alt={getLocalized(item.title)}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-108 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6">
                  <div className="self-end p-2 rounded-full bg-white/20 backdrop-blur-md text-white">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#F4B400] block mb-1">
                      {getLocalized(item.categoryLabel)} • {item.year}
                    </span>
                    <h4 className="font-heading text-lg font-bold text-white mb-1">
                      {getLocalized(item.title)}
                    </h4>
                    <p className="text-xs text-stone-300 line-clamp-2">
                      {getLocalized(item.caption)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* YouTube Video Embed Section */}
        <div className="mt-24 pt-16 border-t border-[#1A1A1A]/8 dark:border-white/10">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-700 dark:bg-red-950/50 dark:text-red-400 mb-2">
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>YouTube Channel</span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE]">
                {locale === "ml" ? "യൂട്യൂബ് ചാനൽ വീഡിയോകൾ" : "Featured Spiritual Videos"}
              </h2>
            </div>

            <a
              href="https://youtube.com/@krishnayanamyagamyogamnjanam"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#1F4D2B] dark:text-[#F4B400] hover:underline"
            >
              <span>{locale === "ml" ? "ചാനൽ സന്ദർശിക്കുക" : "Visit YouTube Channel"}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {youtubeVideos.map((video) => (
              <div
                key={video.id}
                className="group flex flex-col rounded-3xl overflow-hidden bg-[#FFFDF8] dark:bg-[#181916] border border-[#1A1A1A]/8 dark:border-white/10 shadow-sm"
              >
                <div className="relative aspect-video w-full bg-black overflow-hidden">
                  <Image
                    src={video.thumbnail}
                    alt={getLocalized(video.title)}
                    fill
                    className="object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <a
                      href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-14 h-14 rounded-full bg-red-600 hover:bg-red-700 text-white flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform"
                    >
                      <Play className="w-6 h-6 fill-current translate-x-0.5" />
                    </a>
                  </div>
                  <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-black/80 text-white">
                    {video.duration}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <h4 className="font-heading text-base font-bold text-[#1A1A1A] dark:text-[#F6F4EE] line-clamp-2 mb-2 leading-snug">
                    {getLocalized(video.title)}
                  </h4>
                  <a
                    href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-[#3E7D32] dark:text-[#F4B400] hover:underline inline-flex items-center gap-1"
                  >
                    <span>{locale === "ml" ? "യൂട്യൂബിൽ കാണുക" : "Watch on YouTube"}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <Lightbox
          isOpen={activeLightboxIndex !== null}
          onClose={() => setActiveLightboxIndex(null)}
          imageUrl={activeItem.imageUrl}
          title={getLocalized(activeItem.title)}
          caption={getLocalized(activeItem.caption)}
          hasPrev={activeLightboxIndex !== null && activeLightboxIndex > 0}
          hasNext={
            activeLightboxIndex !== null &&
            activeLightboxIndex < filteredItems.length - 1
          }
          onPrev={() =>
            setActiveLightboxIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : prev))
          }
          onNext={() =>
            setActiveLightboxIndex((prev) =>
              prev !== null && prev < filteredItems.length - 1 ? prev + 1 : prev
            )
          }
        />
      )}
    </div>
  );
}
