"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { siteConfig } from "@/data/site";
import { useLanguage } from "@/i18n/LanguageContext";
import { useToastStore } from "@/store/toastStore";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  Heart,
  Copy,
  Check,
  QrCode,
  ShieldCheck,
  Building,
  CreditCard,
  Lock,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const donateSchema = z.object({
  amount: z.number().min(10, "കുറഞ്ഞ തുക ₹10 ആണ് / Minimum amount is ₹10"),
  purpose: z.string().min(1, "ലക്ഷ്യം തിരഞ്ഞെടുക്കുക / Select purpose"),
  frequency: z.enum(["one_time", "monthly"]),
  fullName: z.string().min(2, "പേര് നൽകുക / Please enter your name"),
  phone: z.string().min(10, "സാധുവായ ഫോൺ നമ്പർ / Valid phone number"),
  email: z.string().email("സാധുവായ ഇമെയിൽ / Valid email"),
  panNumber: z.string().optional(),
  isAnonymous: z.boolean(),
});

type DonateFormData = z.infer<typeof donateSchema>;

export default function DonatePage() {
  const router = useRouter();
  const { locale, getLocalized, t } = useLanguage();
  const { showToast } = useToastStore();

  const [frequency, setFrequency] = useState<"one_time" | "monthly">("one_time");
  const [selectedAmount, setSelectedAmount] = useState<number>(1000);
  const [customAmount, setCustomAmount] = useState<string>("");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const presetAmounts = [100, 500, 1000, 5000];

  const purposes = [
    { id: "general", label: { ml: "പൊതുവായ ജീവകാരുണ്യ പ്രവർത്തനം", en: "General Spiritual & Charity Fund" } },
    { id: "panchamahayagam", label: { ml: "പഞ്ചമഹായജ്ഞം 2026 സമർപ്പണം", en: "Panchamahayagam 2026 Seva" } },
    { id: "annadanam", label: { ml: "നിത്യ അന്നദാന സേവനം (ഭക്ഷണ വിതരണം)", en: "Nitya Annadanam (Food for Devotees)" } },
    { id: "medical_camp", label: { ml: "സൗജന്യ മെഡിക്കൽ & നേത്ര ക്യാമ്പ്", en: "Free Medical & Eye Healthcare Camps" } },
    { id: "education", label: { ml: "വിദ്യാഭ്യാസ സഹായവും ക്വിസ് സ്കോളർഷിപ്പും", en: "Youth Education & Quiz Scholarships" } },
  ];

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<DonateFormData>({
    resolver: zodResolver(donateSchema),
    defaultValues: {
      amount: 1000,
      purpose: "panchamahayagam",
      frequency: "one_time",
      isAnonymous: false,
    },
  });

  const handleAmountSelect = (val: number) => {
    setSelectedAmount(val);
    setCustomAmount("");
    setValue("amount", val);
  };

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/[^0-9]/g, "");
    setCustomAmount(val);
    const num = parseInt(val, 10);
    if (!isNaN(num) && num > 0) {
      setSelectedAmount(0); // custom selected
      setValue("amount", num);
    }
  };

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    showToast(t.common.copied, "success");
    setTimeout(() => setCopiedKey(null), 2500);
  };

  const onSubmit = (data: DonateFormData) => {
    sessionStorage.setItem(
      "krishnayanam_last_donation",
      JSON.stringify({
        amount: data.amount,
        purpose: data.purpose,
        frequency: data.frequency,
        donorName: data.isAnonymous ? "Anonymous Devotee" : data.fullName,
        date: new Date().toLocaleDateString(),
        referenceNo: `DON-${Math.floor(100000 + Math.random() * 900000)}`,
      })
    );

    router.push("/donate/thank-you");
  };

  return (
    <div className="flex flex-col">
      <PageHero
        badge={t.donatePage.badge}
        title={t.donatePage.title}
        subtitle={t.donatePage.subtitle}
        breadcrumbs={[{ label: t.nav.donate }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Main Donation Form (8 cols) */}
          <div className="lg:col-span-7 space-y-8">
            <div className="p-6 sm:p-10 rounded-3xl bg-[#FFFDF8] dark:bg-[#181916] border border-[#1A1A1A]/8 dark:border-white/10 shadow-xl space-y-8">
              {/* One-time vs Monthly Toggle */}
              <div className="flex p-1.5 rounded-2xl bg-[#F4EEDA]/50 dark:bg-black/30 border border-[#1A1A1A]/8 max-w-sm mx-auto">
                <button
                  type="button"
                  onClick={() => {
                    setFrequency("one_time");
                    setValue("frequency", "one_time");
                  }}
                  className={`flex-1 py-2.5 text-xs sm:text-sm font-bold rounded-xl transition-all ${
                    frequency === "one_time"
                      ? "bg-[#3E7D32] text-white shadow-sm"
                      : "text-stone-600 dark:text-stone-300 hover:text-black dark:hover:text-white"
                  }`}
                >
                  {t.donatePage.oneTime}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setFrequency("monthly");
                    setValue("frequency", "monthly");
                  }}
                  className={`flex-1 py-2.5 text-xs sm:text-sm font-bold rounded-xl transition-all ${
                    frequency === "monthly"
                      ? "bg-[#3E7D32] text-white shadow-sm"
                      : "text-stone-600 dark:text-stone-300 hover:text-black dark:hover:text-white"
                  }`}
                >
                  {t.donatePage.monthly}
                </button>
              </div>

              {/* Amount Presets */}
              <div className="space-y-3">
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#737373]">
                  {t.donatePage.chooseAmount}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {presetAmounts.map((amt) => {
                    const isSelected = selectedAmount === amt;
                    return (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => handleAmountSelect(amt)}
                        className={`py-3.5 px-4 rounded-2xl font-heading text-lg font-bold border transition-all ${
                          isSelected
                            ? "bg-[#F4B400] text-black border-[#F4B400] shadow-md scale-102"
                            : "bg-white dark:bg-black/30 border-[#1A1A1A]/10 text-[#1A1A1A] dark:text-[#F6F4EE] hover:border-[#F4B400]"
                        }`}
                      >
                        ₹{amt}
                      </button>
                    );
                  })}
                </div>

                {/* Custom Amount Field */}
                <div className="relative mt-2">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-stone-400">
                    ₹
                  </span>
                  <input
                    type="text"
                    value={customAmount}
                    onChange={handleCustomAmountChange}
                    placeholder={t.donatePage.customAmount}
                    className="w-full pl-9 pr-4 py-3 text-sm rounded-xl border border-[#1A1A1A]/15 dark:border-white/15 bg-white dark:bg-black/40 focus:outline-none focus:border-[#3E7D32]"
                  />
                </div>
              </div>

              {/* Form inputs */}
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 pt-4 border-t border-[#1A1A1A]/8">
                {/* Purpose Selector */}
                <div>
                  <label className="block text-xs font-semibold text-[#1A1A1A] dark:text-[#F6F4EE] mb-2">
                    {t.donatePage.selectPurpose} *
                  </label>
                  <select
                    {...register("purpose")}
                    className="w-full px-4 py-3 text-xs sm:text-sm rounded-xl border border-[#1A1A1A]/15 dark:border-white/15 bg-white dark:bg-black/40 focus:outline-none focus:border-[#3E7D32]"
                  >
                    {purposes.map((p) => (
                      <option key={p.id} value={p.id}>
                        {getLocalized(p.label)}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Donor Details */}
                <div className="space-y-4">
                  <h4 className="font-heading text-base font-bold text-[#1A1A1A] dark:text-[#F6F4EE]">
                    {t.donatePage.donorDetails}
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        {t.donatePage.fullName} *
                      </label>
                      <input
                        {...register("fullName")}
                        type="text"
                        placeholder="e.g. Sreekumar G"
                        className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-[#1A1A1A]/15 dark:border-white/15 bg-white dark:bg-black/40 focus:outline-none focus:border-[#3E7D32]"
                      />
                      {errors.fullName && (
                        <span className="text-[11px] text-red-500 mt-1 block">
                          {errors.fullName.message}
                        </span>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        {t.donatePage.phone} *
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
                        {t.donatePage.email} *
                      </label>
                      <input
                        {...register("email")}
                        type="email"
                        placeholder="donor@example.com"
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
                        {t.donatePage.panNumber}
                      </label>
                      <input
                        {...register("panNumber")}
                        type="text"
                        placeholder="ABCDE1234F"
                        className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-[#1A1A1A]/15 dark:border-white/15 bg-white dark:bg-black/40 focus:outline-none focus:border-[#3E7D32] uppercase font-mono"
                      />
                    </div>
                  </div>

                  <label className="flex items-center gap-2 text-xs text-[#525252] dark:text-[#B3B0A6] cursor-pointer pt-1">
                    <input
                      type="checkbox"
                      {...register("isAnonymous")}
                      className="rounded text-[#3E7D32] focus:ring-[#3E7D32]"
                    />
                    <span>{t.donatePage.anonymousDonation}</span>
                  </label>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-2xl text-sm font-bold bg-[#3E7D32] hover:bg-[#1F4D2B] text-white shadow-xl transition-all"
                >
                  <Heart className="w-4 h-4 fill-current text-[#F4B400]" />
                  <span>
                    {isSubmitting ? t.common.submitting : t.donatePage.donateNowBtn}
                  </span>
                </button>
              </form>
            </div>
          </div>

          {/* Direct Bank / UPI Panel (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#FFFDF8] via-[#F4EEDA] to-[#FFFDF8] dark:from-[#181916] dark:via-[#22231F] dark:to-[#181916] border border-[#F4B400]/40 shadow-xl space-y-6">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#3E7D32] dark:text-[#F4B400] block mb-1">
                  {t.donatePage.bankTransferTitle}
                </span>
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE]">
                  {locale === "ml" ? "നേരിട്ടുള്ള ബാങ്ക് വിവരങ്ങൾ" : "Official Trust Account Details"}
                </h3>
                <span className="text-[11px] font-bold text-[#F4B400] block mt-0.5">
                  {locale === "ml" ? "കൃഷ്ണായനം സ്പിരിച്വൽ ആന്റ് ചാരിറ്റി ഓർഗനൈസേഷൻ" : "Krishnayanam Spiritual and Charity Organisation"}
                </span>
                <span className="text-[10px] text-[#7E7C74] block">
                  Reg. No. KLM/TC/576/2015 • {locale === "ml" ? "തോട്ടുമുഖം പി. ഒ., സൗത്ത് മൈനാഗപ്പള്ളി, കൊല്ലം, Pin: 690519" : "Thottamukham P.O., South Mynagappally, Kollam, Pin: 690519"}
                </span>
                <p className="text-xs text-[#525252] dark:text-[#B3B0A6] mt-2">
                  {t.donatePage.bankTransferDesc}
                </p>
              </div>

              {/* QR Code Container */}
              <div className="flex flex-col items-center justify-center p-4 rounded-2xl bg-white dark:bg-black/40 border border-[#1A1A1A]/10 text-center">
                <div className="relative w-44 h-44 mb-2">
                  <Image
                    src={siteConfig.bankDetails.qrCodeImage}
                    alt="UPI Donation QR Code"
                    fill
                    className="object-contain"
                  />
                </div>
                <span className="text-[11px] font-bold text-[#1F4D2B] dark:text-[#F4B400]">
                  UPI ID: {siteConfig.bankDetails.upiId}
                </span>
              </div>

              {/* Copyable Details */}
              <div className="space-y-3 text-xs">
                {/* UPI ID */}
                <div className="flex items-center justify-between p-3 rounded-xl bg-white dark:bg-black/30 border border-[#1A1A1A]/8">
                  <div>
                    <span className="text-[10px] text-[#737373] block">{t.donatePage.upiId}</span>
                    <span className="font-mono font-bold text-[#1A1A1A] dark:text-[#F6F4EE]">
                      {siteConfig.bankDetails.upiId}
                    </span>
                  </div>
                  <button
                    onClick={() => handleCopy(siteConfig.bankDetails.upiId, "upi")}
                    className="p-1.5 rounded-lg border hover:bg-stone-100 dark:hover:bg-white/10"
                    title="Copy UPI ID"
                  >
                    {copiedKey === "upi" ? (
                      <Check className="w-3.5 h-3.5 text-green-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                {/* Account Name */}
                <div className="flex items-center justify-between p-3 rounded-xl bg-white dark:bg-black/30 border border-[#1A1A1A]/8">
                  <div>
                    <span className="text-[10px] text-[#737373] block">{t.donatePage.accountName}</span>
                    <span className="font-bold text-[#1A1A1A] dark:text-[#F6F4EE]">
                      {siteConfig.bankDetails.accountName}
                    </span>
                  </div>
                  <button
                    onClick={() => handleCopy(siteConfig.bankDetails.accountName, "name")}
                    className="p-1.5 rounded-lg border hover:bg-stone-100 dark:hover:bg-white/10"
                  >
                    {copiedKey === "name" ? (
                      <Check className="w-3.5 h-3.5 text-green-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                {/* Account Number */}
                <div className="flex items-center justify-between p-3 rounded-xl bg-white dark:bg-black/30 border border-[#1A1A1A]/8">
                  <div>
                    <span className="text-[10px] text-[#737373] block">{t.donatePage.accountNumber}</span>
                    <span className="font-mono font-bold text-[#1A1A1A] dark:text-[#F6F4EE]">
                      {siteConfig.bankDetails.accountNumber}
                    </span>
                  </div>
                  <button
                    onClick={() => handleCopy(siteConfig.bankDetails.accountNumber, "acc")}
                    className="p-1.5 rounded-lg border hover:bg-stone-100 dark:hover:bg-white/10"
                  >
                    {copiedKey === "acc" ? (
                      <Check className="w-3.5 h-3.5 text-green-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                {/* IFSC */}
                <div className="flex items-center justify-between p-3 rounded-xl bg-white dark:bg-black/30 border border-[#1A1A1A]/8">
                  <div>
                    <span className="text-[10px] text-[#737373] block">{t.donatePage.ifsc}</span>
                    <span className="font-mono font-bold text-[#1A1A1A] dark:text-[#F6F4EE]">
                      {siteConfig.bankDetails.ifscCode}
                    </span>
                  </div>
                  <button
                    onClick={() => handleCopy(siteConfig.bankDetails.ifscCode, "ifsc")}
                    className="p-1.5 rounded-lg border hover:bg-stone-100 dark:hover:bg-white/10"
                  >
                    {copiedKey === "ifsc" ? (
                      <Check className="w-3.5 h-3.5 text-green-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                {/* Bank & Branch */}
                <div className="p-3 rounded-xl bg-white dark:bg-black/30 border border-[#1A1A1A]/8">
                  <span className="text-[10px] text-[#737373] block">{t.donatePage.bankBranch}</span>
                  <span className="font-semibold text-[#1A1A1A] dark:text-[#F6F4EE]">
                    {siteConfig.bankDetails.bankName}, {siteConfig.bankDetails.branch}
                  </span>
                </div>
              </div>

              {/* Transparency & 80G Tax Note */}
              <div className="p-4 rounded-2xl bg-white/80 dark:bg-black/40 border border-[#1A1A1A]/10 text-xs text-[#525252] dark:text-[#B3B0A6] space-y-2">
                <div className="flex items-center gap-1.5 font-bold text-[#1F4D2B] dark:text-[#F4B400]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>{t.donatePage.transparencyHeading}</span>
                </div>
                <p className="leading-relaxed">{t.donatePage.transparencyText}</p>
                <p className="text-[11px] text-[#737373] border-t border-[#1A1A1A]/5 pt-2">
                  {getLocalized(siteConfig.bankDetails.section80GNote)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
