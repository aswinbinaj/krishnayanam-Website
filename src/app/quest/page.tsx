"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useLanguage } from "@/i18n/LanguageContext";
import { useToastStore } from "@/store/toastStore";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  Trophy,
  Award,
  GraduationCap,
  Calendar,
  CheckCircle,
  HelpCircle,
  Clock,
  Send,
  CheckCircle2,
} from "lucide-react";

// Editable Date Field with fallback as requested
export const QUEST_CONFIG = {
  probableDate: "2027-01-10",
  dateStatus: "confirmed_year_tentative_day", // or "tbc"
  dateFallbackText: {
    ml: "2027 ജനുവരി (കൃത്യമായ തീയതി ഉടൻ അറിയിക്കും)",
    en: "January 2027 (Date to be confirmed)",
  },
  registrationOpen: true,
};

const questSchema = z.object({
  institutionName: z.string().min(3, "സ്ഥാപനത്തിന്റെ പേര് നൽകുക / Institution Name"),
  category: z.enum(["highschool", "higher_secondary", "college"]),
  student1Name: z.string().min(2, "ആദ്യ വിദ്യാർത്ഥിയുടെ പേര് / Student 1 Name"),
  student2Name: z.string().min(2, "രണ്ടാം വിദ്യാർത്ഥിയുടെ പേര് / Student 2 Name"),
  contactPhone: z.string().min(10, "സാധുവായ ഫോൺ നമ്പർ / Contact Phone"),
  contactEmail: z.string().email("സാധുവായ ഇമെയിൽ / Valid Email"),
  district: z.string().min(2, "ജില്ല നൽകുക / District"),
});

type QuestFormData = z.infer<typeof questSchema>;

