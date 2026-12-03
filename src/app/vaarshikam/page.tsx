"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/i18n/LanguageContext";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Calendar, MapPin, Sparkles, Award, Music, Heart, ArrowRight } from "lucide-react";

export default function VaarshikamPage() {
  const { locale, getLocalized, t } = useLanguage();

  const programFlow = [
    {
      time: "08:30 AM",
      title: { ml: "പ്രാർത്ഥനാ ഗീതവും ദീപ പ്രോജ്ജ്വലനവും", en: "Prayer Song & Ceremonial Lamp Lighting" },
      desc: { ml: "ആത്മീയ പണ്ഡിതരുടെയും ട്രസ്റ്റികളുടെയും സാന്നിധ്യത്തിൽ ഉദ്ഘാടനം.", en: "Inaugurated by spiritual dignitaries, patrons, and community leaders." },
    },
    {
      time: "10:00 AM",
      title: { ml: "സ്ഥാപിത ദിന വാർഷിക സമ്മേളനം", en: "Foundation Day Commemorative Assembly" },
      desc: { ml: "2015 ഡിസംബർ 25-ലെ ട്രസ്റ്റ് രജിസ്ട്രേഷൻ അനുസ്മരണവും പ്രവർത്തന റിപ്പോർട്ട് അവതരണവും.", en: "Commemorating official registration on 25 Dec 2015 with annual seva reports." },
    },
    {
      time: "11:30 AM",
      title: { ml: "കൃഷ്ണായനം സേവാ പുരസ്കാര സമർപ്പണം", en: "Krishnayanam Seva Excellence Awards" },
      desc: { ml: "സമൂഹത്തിൽ നിസ്വാർത്ഥ സേവനം ചെയ്ത പ്രവർത്തകരെയും സന്നദ്ധപ്രവർത്തകരെയും ആദരിക്കൽ.", en: "Honoring outstanding grassroots social workers, healthcare volunteers, and donors." },
    },
    {
      time: "12:30 PM",
      title: { ml: "പ്രസാദ വിതരണവും സ്നേഹസംഗമവും", en: "Sacred Prasadam & Fellowship" },
      desc: { ml: "പങ്കെടുക്കുന്ന എല്ലാ ഭക്തർക്കും സ്നേഹസദ്യയും പ്രസാദ വിതരണവും.", en: "Traditional satvik prasadam and fellowship for attendees." },
    },
    {
      time: "02:30 PM",
      title: { ml: "ഭക്തി സംഗീത കച്ചേരി & സാംസ്കാരിക സന്ധ്യ", en: "Classical Carnatic Devotional Concert" },
      desc: { ml: "പ്രമുഖ സംഗീതജ്ഞരുടെ ശാസ്ത്രീയ സംഗീതാലാപനവും സോപാന സംഗീതവും.", en: "Soul-stirring classical music performance by celebrated vocalists." },
    },
    {
      time: "06:00 PM",
      title: { ml: "സാന്ധ്യ ദീപാരാധനയും സമാപനവും", en: "Evening Deeparadhana & Concluding Blessings" },
      desc: { ml: "വിശ്വ ശാന്തിക്കായുള്ള സമൂഹ പ്രാർത്ഥനയോടെ വാർഷികാഘോഷം സമാപിക്കുന്നു.", en: "Collective prayer with 1008 oil lamps concluding the festive day." },
    },
  ];

  const pastYearPhotos = [
    {
      url: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80",
      caption: { ml: "2024 വാർഷിക സംഗീതാർച്ചന", en: "2024 Vaarshikam Concert" },
    },
    {
      url: "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=800&q=80",
      caption: { ml: "സേവന പ്രവർത്തനങ്ങൾ", en: "Community Seva Gathering" },
    },
    {
      url: "https://images.unsplash.com/photo-1545239351-ef35f43d514b?auto=format&fit=crop&w=800&q=80",
      caption: { ml: "സാന്ധ്യ ദീപാരാധന", en: "Evening Deeparadhana" },
    },
    {
      url: "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=800&q=80",
      caption: { ml: "സാംസ്കാരിക ക്ഷേത്രകലകൾ", en: "Traditional Art Performances" },
    },
  ];

  return (
    <div className="flex flex-col">
      <PageHero
        badge={locale === "ml" ? "സ്ഥാപിത ദിനാഘോഷം • 25 ഡിസംബർ 2026" : "Foundation Day • 25 December 2026"}
        title={locale === "ml" ? "കൃഷ്ണായനം വാർഷികാഘോഷം 2026" : "Krishnayanam Vaarshikam 2026"}
        subtitle={
          locale === "ml"
            ? "2012-ൽ തുടങ്ങി 2015 ഡിസംബർ 25-ന് രജിസ്റ്റർ ചെയ്യപ്പെട്ട കൃഷ്ണായനത്തിന്റെ വാർഷികോത്സവ വിസ്മയം."
            : "Celebrating the journey of devotion, selfless seva, and classical culture since 2012."
        }
        breadcrumbs={[{ label: t.nav.vaarshikam }]}
      />

      {/* Program Flow Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full">
        <SectionHeading
          preTitle={locale === "ml" ? "പരിപാടി വിവരണം" : "Flow of Events"}
          title={locale === "ml" ? "വാർഷിക ദിന പരിപാടികളുടെ സമയക്രമം" : "Schedule of Celebrations"}
          subtitle={
            locale === "ml"
              ? "രാവിലെ 08:30 മുതൽ വൈകുന്നേരം 07:00 വരെയുള്ള സമഗ്ര പരിപാടി ക്രമം."
              : "Detailed order of morning proceedings, awards ceremony, and evening musical concerts."
          }
        />

        <div className="space-y-6 mt-10">
          {programFlow.map((item, idx) => (
            <div
              key={idx}
              className="flex items-start gap-4 sm:gap-6 p-6 rounded-2xl bg-[#FFFDF8] dark:bg-[#181916] border border-[#1A1A1A]/8 dark:border-white/10 shadow-sm"
            >
              <div className="flex flex-col items-center justify-center w-20 sm:w-24 p-2.5 rounded-xl bg-[#3E7D32]/10 text-[#1F4D2B] dark:bg-[#F4B400]/15 dark:text-[#F4B400] shrink-0 font-mono font-bold text-xs sm:text-sm text-center">
                {item.time}
              </div>

              <div className="flex-1">
                <h4 className="font-heading text-lg sm:text-xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE] mb-1">
                  {getLocalized(item.title)}
                </h4>
                <p className="text-xs sm:text-sm text-[#525252] dark:text-[#B3B0A6] leading-relaxed">
                  {getLocalized(item.desc)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Venue Information */}
      <section className="py-16 bg-[#F4EEDA]/40 dark:bg-[#151613] border-y border-[#1A1A1A]/6 dark:border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#3E7D32] dark:text-[#F4B400] block mb-2">
            {locale === "ml" ? "വാർഷിക വേദി" : "Venue Location"}
          </span>
          <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE] mb-2">
            {locale === "ml" ? "കൃഷ്ണായനം ആത്മീയ സാംസ്കാരിക വേദി" : "Krishnayanam Cultural Venue"}
          </h3>
          <p className="text-sm text-[#525252] dark:text-[#B3B0A6] mb-6">
            {locale === "ml" ? "മണ്ണൂർക്കാവ് ക്ഷേത്രത്തിനു സമീപം, തോട്ടുമുഖം, സൗത്ത് മൈനാഗപ്പള്ളി, കൊല്ലം" : "Near Mannoorkavu Temple, Thottamukham, South Mynagappally, Kollam, Kerala"}
          </p>
          <div className="flex justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold bg-[#3E7D32] text-white hover:bg-[#1F4D2B] transition-colors"
            >
              <span>{locale === "ml" ? "വഴിയറിയാൻ ബന്ധപ്പെടുക" : "Contact for Directions"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Previous Years Gallery */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <SectionHeading
          preTitle={locale === "ml" ? "കഴിഞ്ഞ വർഷങ്ങളിലെ ഓർമ്മകൾ" : "Memories"}
          title={locale === "ml" ? "മുൻ വർഷ വാർഷിക ദൃശ്യങ്ങൾ" : "Moments from Previous Celebrations"}
          subtitle={
            locale === "ml"
              ? "സംഗീതവും സേവനവും ഒരുമിച്ച മുൻ വാർഷിക ഉത്സവങ്ങളുടെ ചിത്രങ്ങൾ."
              : "A visual retrospective of past anniversaries, honors, and cultural recitals."
          }
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pastYearPhotos.map((photo, i) => (
            <div
              key={i}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-stone-100 dark:bg-stone-800 shadow-md"
            >
              <Image
                src={photo.url}
                alt={getLocalized(photo.caption)}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-4">
                <span className="text-xs font-semibold text-white">
                  {getLocalized(photo.caption)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
