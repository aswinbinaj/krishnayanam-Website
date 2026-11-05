"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useLanguage } from "@/i18n/LanguageContext";
import { useToastStore } from "@/store/toastStore";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { questData } from "@/data/quest";
import { siteConfig } from "@/data/site";
import {
  Trophy,
  Award,
  GraduationCap,
  Calendar,
  CheckCircle,
  Clock,
  Send,
  CheckCircle2,
  Phone,
  MapPin,
  ExternalLink,
  AlertCircle,
  FileText,
  Smartphone,
  BookOpen,
  ArrowRight,
  ShieldAlert,
} from "lucide-react";

const questSchema = z.object({
  candidateName: z.string().min(2, "പേര് നൽകുക / Candidate Name"),
  category: z.enum(["c1", "c2", "c3"]),
  qualificationOrClass: z.string().min(2, "ക്ലാസ് / യോഗ്യത നൽകുക (e.g. Class 10, B.Com, Degree)"),
  contactPhone: z.string().min(10, "സാധുവായ ഫോൺ നമ്പർ / Contact Phone"),
  contactEmail: z.string().email("സാധുവായ ഇമെയിൽ / Valid Email").optional().or(z.literal("")),
  district: z.string().min(2, "ജില്ല നൽകുക / District"),
});

type QuestFormData = z.infer<typeof questSchema>;

