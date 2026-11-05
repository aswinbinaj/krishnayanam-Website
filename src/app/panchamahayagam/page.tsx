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
import { Countdown } from "@/components/ui/Countdown";
import { siteConfig } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { panchamahayagamData } from "@/data/panchamahayagam";
import {
  Flame,
  Calendar,
  MapPin,
  UserCheck,
  Sparkles,
  ChevronDown,
  CheckCircle2,
  Heart,
  Send,
  Crown,
  Sun,
  Shield,
  CircleDot,
  Coins,
  Gem,
  BookOpen,
  Store,
  Phone,
  Check,
  ArrowRight,
} from "lucide-react";

const registerSchema = z.object({
  fullName: z.string().min(2, "പേര് നൽകുക / Please enter full name"),
  phone: z.string().min(10, "സാധുവായ ഫോൺ നമ്പർ നൽകുക / Valid phone number"),
  email: z.string().email("സാധുവായ ഇമെയിൽ നൽകുക / Valid email").optional().or(z.literal("")),
  city: z.string().min(2, "സ്ഥലം നൽകുക / Place / City"),
  selectedCategory: z.string().min(1, "വിഭാഗം തിരഞ്ഞെടുക്കുക / Select category"),
  familyMembers: z.string().optional(),
  nakshatram: z.string().optional(),
  specialPrayers: z.string().optional(),
});

type RegisterFormData = z.infer<typeof registerSchema>;

