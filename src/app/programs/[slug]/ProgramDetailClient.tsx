"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { programsData } from "@/data/programs";
import { useLanguage } from "@/i18n/LanguageContext";
import { PageHero } from "@/components/ui/PageHero";
import { ProgramCard } from "@/components/ui/ProgramCard";
import {
  Calendar,
  MapPin,
  CheckCircle,
  Sparkles,
  PhoneCall,
  Heart,
} from "lucide-react";

export default function ProgramDetailClient({ slug }: { slug: string }) {
  const { locale, getLocalized, t } = useLanguage();

  const program = programsData.find((p) => p.slug === slug);

  if (!program) {
    notFound();
  }

  const relatedPrograms = programsData
    .filter((p) => p.id !== program.id)
    .slice(0, 3);

  return (
    <div className="flex flex-col">
      <PageHero
        badge={getLocalized(program.categoryLabel)}
        title={getLocalized(program.title)}
        subtitle={getLocalized(program.shortDescription)}
        breadcrumbs={[
          { label: t.nav.programs, href: "/programs" },
          { label: getLocalized(program.title) },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-10">
            {/* Featured Image */}
            <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden shadow-xl bg-stone-100 dark:bg-stone-900">
              <Image
                src={program.featuredImage}
                alt={getLocalized(program.title)}
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Description */}
            <div className="space-y-4">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE]">
                {locale === "ml" ? "പദ്ധതിയെക്കുറിച്ച്" : "About This Initiative"}
              </h2>
              <p className="text-base sm:text-lg text-[#525252] dark:text-[#B3B0A6] leading-relaxed">
                {getLocalized(program.fullDescription)}
              </p>
            </div>

            {/* Objectives */}
            <div className="p-6 sm:p-8 rounded-3xl bg-[#FFFDF8] dark:bg-[#181916] border border-[#1A1A1A]/8 dark:border-white/10 space-y-4">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE] flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#D99A00]" />
                <span>{locale === "ml" ? "പ്രധാന ലക്ഷ്യങ്ങൾ" : "Core Objectives"}</span>
              </h3>
              <div className="space-y-3">
                {program.objectives[locale].map((obj, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#3E7D32] shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base text-[#525252] dark:text-[#B3B0A6]">
                      {obj}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Highlights */}
            <div className="p-6 sm:p-8 rounded-3xl bg-[#F4EEDA]/40 dark:bg-[#151613] border border-[#1A1A1A]/8 dark:border-white/10 space-y-4">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE]">
                {locale === "ml" ? "സവിശേഷതകൾ" : "Key Highlights"}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {program.keyHighlights[locale].map((hl, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-2xl bg-white/80 dark:bg-black/30 border border-[#1A1A1A]/5 text-xs sm:text-sm font-medium text-[#1A1A1A] dark:text-[#F6F4EE]"
                  >
                    {hl}
                  </div>
                ))}
              </div>
            </div>

            {/* Gallery Images */}
            {program.galleryImages && program.galleryImages.length > 0 && (
              <div className="space-y-4">
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE]">
                  {locale === "ml" ? "ചിത്രങ്ങൾ" : "Program Gallery"}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {program.galleryImages.map((img, idx) => (
                    <div
                      key={idx}
                      className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-stone-100 dark:bg-stone-800"
                    >
                      <Image
                        src={img}
                        alt={`Gallery ${idx + 1}`}
                        fill
                        className="object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar: Schedule, Venue, Contribution CTA */}
          <div className="space-y-6">
            <div className="p-6 sm:p-8 rounded-3xl bg-[#FFFDF8] dark:bg-[#181916] border border-[#1A1A1A]/8 dark:border-white/10 shadow-lg space-y-6 sticky top-28">
              <h3 className="font-heading text-xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE] pb-3 border-b border-[#1A1A1A]/8 dark:border-white/10">
                {locale === "ml" ? "വിവരങ്ങൾ" : "Quick Info"}
              </h3>

              <div className="space-y-4 text-xs sm:text-sm">
                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-[#3E7D32] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block text-[#1A1A1A] dark:text-[#F6F4EE]">
                      {locale === "ml" ? "സമയക്രമം" : "Schedule"}
                    </span>
                    <span className="text-[#737373] dark:text-[#B3B0A6]">
                      {getLocalized(program.schedule)}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#3E7D32] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block text-[#1A1A1A] dark:text-[#F6F4EE]">
                      {locale === "ml" ? "വേദി" : "Venue"}
                    </span>
                    <span className="text-[#737373] dark:text-[#B3B0A6]">
                      {getLocalized(program.venue)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#1A1A1A]/8 dark:border-white/10 space-y-3">
                <Link
                  href="/donate"
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl text-sm font-bold bg-[#3E7D32] hover:bg-[#1F4D2B] text-white transition-colors shadow-md text-center"
                >
                  <Heart className="w-4 h-4 fill-current" />
                  <span>
                    {locale === "ml" ? "ഈ പദ്ധതിയെ സഹായിക്കാം" : "Support this Program"}
                  </span>
                </Link>

                <a
                  href="tel:9562039084"
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-semibold border border-[#1A1A1A]/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5 text-[#1A1A1A] dark:text-[#F6F4EE] transition-colors text-center"
                >
                  <PhoneCall className="w-4 h-4 text-[#3E7D32]" />
                  <span>{locale === "ml" ? "വിവരങ്ങൾക്ക് വിളിക്കൂ: 95620 39084" : "Helpline: 95620 39084"}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Related Programs */}
        <div className="mt-20 pt-12 border-t border-[#1A1A1A]/8 dark:border-white/10">
          <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE] mb-8">
            {locale === "ml" ? "മറ്റു പ്രധാന പദ്ധതികൾ" : "Related Programs"}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedPrograms.map((rp) => (
              <ProgramCard key={rp.id} program={rp} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
