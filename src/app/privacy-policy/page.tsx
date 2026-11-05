"use client";

import React from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { PageHero } from "@/components/ui/PageHero";

export default function PrivacyPolicyPage() {
  const { locale, t } = useLanguage();

  return (
    <div className="flex flex-col">
      <PageHero
        badge="Legal"
        title={locale === "ml" ? "സ്വകാര്യതാ നയം" : "Privacy Policy"}
        breadcrumbs={[{ label: locale === "ml" ? "സ്വകാര്യതാ നയം" : "Privacy Policy" }]}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 w-full prose dark:prose-invert text-sm sm:text-base leading-relaxed text-[#525252] dark:text-[#B3B0A6]">
        <p>
          <strong>Effective Date:</strong> 1 January 2026 | Krishnayanam Spiritual and Charity Organisation (Reg. No. KLM/TC/576/2015), Near Mannoorkavu Temple, Thottamukham P.O., South Mynagappally, Kollam - 690519.
        </p>
        <p>
          At Krishnayanam, accessible from https://krishnayanam.org, one of our main priorities is the privacy of our visitors, devotees, and donors. This Privacy Policy document outlines the types of information collected and how we use it.
        </p>

        <h3>1. Information We Collect</h3>
        <p>
          When you register for programs, events, quizzes, make a donation, or purchase from our spiritual store, we may collect your name, email address, phone number, and postal address.
        </p>

        <h3>2. How We Use Your Information</h3>
        <ul>
          <li>To process event registrations and provide program schedules.</li>
          <li>To acknowledge contributions and provide donation receipts.</li>
          <li>To dispatch products ordered through the sacred store.</li>
          <li>To communicate important spiritual updates and festival announcements.</li>
        </ul>

        <h3>3. Data Protection</h3>
        <p>
          We implement rigorous security measures to protect your personal information. We never sell, trade, or transfer your personally identifiable information to outside parties.
        </p>

        <h3>4. Contact Us</h3>
        <p>
          If you have questions regarding this Privacy Policy, please contact us at: contact@krishnayanam.org or call 95620 39084.
        </p>
      </div>
    </div>
  );
}