export default function PanchamahayagamPage() {
  const { locale, getLocalized, t } = useLanguage();
  const { showToast } = useToastStore();
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [selectedTierForForm, setSelectedTierForForm] = useState<string>("cat-yajamanan");

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      selectedCategory: "യാഗമുഖ്യ യജമാനൻ (₹25,000)",
    },
  });

  const onSubmit = (data: RegisterFormData) => {
    setTimeout(() => {
      setFormSubmitted(true);
      showToast(
        locale === "ml"
          ? "പഞ്ചമഹായാഗ രജിസ്ട്രേഷൻ വിജയകരമായി സമർപ്പിച്ചു! ഞങ്ങളുടെ പ്രതിനിധി ഉടൻ ബന്ധപ്പെടും."
          : "Panchamahayagam registration submitted successfully! Our trust coordinator will contact you.",
        "success"
      );
      reset();
    }, 600);
  };

  const handleSelectOffering = (name: string) => {
    setValue("selectedCategory", name);
    const element = document.getElementById("register");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const fiveYagas = [
    {
      id: "navagraha",
      title: { ml: "നവഗ്രഹയാഗം", en: "Navagraha Yagam" },
      deity: { ml: "നവഗ്രഹ ദേവതകൾ", en: "The Nine Planetary Deities" },
      purpose: {
        ml: "സർവ്വ ഗ്രഹദോഷ നിവൃത്തി, ജാതക ദോഷ ശമനം, ആയുരാരോഗ്യ വർദ്ധനവ്.",
        en: "Harmonizing planetary forces, alleviating karmic doshas, and blessing with physical health.",
      },
      image: "https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "purusha-sooktha",
      title: { ml: "പുരുഷസൂക്തയാഗം", en: "Purusha Sooktha Yagam" },
      deity: { ml: "വിരാട് പുരുഷൻ & മഹാവിഷ്ണു", en: "Virat Purusha & Lord Maha Vishnu" },
      purpose: {
        ml: "വംശവർദ്ധനവ്, കുടുംബ ശാന്തി, പ്രകൃതി സംതുലനം, സത്സന്താന സൗഭാഗ്യം.",
        en: "Awakening divine cosmic order, generational continuity, ancestral blessings, and domestic peace.",
      },
      image: "https://images.unsplash.com/photo-1545239351-ef35f43d514b?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "rudra",
      title: { ml: "രുദ്രയാഗം", en: "Rudra Yagam" },
      deity: { ml: "ഭഗവാൻ പരമശിവൻ", en: "Lord Parama Shiva" },
      purpose: {
        ml: "ദുരിത നിവാരണം, ഭയമുക്തി, രോഗശാന്തി, ആത്മീയ ആന്തരിക ശുദ്ധി.",
        en: "Eradication of health afflictions, negative energy shielding, and transcendent inner peace.",
      },
      image: "https://images.unsplash.com/photo-1608755728617-aefab37d2edd?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "saraswathi",
      title: { ml: "സരസ്വതിയാഗം", en: "Saraswathi Yagam" },
      deity: { ml: "ജ്ഞാനസ്വരൂപിണി സരസ്വതീ ദേവി", en: "Goddess Saraswathi" },
      purpose: {
        ml: "വിദ്യാ അഭിവൃദ്ധി, ബുദ്ധിശക്തി, ഓർമ്മശക്തി, വാക്ചാതുര്യം, കലാ നൈപുണ്യം.",
        en: "Supreme intellect enhancement, sharp memory retention, academic excellence, and creative wisdom.",
      },
      image: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "kubera",
      title: { ml: "കുബേരയാഗം", en: "Kubera Yagam" },
      deity: { ml: "ധനാധിപനായ കുബേര ദേവനും മഹാലക്ഷ്മിയും", en: "Lord Kubera & Goddess Maha Lakshmi" },
      purpose: {
        ml: "ഐശ്വര്യം, ദാരിദ്ര്യ നാശം, കടബാധ്യതകളിൽ നിന്നുള്ള മുക്തി, ധന സമൃദ്ധി.",
        en: "Liberation from debt, business prosperity, sustainable abundance, and auspicious wealth.",
      },
      image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80",
    },
  ];

  const scheduleDays = [
    {
      day: "Day 1 (19 Nov 2026)",
      title: { ml: "യാഗശാലാ പ്രവേശം & നവഗ്രഹയാഗാരംഭം", en: "Yagashala Inauguration & Navagraha Yagam" },
      events: [
        { time: "05:00 AM", desc: { ml: "മഹാ ഗണപതി ഹോമവും ദീപപ്രോജ്ജ്വലനവും", en: "Maha Ganapathi Homam & Sacred Fire Inauguration" } },
        { time: "08:30 AM", desc: { ml: "നവഗ്രഹ കലശാഭിഷേകവും പൂജകളും", en: "Navagraha Kalashabhishekam and Planetary Mantras" } },
        { time: "12:30 PM", desc: { ml: "മഹാ നിവേദ്യ സമർപ്പണം & അന്നദാനം", en: "Maha Naivedyam Offering & Consecrated Annadanam" } },
        { time: "06:30 PM", desc: { ml: "സാന്ധ്യ ദീപാരാധനയും സത്സംഗ പ്രഭാഷണവും", en: "Evening Deeparadhana & Tantric Discourse by Dr. Ramachandra Adiga" } },
      ],
    },
    {
      day: "Day 2 (20 Nov 2026)",
      title: { ml: "പുരുഷസൂക്തയാഗം", en: "Purusha Sooktha Grand Yagam" },
      events: [
        { time: "06:00 AM", desc: { ml: "സുപ്രഭാത സേവയും വിഷ്ണു സഹസ്രനാമ ജപവും", en: "Suprabhata Seva & Chanting of Vishnu Sahasranama" } },
        { time: "09:00 AM", desc: { ml: "പുരുഷസൂക്ത ഹോമം (1008 ആഹൂതികൾ)", en: "Purusha Sooktha Homa with 1008 Sacred Oblations" } },
        { time: "01:00 PM", desc: { ml: "മഹാ അന്നദാന വിതരണം", en: "Mass Annadanam Feast for all Devotees" } },
        { time: "07:00 PM", desc: { ml: "ഭക്തി സംഗീതാർച്ചന", en: "Devotional Classical Music Concert" } },
      ],
    },
    {
      day: "Day 3 (21 Nov 2026)",
      title: { ml: "രുദ്രയാഗം & രുദ്രാഭിഷേകം", en: "Rudra Yagam & Rudrabhishekam" },
      events: [
        { time: "05:30 AM", desc: { ml: "മഹാ മൃത്യുഞ്ജയ ഹോമം", en: "Maha Mrityunjaya Homa for Health & Healing" } },
        { time: "09:30 AM", desc: { ml: "ഏകാദശ രുദ്ര ജപവും രുദ്ര ഹോമവും", en: "Ekadasha Rudra Chanting & Continuous Rudra Homam" } },
        { time: "01:00 PM", desc: { ml: "അന്നദാനം", en: "Consecrated Annadanam Meal" } },
        { time: "07:30 PM", desc: { ml: "മഹാ ഭസ്മാഭിഷേക ദർശനം", en: "Grand Bhasma Abhishekam Consecration" } },
      ],
    },
    {
      day: "Day 4 (22 Nov 2026)",
      title: { ml: "സരസ്വതിയാഗം (വിദ്യാ സമൃദ്ധി)", en: "Saraswathi Yagam for Intellect" },
      events: [
        { time: "06:30 AM", desc: { ml: "സരസ്വതീ മൂലമന്ത്ര ജപവും പൂജിച്ച നെയ്യ് സമർപ്പണവും", en: "Saraswathi Moola Mantra Japa & Blessed Ghee Consecration" } },
        { time: "10:00 AM", desc: { ml: "വിദ്യാർത്ഥികൾക്കായി സരസ്വതീ യജ്ഞം & പുസ്തക പൂജ", en: "Special student oblations, blessed pens, and books consecration" } },
        { time: "01:00 PM", desc: { ml: "അന്നദാനം", en: "Midday Annadanam" } },
        { time: "06:00 PM", desc: { ml: "ആത്മീയ ക്വിസ് അനുമോദന ചടങ്ങ്", en: "Scholastic Award Distribution & Youth Guidance" } },
      ],
    },
    {
      day: "Day 5 (23 Nov 2026)",
      title: { ml: "കുബേരയാഗം & മഹാ പൂർണ്ണാഹൂതി", en: "Kubera Yagam & Concluding Maha Poornahuti" },
      events: [
        { time: "06:00 AM", desc: { ml: "മഹാലക്ഷ്മി - കുബേര പൂജകൾ", en: "Maha Lakshmi - Kubera Pooja Rituals" } },
        { time: "10:30 AM", desc: { ml: "മഹാ പൂർണ്ണാഹൂതി സമർപ്പണം (ഡോ. രാമചന്ദ്ര അഡിഗ)", en: "Grand Final Poornahuti led by Dr. Ramachandra Adiga" } },
        { time: "12:30 PM", desc: { ml: "യാഗ ജല പ്രോക്ഷണം & പ്രസാദ വിതരണം", en: "Sacred Holy Water Sanctification & Blessed Prasad" } },
        { time: "01:30 PM", desc: { ml: "വിപുലമായ സമാപന മഹാ അന്നദാനം", en: "Grand Concluding Community Feast" } },
      ],
    },
  ];

  const faqs = [
    {
      q: {
        ml: "യാഗയജമാനനാകാൻ എന്തൊക്കെ സൗകര്യങ്ങളാണ് ലഭിക്കുക?",
        en: "What facilities are provided for Yaga Yajamanans?",
      },
      a: {
        ml: panchamahayagamData.facilitiesNote.ml,
        en: panchamahayagamData.facilitiesNote.en,
      },
    },
    {
      q: {
        ml: "പഞ്ചമഹായാഗ സർവ്വാധികാരി പദവിയുടെ പ്രത്യേകതകൾ എന്തൊക്കെയാണ്?",
        en: "What is the significance of the Panchamahayagam Sarvvadhikari role?",
      },
      a: {
        ml: panchamahayagamData.sarvvadhikari.description.ml,
        en: panchamahayagamData.sarvvadhikari.description.en,
      },
    },
    {
      q: {
        ml: "വിദ്യാർത്ഥികൾക്കായി സരസ്വതിയാഗത്തിലെ പൂജിച്ച നെയ്യ് എങ്ങനെ ലഭിക്കും?",
        en: "How can students receive the blessed Saraswathi Yagam ghee?",
      },
      a: {
        ml: "₹50 സമർപ്പണം വഴി സരസ്വതിയാഗത്തിൽ പൂജിച്ച നെയ്യ് രജിസ്റ്റർ ചെയ്യാം. യാഗശാലയിൽ നിന്നോ തപാലിലൂടെയോ പ്രസാദമായി കൈപ്പറ്റാം.",
        en: "Students can register for the consecrated Saraswathi Yagam ghee with a ₹50 offering, obtainable directly from the Yagashala or via post.",
      },
    },
    {
      q: {
        ml: "യജ്ഞത്തിൽ പൊതുജനങ്ങൾക്ക് പ്രവേശനം സൗജന്യമാണോ?",
        en: "Is general admission free for the public?",
      },
      a: {
        ml: "അതെ, എല്ലാ ദിവസങ്ങളിലും ദർശനവും പ്രസാദ അന്നദാനവും സൗജന്യമാണ്. വ്യക്തിഗത സങ്കല്പ പൂജകൾക്കും യജമാന പദവിക്കും മുൻകൂട്ടി രജിസ്റ്റർ ചെയ്യാം.",
        en: "Yes, general darshan and midday consecrated Annadanam are open and free to all. Devotees may book personal sankalpa offerings or Yajamanan sponsorships.",
      },
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#111210] text-[#F6F4EE]">
      {/* Page Hero */}
      <PageHero
        badge={locale === "ml" ? "നവംബർ 19 മുതൽ 23 വരെ • കൊല്ലം" : "November 19–23, 2026 • Kollam"}
        title={getLocalized(panchamahayagamData.title)}
        subtitle={getLocalized(panchamahayagamData.tagline)}
        breadcrumbs={[{ label: t.nav.panchamahayagam }]}
      >
        <div className="flex flex-wrap items-center gap-3 mt-6">
          <a
            href="#categories"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold bg-[#F4B400] hover:bg-[#D99A00] text-[#111210] shadow-lg transition-all"
          >
            <span>{locale === "ml" ? "വിഭാഗങ്ങൾ അറിയാം" : "Explore Categories"}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#register"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold bg-[#3E7D32] hover:bg-[#276239] text-white shadow-lg transition-all"
          >
            <Flame className="w-4 h-4 text-[#F4B400]" />
            <span>{locale === "ml" ? "ഇപ്പോൾ രജിസ്റ്റർ ചെയ്യാം" : "Register / Book Now"}</span>
          </a>
          <a
            href={`tel:${siteConfig.contacts.helpline.replace(/\s+/g, "")}`}
            className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold border border-white/15 text-[#F6F4EE] hover:bg-white/[0.08] transition-all"
          >
            <Phone className="w-4 h-4 text-[#F4B400]" />
            <span>{siteConfig.contacts.helpline}</span>
          </a>
        </div>
      </PageHero>

      {/* Countdown Unit */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <Countdown targetDate="2026-11-19T05:00:00+05:30" />
      </section>

      {/* 4 Main Categories to Explore */}
      <section id="categories" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <SectionHeading
          preTitle={locale === "ml" ? "പങ്കാളിത്ത വഴികൾ" : "Pathways to Participate"}
          title={
            locale === "ml"
              ? "നിങ്ങൾക്ക് ഏത് വിഭാഗത്തെക്കുറിച്ചാണ് അറിയേണ്ടത്?"
              : "Choose Your Sacred Offering Category"
          }
          subtitle={
            locale === "ml"
              ? "യാഗയജമാന പദവി മുതൽ ലളിതമായ സമർപ്പണങ്ങൾ വരെ നിങ്ങളുടെ സൗകര്യത്തിനനുസരിച്ച് തിരഞ്ഞെടുക്കാം."
              : "From revered Yagashala Yajamanan sponsorships to individual sanctified oblations."
          }
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {panchamahayagamData.fourMainCategories.map((cat) => (
            <a
              key={cat.id}
              href={cat.anchor}
              className="group relative p-6 rounded-2xl bg-[#181916] border border-white/10 hover:border-[#F4B400]/60 transition-all flex flex-col justify-between hover:shadow-[0_8px_30px_rgba(244,180,0,0.15)]"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl">{cat.number}</span>
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#F4B400]/15 text-[#F4B400] border border-[#F4B400]/30">
                    {getLocalized(cat.priceLabel)}
                  </span>
                </div>
                <h3 className="font-heading text-lg sm:text-xl font-bold text-[#F6F4EE] mb-2 group-hover:text-[#F4B400] transition-colors">
                  {getLocalized(cat.title)}
                </h3>
                <p className="text-xs text-[#B3B0A6] leading-relaxed">
                  {getLocalized(cat.desc)}
                </p>
              </div>

              <div className="pt-4 mt-6 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-[#F4B400]">
                <span>{locale === "ml" ? "വിശദാംശങ്ങൾ കാണുക" : "View Details"}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* The 5 Yagas Overview */}
      <section className="py-14 sm:py-20 bg-[#141512] border-y border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            preTitle={locale === "ml" ? "പഞ്ചമഹായാഗങ്ങൾ" : "The 5 Supreme Yagas"}
            title={
              locale === "ml"
                ? "വിശ്വ ശാന്തിക്കായി ഒരൊറ്റ വേദിയിൽ 5 മഹായാഗങ്ങൾ"
                : "Five Grand Vedic Yagas Consecrated in a Single Yagashala"
            }
            subtitle={
              locale === "ml"
                ? "നവഗ്രഹയാഗം, പുരുഷസൂക്തയാഗം, രുദ്രയാഗം, സരസ്വതിയാഗം, കുബേരയാഗം എന്നിവയുടെ സവിശേഷതകൾ."
                : "Harnessing the celestial vibrations of planetary, cosmic, protective, intellectual, and wealth energies."
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5 mt-10">
            {fiveYagas.map((yaga, index) => (
              <div
                key={yaga.id}
                className="group relative flex flex-col rounded-2xl overflow-hidden bg-[#181916] border border-white/10 hover:border-[#F4B400]/40 transition-all"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={yaga.image}
                    alt={getLocalized(yaga.title)}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-[#F4B400] text-[#111210]">
                    0{index + 1}
                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-heading text-base font-bold text-[#F6F4EE] mb-1">
                      {getLocalized(yaga.title)}
                    </h4>
                    <p className="text-[11px] font-semibold text-[#F4B400] mb-2">
                      {getLocalized(yaga.deity)}
                    </p>
                    <p className="text-xs text-[#B3B0A6] leading-relaxed">
                      {getLocalized(yaga.purpose)}
                    </p>
                  </div>
                  <div className="pt-3 mt-4 border-t border-white/10 text-[11px] text-[#7E7C74] flex justify-between">
                    <span>19–23 Nov 2026</span>
                    <span className="text-[#3E7D32] dark:text-[#F4B400] font-semibold">
                      {locale === "ml" ? "ദിവ്യപ്രസാദം" : "Prasad"}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 1️⃣ YAAGAYAJAMANAN TIERS (Detailed 6 Tiers) */}
      <section id="yajamanan" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#F4B400]/15 text-[#F4B400] border border-[#F4B400]/30 mb-3">
            <Crown className="w-4 h-4 text-[#F4B400]" />
            <span>1️⃣ {locale === "ml" ? "സുവർണ്ണാവസരം" : "Sacred Sponsorship"}</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[#F6F4EE] mb-4">
            {locale === "ml" ? "യാഗയജമാനനാകാൻ സുവർണ്ണാവസരം!" : "Become a Yaga Yajamanan"}
          </h2>
          <p className="text-sm sm:text-base text-[#B3B0A6]">
            {locale === "ml"
              ? "നവംബർ 19–23, 2026 തീയതികളിൽ നടക്കുന്ന പഞ്ചമഹായാഗത്തിൽ താഴെപ്പറയുന്ന വിഭാഗങ്ങളിൽ യാഗയജമാനനായി പങ്കെടുക്കാം."
              : "Participate in the sacred Panchamahayagam across 6 honored Yajamanan categories with exclusive Peedam reservations."}
          </p>
        </div>

        {/* 6 Tiers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {panchamahayagamData.yajamananTiers.map((tier) => (
            <div
              key={tier.id}
              className={`p-6 sm:p-7 rounded-2xl flex flex-col justify-between transition-all relative ${
                tier.highlight
                  ? "bg-gradient-to-b from-[#22231F] to-[#181916] border-2 border-[#F4B400] shadow-[0_8px_30px_rgba(244,180,0,0.2)]"
                  : "bg-[#181916] border border-white/10 hover:border-white/20"
              }`}
            >
              {tier.highlight && (
                <div className="absolute -top-3 right-6 px-3 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wide bg-[#F4B400] text-[#111210] shadow-md">
                  {locale === "ml" ? "മുഖ്യ പീഠം" : "Supreme Peedam"}
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-[#F4B400] tracking-wider uppercase">
                    {locale === "ml" ? `പീഠം ${tier.peetamNumber}` : `Peedam ${tier.peetamNumber}`}
                  </span>
                  <span className="text-xs text-[#B3B0A6]">
                    {tier.yagaDaysCount} {locale === "ml" ? "ദിവസം" : "Days"}
                  </span>
                </div>

                <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#F6F4EE] mb-2">
                  {getLocalized(tier.title)}
                </h3>

                <div className="font-heading text-2xl sm:text-3xl font-extrabold text-[#F4B400] mb-5">
                  ₹{tier.amount.toLocaleString("en-IN")}
                </div>

                <ul className="space-y-2.5 text-xs text-[#B3B0A6] mb-6">
                  {(tier.features[locale] || tier.features.ml).map((feat: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#F4B400] shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-white/10">
                <button
                  onClick={() => handleSelectOffering(`${getLocalized(tier.title)} (₹${tier.amount.toLocaleString("en-IN")})`)}
                  className="w-full py-2.5 rounded-xl text-xs font-bold bg-[#F4B400] hover:bg-[#D99A00] text-[#111210] transition-colors flex items-center justify-center gap-1.5 shadow-md active:scale-95"
                >
                  <Crown className="w-3.5 h-3.5" />
                  <span>{locale === "ml" ? "ഈ യജമാന പദവി തിരഞ്ഞെടുക്കാം" : "Select This Category"}</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Facilities Note Banner */}
        <div className="mt-8 p-5 sm:p-6 rounded-2xl bg-[#181916] border border-[#F4B400]/30 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
          <Sparkles className="w-6 h-6 text-[#F4B400] shrink-0" />
          <div className="flex-1 text-xs sm:text-sm text-[#DDD9CE]">
            <span className="font-bold text-[#F4B400] block sm:inline mr-2">
              🌺 {locale === "ml" ? "യജമാനന്മാർക്കുള്ള സൗകര്യങ്ങൾ:" : "Facilities for Yajamanans:"}
            </span>
            {getLocalized(panchamahayagamData.facilitiesNote)}
          </div>
        </div>
      </section>

      {/* 2️⃣ POOJAS AND OFFERINGS (18 Items) */}
      <section id="offerings" className="py-16 sm:py-24 bg-[#141512] border-y border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            preTitle="2️⃣ പൂജകളും സമർപ്പണങ്ങളും"
            title={
              locale === "ml"
                ? "നിങ്ങളുടെ സൗകര്യത്തിനനുസരിച്ച് പൂജകളിലും സമർപ്പണങ്ങളിലും പങ്കുചേരാം"
                : "Consecrated Poojas & Auspicious Offerings (From ₹30)"
            }
            subtitle={
              locale === "ml"
                ? "വിദ്യാർത്ഥികൾക്കുള്ള പൂജിച്ച നെയ്യ് മുതൽ യന്ത്രങ്ങളും അന്നദാന സമർപ്പണവും വരെയുള്ള സമർപ്പണങ്ങൾ."
                : "Sacred items and rituals sanctified during the five days of continuous Vedic fire oblations."
            }
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mt-10">
            {panchamahayagamData.poojasAndOfferings.map((item) => (
              <div
                key={item.id}
                className="p-5 rounded-2xl bg-[#181916] border border-white/10 hover:border-[#F4B400]/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h4 className="font-heading text-base font-bold text-[#F6F4EE]">
                      {getLocalized(item.title)}
                    </h4>
                    <span className="font-heading text-base font-extrabold text-[#F4B400] shrink-0">
                      ₹{item.amount.toLocaleString("en-IN")}
                    </span>
                  </div>
                  {item.note && (
                    <p className="text-[11px] text-[#B3B0A6] mb-3 leading-relaxed">
                      {getLocalized(item.note)}
                    </p>
                  )}
                </div>

                <div className="pt-3 mt-3 border-t border-white/[0.08] flex items-center justify-between">
                  <span className="text-[10px] text-[#7E7C74] uppercase tracking-wider">
                    {item.category}
                  </span>
                  <button
                    onClick={() => handleSelectOffering(`${getLocalized(item.title)} (₹${item.amount})`)}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/[0.06] hover:bg-[#F4B400] text-[#F6F4EE] hover:text-[#111210] border border-white/10 transition-colors"
                  >
                    {locale === "ml" ? "സമർപ്പിക്കാം" : "Book Offering"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3️⃣ & 4️⃣ SINGLE DAY YAGA & SARVVADHIKARI */}
      <section id="single-day" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left 2 Cols: Single Day Offerings */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-2">
              <span className="text-xl">3️⃣</span>
              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#F6F4EE]">
                {locale === "ml" ? "ഒരു ദിവസത്തെ യാഗവും യാഗപൂജയും" : "Single Day Yaga & Pooja Offerings"}
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#B3B0A6]">
              {locale === "ml"
                ? "നിങ്ങളുടെ പേരിൽ ഒരു ദിവസത്തെ യാഗമോ യാഗപൂജയോ സമർപ്പിക്കാൻ അവസരം."
                : "Sponsor a complete day of sacred oblations or individual poojas consecrated in your family's name."}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {panchamahayagamData.singleDayOptions.map((opt) => (
                <div
                  key={opt.id}
                  className="p-5 rounded-2xl bg-[#181916] border border-white/10 hover:border-[#F4B400]/50 transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[11px] font-bold text-[#F4B400] uppercase tracking-wider block mb-1">
                      {locale === "ml" ? "പ്രത്യേക സമർപ്പണം" : "Special Offering"}
                    </span>
                    <h4 className="font-heading text-base font-bold text-[#F6F4EE] mb-2">
                      {getLocalized(opt.title)}
                    </h4>
                    <div className="font-heading text-2xl font-extrabold text-[#F4B400] mb-3">
                      ₹{opt.amount.toLocaleString("en-IN")}
                    </div>
                    <p className="text-xs text-[#B3B0A6] leading-relaxed mb-4">
                      {getLocalized(opt.desc)}
                    </p>
                  </div>
                  <button
                    onClick={() => handleSelectOffering(`${getLocalized(opt.title)} (₹${opt.amount})`)}
                    className="w-full py-2 rounded-xl text-xs font-bold bg-[#3E7D32] hover:bg-[#276239] text-white transition-colors"
                  >
                    {locale === "ml" ? "തിരഞ്ഞെടുക്കാം" : "Select Option"}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Right Col: 4️⃣ SARVVADHIKARI */}
          <div
            id="sarvvadhikari"
            className="p-7 rounded-3xl bg-gradient-to-b from-[#22231F] via-[#1B1C18] to-[#141512] border-2 border-[#F4B400] shadow-[0_8px_30px_rgba(244,180,0,0.25)] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl">4️⃣</span>
                <span className="px-3 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-[#F4B400] text-[#111210]">
                  {locale === "ml" ? "പരമോന്നത പദവി" : "Supreme Patron Honor"}
                </span>
              </div>

              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#F6F4EE] mb-2">
                {getLocalized(panchamahayagamData.sarvvadhikari.title)}
              </h3>

              <div className="font-heading text-3xl sm:text-4xl font-extrabold text-[#F4B400] mb-4">
                {panchamahayagamData.sarvvadhikari.amountText}
              </div>

              <p className="text-xs sm:text-sm text-[#DDD9CE] leading-relaxed mb-6">
                {getLocalized(panchamahayagamData.sarvvadhikari.description)}
              </p>

              <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 text-xs text-[#B3B0A6] space-y-1 mb-6">
                <div>✨ {locale === "ml" ? "മുഖ്യ തന്ത്രിക്ക് പൂർണ്ണകുംഭ സമർപ്പണം" : "Poornakumbha presentation to Tantri"}</div>
                <div>✨ {locale === "ml" ? "സമാപന മഹാ പൂർണ്ണാഹൂതി നേതൃത്വം" : "Leadership at the Maha Poornahuti"}</div>
                <div>✨ {locale === "ml" ? "സർവ്വ ആദരവുകളും പ്രത്യേക പ്രസാദങ്ങളും" : "Complete sacred honours and blessings"}</div>
              </div>
            </div>

            <button
              onClick={() => handleSelectOffering(`പഞ്ചമഹായാഗ സർവ്വാധികാരി (₹5,00,000)`)}
              className="w-full py-3 rounded-xl text-xs font-bold bg-[#F4B400] hover:bg-[#D99A00] text-[#111210] transition-colors shadow-lg active:scale-95 flex items-center justify-center gap-2"
            >
              <Crown className="w-4 h-4" />
              <span>{locale === "ml" ? "സർവ്വാധികാരിയായി രജിസ്റ്റർ ചെയ്യാം" : "Apply for Sarvvadhikari"}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Yaga Purohit & Venue Information */}
      <section className="py-14 sm:py-20 bg-[#141512] border-y border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Purohit Dignity */}
            <div className="p-8 rounded-3xl bg-[#181916] border border-[#F4B400]/40 shadow-xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#F4B400] block mb-2">
                {t.panchamahayagamPage.purohitTitle}
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#F6F4EE] mb-2">
                {t.panchamahayagamPage.purohitName}
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-[#D99A00] mb-4">
                {t.panchamahayagamPage.purohitDesc}
              </p>
              <p className="text-xs sm:text-sm text-[#B3B0A6] leading-relaxed mb-6">
                {locale === "ml"
                  ? "കൊല്ലൂർ ശ്രീ മൂകാംബികാ ക്ഷേത്ര തന്ത്രിയും മേൽശാന്തിയുമായ ഡോ. രാമചന്ദ്ര അഡിഗയുടെ മുഖ്യ കാർമ്മികത്വത്തിൽ അഞ്ചു ദിവസങ്ങളിലായി നടക്കുന്ന വിശ്വമഹാ യാഗം. 150-ലധികം വേദ ഋത്വിക്കുകൾ യാഗശാലയിൽ ഹോമാദികൾ നടത്തുന്നു."
                  : "Conducted under the chief tantric direction of Dr. Ramachandra Adiga, Tantri & Melshanthi of Sri Kollur Mookambika Temple, with over 150 Vedic priests."}
              </p>
              <div className="flex items-center gap-3 text-xs text-[#B3B0A6] pt-4 border-t border-white/10">
                <UserCheck className="w-4 h-4 text-[#F4B400]" />
                <span>150+ {locale === "ml" ? "വേദ ഋത്വിക്കുകൾ യാഗശാലയിൽ" : "Vedic Priests Participating"}</span>
              </div>
            </div>

            {/* Venue & Location */}
            <div className="p-8 rounded-3xl bg-[#181916] border border-white/10 shadow-lg space-y-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#F4B400] block">
                {locale === "ml" ? "യാഗശാലാ വേദി" : "Consecrated Yagashala Venue"}
              </span>
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#F6F4EE]">
                {siteConfig.officeLocation.name[locale]}
              </h3>
              <p className="text-xs sm:text-sm text-[#B3B0A6] flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#3E7D32] shrink-0 mt-0.5" />
                <span>{siteConfig.officeLocation.address[locale]}</span>
              </p>

              <div className="p-4 rounded-2xl bg-black/40 border border-white/10 text-xs text-[#B3B0A6] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-[#F6F4EE]">{locale === "ml" ? "തീയതി" : "Dates"}:</span>
                  <span className="text-[#F4B400] font-bold">19 – 23 Nov 2026</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-[#F6F4EE]">{locale === "ml" ? "സഹായവാണി" : "Helpline"}:</span>
                  <a href={`tel:${siteConfig.contacts.helpline.replace(/\s+/g, "")}`} className="text-[#F4B400] hover:underline">
                    {siteConfig.contacts.helpline}
                  </a>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-[#F6F4EE]">{locale === "ml" ? "രജിസ്ട്രേഷൻ നമ്പർ" : "Trust Reg. No"}:</span>
                  <span>{siteConfig.registrationNumber}</span>
                </div>
              </div>

              <a
                href={siteConfig.officeLocation.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#3E7D32] text-white hover:bg-[#276239] transition-colors"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>{locale === "ml" ? "ഗൂഗിൾ മാപ്പിൽ കാണുക" : "Open in Google Maps"}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5-Day Schedule */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full">
        <SectionHeading
          preTitle={locale === "ml" ? "സമയക്രമം" : "5-Day Flow"}
          title={t.panchamahayagamPage.dailyScheduleTitle}
          subtitle={
            locale === "ml"
              ? "പ്രതിദിന യാഗശാലാ ചടങ്ങുകളുടെ വിശദമായ സമയ വിവരങ്ങൾ."
              : "Morning to evening rituals, homams, and prasadam schedules."
          }
        />

        <div className="space-y-6 mt-10">
          {scheduleDays.map((dayItem, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-7 rounded-2xl bg-[#181916] border border-white/10 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-5 pb-3 border-b border-white/10">
                <span className="w-2.5 h-2.5 rounded-full bg-[#F4B400]" />
                <div>
                  <span className="text-[11px] font-bold text-[#F4B400] uppercase tracking-wider block">
                    {dayItem.day}
                  </span>
                  <h4 className="font-heading text-lg font-bold text-[#F6F4EE]">
                    {getLocalized(dayItem.title)}
                  </h4>
                </div>
              </div>

              <div className="space-y-3">
                {dayItem.events.map((evt, i) => (
                  <div key={i} className="flex items-start gap-4 text-xs">
                    <span className="font-mono font-bold text-[#F4B400] w-20 shrink-0">
                      {evt.time}
                    </span>
                    <span className="text-[#B3B0A6] leading-relaxed">
                      {getLocalized(evt.desc)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* REGISTRATION FORM */}
      <section id="register" className="py-16 sm:py-24 bg-[#141512] border-y border-white/[0.08]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-7 sm:p-10 rounded-3xl bg-[#181916] border border-white/10 shadow-xl">
            <SectionHeading
              preTitle={locale === "ml" ? "രജിസ്ട്രേഷൻ & സങ്കൽപം" : "Pre-Registration & Sankalpa"}
              title={
                locale === "ml"
                  ? "പഞ്ചമഹായാഗത്തിൽ നിങ്ങളുടെ സമർപ്പണം ഉറപ്പാക്കുക"
                  : "Reserve Your Sacred Family Sankalpa"
              }
              subtitle={
                locale === "ml"
                  ? "യാഗയജമാന പദവി, പൂജകൾ, സമർപ്പണങ്ങൾ എന്നിവയ്ക്കായി വിവരങ്ങൾ താഴെ നൽകുക."
                  : "Fill in your devotee details and family nakshatrams for consecrated inclusion."
              }
            />

            {formSubmitted ? (
              <div className="p-8 rounded-2xl bg-[#3E7D32]/10 border border-[#3E7D32] text-center space-y-4 animate-in fade-in">
                <CheckCircle2 className="w-12 h-12 text-[#3E7D32] mx-auto" />
                <h4 className="font-heading text-2xl font-bold text-[#F4B400]">
                  {locale === "ml" ? "രജിസ്ട്രേഷൻ വിജയകരം!" : "Registration Submitted Successfully!"}
                </h4>
                <p className="text-xs sm:text-sm text-[#B3B0A6] max-w-md mx-auto">
                  {locale === "ml"
                    ? "നിങ്ങളുടെ വിവരങ്ങൾ രേഖപ്പെടുത്തിയിരിക്കുന്നു. യാഗശാലാ പ്രവേശന പാസ്, പ്രസാദ വിവരങ്ങൾ എന്നിവ നിങ്ങളുടെ ഫോണിലേക്ക് അറിയിക്കും."
                    : "Your details have been received. Yagashala pass credentials and prasadam dispatch notices will be sent via WhatsApp/phone."}
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => setFormSubmitted(false)}
                    className="px-6 py-2.5 rounded-xl text-xs font-semibold bg-[#3E7D32] text-white hover:bg-[#276239]"
                  >
                    {locale === "ml" ? "മറ്റൊരു സമർപ്പണം നടത്തുക" : "Submit Another Entry"}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 mt-8">
                {/* Selected Category Field */}
                <div>
                  <label className="block text-xs font-semibold text-[#F6F4EE] mb-1.5">
                    {locale === "ml" ? "തിരഞ്ഞെടുത്ത വിഭാഗം / സമർപ്പണം *" : "Selected Category / Offering *"}
                  </label>
                  <select
                    {...register("selectedCategory")}
                    className="w-full px-4 py-3 text-xs sm:text-sm rounded-xl border border-white/15 bg-black/40 text-white focus:outline-none focus:border-[#F4B400]"
                  >
                    <optgroup label={locale === "ml" ? "യാഗയജമാന പദവികൾ" : "Yajamanan Categories"}>
                      {panchamahayagamData.yajamananTiers.map((t) => (
                        <option key={t.id} value={`${getLocalized(t.title)} (₹${t.amount.toLocaleString("en-IN")})`}>
                          {getLocalized(t.title)} — ₹{t.amount.toLocaleString("en-IN")}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label={locale === "ml" ? "ഒരു ദിവസത്തെ യാഗം / പൂജ" : "Single Day Options"}>
                      {panchamahayagamData.singleDayOptions.map((opt) => (
                        <option key={opt.id} value={`${getLocalized(opt.title)} (₹${opt.amount})`}>
                          {getLocalized(opt.title)} — ₹{opt.amount}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label={locale === "ml" ? "പൂജകളും സമർപ്പണങ്ങളും" : "Poojas & Offerings"}>
                      {panchamahayagamData.poojasAndOfferings.map((p) => (
                        <option key={p.id} value={`${getLocalized(p.title)} (₹${p.amount})`}>
                          {getLocalized(p.title)} — ₹{p.amount}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label={locale === "ml" ? "സർവ്വാധികാരി" : "Sarvvadhikari"}>
                      <option value="പഞ്ചമഹായാഗ സർവ്വാധികാരി (₹5,00,000)">
                        പഞ്ചമഹായാഗ സർവ്വാധികാരി — ₹5,00,000
                      </option>
                    </optgroup>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#F6F4EE] mb-1.5">
                      {locale === "ml" ? "പൂർണ്ണ നാമം *" : "Full Name *"}
                    </label>
                    <input
                      {...register("fullName")}
                      type="text"
                      className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-white/15 bg-black/40 text-white focus:outline-none focus:border-[#F4B400]"
                      placeholder="e.g. Ramesh Kumar"
                    />
                    {errors.fullName && (
                      <span className="text-[11px] text-red-400 mt-1 block">
                        {errors.fullName.message}
                      </span>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#F6F4EE] mb-1.5">
                      {locale === "ml" ? "ഫോൺ നമ്പർ (WhatsApp) *" : "Phone / WhatsApp Number *"}
                    </label>
                    <input
                      {...register("phone")}
                      type="tel"
                      className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-white/15 bg-black/40 text-white focus:outline-none focus:border-[#F4B400]"
                      placeholder="9562039084"
                    />
                    {errors.phone && (
                      <span className="text-[11px] text-red-400 mt-1 block">
                        {errors.phone.message}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#F6F4EE] mb-1.5">
                      {locale === "ml" ? "സ്ഥലം / ജില്ല *" : "Place / City *"}
                    </label>
                    <input
                      {...register("city")}
                      type="text"
                      className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-white/15 bg-black/40 text-white focus:outline-none focus:border-[#F4B400]"
                      placeholder="e.g. Kollam"
                    />
                    {errors.city && (
                      <span className="text-[11px] text-red-400 mt-1 block">
                        {errors.city.message}
                      </span>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#F6F4EE] mb-1.5">
                      {locale === "ml" ? "നക്ഷത്രം (ജനന നാൾ)" : "Birth Star (Nakshatram)"}
                    </label>
                    <input
                      {...register("nakshatram")}
                      type="text"
                      className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-white/15 bg-black/40 text-white focus:outline-none focus:border-[#F4B400]"
                      placeholder="e.g. Rohini, Thiruvathira"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#F6F4EE] mb-1.5">
                    {locale === "ml"
                      ? "കുടുംബാംഗങ്ങളുടെ പേരും നാളും (യജമാന പദവികൾക്കായി)"
                      : "Family Member Names & Stars (For Yajamanan Inclusions)"}
                  </label>
                  <textarea
                    {...register("familyMembers")}
                    rows={2}
                    className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-white/15 bg-black/40 text-white focus:outline-none focus:border-[#F4B400]"
                    placeholder="e.g. 1. Ramesh (Rohini), 2. Priya (Aswathy), 3. Advaith (Makayiram)"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#F6F4EE] mb-1.5">
                    {locale === "ml" ? "സവിശേഷ പ്രാർത്ഥനകൾ / കുറിപ്പ്" : "Special Prayers / Address for Prasad by Post"}
                  </label>
                  <textarea
                    {...register("specialPrayers")}
                    rows={2}
                    className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-white/15 bg-black/40 text-white focus:outline-none focus:border-[#F4B400]"
                    placeholder="e.g. Health, business prosperity, postal delivery address"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-xl text-xs sm:text-sm font-bold bg-[#3E7D32] hover:bg-[#276239] text-white transition-all shadow-md flex items-center justify-center gap-2 active:scale-95"
                >
                  <Send className="w-4 h-4" />
                  <span>
                    {isSubmitting
                      ? t.common.submitting
                      : locale === "ml"
                      ? "രജിസ്ട്രേഷൻ സമർപ്പിക്കുക"
                      : "Submit Registration"}
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full">
        <SectionHeading
          preTitle="FAQ"
          title={t.panchamahayagamPage.faqTitle}
          subtitle={
            locale === "ml"
              ? "പഞ്ചമഹായാഗത്തിൽ പങ്കെടുക്കുന്ന ഭക്തർ പതിവായി ചോദിക്കുന്ന ചോദ്യങ്ങൾ."
              : "Common queries regarding admission, Yajamanan privileges, and prasad distribution."
          }
        />

        <div className="space-y-4 mt-8">
          {faqs.map((faq, index) => {
            const isOpen = activeFaq === index;
            return (
              <div
                key={index}
                className="rounded-2xl border border-white/10 bg-[#181916] overflow-hidden"
              >
                <button
                  onClick={() => setActiveFaq(isOpen ? null : index)}
                  className="w-full flex items-center justify-between p-5 text-left font-heading text-base font-bold text-[#F6F4EE] hover:text-[#F4B400] transition-colors"
                >
                  <span>{getLocalized(faq.q)}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#B3B0A6] transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-[#F4B400]" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-[#B3B0A6] leading-relaxed border-t border-white/[0.08] pt-3">
                    {getLocalized(faq.a)}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
