"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts } from "@/data/blog";
import { useLanguage } from "@/i18n/LanguageContext";
import { PageHero } from "@/components/ui/PageHero";
import { Calendar, User, Clock, ArrowLeft } from "lucide-react";

export default function BlogDetailClient({ slug }: { slug: string }) {
  const { locale, getLocalized, t } = useLanguage();

  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="flex flex-col">
      <PageHero
        badge={getLocalized(post.category)}
        title={getLocalized(post.title)}
        breadcrumbs={[
          { label: t.nav.blog, href: "/blog" },
          { label: getLocalized(post.title) },
        ]}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 w-full">
        {/* Author & Date Bar */}
        <div className="flex flex-wrap items-center justify-between pb-6 mb-8 border-b border-[#1A1A1A]/8 dark:border-white/10 text-xs sm:text-sm text-[#737373] dark:text-[#B3B0A6] gap-4">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 font-semibold text-[#1A1A1A] dark:text-[#F6F4EE]">
              <User className="w-4 h-4 text-[#3E7D32]" />
              {getLocalized(post.author)}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#3E7D32]" />
              {new Date(post.date).toLocaleDateString(locale === "ml" ? "ml-IN" : "en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#3E7D32]" />
              {post.readingTime}
            </span>
          </div>

          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3E7D32] dark:text-[#F4B400] hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{locale === "ml" ? "എല്ലാ ലേഖനങ്ങളും" : "All Articles"}</span>
          </Link>
        </div>

        {/* Featured Image */}
        <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden shadow-xl mb-10 bg-stone-100 dark:bg-stone-900">
          <Image
            src={post.featuredImage}
            alt={getLocalized(post.title)}
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Body Content */}
        <div className="prose dark:prose-invert max-w-none text-base sm:text-lg leading-relaxed text-[#1A1A1A] dark:text-[#F6F4EE] space-y-6 whitespace-pre-line font-serif">
          {getLocalized(post.content)}
        </div>

        {/* Back Link */}
        <div className="mt-16 pt-8 border-t border-[#1A1A1A]/8 dark:border-white/10 flex justify-between items-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-[#3E7D32] text-white hover:bg-[#1F4D2B]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{locale === "ml" ? "തിരികെ വാർത്തകളിലേക്ക്" : "Back to News"}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
