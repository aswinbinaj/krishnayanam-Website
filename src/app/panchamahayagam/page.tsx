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
} from "lucide-react";

const registerSchema = z.object({
  fullName: z.string().min(2, "പേര് നൽകുക / Please enter full name"),
  phone: z.string().min(10, "സാധുവായ ഫോൺ നമ്പർ നൽകുക / Valid phone number"),
  email: z.string().email("സാധുവായ ഇമെയിൽ നൽകുക / Valid email"),
  city: z.string().min(2, "സ്ഥലം നൽകുക / Place / City"),
  numberOfPersons: z.string(),
  selectedYagas: z.array(z.string()).min(1, "കുറഞ്ഞത് ഒരു യജ്ഞമെങ്കിലും തിരഞ്ഞെടുക്കുക"),
  specialPrayers: z.string().optional(),
});

type RegisterFormData = z.infer<typeof registerSchema>;

export default function PanchamahayagamPage() {
  const { locale, getLocalized, t } = useLanguage();
  const { showToast } = useToastStore();
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      numberOfPersons: "1",
      selectedYagas: ["navagraha", "rudra"],
    },
  });

  const onSubmit = (data: RegisterFormData) => {
    // UI only simulation
    setTimeout(() => {
      setFormSubmitted(true);
      showToast(
        locale === "ml"
          ? "പഞ്ചമഹായജ്ഞ രജിസ്ട്രേഷൻ വിജയകരമായി രേഖപ്പെടുത്തി!"
          : "Registration for Panchamahayagam submitted successfully!",
        "success"
      );
      reset();
    }, 600);
  };

  const fiveYagas = [
    {
      id: "navagraha",
      title: { ml: "നവഗ്രഹ യജ്ഞം", en: "Navagraha Yagam" },
      deity: { ml: "നവഗ്രഹ ദേവതകൾ", en: "The Nine Planetary Deities" },
      purpose: {
        ml: "സർവ്വ ഗ്രഹദോഷ നിവൃത്തി, ജാതക ദോഷ ശമനം, ആയുരാരോഗ്യ വർദ്ധനവ്.",
        en: "Harmonizing astrological planetary forces, alleviating karmic doshas, and blessing with physical vigor.",
      },
      image: "https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "purusha-sooktha",
      title: { ml: "പുരുഷസൂക്ത യജ്ഞം", en: "Purusha Sooktha Yagam" },
      deity: { ml: "വിരാട് പുരുഷൻ & മഹാവിഷ്ണു", en: "Virat Purusha & Lord Maha Vishnu" },
      purpose: {
        ml: "വംശവർദ്ധനവ്, കുടുംബ ശാന്തി, പ്രകൃതി സംതുലനം, സത്സന്താന സൗഭാഗ്യം.",
        en: "Awakening divine cosmic order, generational continuity, ancestral blessings, and domestic tranquility.",
      },
      image: "https://images.unsplash.com/photo-1545239351-ef35f43d514b?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "rudra",
      title: { ml: "മഹാ രുദ്ര യജ്ഞം", en: "Maha Rudra Yagam" },
      deity: { ml: "ഭഗവാൻ പരമശിവൻ", en: "Lord Parama Shiva" },
      purpose: {
        ml: "ദുരിത നിവാരണം, ഭയമുക്തി, രോഗശാന്തി, ആത്മീയ ആന്തരിക ശുദ്ധി.",
        en: "Eradication of persistent health afflictions, negative energy shielding, and inner transcendent bliss.",
      },
      image: "https://images.unsplash.com/photo-1608755728617-aefab37d2edd?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "saraswathi",
      title: { ml: "ധാരണാ സരസ്വതീ യജ്ഞം", en: "Dharana Saraswathi Yagam" },
      deity: { ml: "ജ്ഞാനസ്വരൂപിണി സരസ്വതീ ദേവി", en: "Goddess Saraswathi" },
      purpose: {
        ml: "വിദ്യാ അഭിവൃദ്ധി, ബുദ്ധിശക്തി, ഓർമ്മശക്തി, വാക്ചാതുര്യം, കലാ നൈപുണ്യം.",
        en: "Supreme intellect enhancement, sharp memory retention, academic excellence, and artistic mastery.",
      },
      image: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "kubera",
      title: { ml: "കുബേര യജ്ഞം", en: "Kubera Yagam" },
      deity: { ml: "ധനാധിപനായ കുബേര ദേവനും മഹാലക്ഷ്മിയും", en: "Lord Kubera & Goddess Maha Lakshmi" },
      purpose: {
        ml: "ഐശ്വര്യം, ദാരിദ്ര്യ നാശം, കടബാധ്യതകളിൽ നിന്നുള്ള മുക്തി, ധന സമൃദ്ധി.",
        en: "Liberation from debt, business growth, sustainable abundance, and auspicious wealth preservation.",
      },
      image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80",
    },
  ];

  const scheduleDays = [
    {
      day: "Day 1 (19 Nov 2026)",
      title: { ml: "യാഗശാലാ പ്രവേശം & നവഗ്രഹ യജ്ഞാരംഭം", en: "Yagashala Inauguration & Navagraha Homams" },
      events: [
        { time: "05:00 AM", desc: { ml: "മഹാ ഗണപതി ഹോമവും ദീപപ്രോജ്ജ്വലനവും", en: "Maha Ganapathi Homam & Lighting of First Sacred Fire" } },
        { time: "08:30 AM", desc: { ml: "നവഗ്രഹ കലശാഭിഷേകവും പൂജകളും", en: "Navagraha Kalashabhishekam and Planetary Mantras" } },
        { time: "12:30 PM", desc: { ml: "മഹാ നിവേദ്യ സമർപ്പണം & അന്നദാനം", en: "Maha Naivedyam Offering & Free Annadanam Feast" } },
        { time: "06:30 PM", desc: { ml: "സാന്ധ്യ ദീപാരാധനയും സത്സംഗ പ്രഭാഷണവും", en: "Evening Deeparadhana & Tantric Discourse by Dr. Ramachandra Adiga" } },
      ],
    },
    {
      day: "Day 2 (20 Nov 2026)",
      title: { ml: "പുരുഷസൂക്ത മഹാ യജ്ഞം", en: "Purusha Sooktha Grand Yagam" },
      events: [
        { time: "06:00 AM", desc: { ml: "സുപ്രഭാത സേവയും വിഷ്ണു സഹസ്രനാമ ജപവും", en: "Suprabhata Seva & Chanting of Vishnu Sahasranama" } },
        { time: "09:00 AM", desc: { ml: "പുരുഷസൂക്ത ഹോമം (1008 ആഹൂതികൾ)", en: "Purusha Sooktha Homa with 1008 Sacred Oblations" } },
        { time: "01:00 PM", desc: { ml: "മഹാ അന്നദാന വിതരണം", en: "Mass Annadanam Feast for all Devotees" } },
        { time: "07:00 PM", desc: { ml: "ഭക്തി സംഗീതാർച്ചന", en: "Devotional Classical Music Concert" } },
      ],
    },
    {
      day: "Day 3 (21 Nov 2026)",
      title: { ml: "മഹാ രുദ്ര യജ്ഞം & രുദ്രാഭിഷേകം", en: "Maha Rudra Yagam & Rudrabhishekam" },
      events: [
        { time: "05:30 AM", desc: { ml: "മഹാ മൃത്യുഞ്ജയ ഹോമം", en: "Maha Mrityunjaya Homa for Health & Healing" } },
        { time: "09:30 AM", desc: { ml: "ഏകാദശ രുദ്ര ജപവും രുദ്ര ഹോമവും", en: "Ekadasha Rudra Chanting & Continuous Rudra Homam" } },
        { time: "01:00 PM", desc: { ml: "അന്നദാനം", en: "Consecrated Annadanam Meal" } },
        { time: "07:30 PM", desc: { ml: "മഹാ ഭസ്മാഭിഷേക ദർശനം", en: "Grand Bhasma Abhishekam Consecration" } },
      ],
    },
    {
      day: "Day 4 (22 Nov 2026)",
      title: { ml: "ധാരണാ സരസ്വതീ യജ്ഞം (വിദ്യാ സമൃദ്ധി)", en: "Dharana Saraswathi Yagam for Intellect" },
      events: [
        { time: "06:30 AM", desc: { ml: "സരസ്വതീ മൂലമന്ത്ര ജപവും വിദ്യാരംഭ പൂജയും", en: "Saraswathi Moola Mantra Japa & Vidya Blessing" } },
        { time: "10:00 AM", desc: { ml: "വിദ്യാർത്ഥികൾക്കായി സരസ്വതീ യജ്ഞം & പുസ്തക പൂജ", en: "Special student oblations, blessed pens, and books consecration" } },
        { time: "01:00 PM", desc: { ml: "അന്നദാനം", en: "Midday Annadanam" } },
        { time: "06:00 PM", desc: { ml: "ആത്മീയ ക്വിസ് അനുമോദന ചടങ്ങ്", en: "Scholastic Award Distribution & Youth Guidance" } },
      ],
    },
    {
      day: "Day 5 (23 Nov 2026)",
      title: { ml: "കുബേര യജ്ഞം & മഹാ പൂർണ്ണാഹൂതി", en: "Kubera Yagam & Concluding Maha Poornahuti" },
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
        ml: "യജ്ഞത്തിൽ പങ്കെടുക്കാൻ മുൻകൂട്ടി പണം അടക്കേണ്ടതുണ്ടോ?",
        en: "Is there any mandatory fee to participate in the Yagam?",
      },
      a: {
        ml: "ഇല്ല. പഞ്ചമഹായജ്ഞത്തിൽ ഭക്തർക്ക് പ്രവേശനം തികച്ചും സൗജന്യമാണ്. വ്യക്തിഗത സങ്കല്പ പൂജകൾക്കോ അന്നദാനത്തിനോ താല്പര്യമുള്ളവർക്ക് സംഭാവന നൽകാം.",
        en: "No. General admission and darshan are completely free for all devotees. Those wishing to perform personal sankalpa offerings or sponsor Annadanam can make voluntary contributions.",
      },
    },
    {
      q: {
        ml: "യജ്ഞശാലയിലെ വസ്ത്രധാരണ രീതി എന്താണ്?",
        en: "What is the recommended dress code inside the Yagashala?",
      },
      a: {
        ml: "പരമ്പരാഗത കേരള വസ്ത്രധാരണമാണ് ഉചിതം. പുരുഷന്മാർക്ക് മുണ്ട്/ധോത്തി, സ്ത്രീകൾക്ക് സാരി, ദാവണി, ചുരിദാർ എന്നിവ ധരിക്കാം.",
        en: "Traditional Indian attire is requested to maintain sanctum sanctity: Dhoti/Mundu for men and Sarees or Salwar for women.",
      },
    },
    {
      q: {
        ml: "അഞ്ചു ദിവസവും അന്നദാനം ലഭ്യമാണോ?",
        en: "Is Annadanam provided on all five days?",
      },
      a: {
        ml: "അതെ, അഞ്ചു ദിവസവും ഉച്ചയ്ക്കും വൈകുന്നേരവും വരുന്ന എല്ലാ ഭക്തർക്കും പ്രസാദ ഊട്ട് (അന്നദാനം) സൗജന്യമായി ഒരുക്കിയിട്ടുണ്ട്.",
        en: "Yes, consecrated satvik Annadanam is served free of cost to all visiting devotees for lunch and dinner on all 5 days.",
      },
    },
    {
      q: {
        ml: "നീണ്ടകര യാഗശാലയിലേക്ക് എങ്ങനെ എത്തിച്ചേരാം?",
        en: "How to reach the Yagashala venue in Neendakara?",
      },
      a: {
        ml: "കൊല്ലം റെയിൽവേ സ്റ്റേഷനിൽ നിന്നും ബസ് സ്റ്റാൻഡിൽ നിന്നും NH 66 വഴി 9 കി.മീ ദൂരം. ചീലന്തി മുക്ക് സ്റ്റോപ്പിൽ ഇറങ്ങിയാൽ മതാതീത സംസ്ഥാൻ കാണാം.",
        en: "Located along NH 66 at Cheelanthi Mukku, Neendakara, approximately 9 km north of Kollam Railway Station and KSRTC Central Depot.",
      },
    },
  ];

  return (
    <div className="flex flex-col">
      <PageHero
        badge={t.panchamahayagamPage.heroTag}
        title={t.panchamahayagamPage.title}
        subtitle={t.panchamahayagamPage.subtitle}
        breadcrumbs={[{ label: t.nav.panchamahayagam }]}
      >
        <div className="flex flex-wrap items-center gap-4 mt-6">
          <a
            href="#register"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-bold bg-[#3E7D32] hover:bg-[#1F4D2B] text-white shadow-lg transition-all"
          >
            <span>{locale === "ml" ? "യജ്ഞത്തിൽ രജിസ്റ്റർ ചെയ്യാം" : "Register to Participate"}</span>
            <Flame className="w-4 h-4 text-[#F4B400]" />
          </a>
          <Link
            href="/donate"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-bold bg-[#F4B400] hover:bg-[#D99A00] text-black shadow-md transition-all"
          >
            <Heart className="w-4 h-4 fill-current" />
            <span>{locale === "ml" ? "യജ്ഞത്തിലേക്ക് സംഭാവന നൽകാം" : "Contribute to Yagam"}</span>
          </Link>
        </div>
      </PageHero>

      {/* Countdown Unit */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <Countdown targetDate="2026-11-19T05:00:00+05:30" />
      </section>

      {/* Yaga Purohit & Venue Dignity Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Purohit Card */}
          <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[#FFFDF8] to-[#F4EEDA] dark:from-[#181916] dark:to-[#22231F] border border-[#F4B400]/40 shadow-xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#3E7D32] dark:text-[#F4B400] block mb-2">
              {t.panchamahayagamPage.purohitTitle}
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE] mb-2">
              {t.panchamahayagamPage.purohitName}
            </h2>
            <p className="text-sm font-semibold text-[#D99A00] mb-6">
              {t.panchamahayagamPage.purohitDesc}
            </p>
            <p className="text-sm text-[#525252] dark:text-[#B3B0A6] leading-relaxed mb-6">
              {locale === "ml"
                ? "ദക്ഷിണ ഭാരതത്തിലെ ഏറ്റവും ശ്രേഷ്ഠമായ ശാക്തേയ ക്ഷേത്രങ്ങളിലൊന്നായ കൊല്ലൂർ മൂകാംബികാ ക്ഷേത്രത്തിലെ പ്രധാന താന്ത്രിക കർമ്മങ്ങളുടെ പാരമ്പര്യം കാത്തുസൂക്ഷിക്കുന്ന ആചാര്യൻ. അദ്ദേഹത്തിന്റെ മുഖ്യ കാർമ്മികത്വത്തിൽ പഞ്ചമഹായജ്ഞം നടക്കുന്നത് കേരളത്തിന്റെ ആത്മീയ ചരിത്രത്തിലെ അത്യപൂർവ്വ നിമിഷമാണ്."
                : "A revered master of Vedic scriptures and Agamic tantra from the sacred Kollur Mookambika Shrine. Under his venerable spiritual leadership, the 5 Yagas will be performed with immaculate traditional rigor."}
            </p>

            <div className="flex items-center gap-3 text-xs text-[#737373] dark:text-[#B3B0A6] pt-4 border-t border-[#1A1A1A]/10">
              <UserCheck className="w-4 h-4 text-[#3E7D32]" />
              <span>150+ {locale === "ml" ? "വേദ ഋത്വിക്കുകൾ" : "Vedic Priests (Ritwiks) Participating"}</span>
            </div>
          </div>

          {/* Venue & Map Embed Placeholder */}
          <div className="p-8 sm:p-10 rounded-3xl bg-[#FFFDF8] dark:bg-[#181916] border border-[#1A1A1A]/8 dark:border-white/10 shadow-lg space-y-5">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#3E7D32] dark:text-[#F4B400] block">
              {locale === "ml" ? "യാഗശാലാ വേദി" : "Consecrated Yagashala Venue"}
            </span>
            <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE]">
              {siteConfig.officeLocation.name[locale]}
            </h3>
            <p className="text-sm text-[#525252] dark:text-[#B3B0A6] flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#3E7D32] shrink-0" />
              <span>{siteConfig.officeLocation.address[locale]}</span>
            </p>

            {/* Map Embed Placeholder */}
            <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-stone-100 dark:bg-stone-800 border border-[#1A1A1A]/10 flex flex-col items-center justify-center p-6 text-center">
              <MapPin className="w-8 h-8 text-[#D99A00] mb-2 animate-bounce" />
              <span className="text-xs font-bold text-[#1A1A1A] dark:text-[#F6F4EE]">
                Mathaatheetha Aathmeeya Sansthan, Neendakara
              </span>
              <span className="text-[11px] text-[#737373] dark:text-[#B3B0A6] mt-1 mb-3">
                NH 66, Cheelanthi Mukku, Kollam, Kerala - 691582
              </span>
              <a
                href={siteConfig.officeLocation.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-[#3E7D32] text-white hover:bg-[#1F4D2B] transition-colors"
              >
                <span>{locale === "ml" ? "ഗൂഗിൾ മാപ്പിൽ കാണുക" : "Open in Google Maps"}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Five Yagas as Individual Cards */}
      <section className="py-16 sm:py-24 bg-[#F4EEDA]/30 dark:bg-[#151613] border-y border-[#1A1A1A]/6 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            preTitle={locale === "ml" ? "പഞ്ചമഹായജ്ഞങ്ങൾ" : "The 5 Sacred Yagas"}
            title={t.panchamahayagamPage.fiveYagasTitle}
            subtitle={
              locale === "ml"
                ? "ഓരോ യജ്ഞത്തിന്റെയും സവിശേഷതകളും അനുഗ്രഹ ഫലങ്ങളും."
                : "Five supreme sacrificial offerings performed in tandem for universal harmony."
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {fiveYagas.map((yaga, index) => (
              <div
                key={yaga.id}
                className="group relative flex flex-col rounded-3xl overflow-hidden bg-[#FFFDF8] dark:bg-[#181916] border border-[#1A1A1A]/8 dark:border-white/10 hover:shadow-xl transition-all"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100 dark:bg-stone-800">
                  <Image
                    src={yaga.image}
                    alt={getLocalized(yaga.title)}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold bg-[#F4B400] text-black shadow-md">
                    0{index + 1}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE] mb-1">
                      {getLocalized(yaga.title)}
                    </h3>
                    <p className="text-xs font-semibold text-[#3E7D32] dark:text-[#F4B400] mb-3">
                      {getLocalized(yaga.deity)}
                    </p>
                    <p className="text-xs sm:text-sm text-[#525252] dark:text-[#B3B0A6] leading-relaxed">
                      {getLocalized(yaga.purpose)}
                    </p>
                  </div>

                  <div className="pt-4 mt-6 border-t border-[#1A1A1A]/6 dark:border-white/10 flex items-center justify-between text-xs text-[#737373]">
                    <span>19–23 Nov 2026</span>
                    <span className="font-semibold text-[#1F4D2B] dark:text-[#F4B400]">
                      {locale === "ml" ? "സവിശേഷ പ്രസാദം" : "Blessed Prasad"}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Day-by-Day Schedule (5 Days) Vertical Timeline */}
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

        <div className="space-y-8 mt-12">
          {scheduleDays.map((dayItem, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-8 rounded-3xl bg-[#FFFDF8] dark:bg-[#181916] border border-[#1A1A1A]/8 dark:border-white/10 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[#1A1A1A]/8 dark:border-white/10">
                <span className="w-3 h-3 rounded-full bg-[#3E7D32]" />
                <div>
                  <span className="text-xs font-bold text-[#D99A00] block uppercase tracking-wider">
                    {dayItem.day}
                  </span>
                  <h3 className="font-heading text-xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE]">
                    {getLocalized(dayItem.title)}
                  </h3>
                </div>
              </div>

              <div className="space-y-4">
                {dayItem.events.map((evt, i) => (
                  <div key={i} className="flex items-start gap-4 text-xs sm:text-sm">
                    <span className="font-mono font-bold text-[#3E7D32] dark:text-[#F4B400] w-20 shrink-0">
                      {evt.time}
                    </span>
                    <span className="text-[#525252] dark:text-[#B3B0A6] leading-relaxed">
                      {getLocalized(evt.desc)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Registration Form (UI only with Zod validation) */}
      <section id="register" className="py-16 sm:py-24 bg-[#F4EEDA]/40 dark:bg-[#151613] border-y border-[#1A1A1A]/6 dark:border-white/10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-12 rounded-3xl bg-white dark:bg-[#181916] border border-[#1A1A1A]/10 dark:border-white/10 shadow-xl">
            <SectionHeading
              preTitle={locale === "ml" ? "രജിസ്ട്രേഷൻ" : "Pre-Registration"}
              title={t.panchamahayagamPage.registrationTitle}
              subtitle={
                locale === "ml"
                  ? "പഞ്ചമഹായജ്ഞത്തിൽ സങ്കൽപ്പ പൂജകൾക്കും അന്നദാന പങ്കാളിത്തത്തിനുമായി മുൻകൂട്ടി രജിസ്റ്റർ ചെയ്യുക."
                  : "Reserve your family participation, sankalpa seating, and prasad collection."
              }
            />

            {formSubmitted ? (
              <div className="p-8 rounded-2xl bg-[#3E7D32]/10 border border-[#3E7D32] text-center space-y-4 animate-in fade-in">
                <CheckCircle2 className="w-12 h-12 text-[#3E7D32] mx-auto" />
                <h4 className="font-heading text-2xl font-bold text-[#1F4D2B] dark:text-[#F4B400]">
                  {locale === "ml" ? "രജിസ്ട്രേഷൻ വിജയകരം!" : "Registration Successful!"}
                </h4>
                <p className="text-sm text-[#525252] dark:text-[#B3B0A6] max-w-md mx-auto">
                  {locale === "ml"
                    ? "നിങ്ങളുടെ വിവരങ്ങൾ രേഖപ്പെടുത്തിയിരിക്കുന്നു. കൂടുതൽ അറിയിപ്പുകൾ നിങ്ങളുടെ വാട്ട്സ്ആപ്പ് നമ്പറിലേക്ക് അയയ്ക്കും."
                    : "Your details have been registered. Conclave updates and timing schedules will be shared via WhatsApp."}
                </p>
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="px-6 py-2.5 rounded-xl text-xs font-semibold bg-[#3E7D32] text-white hover:bg-[#1F4D2B]"
                >
                  {locale === "ml" ? "മറ്റൊരു രജിസ്ട്രേഷൻ നടത്തുക" : "Submit Another Entry"}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-[#1A1A1A] dark:text-[#F6F4EE] mb-1.5">
                      {t.checkout.fullName} *
                    </label>
                    <input
                      {...register("fullName")}
                      type="text"
                      className="w-full px-4 py-3 text-xs sm:text-sm rounded-xl border border-[#1A1A1A]/15 dark:border-white/15 bg-white dark:bg-black/40 focus:outline-none focus:border-[#3E7D32]"
                      placeholder="e.g. Anand Sharma"
                    />
                    {errors.fullName && (
                      <span className="text-[11px] text-red-500 mt-1 block">
                        {errors.fullName.message}
                      </span>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#1A1A1A] dark:text-[#F6F4EE] mb-1.5">
                      {t.checkout.phoneNumber} *
                    </label>
                    <input
                      {...register("phone")}
                      type="tel"
                      className="w-full px-4 py-3 text-xs sm:text-sm rounded-xl border border-[#1A1A1A]/15 dark:border-white/15 bg-white dark:bg-black/40 focus:outline-none focus:border-[#3E7D32]"
                      placeholder="9072333297"
                    />
                    {errors.phone && (
                      <span className="text-[11px] text-red-500 mt-1 block">
                        {errors.phone.message}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-[#1A1A1A] dark:text-[#F6F4EE] mb-1.5">
                      {t.checkout.emailAddress} *
                    </label>
                    <input
                      {...register("email")}
                      type="email"
                      className="w-full px-4 py-3 text-xs sm:text-sm rounded-xl border border-[#1A1A1A]/15 dark:border-white/15 bg-white dark:bg-black/40 focus:outline-none focus:border-[#3E7D32]"
                      placeholder="devotee@example.com"
                    />
                    {errors.email && (
                      <span className="text-[11px] text-red-500 mt-1 block">
                        {errors.email.message}
                      </span>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#1A1A1A] dark:text-[#F6F4EE] mb-1.5">
                      {locale === "ml" ? "സ്ഥലം / ജില്ല" : "Place / City"} *
                    </label>
                    <input
                      {...register("city")}
                      type="text"
                      className="w-full px-4 py-3 text-xs sm:text-sm rounded-xl border border-[#1A1A1A]/15 dark:border-white/15 bg-white dark:bg-black/40 focus:outline-none focus:border-[#3E7D32]"
                      placeholder="e.g. Neendakara, Kollam"
                    />
                    {errors.city && (
                      <span className="text-[11px] text-red-500 mt-1 block">
                        {errors.city.message}
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1A1A1A] dark:text-[#F6F4EE] mb-1.5">
                    {locale === "ml" ? "പങ്കെടുക്കുന്ന ആളുകളുടെ എണ്ണം" : "Number of Family Members"}
                  </label>
                  <select
                    {...register("numberOfPersons")}
                    className="w-full px-4 py-3 text-xs sm:text-sm rounded-xl border border-[#1A1A1A]/15 dark:border-white/15 bg-white dark:bg-black/40 focus:outline-none focus:border-[#3E7D32]"
                  >
                    <option value="1">1 Person</option>
                    <option value="2">2 Persons</option>
                    <option value="3-5">3 to 5 Persons (Family)</option>
                    <option value="5+">More than 5 Persons</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1A1A1A] dark:text-[#F6F4EE] mb-2">
                    {locale === "ml" ? "താല്പര്യമുള്ള യജ്ഞങ്ങൾ തിരഞ്ഞെടുക്കുക" : "Select Yagas to Attend"} *
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {fiveYagas.map((yaga) => (
                      <label
                        key={yaga.id}
                        className="flex items-center gap-2 p-2.5 rounded-xl border border-[#1A1A1A]/10 dark:border-white/10 cursor-pointer hover:bg-stone-50 dark:hover:bg-black/30"
                      >
                        <input
                          type="checkbox"
                          value={yaga.id}
                          {...register("selectedYagas")}
                          className="rounded text-[#3E7D32] focus:ring-[#3E7D32]"
                        />
                        <span>{getLocalized(yaga.title)}</span>
                      </label>
                    ))}
                  </div>
                  {errors.selectedYagas && (
                    <span className="text-[11px] text-red-500 mt-1 block">
                      {errors.selectedYagas.message}
                    </span>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1A1A1A] dark:text-[#F6F4EE] mb-1.5">
                    {locale === "ml" ? "പ്രത്യേക സങ്കൽപ്പ പ്രാർത്ഥനകൾ (ഓപ്ഷണൽ)" : "Special Prayers / Star (Nakshatram)"}
                  </label>
                  <textarea
                    {...register("specialPrayers")}
                    rows={2}
                    className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-[#1A1A1A]/15 dark:border-white/15 bg-white dark:bg-black/40 focus:outline-none focus:border-[#3E7D32]"
                    placeholder="e.g. Rohini Nakshatram, Health & Prosperity"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-xl text-sm font-bold bg-[#3E7D32] hover:bg-[#1F4D2B] text-white transition-colors shadow-md flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? t.common.submitting : locale === "ml" ? "രജിസ്ട്രേഷൻ സമർപ്പിക്കുക" : "Submit Registration"}</span>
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
              ? "പഞ്ചമഹായജ്ഞത്തിൽ പങ്കെടുക്കുന്ന ഭക്തർ പതിവായി ചോദിക്കുന്ന ചോദ്യങ്ങൾ."
              : "Common queries regarding admission, dress code, prasad, and location."
          }
        />

        <div className="space-y-4 mt-10">
          {faqs.map((faq, index) => {
            const isOpen = activeFaq === index;
            return (
              <div
                key={index}
                className="rounded-2xl border border-[#1A1A1A]/8 dark:border-white/10 bg-[#FFFDF8] dark:bg-[#181916] overflow-hidden"
              >
                <button
                  onClick={() => setActiveFaq(isOpen ? null : index)}
                  className="w-full flex items-center justify-between p-5 sm:p-6 text-left font-heading text-base sm:text-lg font-bold text-[#1A1A1A] dark:text-[#F6F4EE] hover:text-[#3E7D32] transition-colors"
                >
                  <span>{getLocalized(faq.q)}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-stone-400 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-[#3E7D32]" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 sm:px-6 sm:pb-6 text-xs sm:text-sm text-[#525252] dark:text-[#B3B0A6] leading-relaxed border-t border-[#1A1A1A]/5 dark:border-white/5 pt-3">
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
