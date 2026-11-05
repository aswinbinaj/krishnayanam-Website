"use client";

import React from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { PageHero } from "@/components/ui/PageHero";

export default function ShippingPolicyPage() {
  const { locale } = useLanguage();

  return (
    <div className="flex flex-col">
      <PageHero
        badge="Store"
        title={locale === "ml" ? "ഷിപ്പിംഗ് നയം" : "Shipping Policy"}
        breadcrumbs={[{ label: locale === "ml" ? "ഷിപ്പിംഗ് നയം" : "Shipping Policy" }]}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 w-full prose dark:prose-invert text-sm sm:text-base leading-relaxed text-[#525252] dark:text-[#B3B0A6]">
        <p>
          We deliver authentic temple essentials, books, and ayurvedic products across Kerala and all states in India.
        </p>

        <h3>1. Processing & Handling Time</h3>
        <p>
          All in-stock orders are carefully inspected, blessed, and dispatched from our dispatch center in South Mynagappally, Kollam (Pin: 690519) within 24 to 48 business hours.
        </p>

        <h3>2. Delivery Estimates</h3>
        <ul>
          <li><strong>Within Kerala:</strong> 2 to 4 business days.</li>
          <li><strong>Rest of South India:</strong> 3 to 5 business days.</li>
          <li><strong>All other Indian states:</strong> 5 to 7 business days.</li>
        </ul>

        <h3>3. Shipping Charges</h3>
        <p>
          Orders above ₹500 within Kerala qualify for free delivery. For orders below ₹500, a standard subsidized delivery fee of ₹50 applies.
        </p>

        <h3>4. Order Tracking</h3>
        <p>
          Once dispatched, tracking links are sent via WhatsApp and email for real-time shipment updates.
        </p>
      </div>
    </div>
  );
}
