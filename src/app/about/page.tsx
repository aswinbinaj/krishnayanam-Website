"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/i18n/LanguageContext";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { teamData } from "@/data/team";
import { siteConfig } from "@/data/site";
import { ShieldCheck, HeartHandshake, Sparkles, Award, ArrowRight } from "lucide-react";

export default function AboutPage() {
  const { locale, getLocalized, t } = useLanguage();

  const journeyMilestones = [
    {
      year: "2012",
      title: {
        ml: "ആത്മീയ സേവന സംരംഭത്തിന് തുടക്കം",
        en: "Inception of Spiritual Seva Mission",
      },
      desc: {
        ml: "കൊല്ലത്ത് ആത്മീയ സത്സംഗങ്ങളും സാമൂഹിക ഭക്ഷണ-ജീവകാരുണ്യ സേവന പ്രവർത്തനങ്ങളും ആരംഭിച്ചു.",
        en: "Commenced grassroots community prayer satsangs, meal seva, and charitable initiatives in Kollam.",
      },
    },
    {
      year: "2015",
      title: {
        ml: "ഔദ്യോഗിക രജിസ്ട്രേഷൻ (25 ഡിസംബർ 2015)",
        en: "Official Trust Registration (25 Dec 2015)",
      },
      desc: {
        ml: "കൃഷ്ണായനം സ്പിരിച്വൽ ആന്റ് ചാരിറ്റി ഓർഗനൈസേഷൻ എന്ന പേരിൽ നിയമപരമായി രജിസ്റ്റർ ചെയ്തു.",
        en: "Officially registered as Krishnayanam Spiritual & Charity Organisation with broader humanitarian mandates.",
      },
    },
    {
      year: "2018",
      title: {
        ml: "സൗജന്യ മെഡിക്കൽ & നേത്ര ക്യാമ്പുകൾ",
        en: "Expansion into Free Medical & Eye Camps",
      },
      desc: {
        ml: "തീരദേശ ജനങ്ങൾക്കായി സൗജന്യ ആയുർവേദ, അലോപ്പതി മെഡിക്കൽ സേവനങ്ങൾ തുടങ്ങി.",
        en: "Inaugurated dedicated free health diagnostics, cataract surgeries, and medicine distributions.",
      },
    },
    {
      year: "2021",
      title: {
        ml: "കൃഷ്ണായനം ക്വസ്റ്റ് വിജ്ഞാന മത്സരം",
        en: "Krishnayanam Quest State Level Quiz",
      },
      desc: {
        ml: "കേരളത്തിലെ വിദ്യാർത്ഥികൾക്കായി സനാതന ധർമ്മ അധിഷ്ഠിത മത്സരങ്ങൾ രൂപകൽപ്പന ചെയ്തു.",
        en: "Launched all-Kerala intellectual quiz competition fostering classical Indian wisdom in youth.",
      },
    },
    {
      year: "2024",
      title: {
        ml: "ശ്രീസൂക്ത യോഗം (2024)",
        en: "Sree Sooktha Yogam (2024)",
      },
      desc: {
        ml: "2024-ൽ കൃഷ്ണായനത്തിന്റെ ആഭിമുഖ്യത്തിൽ ഭക്തിനിർഭരമായി ശ്രീസൂക്ത യോഗം നടന്നു.",
        en: "Successfully conducted the sacred Sree Sooktha Yogam spiritual conclave in 2024.",
      },
    },
    {
      year: "2026",
      title: {
        ml: "പഞ്ചമഹായാഗം (2026)",
        en: "Panchamahayagam (2026)",
      },
      desc: {
        ml: "2026-ൽ കൃഷ്ണായനത്തിന്റെ ആഭിമുഖ്യത്തിൽ പഞ്ചമഹായാഗം നടന്നു.",
        en: "Successfully conducted the historic Panchamahayagam spiritual conclave in 2026.",
      },
    },
  ];

  return (
    <div className="flex flex-col">
      <PageHero
        badge={locale === "ml" ? "ഞങ്ങളുടെ ചരിത്രവും ലക്ഷ്യവും" : "Our Heritage & Purpose"}
        title={locale === "ml" ? "സനാതന ധർമ്മവും നിസ്വാർത്ഥ സേവനവും" : "Eternal Wisdom & Compassionate Service"}
        subtitle={
          locale === "ml"
            ? "2012-ൽ സ്ഥാപിതമായി, 2015 ഡിസംബർ 25-ന് ഔദ്യോഗികമായി രജിസ്റ്റർ ചെയ്യപ്പെട്ട (Reg. No. KLM/TC/576/2015) കൃഷ്ണായനം സ്പിരിച്വൽ ആന്റ് ചാരിറ്റി ഓർഗനൈസേഷന്റെ സമർപ്പിത യാത്ര."
            : "Founded in 2012 and officially registered on 25 December 2015 (Reg. No. KLM/TC/576/2015), South Mynagappally, Kollam, Kerala."
        }
        breadcrumbs={[{ label: t.nav.about }]}
      />

      {/* Story & Vision Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#3E7D32]/10 text-[#1F4D2B] dark:bg-[#F4B400]/15 dark:text-[#F4B400]">
              <Sparkles className="w-3.5 h-3.5 text-[#F4B400]" />
              <span>{locale === "ml" ? "ഞങ്ങളുടെ കഥ" : "Our Genesis"}</span>
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE] leading-tight">
              {locale === "ml"
                ? "ആത്മീയ ശാന്തിയും സാമൂഹിക സ്വാന്തനവും ഒരേ തട്ടിൽ"
                : "Uniting Inner Spiritual Peace with Grassroots Humanity"}
            </h2>

            <p className="text-base text-[#525252] dark:text-[#B3B0A6] leading-relaxed">
              {locale === "ml"
                ? "2012-ൽ ആത്മീയ കൂട്ടായ്മയായി ആരംഭിച്ച കൃഷ്ണായനം, 2015 ഡിസംബർ 25-ന് കൃഷ്ണായനം സ്പിരിച്വൽ ആന്റ് ചാരിറ്റി ഓർഗനൈസേഷൻ എന്ന പേരിൽ (Reg. No. KLM/TC/576/2015) ഔദ്യോഗികമായി രജിസ്റ്റർ ചെയ്തു. കൊല്ലം ജില്ലയിലെ സൗത്ത് മൈനാഗപ്പള്ളി, തോട്ടുമുഖം മണ്ണൂർക്കാവ് ക്ഷേത്രത്തിനു സമീപമാണ് സംഘടനയുടെ മുഖ്യ കാര്യാലയം പ്രവർത്തിക്കുന്നത്."
                : "Initiated in 2012, the trust was formally incorporated on 25 December 2015 as Krishnayanam Spiritual and Charity Organisation (Reg. No. KLM/TC/576/2015). Headquartered near Mannoorkavu Temple, Thottamukham P.O., South Mynagappally, Kollam."}
            </p>

            <p className="text-base text-[#525252] dark:text-[#B3B0A6] leading-relaxed">
              {locale === "ml"
                ? "ഇന്ന് ജീവകാരുണ്യ ഭക്ഷണ സേവനങ്ങൾ, സൗജന്യ മെഡിക്കൽ ക്യാമ്പുകൾ, യുവജനങ്ങൾക്കായുള്ള വിജ്ഞാന മത്സരങ്ങൾ, തീർത്ഥയാത്രകൾ, 2024-ലെ ശ്രീസൂക്ത യോഗവും 2026-ലെ പഞ്ചമഹായാഗവും പോലുള്ള ആത്മീയ യജ്ഞങ്ങൾ എന്നിവയിലൂടെ ആയിരക്കണക്കിന് ആളുകളിലേക്ക് കൃഷ്ണായനത്തിന്റെ തണൽ വ്യാപിച്ചിരിക്കുന്നു."
                : "Today, Krishnayanam has touched thousands of lives through community charity and meal seva, multi-specialty medical clinics, youth scholastic quiz festivals, sacred pilgrimages, and spiritual conclaves such as Sree Sooktha Yogam (2024) and Panchamahayagam (2026)."}
            </p>

            <div className="pt-4 grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-[#F4EEDA]/40 dark:bg-[#181916] border border-[#1A1A1A]/5 dark:border-white/10">
                <ShieldCheck className="w-6 h-6 text-[#3E7D32] mb-2" />
                <h4 className="font-heading text-base font-bold text-[#1A1A1A] dark:text-[#F6F4EE] mb-1">
                  {locale === "ml" ? "ദർശനം (Vision)" : "Our Vision"}
                </h4>
                <p className="text-xs text-[#737373] dark:text-[#B3B0A6]">
                  {locale === "ml"
                    ? "വിശപ്പും രോഗവുമില്ലാത്ത, ആത്മീയ ശാന്തിയുള്ള ഒരു സാത്വിക സമൂഹം."
                    : "An enlightened society rooted in non-violence, inner clarity, and mutual upliftment."}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#F4EEDA]/40 dark:bg-[#181916] border border-[#1A1A1A]/5 dark:border-white/10">
                <HeartHandshake className="w-6 h-6 text-[#D99A00] mb-2" />
                <h4 className="font-heading text-base font-bold text-[#1A1A1A] dark:text-[#F6F4EE] mb-1">
                  {locale === "ml" ? "ദൗത്യം (Mission)" : "Our Mission"}
                </h4>
                <p className="text-xs text-[#737373] dark:text-[#B3B0A6]">
                  {locale === "ml"
                    ? "നിസ്വാർത്ഥ സേവനത്തിലൂടെ സനാതന ധർമ്മ സംരക്ഷണം."
                    : "Preserving authentic Vedic traditions through practical humanitarian action."}
                </p>
              </div>
            </div>
          </div>

          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-[#22231F]">
            <Image
              src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80"
              alt="Krishnayanam Spiritual Journey"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-8">
              <div className="text-white">
                <div className="font-heading text-2xl font-bold mb-1">
                  {locale === "ml" ? "കൃഷ്ണായനം സ്പിരിച്വൽ ആന്റ് ചാരിറ്റി ഓർഗനൈസേഷൻ" : "Krishnayanam Spiritual and Charity Organisation"}
                </div>
                <div className="text-xs text-stone-200">
                  {locale === "ml" ? "മണ്ണൂർക്കാവ് ക്ഷേത്രത്തിനു സമീപം, തോട്ടുമുഖം പി. ഒ., സൗത്ത് മൈനാഗപ്പള്ളി, കൊല്ലം, Pin: 690519" : "Near Mannoorkavu Temple, Thottamukham P.O., South Mynagappally, Kollam, Pin: 690519"}
                </div>
                <div className="text-[11px] text-[#F4B400] font-bold mt-1">
                  Reg. No. KLM/TC/576/2015
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="py-16 sm:py-24 bg-[#F4EEDA]/30 dark:bg-[#151613] border-y border-[#1A1A1A]/6 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            preTitle={locale === "ml" ? "ഞങ്ങളുടെ നാൾവഴികൾ" : "Our Milestones"}
            title={locale === "ml" ? "2012 മുതൽ ഇന്നുവരെയുള്ള കാൽപ്പാടുകൾ" : "The Journey from 2012 to Present"}
            subtitle={
              locale === "ml"
                ? "വിശ്വാസവും സേവനവും സമന്വയിച്ച പുണ്യപഥത്തിലൂടെ."
                : "Every milestone guided by selfless devotion and public trust."
            }
          />

          <div className="relative max-w-3xl mx-auto mt-12 pl-6 sm:pl-0">
            {/* Center line for desktop */}
            <div className="hidden sm:block absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-0.5 bg-[#F4B400]/40" />

            <div className="space-y-10 sm:space-y-12">
              {journeyMilestones.map((item, index) => {
                const isEven = index % 2 === 0;
                return (
                  <div
                    key={index}
                    className={`relative flex flex-col sm:flex-row items-start sm:items-center ${
                      isEven ? "sm:flex-row-reverse" : ""
                    }`}
                  >
                    {/* Node marker */}
                    <div className="absolute left-[-25px] sm:left-1/2 sm:-translate-x-1/2 w-6 h-6 rounded-full bg-[#3E7D32] border-4 border-white dark:border-[#111210] shadow-md z-10 flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#F4B400]" />
                    </div>

                    {/* Content Card */}
                    <div className={`sm:w-1/2 ${isEven ? "sm:pl-10" : "sm:pr-10"} w-full`}>
                      <div className="p-6 rounded-2xl bg-white dark:bg-[#181916] border border-[#1A1A1A]/8 dark:border-white/10 shadow-sm">
                        <span className="font-heading text-lg font-bold text-[#F4B400] mb-1 block">
                          {item.year}
                        </span>
                        <h4 className="font-heading text-lg font-bold text-[#1A1A1A] dark:text-[#F6F4EE] mb-2">
                          {getLocalized(item.title)}
                        </h4>
                        <p className="text-xs sm:text-sm text-[#525252] dark:text-[#B3B0A6] leading-relaxed">
                          {getLocalized(item.desc)}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership & Patrons Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <SectionHeading
          preTitle={locale === "ml" ? "നേതൃത്വം & രക്ഷാധികാരികൾ" : "Leadership & Patrons"}
          title={locale === "ml" ? "ആത്മീയ മാർഗ്ഗദർശികളും ട്രസ്റ്റികളും" : "Spiritual Guides & Trustees"}
          subtitle={
            locale === "ml"
              ? "കൊല്ലൂർ മൂകാംബിക തന്ത്രി ഉൾപ്പെടെയുള്ള ശ്രേഷ്ഠ വ്യക്തിത്വങ്ങളുടെ മാർഗ്ഗദർശനത്തിൽ."
              : "Steered by revered Vedic stalwarts and dedicated social visionaries."
          }
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamData.map((member) => (
            <div
              key={member.id}
              className="flex flex-col rounded-3xl overflow-hidden bg-[#FFFDF8] dark:bg-[#181916] border border-[#1A1A1A]/8 dark:border-white/10 p-6 sm:p-7 shadow-sm hover:shadow-xl transition-all"
            >
              <div className="relative aspect-square w-full rounded-2xl overflow-hidden mb-6 bg-stone-100 dark:bg-stone-800">
                <Image
                  src={member.image}
                  alt={getLocalized(member.name)}
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="font-heading text-xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE] mb-1">
                {getLocalized(member.name)}
              </h3>
              <p className="text-xs font-semibold text-[#3E7D32] dark:text-[#F4B400] mb-3 leading-snug">
                {getLocalized(member.role)}
              </p>
              <p className="text-xs text-[#525252] dark:text-[#B3B0A6] leading-relaxed">
                {getLocalized(member.bio)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Registration Details Section */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#FFFDF8] to-[#F4EEDA] dark:from-[#181916] dark:to-[#22231F] border border-[#F4B400]/40 shadow-xl">
          <div className="flex items-center gap-3 mb-6">
            <Award className="w-8 h-8 text-[#D99A00]" />
            <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE]">
              {locale === "ml" ? "ഔദ്യോഗിക രജിസ്ട്രേഷൻ വിവരങ്ങൾ" : "Official Trust Registration Details"}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
            <div className="p-4 rounded-xl bg-white/70 dark:bg-black/30 border border-[#1A1A1A]/5">
              <span className="text-xs text-[#737373] block mb-1">
                {locale === "ml" ? "ട്രസ്റ്റിന്റെ പൂർണ്ണമായ പേര്" : "Registered Entity Name"}
              </span>
              <span className="font-bold text-[#1A1A1A] dark:text-[#F6F4EE]">
                KRISHNAYANAM CHARITABLE TRUST
              </span>
            </div>

            <div className="p-4 rounded-xl bg-white/70 dark:bg-black/30 border border-[#1A1A1A]/5">
              <span className="text-xs text-[#737373] block mb-1">
                {locale === "ml" ? "രജിസ്ട്രേഷൻ തീയതി" : "Date of Registration"}
              </span>
              <span className="font-bold text-[#1A1A1A] dark:text-[#F6F4EE]">
                25 December 2015 (25/12/2015)
              </span>
            </div>

            <div className="p-4 rounded-xl bg-white/70 dark:bg-black/30 border border-[#1A1A1A]/5">
              <span className="text-xs text-[#737373] block mb-1">
                {locale === "ml" ? "സ്ഥാപന വർഷം" : "Year of Founding"}
              </span>
              <span className="font-bold text-[#1A1A1A] dark:text-[#F6F4EE]">
                2012 (Kollam, Kerala)
              </span>
            </div>

            <div className="p-4 rounded-xl bg-white/70 dark:bg-black/30 border border-[#1A1A1A]/5">
              <span className="text-xs text-[#737373] block mb-1">
                {locale === "ml" ? "രജിസ്ട്രേഷൻ നമ്പർ" : "Registration Number"}
              </span>
              <span className="font-bold text-[#1A1A1A] dark:text-[#F6F4EE]">
                {siteConfig.registrationNumber}
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