export default function QuestPage() {
  const { locale, getLocalized, t } = useLanguage();
  const { showToast } = useToastStore();
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<QuestFormData>({
    resolver: zodResolver(questSchema),
    defaultValues: {
      category: "higher_secondary",
    },
  });

  const onSubmit = (data: QuestFormData) => {
    setTimeout(() => {
      setSubmitted(true);
      showToast(
        locale === "ml"
          ? "കൃഷ്ണായനം ക്വസ്റ്റ് രജിസ്ട്രേഷൻ വിജയകരമായി രേഖപ്പെടുത്തി!"
          : "Krishnayanam Quest Team Registered Successfully!",
        "success"
      );
      reset();
    }, 600);
  };

  const rounds = [
    {
      round: "Round 1",
      name: { ml: "ഓൺലൈൻ പ്രിലിമിനറി റൗണ്ട്", en: "Online Preliminary Screening" },
      desc: {
        ml: "കേരളത്തിലെ എല്ലാ രജിസ്റ്റർ ചെയ്ത ടീമുകൾക്കുമായി ഓൺലൈൻ ഒബ്ജക്റ്റീവ് പരീക്ഷ. 50 ചോദ്യങ്ങൾ, 45 മിനിറ്റ്.",
        en: "Digital multiple-choice screening round covering 50 questions across heritage, literature, and philosophy.",
      },
    },
    {
      round: "Round 2",
      name: { ml: "മേഖലാതല സെമി-ഫൈനൽ (ഓഡിയോ-വിഷ്വൽ)", en: "Zonal Semi-Finals (Audio-Visual)" },
      desc: {
        ml: "തെക്കൻ, മധ്യ, വടക്കൻ മേഖലകളിൽ നിന്നായി തിരഞ്ഞെടുത്ത 30 മികച്ച ടീമുകൾ മാറ്റുരയ്ക്കുന്നു.",
        en: "Top 30 qualifying teams compete across visual puzzles, audio clips, and rapid-fire buzzers.",
      },
    },
    {
      round: "Round 3",
      name: { ml: "മെഗാ ഗ്രാൻഡ് ഫൈനൽ (കൊല്ലം)", en: "Mega Grand Finale (Live at Kollam)" },
      desc: {
        ml: "കൊല്ലം ടൗൺ ഹാളിൽ പ്രമുഖ ക്വിസ് മാസ്റ്റർ നയിക്കുന്ന ആവേശകരമായ ഫൈനൽ വേദി.",
        en: "Top 6 finalist teams battle for championship cash awards, trophies, and merit certificates.",
      },
    },
  ];

  const prizes = [
    {
      place: { ml: "ഒന്നാം സമ്മാനം", en: "1st Prize (Champions)" },
      amount: "₹50,000",
      bonus: { ml: "കൃഷ്ണായനം ഗോൾഡൻ ട്രോഫി & സ്കോളർഷിപ്പ്", en: "Golden Trophy, Memento & Merit Scholarships" },
      highlight: true,
    },
    {
      place: { ml: "രണ്ടാം സമ്മാനം", en: "2nd Prize (Runners Up)" },
      amount: "₹25,000",
      bonus: { ml: "സിൽവർ ട്രോഫിയും പ്രശസ്തിപത്രവും", en: "Silver Trophy & Commendation Certificates" },
      highlight: false,
    },
    {
      place: { ml: "മൂന്നാം സമ്മാനം", en: "3rd Prize" },
      amount: "₹15,000",
      bonus: { ml: "ബ്രോൺസ് ട്രോഫിയും മെഡലുകളും", en: "Bronze Trophy & Books Gift Hamper" },
      highlight: false,
    },
    {
      place: { ml: "ഫൈനലിസ്റ്റ് ടീമുകൾക്ക്", en: "All Finalists" },
      amount: "₹5,000",
      bonus: { ml: "പ്രത്യേക ക്യാഷ് പ്രൈസും പങ്കാളിത്ത സർട്ടിഫിക്കറ്റും", en: "Consolation Cash Award & Participation Honors" },
      highlight: false,
    },
  ];

  return (
    <div className="flex flex-col">
      <PageHero
        badge={locale === "ml" ? "സംസ്ഥാനതല മെഗാ ക്വിസ് മത്സരം" : "All-Kerala Intellectual Conclave"}
        title={locale === "ml" ? "കൃഷ്ണായനം ക്വസ്റ്റ് 2027" : "Krishnayanam Quest 2027"}
        subtitle={
          locale === "ml"
            ? "സനാതന മൂല്യങ്ങൾ, ഭാരതീയ ഇതിഹാസങ്ങൾ, ശാസ്ത്ര പാരമ്പര്യം, കേരള സംസ്കാരം എന്നിവ ആസ്പദമാക്കി വിദ്യാർത്ഥികൾക്കായുള്ള മത്സരവേദി."
            : "Challenging Kerala's finest student minds in Indian philosophy, epics, historical sciences, and culture."
        }
        breadcrumbs={[{ label: t.nav.quest }]}
      >
        {/* Date Banner with Editable fallback */}
        <div className="mt-6 inline-flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-[#F4B400]/20 text-[#1A1A1A] dark:text-[#F4B400] border border-[#F4B400]/40 text-xs sm:text-sm font-semibold">
          <Calendar className="w-4 h-4 text-[#D99A00]" />
          <span>{getLocalized(QUEST_CONFIG.dateFallbackText)}</span>
        </div>
      </PageHero>

      {/* Overview & Eligibility Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="p-8 rounded-3xl bg-[#FFFDF8] dark:bg-[#181916] border border-[#1A1A1A]/8 dark:border-white/10 shadow-sm">
            <GraduationCap className="w-8 h-8 text-[#3E7D32] mb-4" />
            <h3 className="font-heading text-xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE] mb-2">
              {locale === "ml" ? "യോഗ്യത (Eligibility)" : "Eligibility"}
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-[#525252] dark:text-[#B3B0A6]">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-[#3E7D32] shrink-0 mt-0.5" />
                <span>ഹൈസ്കൂൾ (ക്ലാസ്സ് 8, 9, 10)</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-[#3E7D32] shrink-0 mt-0.5" />
                <span>ഹയർ സെക്കൻഡറി (+1, +2 വിദ്യാർത്ഥികൾ)</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-[#3E7D32] shrink-0 mt-0.5" />
                <span>കോളേജ് & യൂണിവേഴ്സിറ്റി വിദ്യാർത്ഥികൾ</span>
              </li>
            </ul>
          </div>

          <div className="p-8 rounded-3xl bg-[#FFFDF8] dark:bg-[#181916] border border-[#1A1A1A]/8 dark:border-white/10 shadow-sm">
            <HelpCircle className="w-8 h-8 text-[#D99A00] mb-4" />
            <h3 className="font-heading text-xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE] mb-2">
              {locale === "ml" ? "ടീം ഘടന & നിയമങ്ങൾ" : "Team Rules"}
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-[#525252] dark:text-[#B3B0A6]">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-[#3E7D32] shrink-0 mt-0.5" />
                <span>ഒരു ടീമിൽ 2 വിദ്യാർത്ഥികൾ</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-[#3E7D32] shrink-0 mt-0.5" />
                <span>ഒരു സ്കൂളിൽ/കോളേജിൽ നിന്ന് എത്ര ടീമുകൾക്കും രജിസ്റ്റർ ചെയ്യാം</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-[#3E7D32] shrink-0 mt-0.5" />
                <span>രജിസ്ട്രേഷൻ ഫീസ് പൂർണ്ണമായും സൗജന്യമാണ്</span>
              </li>
            </ul>
          </div>

          <div className="p-8 rounded-3xl bg-[#FFFDF8] dark:bg-[#181916] border border-[#1A1A1A]/8 dark:border-white/10 shadow-sm">
            <Trophy className="w-8 h-8 text-[#F4B400] mb-4" />
            <h3 className="font-heading text-xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE] mb-2">
              {locale === "ml" ? "വിഷയ മേഖലകൾ" : "Syllabus Areas"}
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-[#525252] dark:text-[#B3B0A6]">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-[#3E7D32] shrink-0 mt-0.5" />
                <span>രാമായണം, മഹാഭാരതം, ഉപനിഷത്ത് തത്വങ്ങൾ</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-[#3E7D32] shrink-0 mt-0.5" />
                <span>ഭാരതീയ ഗണിതം, ജ്യോതിശാസ്ത്രം, ആയുർവേദം</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-[#3E7D32] shrink-0 mt-0.5" />
                <span>കേരള ചരിത്രം, ക്ഷേത്ര വാസ്തുവിദ്യ, സാംസ്കാരിക നവോത്ഥാനം</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Rounds Timeline */}
      <section className="py-16 sm:py-24 bg-[#F4EEDA]/30 dark:bg-[#151613] border-y border-[#1A1A1A]/6 dark:border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            preTitle={locale === "ml" ? "മത്സര ഘട്ടങ്ങൾ" : "Competition Format"}
            title={locale === "ml" ? "ക്വിസ് റൗണ്ടുകളുടെ ഘടന" : "3-Stage Tournament Flow"}
            subtitle={
              locale === "ml"
                ? "ഓൺലൈൻ പ്രിലിമിനറി മുതൽ കൊല്ലം ഫൈനൽ വരെയുള്ള ഘട്ടങ്ങൾ."
                : "From digital preliminary screenings to the grand live buzzer finale."
            }
          />

          <div className="space-y-6 mt-10">
            {rounds.map((round, idx) => (
              <div
                key={idx}
                className="p-6 sm:p-8 rounded-3xl bg-[#FFFDF8] dark:bg-[#181916] border border-[#1A1A1A]/8 dark:border-white/10 shadow-sm"
              >
                <span className="text-xs font-bold text-[#D99A00] uppercase tracking-wider block mb-1">
                  {round.round}
                </span>
                <h4 className="font-heading text-xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE] mb-2">
                  {getLocalized(round.name)}
                </h4>
                <p className="text-xs sm:text-sm text-[#525252] dark:text-[#B3B0A6] leading-relaxed">
                  {getLocalized(round.desc)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Prizes Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <SectionHeading
          preTitle={locale === "ml" ? "സമ്മാനങ്ങൾ & സ്കോളർഷിപ്പുകൾ" : "Prizes & Honors"}
          title={locale === "ml" ? "വിജയികളെ കാത്തിരിക്കുന്ന പുരസ്കാരങ്ങൾ" : "Championship Awards"}
          subtitle={
            locale === "ml"
              ? "ഒരു ലക്ഷത്തിലധികം രൂപയുടെ ക്യാഷ് അവാർഡുകളും മെരിറ്റ് സ്കോളർഷിപ്പുകളും."
              : "Valuable educational cash grants, mementos, and state commendation certificates."
          }
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {prizes.map((prize, i) => (
            <div
              key={i}
              className={`p-6 sm:p-8 rounded-3xl border flex flex-col justify-between text-center transition-all ${
                prize.highlight
                  ? "bg-gradient-to-br from-[#FFFDF8] to-[#F4EEDA] dark:from-[#1E201A] dark:to-[#181916] border-[#F4B400] shadow-xl"
                  : "bg-[#FFFDF8] dark:bg-[#181916] border-[#1A1A1A]/8 dark:border-white/10"
              }`}
            >
              <div>
                <span className="text-xs font-semibold text-[#737373] uppercase tracking-wider block mb-2">
                  {getLocalized(prize.place)}
                </span>
                <div className="font-heading text-3xl sm:text-4xl font-bold text-[#1F4D2B] dark:text-[#F4B400] mb-3">
                  {prize.amount}
                </div>
              </div>
              <p className="text-xs text-[#525252] dark:text-[#B3B0A6] leading-relaxed pt-3 border-t border-[#1A1A1A]/5">
                {getLocalized(prize.bonus)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Registration Form (UI only) */}
      <section id="register" className="py-16 sm:py-24 bg-[#F4EEDA]/40 dark:bg-[#151613] border-y border-[#1A1A1A]/6 dark:border-white/10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-12 rounded-3xl bg-white dark:bg-[#181916] border border-[#1A1A1A]/10 dark:border-white/10 shadow-xl">
            <SectionHeading
              preTitle={locale === "ml" ? "ടീം എൻട്രി" : "Team Entry"}
              title={locale === "ml" ? "ക്വിസ് മത്സരത്തിൽ രജിസ്റ്റർ ചെയ്യാം" : "Register Your Institution Team"}
              subtitle={
                locale === "ml"
                  ? "രജിസ്ട്രേഷൻ തികച്ചും സൗജന്യമാണ്. ടീം വിവരങ്ങൾ താഴെ നൽകുക."
                  : "Registration is 100% complimentary. Enter your student team details below."
              }
            />

            {submitted ? (
              <div className="p-8 rounded-2xl bg-[#3E7D32]/10 border border-[#3E7D32] text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#3E7D32] mx-auto" />
                <h4 className="font-heading text-2xl font-bold text-[#1F4D2B] dark:text-[#F4B400]">
                  {locale === "ml" ? "രജിസ്ട്രേഷൻ വിജയകരം!" : "Team Registered!"}
                </h4>
                <p className="text-sm text-[#525252] dark:text-[#B3B0A6]">
                  {locale === "ml"
                    ? "നിങ്ങളുടെ സ്കൂൾ/കോളേജ് ടീമിന്റെ വിവരങ്ങൾ രജിസ്റ്റർ ചെയ്തിരിക്കുന്നു. പ്രിലിമിനറി ലിങ്കും സിലബസും ഇമെയിലിൽ അയയ്ക്കും."
                    : "Your team has been registered for Krishnayanam Quest. Online exam guidelines will be emailed to you."}
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 rounded-xl text-xs font-semibold bg-[#3E7D32] text-white hover:bg-[#1F4D2B]"
                >
                  {locale === "ml" ? "മറ്റൊരു ടീമിനെ രജിസ്റ്റർ ചെയ്യുക" : "Register Another Team"}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div>
                  <label className="block text-xs font-semibold text-[#1A1A1A] dark:text-[#F6F4EE] mb-1.5">
                    {locale === "ml" ? "സ്കൂൾ / കോളേജ് സ്ഥാപനത്തിന്റെ പേര്" : "Institution / School / College Name"} *
                  </label>
                  <input
                    {...register("institutionName")}
                    type="text"
                    className="w-full px-4 py-3 text-xs sm:text-sm rounded-xl border border-[#1A1A1A]/15 dark:border-white/15 bg-white dark:bg-black/40 focus:outline-none focus:border-[#3E7D32]"
                    placeholder="e.g. Govt. Model HSS, Kollam"
                  />
                  {errors.institutionName && (
                    <span className="text-[11px] text-red-500 mt-1 block">
                      {errors.institutionName.message}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-[#1A1A1A] dark:text-[#F6F4EE] mb-1.5">
                      {locale === "ml" ? "വിഭാഗം (Category)" : "Category"} *
                    </label>
                    <select
                      {...register("category")}
                      className="w-full px-4 py-3 text-xs sm:text-sm rounded-xl border border-[#1A1A1A]/15 dark:border-white/15 bg-white dark:bg-black/40 focus:outline-none focus:border-[#3E7D32]"
                    >
                      <option value="highschool">High School (Class 8–10)</option>
                      <option value="higher_secondary">Higher Secondary (+1, +2)</option>
                      <option value="college">College / University</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#1A1A1A] dark:text-[#F6F4EE] mb-1.5">
                      {locale === "ml" ? "ജില്ല" : "District"} *
                    </label>
                    <input
                      {...register("district")}
                      type="text"
                      className="w-full px-4 py-3 text-xs sm:text-sm rounded-xl border border-[#1A1A1A]/15 dark:border-white/15 bg-white dark:bg-black/40 focus:outline-none focus:border-[#3E7D32]"
                      placeholder="e.g. Kollam"
                    />
                    {errors.district && (
                      <span className="text-[11px] text-red-500 mt-1 block">
                        {errors.district.message}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-[#1A1A1A] dark:text-[#F6F4EE] mb-1.5">
                      {locale === "ml" ? "വിദ്യാർത്ഥി 1 (പേര്)" : "Student 1 Full Name"} *
                    </label>
                    <input
                      {...register("student1Name")}
                      type="text"
                      className="w-full px-4 py-3 text-xs sm:text-sm rounded-xl border border-[#1A1A1A]/15 dark:border-white/15 bg-white dark:bg-black/40 focus:outline-none focus:border-[#3E7D32]"
                      placeholder="Student 1"
                    />
                    {errors.student1Name && (
                      <span className="text-[11px] text-red-500 mt-1 block">
                        {errors.student1Name.message}
                      </span>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#1A1A1A] dark:text-[#F6F4EE] mb-1.5">
                      {locale === "ml" ? "വിദ്യാർത്ഥി 2 (പേര്)" : "Student 2 Full Name"} *
                    </label>
                    <input
                      {...register("student2Name")}
                      type="text"
                      className="w-full px-4 py-3 text-xs sm:text-sm rounded-xl border border-[#1A1A1A]/15 dark:border-white/15 bg-white dark:bg-black/40 focus:outline-none focus:border-[#3E7D32]"
                      placeholder="Student 2"
                    />
                    {errors.student2Name && (
                      <span className="text-[11px] text-red-500 mt-1 block">
                        {errors.student2Name.message}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-[#1A1A1A] dark:text-[#F6F4EE] mb-1.5">
                      {t.checkout.phoneNumber} *
                    </label>
                    <input
                      {...register("contactPhone")}
                      type="tel"
                      className="w-full px-4 py-3 text-xs sm:text-sm rounded-xl border border-[#1A1A1A]/15 dark:border-white/15 bg-white dark:bg-black/40 focus:outline-none focus:border-[#3E7D32]"
                      placeholder="9072333297"
                    />
                    {errors.contactPhone && (
                      <span className="text-[11px] text-red-500 mt-1 block">
                        {errors.contactPhone.message}
                      </span>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#1A1A1A] dark:text-[#F6F4EE] mb-1.5">
                      {t.checkout.emailAddress} *
                    </label>
                    <input
                      {...register("contactEmail")}
                      type="email"
                      className="w-full px-4 py-3 text-xs sm:text-sm rounded-xl border border-[#1A1A1A]/15 dark:border-white/15 bg-white dark:bg-black/40 focus:outline-none focus:border-[#3E7D32]"
                      placeholder="school@example.com"
                    />
                    {errors.contactEmail && (
                      <span className="text-[11px] text-red-500 mt-1 block">
                        {errors.contactEmail.message}
                      </span>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-xl text-sm font-bold bg-[#3E7D32] hover:bg-[#1F4D2B] text-white transition-colors shadow-md flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? t.common.submitting : locale === "ml" ? "ടീം രജിസ്റ്റർ ചെയ്യുക" : "Complete Team Registration"}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
