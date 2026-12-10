"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/data/site";
import { useLanguage } from "@/i18n/LanguageContext";
import { useToastStore } from "@/store/toastStore";
import {
  Phone,
  Mail,
  MapPin,
  Send,
  ArrowRight,
  Heart,
} from "lucide-react";
import {
  InstagramIcon,
  FacebookIcon,
  YoutubeIcon,
  LinkedinIcon,
  XTwitterIcon,
} from "@/components/ui/SocialIcons";

export const Footer: React.FC = () => {
  const { locale, getLocalized, t } = useLanguage();
  const { showToast } = useToastStore();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      showToast(locale === "ml" ? "ദയവായി സാധുവായ ഇമെയിൽ നൽകുക" : "Please enter a valid email", "error");
      return;
    }
    setSubscribed(true);
    showToast(t.newsletter.successMsg, "success");
    setEmail("");
  };

  return (
    <footer className="relative bg-[#F4EEDA]/80 dark:bg-[#0D0E0C] text-[#1A1A1A] dark:text-[#F6F4EE] border-t border-[#1A1A1A]/8 dark:border-white/10 pt-16 pb-12 overflow-hidden">
      {/* Sacred Rotating Mandala Watermark in Footer matching Hero */}
      <div className="absolute -bottom-24 -left-24 sm:-bottom-32 sm:-left-32 w-80 h-80 sm:w-96 sm:h-96 opacity-[0.06] dark:opacity-[0.08] pointer-events-none select-none">
        <div className="relative w-full h-full animate-spin-slow">
          <Image
            src="/assets/logo.svg"
            alt="Sacred Rotating Mandala Watermark"
            fill
            className="object-contain"
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-[#1A1A1A]/8 dark:border-white/10">
          {/* Col 1 & 2: Brand Story & Newsletter */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-block group">
              <div className="relative h-12 sm:h-14 w-48 sm:w-56 max-w-full rounded-xl bg-white p-1 sm:p-1.5 shadow-sm border border-white/20 flex items-center justify-center transition-transform group-hover:scale-[1.02] overflow-hidden">
                <Image
                  src="/assets/header-logo.png"
                  alt="കൃഷ്ണായനം സ്പിരിച്വൽ ആന്റ് ചാരിറ്റി ഓർഗനൈസേഷൻ"
                  fill
                  className="object-contain"
                />
              </div>
            </Link>
            <div className="text-xs text-[#F4B400] font-bold">
              {locale === "ml"
                ? "കൃഷ്ണായനം സ്പിരിച്വൽ ആന്റ് ചാരിറ്റി ഓർഗനൈസേഷൻ (Reg. No. KLM/TC/576/2015)"
                : "Krishnayanam Spiritual and Charity Organisation (Reg. No. KLM/TC/576/2015)"}
            </div>

            <p className="text-sm text-[#333333] dark:text-[#DDD9CE] leading-relaxed max-w-sm">
              {t.footer.aboutText}
            </p>

            {/* Newsletter Input */}
            <div className="pt-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#1A1A1A] dark:text-[#F6F4EE] mb-2">
                {t.newsletter.title}
              </h4>
              <form onSubmit={handleSubscribe} className="flex items-center gap-2 max-w-sm">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.newsletter.placeholder}
                  className="flex-1 px-3.5 py-2.5 text-xs rounded-xl border border-[#1A1A1A]/15 dark:border-white/15 bg-white dark:bg-black/40 text-[#1A1A1A] dark:text-white placeholder:text-stone-400 focus:outline-none focus:border-[#3E7D32]"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="p-2.5 rounded-xl bg-[#3E7D32] hover:bg-[#1F4D2B] text-white transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
              <p className="text-[11px] text-[#555] dark:text-[#AAA] mt-1.5">
                {t.newsletter.privacyNote}
              </p>
            </div>
          </div>

          {/* Col 3: Quick Links */}
          <div className="space-y-4">
            <h4 className="font-heading text-base font-bold text-[#1A1A1A] dark:text-[#F6F4EE]">
              {t.footer.quickLinks}
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {siteConfig.footerLinks.quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#333333] dark:text-[#DDD9CE] hover:text-[#3E7D32] dark:hover:text-[#F4B400] transition-colors flex items-center gap-1.5 group"
                  >
                    <ArrowRight className="w-3 h-3 text-[#F4B400] opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                    <span>{getLocalized(link.label)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Core Initiatives */}
          <div className="space-y-4">
            <h4 className="font-heading text-base font-bold text-[#1A1A1A] dark:text-[#F6F4EE]">
              {t.footer.initiatives}
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {siteConfig.footerLinks.initiatives.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#333333] dark:text-[#DDD9CE] hover:text-[#3E7D32] dark:hover:text-[#F4B400] transition-colors flex items-center gap-1.5 group"
                  >
                    <ArrowRight className="w-3 h-3 text-[#F4B400] opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                    <span>{getLocalized(link.label)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 5: Contact Details & Socials */}
          <div className="space-y-4">
            <h4 className="font-heading text-base font-bold text-[#1A1A1A] dark:text-[#F6F4EE]">
              {t.footer.contactInfo}
            </h4>
            <div className="space-y-2.5 text-xs sm:text-sm text-[#333333] dark:text-[#DDD9CE]">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#3E7D32] shrink-0 mt-0.5" />
                <span>{getLocalized(siteConfig.officeLocation.address)}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#3E7D32] shrink-0" />
                <a href={`tel:${siteConfig.contacts.helpline}`} className="hover:underline">
                  {siteConfig.contacts.helpline}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#3E7D32] shrink-0" />
                <a href={`mailto:${siteConfig.contacts.email}`} className="hover:underline">
                  {siteConfig.contacts.email}
                </a>
              </div>
            </div>

            {/* Social Icons */}
            <div className="pt-2">
              <h5 className="text-[11px] font-semibold uppercase tracking-wider text-[#737373] dark:text-[#B3B0A6] mb-2.5">
                {t.footer.socialLinks}
              </h5>
              <div className="flex items-center gap-2">
                <a
                  href={siteConfig.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Krishnayanam Instagram"
                  className="p-2 rounded-lg bg-white/60 dark:bg-white/10 hover:text-[#3E7D32] dark:hover:text-[#F4B400] transition-colors"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
                <a
                  href={siteConfig.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Krishnayanam Facebook"
                  className="p-2 rounded-lg bg-white/60 dark:bg-white/10 hover:text-[#3E7D32] dark:hover:text-[#F4B400] transition-colors"
                >
                  <FacebookIcon className="w-4 h-4" />
                </a>
                <a
                  href={siteConfig.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Krishnayanam YouTube Channel"
                  className="p-2 rounded-lg bg-white/60 dark:bg-white/10 hover:text-[#3E7D32] dark:hover:text-[#F4B400] transition-colors"
                >
                  <YoutubeIcon className="w-4 h-4" />
                </a>
                <a
                  href={siteConfig.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Krishnayanam LinkedIn"
                  className="p-2 rounded-lg bg-white/60 dark:bg-white/10 hover:text-[#3E7D32] dark:hover:text-[#F4B400] transition-colors"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <a
                  href={siteConfig.socials.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Krishnayanam Twitter X"
                  className="p-2 rounded-lg bg-white/60 dark:bg-white/10 hover:text-[#3E7D32] dark:hover:text-[#F4B400] transition-colors"
                >
                  <XTwitterIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#737373] dark:text-[#8E8A80]">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>
              © 2026 {locale === "ml" ? "കൃഷ്ണായനം സ്പിരിച്വൽ ആന്റ് ചാരിറ്റി ഓർഗനൈസേഷൻ" : "Krishnayanam Spiritual and Charity Organisation"}. {t.footer.allRightsReserved}
            </span>
            <span className="font-semibold text-[#F4B400]">Reg. No. KLM/TC/576/2015</span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {siteConfig.footerLinks.legal.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-[#3E7D32] dark:hover:text-[#F4B400] transition-colors"
              >
                {getLocalized(item.label)}
              </Link>
            ))}
            <Link
              href="/admin"
              className="hover:text-[#3E7D32] dark:hover:text-[#F4B400] transition-colors font-semibold text-[#F4B400]/80"
            >
              {locale === "ml" ? "അഡ്മിൻ" : "Admin"}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