export default function QuestPage() {
  const { locale, getLocalized, t } = useLanguage();
  const { showToast } = useToastStore();
  const [submitted, setSubmitted] = useState(false);
  const [confirmationCode, setConfirmationCode] = useState<string>("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<QuestFormData>({
    resolver: zodResolver(questSchema),
    defaultValues: {
      category: "c1",
    },
  });

  const onSubmit = (data: QuestFormData) => {
    const randomCode = `KQ26-${data.district.substring(0, 3).toUpperCase()}-${Math.floor(10000 + Math.random() * 90000)}`;
    setTimeout(() => {
      setConfirmationCode(randomCode);
      setSubmitted(true);
      showToast(
        locale === "ml"
          ? "രജിസ്ട്രേഷൻ വിജയകരം! നിങ്ങളുടെ Confirmation Code സൂക്ഷിക്കുക."
          : "Registration successful! Please save your Confirmation Code.",
        "success"
      );
      reset();
    }, 600);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#111210] text-[#F6F4EE]">
      {/* Page Hero */}
      <PageHero
        badge={locale === "ml" ? "ഓൺലൈൻ പൊതുവിജ്ഞാന മത്സരം • സമ്മാനം ₹3 ലക്ഷത്തിലധികം" : "Statewide Mobile Online Quiz • ₹3 Lakhs+ Prizes"}
        title={getLocalized(questData.title)}
        subtitle={getLocalized(questData.tagline)}
        breadcrumbs={[{ label: locale === "ml" ? "നോളജ് ക്വസ്റ്റ്" : "Knowledge Quest" }]}
      >
        {/* Official Organisation Info Banner */}
        <div className="mt-6 p-4 rounded-2xl bg-[#181916] border border-[#F4B400]/30 text-xs sm:text-sm text-[#DDD9CE] space-y-1">
          <div className="font-bold text-[#F4B400] flex items-center gap-2">
            <span>{questData.organisation.name}</span>
            <span className="px-2 py-0.5 rounded text-[10px] bg-[#3E7D32] text-white">
              Reg. No. {questData.organisation.regNo}
            </span>
          </div>
          <div className="flex items-start gap-1.5 text-[#B3B0A6]">
            <MapPin className="w-3.5 h-3.5 text-[#F4B400] shrink-0 mt-0.5" />
            <span>{getLocalized(questData.organisation.address)}</span>
          </div>
        </div>

        {/* Quick Highlights Bar */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 mt-6">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.06] border border-white/10 text-xs font-semibold">
            <Clock className="w-3.5 h-3.5 text-[#F4B400]" />
            <span>100 {locale === "ml" ? "ചോദ്യങ്ങൾ" : "Questions"} | 1 {locale === "ml" ? "മണിക്കൂർ" : "Hour"}</span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.06] border border-white/10 text-xs font-semibold">
            <Trophy className="w-3.5 h-3.5 text-[#F4B400]" />
            <span>{locale === "ml" ? "ഫീസ്: ₹100 മാത്രം" : "Fee: ₹100 Only"}</span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.06] border border-white/10 text-xs font-semibold">
            <Calendar className="w-3.5 h-3.5 text-[#3E7D32]" />
            <span>{locale === "ml" ? "അവസാന തീയതി: ഡിസംബർ 31" : "Last Date: Dec 31"}</span>
          </div>

          <a
            href="#register"
            className="inline-flex items-center gap-2 px-5 py-2 rounded-xl text-xs sm:text-sm font-bold bg-[#F4B400] hover:bg-[#D99A00] text-[#111210] shadow-md transition-all active:scale-95"
          >
            <span>{locale === "ml" ? "ഇപ്പോൾ രജിസ്റ്റർ ചെയ്യാം" : "Register Now"}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </PageHero>

      {/* 3 Categories & Prizes Section */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <SectionHeading
          preTitle={locale === "ml" ? "3 വിഭാഗങ്ങൾ & സമ്മാനങ്ങൾ" : "3 Competition Categories"}
          title={
            locale === "ml"
              ? "വിദ്യാർത്ഥികൾക്കും പൊതുജനങ്ങൾക്കും മത്സരിക്കാം"
              : "Attractive Cash Prizes Across 3 Categories"
          }
          subtitle={
            locale === "ml"
              ? "സ്കൂൾ വിദ്യാർത്ഥികൾ, കോളേജ് വിദ്യാർത്ഥികൾ, പൊതുജനങ്ങൾ & PSC ഉദ്യോഗാർത്ഥികൾക്കായി ₹3 ലക്ഷത്തിലധികം ക്യാഷ് പ്രൈസുകൾ."
              : "Structured in 3 categories with grand prizes of ₹1 Lakh, ₹50,000, and ₹25,000 plus hundreds of merit cash honors."
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-10">
          {questData.categories.map((cat) => (
            <div
              key={cat.id}
              className="p-6 sm:p-7 rounded-2xl bg-[#181916] border border-white/10 hover:border-[#F4B400]/50 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-2.5 py-1 rounded-lg text-xs font-extrabold bg-[#F4B400] text-[#111210]">
                    {cat.code}
                  </span>
                  <span className="text-xs font-semibold text-[#F4B400]">
                    {locale === "ml" ? "ഒന്നാം സമ്മാനം" : "1st Prize"}: {cat.firstPrize}
                  </span>
                </div>

                <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#F6F4EE] mb-2">
                  {getLocalized(cat.name)}
                </h3>
                <p className="text-xs text-[#DDD9CE] font-medium mb-6 p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.06]">
                  🎯 {getLocalized(cat.targetGroup)}
                </p>

                <div className="space-y-3 pt-2">
                  <h4 className="text-[11px] font-bold text-[#7E7C74] uppercase tracking-wider">
                    {locale === "ml" ? "സമ്മാനവിവരങ്ങൾ" : "Prize Details"}
                  </h4>
                  {cat.prizes.map((p, idx) => (
                    <div
                      key={idx}
                      className={`p-3 rounded-xl flex items-center justify-between text-xs ${
                        p.highlight
                          ? "bg-[#F4B400]/15 border border-[#F4B400]/40 text-[#F4B400] font-bold"
                          : "bg-black/30 border border-white/5 text-[#B3B0A6]"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span>{idx === 0 ? "🥇" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : idx === 3 ? "🏅" : "🎖️"}</span>
                        <span>{getLocalized(p.place)}</span>
                      </div>
                      <div className="text-right">
                        <span className="font-bold text-[#F6F4EE] block">{p.amount}</span>
                        {p.countText && (
                          <span className="text-[10px] text-[#7E7C74]">{getLocalized(p.countText)}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-white/10">
                <a
                  href="#register"
                  className="w-full py-2.5 rounded-xl text-xs font-bold bg-[#3E7D32] hover:bg-[#276239] text-white flex items-center justify-center gap-2 transition-colors"
                >
                  <span>{locale === "ml" ? `${cat.code} ൽ രജിസ്റ്റർ ചെയ്യാം` : `Register in ${cat.code}`}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7-Step Registration & Exam Method */}
      <section className="py-14 sm:py-20 bg-[#141512] border-y border-white/[0.08]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            preTitle={locale === "ml" ? "ഘട്ടങ്ങൾ" : "How It Works"}
            title={locale === "ml" ? "രജിസ്ട്രേഷൻ & പരീക്ഷാ രീതി" : "7-Step Registration & Exam Method"}
            subtitle={
              locale === "ml"
                ? "Krishnayanam Knowledge Quest 2026-ൽ പങ്കെടുക്കുന്നത് വളരെ എളുപ്പമാണ്."
                : "A simple, transparent 7-step roadmap from initial online entry to taking the examination."
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mt-10">
            {questData.registrationSteps.map((step) => (
              <div
                key={step.step}
                className={`p-5 rounded-2xl border flex items-start gap-4 transition-all ${
                  step.important
                    ? "bg-[#F4B400]/10 border-[#F4B400]/40"
                    : "bg-[#181916] border-white/10"
                }`}
              >
                <div className="w-8 h-8 rounded-full bg-[#F4B400] text-[#111210] font-extrabold text-sm flex items-center justify-center shrink-0">
                  {step.step}
                </div>
                <div>
                  <h4 className="font-heading text-base font-bold text-[#F6F4EE] mb-1">
                    {getLocalized(step.title)}
                  </h4>
                  <p className="text-xs text-[#B3B0A6] leading-relaxed">
                    {getLocalized(step.desc)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11 Exam Topics & Syllabus */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full">
        <SectionHeading
          preTitle={locale === "ml" ? "പരീക്ഷാ സിലബസ്" : "Exam Syllabus"}
          title={
            locale === "ml"
              ? "പരീക്ഷാ വിഷയങ്ങൾ (100 ചോദ്യങ്ങൾ)"
              : "Syllabus Breakdown (100 Questions across 11 Topics)"
          }
          subtitle={
            locale === "ml"
              ? "പൊതുവിജ്ഞാനത്തെ അടിസ്ഥാനമാക്കി 11 വിഷയങ്ങളിൽ നിന്നായി 100 ചോദ്യങ്ങൾ."
              : "1 hour examination covering Kerala, history, science, philosophy, civics, and culture."
          }
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 mt-8">
          {questData.syllabusTopics.map((topic) => (
            <div
              key={topic.number}
              className="p-4 rounded-xl bg-[#181916] border border-white/10 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-md bg-white/[0.08] text-[11px] font-bold text-[#F4B400] flex items-center justify-center shrink-0">
                  {topic.number}
                </span>
                <span className="text-xs sm:text-sm font-semibold text-[#F6F4EE]">
                  {getLocalized(topic.name)}
                </span>
              </div>
              <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-[#F4B400]/15 text-[#F4B400] border border-[#F4B400]/30 shrink-0">
                {topic.questionsCount} {locale === "ml" ? "ചോദ്യം" : "Qns"}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 rounded-xl bg-black/40 border border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs font-semibold text-[#DDD9CE]">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-[#3E7D32]" />
            <span>{locale === "ml" ? "ആകെ: 100 ചോദ്യങ്ങൾ" : "Total: 100 Questions"}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#F4B400]" />
            <span>{locale === "ml" ? "സമയം: 1 മണിക്കൂർ (60 മിനിറ്റ്)" : "Duration: 60 Minutes"}</span>
          </div>
          <div className="flex items-center gap-2">
            <Smartphone className="w-4 h-4 text-[#3E7D32]" />
            <span>{locale === "ml" ? "മൊബൈൽ വഴി ഓൺലൈൻ പരീക്ഷ" : "Online on Mobile Phone"}</span>
          </div>
        </div>
      </section>

      {/* Key Guidelines */}
      <section className="py-14 sm:py-20 bg-[#141512] border-y border-white/[0.08]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            preTitle="Instructions"
            title={locale === "ml" ? "പ്രധാന നിർദേശങ്ങൾ" : "Key Examination Guidelines"}
            subtitle={
              locale === "ml"
                ? "പരീക്ഷയിൽ പങ്കെടുക്കുന്ന എല്ലാ സ്ഥാനാർത്ഥികളും ശ്രദ്ധിക്കേണ്ട കാര്യങ്ങൾ."
                : "Essential instructions regarding timing, hall credentials, negative marking, and centers."
            }
          />

          <div className="space-y-3 mt-8">
            {questData.keyGuidelines.map((guide, idx) => (
              <div
                key={idx}
                className="p-3.5 sm:p-4 rounded-xl bg-[#181916] border border-white/10 flex items-start gap-3 text-xs sm:text-sm text-[#DDD9CE]"
              >
                <CheckCircle2 className="w-4 h-4 text-[#F4B400] shrink-0 mt-0.5" />
                <span className="leading-relaxed">{getLocalized(guide)}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Candidate Registration Portal */}
      <section id="register" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto w-full">
        <div className="p-7 sm:p-10 rounded-3xl bg-[#181916] border border-white/10 shadow-2xl">
          <SectionHeading
            preTitle={locale === "ml" ? "രജിസ്ട്രേഷൻ" : "Candidate Registration"}
            title={locale === "ml" ? "ക്വസ്റ്റ് 2026-ൽ രജിസ്റ്റർ ചെയ്യാം" : "Enter Knowledge Quest 2026"}
            subtitle={
              locale === "ml"
                ? "രജിസ്ട്രേഷൻ ഫീസ് ₹100 മാത്രം. വിവരങ്ങൾ നൽകി ഫോം സമർപ്പിക്കുക."
                : "Nominal registration fee of ₹100. Submit your candidate entry below."
            }
          />

          {submitted ? (
            <div className="p-8 rounded-2xl bg-[#3E7D32]/10 border border-[#3E7D32] text-center space-y-4 animate-in fade-in">
              <CheckCircle2 className="w-12 h-12 text-[#3E7D32] mx-auto" />
              <h4 className="font-heading text-2xl font-bold text-[#F4B400]">
                {locale === "ml" ? "രജിസ്ട്രേഷൻ വിജയകരമായി സമർപ്പിച്ചു!" : "Registration Successful!"}
              </h4>
              <p className="text-xs sm:text-sm text-[#B3B0A6]">
                {locale === "ml"
                  ? "പരീക്ഷാ ഹാളിൽ കയറാൻ താഴെക്കാണുന്ന Confirmation Code കാണിക്കേണ്ടതാണ്. ഇത് സൂക്ഷിച്ചു വെക്കുക."
                  : "Please preserve your unique confirmation code below. It must be presented at the exam center."}
              </p>

              <div className="p-4 rounded-xl bg-black/60 border border-[#F4B400] inline-block font-mono text-lg font-extrabold text-[#F4B400]">
                {confirmationCode}
              </div>

              <div className="text-xs text-[#B3B0A6] pt-2">
                {locale === "ml"
                  ? "രജിസ്ട്രേഷൻ ഫീസ് ₹100 അടയ്ക്കുന്നതിനുള്ള നിർദേശങ്ങളും ജില്ലാ സെന്റർ വിവരങ്ങളും നിങ്ങളുടെ ഫോണിലേക്ക് അയയ്ക്കും."
                  : "Payment details and district exam center allocation will be dispatched to your phone number."}
              </div>

              <div className="pt-2">
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 rounded-xl text-xs font-semibold bg-[#3E7D32] text-white hover:bg-[#276239]"
                >
                  {locale === "ml" ? "മറ്റൊരു സ്ഥാനാർത്ഥിയെ രജിസ്റ്റർ ചെയ്യാം" : "Register Another Candidate"}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 mt-8">
              {/* Category Selector */}
              <div>
                <label className="block text-xs font-semibold text-[#F6F4EE] mb-2">
                  {locale === "ml" ? "മത്സര വിഭാഗം തിരഞ്ഞെടുക്കുക *" : "Select Competition Category *"}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <label className="flex items-center gap-2 p-3 rounded-xl border border-white/10 bg-black/30 cursor-pointer hover:border-[#F4B400]">
                    <input
                      type="radio"
                      value="c1"
                      {...register("category")}
                      className="text-[#F4B400] focus:ring-[#F4B400]"
                    />
                    <div className="text-xs">
                      <span className="font-bold block text-[#F4B400]">C1</span>
                      <span className="text-[11px] text-[#B3B0A6]">5–10 ക്ലാസ്</span>
                    </div>
                  </label>

                  <label className="flex items-center gap-2 p-3 rounded-xl border border-white/10 bg-black/30 cursor-pointer hover:border-[#F4B400]">
                    <input
                      type="radio"
                      value="c2"
                      {...register("category")}
                      className="text-[#F4B400] focus:ring-[#F4B400]"
                    />
                    <div className="text-xs">
                      <span className="font-bold block text-[#F4B400]">C2</span>
                      <span className="text-[11px] text-[#B3B0A6]">+1, +2, കോളേജ്</span>
                    </div>
                  </label>

                  <label className="flex items-center gap-2 p-3 rounded-xl border border-white/10 bg-black/30 cursor-pointer hover:border-[#F4B400]">
                    <input
                      type="radio"
                      value="c3"
                      {...register("category")}
                      className="text-[#F4B400] focus:ring-[#F4B400]"
                    />
                    <div className="text-xs">
                      <span className="font-bold block text-[#F4B400]">C3</span>
                      <span className="text-[11px] text-[#B3B0A6]">PG / പൊതുജനം / PSC</span>
                    </div>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#F6F4EE] mb-1.5">
                  {locale === "ml" ? "സ്ഥാനാർത്ഥിയുടെ പൂർണ്ണ നാമം *" : "Candidate Full Name *"}
                </label>
                <input
                  {...register("candidateName")}
                  type="text"
                  className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-white/15 bg-black/40 text-white focus:outline-none focus:border-[#F4B400]"
                  placeholder="e.g. Rahul V."
                />
                {errors.candidateName && (
                  <span className="text-[11px] text-red-400 mt-1 block">
                    {errors.candidateName.message}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#F6F4EE] mb-1.5">
                    {locale === "ml" ? "ക്ലാസ്സ് / യോഗ്യത / തൊഴിൽ *" : "Class / Qualification / Profession *"}
                  </label>
                  <input
                    {...register("qualificationOrClass")}
                    type="text"
                    className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-white/15 bg-black/40 text-white focus:outline-none focus:border-[#F4B400]"
                    placeholder="e.g. Class 10, Plus Two, B.Sc, PSC Aspirant"
                  />
                  {errors.qualificationOrClass && (
                    <span className="text-[11px] text-red-400 mt-1 block">
                      {errors.qualificationOrClass.message}
                    </span>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#F6F4EE] mb-1.5">
                    {locale === "ml" ? "ജില്ല (പരീക്ഷാ സെന്ററിനായി) *" : "District (For Exam Center) *"}
                  </label>
                  <input
                    {...register("district")}
                    type="text"
                    className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-white/15 bg-black/40 text-white focus:outline-none focus:border-[#F4B400]"
                    placeholder="e.g. Kollam, Thiruvananthapuram"
                  />
                  {errors.district && (
                    <span className="text-[11px] text-red-400 mt-1 block">
                      {errors.district.message}
                    </span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#F6F4EE] mb-1.5">
                    {locale === "ml" ? "ഫോൺ നമ്പർ (WhatsApp) *" : "Mobile Phone (WhatsApp) *"}
                  </label>
                  <input
                    {...register("contactPhone")}
                    type="tel"
                    className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-white/15 bg-black/40 text-white focus:outline-none focus:border-[#F4B400]"
                    placeholder="9072333297"
                  />
                  {errors.contactPhone && (
                    <span className="text-[11px] text-red-400 mt-1 block">
                      {errors.contactPhone.message}
                    </span>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#F6F4EE] mb-1.5">
                    {locale === "ml" ? "ഇമെയിൽ വിലാസം (ഓപ്ഷണൽ)" : "Email Address (Optional)"}
                  </label>
                  <input
                    {...register("contactEmail")}
                    type="email"
                    className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-white/15 bg-black/40 text-white focus:outline-none focus:border-[#F4B400]"
                    placeholder="candidate@example.com"
                  />
                </div>
              </div>

              {/* Fee Notice */}
              <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 text-xs text-[#DDD9CE] flex items-center justify-between">
                <span>{locale === "ml" ? "രജിസ്ട്രേഷൻ ഫീസ്" : "Registration Fee"}:</span>
                <span className="font-bold text-[#F4B400]">₹100 മാത്രം</span>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-xl text-xs sm:text-sm font-bold bg-[#F4B400] hover:bg-[#D99A00] text-[#111210] transition-colors shadow-md flex items-center justify-center gap-2 active:scale-95"
              >
                <Send className="w-4 h-4" />
                <span>
                  {isSubmitting
                    ? t.common.submitting
                    : locale === "ml"
                    ? "രജിസ്ട്രേഷൻ സമർപ്പിക്കുക (₹100)"
                    : "Submit Entry & Get Confirmation Code"}
                </span>
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
