"use client";

import React from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { PageHero } from "@/components/ui/PageHero";

export default function RefundPolicyPage() {
  const { locale } = useLanguage();

  return (
    <div className="flex flex-col">
      <PageHero
        badge="Store"
        title={locale === "ml" ? "റീഫണ്ട് നയം" : "Refund & Cancellation Policy"}
        breadcrumbs={[{ label: locale === "ml" ? "റീഫണ്ട് നയം" : "Refund Policy" }]}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 w-full prose dark:prose-invert text-sm sm:text-base leading-relaxed text-[#525252] dark:text-[#B3B0A6]">
        <p>
          At Krishnayanam Sacred Store, we take utmost care to ensure the purity and safe delivery of all consecrated items and publications.
        </p>

        <h3>1. Damaged or Defective Items</h3>
        <p>
          If you receive an item that is damaged in transit or defective, please notify us within 7 days of delivery with photographic evidence at contact@krishnayanam.org or WhatsApp +91 90723 33297. We will gladly dispatch a replacement or issue a full refund.
        </p>

        <h3>2. Perishable Prasadam & Consecrated Offerings</h3>
        <p>
          Due to religious sanctity and hygiene standards, edible prasadam and consecrated oils/bhasmam cannot be returned once opened, unless received damaged.
        </p>

        <h3>3. Donation Refunds</h3>
        <p>
          Donations made voluntarily towards charitable seva funds are non-refundable once processed. In case of accidental duplicate transfers, please reach out with transaction proofs for prompt resolution.
        </p>
      </div>
    </div>
  );
}
