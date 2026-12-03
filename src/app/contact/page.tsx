"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { siteConfig } from "@/data/site";
import { useLanguage } from "@/i18n/LanguageContext";
import { useToastStore } from "@/store/toastStore";
import { PageHero } from "@/components/ui/PageHero";
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
} from "lucide-react";
import {
  InstagramIcon,
  FacebookIcon,
  YoutubeIcon,
  LinkedinIcon,
  XTwitterIcon,
} from "@/components/ui/SocialIcons";

const contactSchema = z.object({
  name: z.string().min(2, "പേര് നൽകുക / Please enter your name"),
  phone: z.string().min(10, "സാധുവായ ഫോൺ നമ്പർ / Valid phone number"),
  email: z.string().email("സാധുവായ ഇമെയിൽ / Valid email address"),
  subject: z.string().min(3, "വിഷയം നൽകുക / Subject required"),
  message: z.string().min(10, "സന്ദേശം നൽകുക / Please enter your message"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const { locale, getLocalized, t } = useLanguage();
  const { showToast } = useToastStore();
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = (data: ContactFormData) => {
    setTimeout(() => {
      setSubmitted(true);
      showToast(
        locale === "ml"
          ? "നിങ്ങളുടെ സന്ദേശം വിജയകരമായി ലഭിച്ചു. ഉടൻ ബന്ധപ്പെടാം."
          : "Message submitted successfully. Our team will get back to you shortly.",
        "success"
      );
      reset();
    }, 600);
  };

  return (
    <div className="flex flex-col">
      <PageHero
        badge={t.nav.contact}
        title={locale === "ml" ? "ഞങ്ങളുമായി ബന്ധപ്പെടാം" : "Contact Krishnayanam"}
        subtitle={
          locale === "ml"
            ? "നോളജ് ക്വസ്റ്റ്, മെഡിക്കൽ ക്യാമ്പുകൾ, സത്സംഗങ്ങൾ, ജീവകാരുണ്യ പ്രവർത്തനങ്ങൾ എന്നിവയെക്കുറിച്ചുള്ള അന്വേഷണങ്ങൾക്ക്."
            : "Reach out for Knowledge Quest, medical volunteering, spiritual initiatives, or general inquiries."
        }
        breadcrumbs={[{ label: t.nav.contact }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Contact Details & Map Column (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="p-6 sm:p-8 rounded-3xl bg-[#FFFDF8] dark:bg-[#181916] border border-[#1A1A1A]/8 dark:border-white/10 shadow-lg space-y-6">
              <div>
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE]">
                  {siteConfig.officeLocation.name[locale]}
                </h3>
                <span className="text-xs font-bold text-[#F4B400] block mt-1">
                  Reg. No. KLM/TC/576/2015
                </span>
              </div>

              <div className="space-y-4 text-xs sm:text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#3E7D32] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block text-[#1A1A1A] dark:text-[#F6F4EE]">
                      {locale === "ml" ? "ആസ്ഥാന വിലാസം" : "Trust Address"}
                    </span>
                    <span className="text-[#525252] dark:text-[#B3B0A6]">
                      {siteConfig.officeLocation.address[locale]}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#3E7D32] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block text-[#1A1A1A] dark:text-[#F6F4EE]">
                      {locale === "ml" ? "ഹെൽപ്പ്‌ലൈൻ" : "Helpline"}
                    </span>
                    <a
                      href={`tel:${siteConfig.contacts.helpline}`}
                      className="text-[#525252] dark:text-[#B3B0A6] hover:underline"
                    >
                      {siteConfig.contacts.helpline}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle className="w-5 h-5 text-[#25D366] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block text-[#1A1A1A] dark:text-[#F6F4EE]">
                      WhatsApp
                    </span>
                    <div className="space-x-3 text-[#525252] dark:text-[#B3B0A6]">
                      <a
                        href={`https://wa.me/91${siteConfig.contacts.whatsappPrimary}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline"
                      >
                        {siteConfig.contacts.whatsappPrimary}
                      </a>
                      <span>•</span>
                      <a
                        href={`https://wa.me/91${siteConfig.contacts.whatsappSecondary}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline"
                      >
                        {siteConfig.contacts.whatsappSecondary}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#3E7D32] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block text-[#1A1A1A] dark:text-[#F6F4EE]">
                      {locale === "ml" ? "ഇമെയിൽ" : "Email"}
                    </span>
                    <a
                      href={`mailto:${siteConfig.contacts.email}`}
                      className="text-[#525252] dark:text-[#B3B0A6] hover:underline"
                    >
                      {siteConfig.contacts.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#3E7D32] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block text-[#1A1A1A] dark:text-[#F6F4EE]">
                      {locale === "ml" ? "സന്ദർശന സമയം" : "Visiting Hours"}
                    </span>
                    <span className="text-[#525252] dark:text-[#B3B0A6]">
                      08:00 AM – 08:00 PM (Daily)
                    </span>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="pt-4 border-t border-[#1A1A1A]/8 dark:border-white/10">
                <span className="text-xs font-semibold block mb-3">
                  {locale === "ml" ? "സോഷ്യൽ മീഡിയയിലൂടെ ബന്ധപ്പെടാം" : "Connect with Us"}
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href={siteConfig.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl border border-[#1A1A1A]/10 hover:text-[#3E7D32] transition-colors"
                  >
                    <InstagramIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={siteConfig.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl border border-[#1A1A1A]/10 hover:text-[#3E7D32] transition-colors"
                  >
                    <FacebookIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={siteConfig.socials.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl border border-[#1A1A1A]/10 hover:text-[#3E7D32] transition-colors"
                  >
                    <YoutubeIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={siteConfig.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl border border-[#1A1A1A]/10 hover:text-[#3E7D32] transition-colors"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={siteConfig.socials.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl border border-[#1A1A1A]/10 hover:text-[#3E7D32] transition-colors"
                  >
                    <XTwitterIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Map Embed Placeholder */}
              <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-stone-100 dark:bg-stone-800 border border-[#1A1A1A]/10 flex flex-col items-center justify-center p-4 text-center">
                <MapPin className="w-6 h-6 text-[#D99A00] mb-1 animate-bounce" />
                <span className="text-xs font-bold text-[#1A1A1A] dark:text-[#F6F4EE]">
                  {locale === "ml"
                    ? "മണ്ണൂർക്കാവ് ക്ഷേത്രത്തിനു സമീപം, തോട്ടുമുഖം പി. ഒ., സൗത്ത് മൈനാഗപ്പള്ളി, കൊല്ലം"
                    : "Near Mannoorkavu Temple, Thottamukham P.O., South Mynagappally, Kollam"}
                </span>
                <span className="text-[11px] text-[#B3B0A6]">Pin: 690519 • Reg. No. KLM/TC/576/2015</span>
                <a
                  href={siteConfig.officeLocation.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 text-xs font-semibold text-[#3E7D32] dark:text-[#F4B400] hover:underline"
                >
                  {locale === "ml" ? "ഗൂഗിൾ മാപ്പ് തുറക്കുക" : "View on Google Maps"} →
                </a>
              </div>
            </div>
          </div>

          {/* Contact Message Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-10 rounded-3xl bg-[#FFFDF8] dark:bg-[#181916] border border-[#1A1A1A]/8 dark:border-white/10 shadow-xl space-y-6">
              <div>
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE]">
                  {locale === "ml" ? "സന്ദേശം അയക്കാം" : "Send Us a Message"}
                </h3>
                <p className="text-xs sm:text-sm text-[#525252] dark:text-[#B3B0A6] mt-1">
                  {locale === "ml"
                    ? "നിങ്ങളുടെ നിർദ്ദേശങ്ങളും അന്വേഷണങ്ങളും താഴെ പൂരിപ്പിച്ച് സമർപ്പിക്കുക."
                    : "Fill out the form below and our team will get in touch with you shortly."}
                </p>
              </div>

              {submitted ? (
                <div className="p-8 rounded-2xl bg-[#3E7D32]/10 border border-[#3E7D32] text-center space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-[#3E7D32] mx-auto" />
                  <h4 className="font-heading text-2xl font-bold text-[#1F4D2B] dark:text-[#F4B400]">
                    {t.common.success}!
                  </h4>
                  <p className="text-sm text-[#525252] dark:text-[#B3B0A6]">
                    {locale === "ml"
                      ? "നിങ്ങളുടെ സന്ദേശം കൃഷ്ണായനം ഓഫീസിൽ ലഭിച്ചു. നന്ദി!"
                      : "We have received your message. Thank you for connecting with Krishnayanam."}
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-xl text-xs font-semibold bg-[#3E7D32] text-white hover:bg-[#1F4D2B]"
                  >
                    {locale === "ml" ? "മറ്റൊരു സന്ദേശം അയക്കുക" : "Send Another Message"}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        {t.checkout.fullName} *
                      </label>
                      <input
                        {...register("name")}
                        type="text"
                        placeholder="Your Name"
                        className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-[#1A1A1A]/15 dark:border-white/15 bg-white dark:bg-black/40 focus:outline-none focus:border-[#3E7D32]"
                      />
                      {errors.name && (
                        <span className="text-[11px] text-red-500 mt-1 block">
                          {errors.name.message}
                        </span>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        {t.checkout.phoneNumber} *
                      </label>
                      <input
                        {...register("phone")}
                        type="tel"
                        placeholder="9072333297"
                        className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-[#1A1A1A]/15 dark:border-white/15 bg-white dark:bg-black/40 focus:outline-none focus:border-[#3E7D32]"
                      />
                      {errors.phone && (
                        <span className="text-[11px] text-red-500 mt-1 block">
                          {errors.phone.message}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        {t.checkout.emailAddress} *
                      </label>
                      <input
                        {...register("email")}
                        type="email"
                        placeholder="you@example.com"
                        className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-[#1A1A1A]/15 dark:border-white/15 bg-white dark:bg-black/40 focus:outline-none focus:border-[#3E7D32]"
                      />
                      {errors.email && (
                        <span className="text-[11px] text-red-500 mt-1 block">
                          {errors.email.message}
                        </span>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        {locale === "ml" ? "വിഷയം" : "Subject"} *
                      </label>
                      <input
                        {...register("subject")}
                        type="text"
                        placeholder="e.g. Program Inquiry"
                        className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-[#1A1A1A]/15 dark:border-white/15 bg-white dark:bg-black/40 focus:outline-none focus:border-[#3E7D32]"
                      />
                      {errors.subject && (
                        <span className="text-[11px] text-red-500 mt-1 block">
                          {errors.subject.message}
                        </span>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      {locale === "ml" ? "സന്ദേശം" : "Your Message"} *
                    </label>
                    <textarea
                      {...register("message")}
                      rows={5}
                      placeholder="Type your message here..."
                      className="w-full px-4 py-3 text-xs sm:text-sm rounded-xl border border-[#1A1A1A]/15 dark:border-white/15 bg-white dark:bg-black/40 focus:outline-none focus:border-[#3E7D32]"
                    />
                    {errors.message && (
                      <span className="text-[11px] text-red-500 mt-1 block">
                        {errors.message.message}
                      </span>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 rounded-xl text-sm font-bold bg-[#3E7D32] hover:bg-[#1F4D2B] text-white transition-colors shadow-md flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? t.common.submitting : t.common.submit}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
