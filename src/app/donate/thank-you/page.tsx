"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import confetti from "canvas-confetti";
import { useLanguage } from "@/i18n/LanguageContext";
import { Heart, CheckCircle2, ArrowRight, Share2, Sparkles } from "lucide-react";

export default function DonateThankYouPage() {
  const { locale, getLocalized, t } = useLanguage();
  const [donationData, setDonationData] = useState<any>(null);

  useEffect(() => {
    try {
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#F4B400", "#3E7D32", "#1F4D2B", "#D99A00"],
      });
    } catch {
      // Ignore
    }

    try {
      const data = sessionStorage.getItem("krishnayanam_last_donation");
      if (data) {
        setDonationData(JSON.parse(data));
      } else {
        setDonationData({
          amount: 1000,
          donorName: "Bhakta Devotee",
          purpose: "panchamahayagam",
          date: new Date().toLocaleDateString(),
          referenceNo: "DON-928174",
        });
      }
    } catch {
      // Ignore
    }
  }, []);

  return (
    <div className="flex flex-col min-h-[80vh] justify-center">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 w-full">
        <div className="p-8 sm:p-12 rounded-3xl bg-[#FFFDF8] dark:bg-[#181916] border border-[#F4B400]/40 shadow-2xl text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-[#F4B400]/20 text-[#D99A00] flex items-center justify-center mx-auto">
            <Heart className="w-10 h-10 fill-current text-[#F4B400]" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#3E7D32] dark:text-[#F4B400]">
              {locale === "ml" ? "പുണ്യസമർപ്പണം പൂർത്തിയായി" : "Sacred Seva Acknowledged"}
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE]">
              {locale === "ml" ? "നിങ്ങളുടെ പുണ്യദാനത്തിന് നന്ദി!" : "Thank You for Your Generous Seva!"}
            </h1>
            <p className="text-sm text-[#525252] dark:text-[#B3B0A6] max-w-md mx-auto">
              {locale === "ml"
                ? "നിങ്ങളുടെ സമർപ്പണം വിശക്കുന്നവർക്ക് അന്നമായും, ആതുരർക്ക് വൈദ്യസഹായമായും, സനാതന ധർമ്മ സംരക്ഷണമായും മാറും."
                : "Your generous contribution brings daily sustenance, free healthcare, and sustains our sacred Vedic missions."}
            </p>
          </div>

          {donationData && (
            <div className="p-6 rounded-2xl bg-[#F4EEDA]/40 dark:bg-black/30 border border-[#1A1A1A]/8 dark:border-white/10 text-left space-y-3 max-w-md mx-auto text-xs sm:text-sm">
              <div className="flex justify-between items-center pb-2 border-b border-[#1A1A1A]/8">
                <span className="text-[#737373]">
                  {locale === "ml" ? "രസീത് നമ്പർ" : "Reference No"}:
                </span>
                <span className="font-mono font-bold text-[#1F4D2B] dark:text-[#F4B400]">
                  {donationData.referenceNo}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-[#737373]">{locale === "ml" ? "സംഭാവനാ തുക" : "Contribution"}:</span>
                <span className="font-heading text-lg font-bold text-[#1F4D2B] dark:text-[#F4B400]">
                  ₹{donationData.amount}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-[#737373]">{locale === "ml" ? "സമർപ്പിച്ചയാൾ" : "Donor"}:</span>
                <span className="font-semibold">{donationData.donorName}</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-[#737373]">{locale === "ml" ? "തീയതി" : "Date"}:</span>
                <span className="font-semibold">{donationData.date}</span>
              </div>
            </div>
          )}

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold bg-[#3E7D32] hover:bg-[#1F4D2B] text-white shadow-md transition-colors"
            >
              <span>{t.common.backToHome}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/panchamahayagam"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold border border-[#1A1A1A]/15 dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            >
              <span>{t.common.joinPanchamahayagam}</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
