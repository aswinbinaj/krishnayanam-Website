"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

export const FloatingWhatsApp: React.FC = () => {
  const { locale } = useLanguage();
  const whatsappNumber = "919072333297";
  const defaultText = encodeURIComponent(
    locale === "ml"
      ? "നമസ്കാരം, കൃഷ്ണായനം ആത്മീയ പ്രവർത്തനങ്ങളെയും യജ്ഞങ്ങളെയും കുറിച്ച് അറിയാൻ ആഗ്രഹിക്കുന്നു."
      : "Namaste, I would like to inquire about Krishnayanam spiritual programs and seva initiatives."
  );

  return (
    <aside
      aria-label="Contact options"
      className="fixed bottom-6 right-6 z-40 flex items-center group"
    >
      <span className="hidden sm:inline-block mr-3 px-3 py-1.5 rounded-full text-xs font-semibold bg-white/95 dark:bg-[#181916]/95 text-stone-800 dark:text-stone-200 shadow-lg border border-[#1A1A1A]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        {locale === "ml" ? "വാട്ട്സ്ആപ്പിൽ സംസാരിക്കാം" : "Chat on WhatsApp"}
      </span>

      <a
        href={`https://wa.me/${whatsappNumber}?text=${defaultText}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Krishnayanam Helpline on WhatsApp"
        className="flex items-center justify-center w-13 h-13 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-white shadow-xl hover:shadow-2xl hover:scale-108 transition-all duration-300 ring-4 ring-white/50 dark:ring-black/50"
      >
        <MessageCircle className="w-7 h-7 fill-current" />
      </a>
    </aside>
  );
};
