"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/i18n/LanguageContext";
import { PageHero } from "@/components/ui/PageHero";
import { blogPosts } from "@/data/blog";
import { Calendar, User, Clock, ArrowRight } from "lucide-react";

export default function BlogPage() {
  const { locale, getLocalized, t } = useLanguage();

  return (
    <div className="flex flex-col">
      <PageHero
        badge={locale === "ml" ? "വാർത്തകളും ലേഖനങ്ങളും" : "Articles & Updates"}
        title={locale === "ml" ? "കൃഷ്ണായനം ആത്മീയ പത്രിക" : "News & Spiritual Journal"}
        subtitle={
          locale === "ml"
            ? "പഞ്ചമഹായജ്ഞം, തന്ത്ര വിജ്ഞാനം, ആത്മീയ സന്ദേശങ്ങൾ, സേവന വാർത്തകൾ എന്നിവ അറിയാം."
            : "Spiritual essays, event preparations, Vedic philosophy, and community impact reports."
        }
        breadcrumbs={[{ label: t.nav.blog }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="group flex flex-col rounded-3xl overflow-hidden bg-[#FFFDF8] dark:bg-[#181916] border border-[#1A1A1A]/8 dark:border-white/10 shadow-sm hover:shadow-xl transition-all"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100 dark:bg-stone-900">
                <Image
                  src={post.featuredImage}
                  alt={getLocalized(post.title)}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold bg-white/95 dark:bg-black/90 backdrop-blur-md text-[#1F4D2B] dark:text-[#F4B400]">
                  {getLocalized(post.category)}
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-4 text-xs text-[#737373] dark:text-[#B3B0A6] mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#3E7D32]" />
                      {new Date(post.date).toLocaleDateString(locale === "ml" ? "ml-IN" : "en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#3E7D32]" />
                      {post.readingTime}
                    </span>
                  </div>

                  <Link href={`/blog/${post.slug}`}>
                    <h3 className="font-heading text-xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE] group-hover:text-[#3E7D32] dark:group-hover:text-[#F4B400] transition-colors line-clamp-2 mb-2 leading-snug">
                      {getLocalized(post.title)}
                    </h3>
                  </Link>

                  <p className="text-xs sm:text-sm text-[#525252] dark:text-[#B3B0A6] line-clamp-3 leading-relaxed mb-4">
                    {getLocalized(post.excerpt)}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#1A1A1A]/6 dark:border-white/10 flex items-center justify-between">
                  <span className="text-xs text-[#737373] dark:text-[#B3B0A6]">
                    {getLocalized(post.author)}
                  </span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#1F4D2B] dark:text-[#F4B400] group-hover:translate-x-1 transition-transform"
                  >
                    <span>{t.common.readMore}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
