"use client";

import React from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { PageHero } from "@/components/ui/PageHero";

export default function TermsPage() {
  const { locale } = useLanguage();

  return (
    <div className="flex flex-col">
      <PageHero
        badge="Legal"
        title={locale === "ml" ? "ഉപയോഗ നിബന്ധനകൾ" : "Terms of Service"}
        breadcrumbs={[{ label: locale === "ml" ? "നിബന്ധനകൾ" : "Terms" }]}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 w-full prose dark:prose-invert text-sm sm:text-base leading-relaxed text-[#525252] dark:text-[#B3B0A6]">
        <p>
          Welcome to Krishnayanam. By accessing our website and participating in trust initiatives, you agree to comply with and be bound by the following terms and conditions.
        </p>

        <h3>1. Purpose of the Platform</h3>
        <p>
          Krishnayanam is a spiritual and charity trust based in Kollam, Kerala. All content, events, and seva initiatives are designed to promote social harmony, education, healthcare, and classical Vedic spiritual values.
        </p>

        <h3>2. Voluntary Contributions</h3>
        <p>
          Donations made to Krishnayanam are voluntary offerings toward charitable purposes including Annadanam, medical camps, educational scholarships, and temple conclaves.
        </p>

        <h3>3. Intellectual Property</h3>
        <p>
          All spiritual writings, mandala emblems, audio recordings, and visual chronicles belong to Krishnayanam Spiritual & Charity Trust and are protected by applicable copyright laws.
        </p>

        <h3>4. Jurisdiction</h3>
        <p>
          Any disputes arising out of the use of this website shall be governed by the laws of India and subject to the exclusive jurisdiction of the courts in Kollam, Kerala.
        </p>
      </div>
    </div>
  );
}
