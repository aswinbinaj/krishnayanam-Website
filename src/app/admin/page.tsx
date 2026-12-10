"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/i18n/LanguageContext";
import { useToastStore } from "@/store/toastStore";
import {
  useTheerthaYathraStore,
  TheerthaYathraCard,
  YathraCardStatus,
  defaultYathraImage,
} from "@/store/theerthaYathraStore";
import {
  LayoutDashboard,
  Plus,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  Compass,
  ArrowRight,
  Save,
  X,
  RotateCcw,
  MapPin,
  Calendar,
  Clock,
  Sparkles,
} from "lucide-react";

const presetImages = [
  {
    label: "Kerala Sacred Temple",
    url: "/assets/punniya-theertha-yathra.jpg",
  },
  {
    label: "Sacred Lamp & Prayer",
    url: "https://images.unsplash.com/photo-1608755728617-aefab37d2edd?auto=format&fit=crop&w=1200&q=80",
  },
  {
    label: "Vedic Sanctuary",
    url: "https://images.unsplash.com/photo-1545239351-ef35f43d514b?auto=format&fit=crop&w=1200&q=80",
  },
];

interface FormState {
  titleEn: string;
  titleMl: string;
  destinationEn: string;
  destinationMl: string;
  dateEn: string;
  dateMl: string;
  durationEn: string;
  durationMl: string;
  status: YathraCardStatus;
  imageUrl: string;
  shortDescEn: string;
  shortDescMl: string;
  fullDetailsEn: string;
  fullDetailsMl: string;
  highlightsText: string;
  contactPhone: string;
  isPublished: boolean;
}

const emptyForm: FormState = {
  titleEn: "",
  titleMl: "",
  destinationEn: "",
  destinationMl: "",
  dateEn: "",
  dateMl: "",
  durationEn: "",
  durationMl: "",
  status: "coming_soon",
  imageUrl: defaultYathraImage,
  shortDescEn: "",
  shortDescMl: "",
  fullDetailsEn: "",
  fullDetailsMl: "",
  highlightsText: "",
  contactPhone: "95620 39084",
  isPublished: true,
};

export default function AdminDashboardPage() {
  const { locale, getLocalized } = useLanguage();
  const { showToast } = useToastStore();
  const { cards, addCard, updateCard, deleteCard, togglePublish, resetCards } =
    useTheerthaYathraStore();

  const [mounted, setMounted] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<FormState>(emptyForm);

  useEffect(() => {
    setMounted(true);
  }, []);

  const openCreateForm = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  const openEditForm = (card: TheerthaYathraCard) => {
    setEditingId(card.id);
    setForm({
      titleEn: card.title.en,
      titleMl: card.title.ml,
      destinationEn: card.destination.en,
      destinationMl: card.destination.ml,
      dateEn: card.dateLabel.en,
      dateMl: card.dateLabel.ml,
      durationEn: card.duration.en,
      durationMl: card.duration.ml,
      status: card.status,
      imageUrl: card.imageUrl || defaultYathraImage,
      shortDescEn: card.shortDescription.en,
      shortDescMl: card.shortDescription.ml,
      fullDetailsEn: card.fullDetails.en,
      fullDetailsMl: card.fullDetails.ml,
      highlightsText: card.highlights.join("\n"),
      contactPhone: card.contactPhone || "95620 39084",
      isPublished: card.isPublished,
    });
    setShowForm(true);
  };

  const handleSaveCard = (e: React.FormEvent) => {
    e.preventDefault();

    const titleEn = form.titleEn.trim() || form.titleMl.trim();
    const titleMl = form.titleMl.trim() || form.titleEn.trim();

    if (!titleEn) {
      showToast(
        locale === "ml"
          ? "ദയവായി യാത്രയുടെ പേര് നൽകുക"
          : "Please enter a card title",
        "error"
      );
      return;
    }

    const highlights = form.highlightsText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    const payload = {
      title: { en: titleEn, ml: titleMl },
      destination: {
        en: form.destinationEn.trim() || form.destinationMl.trim(),
        ml: form.destinationMl.trim() || form.destinationEn.trim(),
      },
      dateLabel: {
        en: form.dateEn.trim() || form.dateMl.trim(),
        ml: form.dateMl.trim() || form.dateEn.trim(),
      },
      duration: {
        en: form.durationEn.trim() || form.durationMl.trim(),
        ml: form.durationMl.trim() || form.durationEn.trim(),
      },
      status: form.status,
      imageUrl: form.imageUrl.trim() || defaultYathraImage,
      shortDescription: {
        en: form.shortDescEn.trim() || form.shortDescMl.trim(),
        ml: form.shortDescMl.trim() || form.shortDescEn.trim(),
      },
      fullDetails: {
        en: form.fullDetailsEn.trim() || form.shortDescEn.trim() || form.fullDetailsMl.trim(),
        ml: form.fullDetailsMl.trim() || form.shortDescMl.trim() || form.fullDetailsEn.trim(),
      },
      highlights,
      contactPhone: form.contactPhone.trim() || "95620 39084",
      isPublished: form.isPublished,
    };

    if (editingId) {
      updateCard(editingId, payload);
      showToast(
        locale === "ml"
          ? "യാത്രാ കാർഡ് വിജയകരമായി അപ്ഡേറ്റ് ചെയ്തു"
          : "Punniya Theertha Yathra card updated",
        "success"
      );
    } else {
      addCard(payload);
      showToast(
        locale === "ml"
          ? "പുതിയ യാത്രാ കാർഡ് ചേർത്തു"
          : "New Punniya Theertha Yathra card added",
        "success"
      );
    }

    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  const handleAddSample = () => {
    addCard({
      title: {
        en: "Kollur Mookambika Punniya Yathra",
        ml: "കൊല്ലൂർ മൂകാംബിക പുണ്യ തീർത്ഥയാത്ര",
      },
      destination: {
        en: "Kollur, Karnataka",
        ml: "കൊല്ലൂർ, കർണാടക",
      },
      dateLabel: {
        en: "Coming Soon — Schedule Awaited",
        ml: "ഉടൻ വരുന്നു — തീയതി ഉടൻ അറിയിക്കും",
      },
      duration: {
        en: "3 Days / 2 Nights",
        ml: "3 ദിവസം / 2 രാത്രി",
      },
      status: "coming_soon",
      imageUrl: defaultYathraImage,
      shortDescription: {
        en: "Guided spiritual yathra from Kollam to Sri Mookambika Temple with satvik meals and serene accommodation.",
        ml: "കൊല്ലത്തുനിന്ന് ശ്രീ മൂകാംബികാ ക്ഷേത്രത്തിലേക്ക് സാത്വിക ഭക്ഷണവും താമസസൗകര്യവും ഉൾപ്പെടുന്ന ചിട്ടയായ തീർത്ഥയാത്ര.",
      },
      fullDetails: {
        en: "Devotional pilgrimage led by Krishnayanam coordinators with temple darshan assistance, morning chanting, satvik vegetarian meals, and comfortable travel arrangements for seniors and families.",
        ml: "കൃഷ്ണായനം കോർഡിനേറ്റർമാരുടെ നേതൃത്വത്തിൽ ക്ഷേത്ര ദർശനം, പ്രഭാത നാമജപം, സാത്വിക ആഹാരം, മുതിർന്നവർക്കും കുടുംബങ്ങൾക്കും സുരക്ഷിതമായ യാത്രാ സൗകര്യങ്ങൾ എന്നിവ ഉൾക്കൊള്ളുന്ന തീർത്ഥയാത്ര.",
      },
      highlights: [
        "Guided Sri Mookambika Temple Darshan",
        "100% Satvik Vegetarian Meals & Comfortable Stay",
        "Dedicated Krishnayanam Volunteers & Medical First-Aid",
      ],
      contactPhone: "95620 39084",
      isPublished: true,
    });
    showToast(
      locale === "ml" ? "സാമ്പിൾ കാർഡ് ചേർത്തു" : "Sample pilgrimage card added",
      "success"
    );
  };

  const publishedCount = mounted ? cards.filter((c) => c.isPublished).length : 0;
  const comingSoonCount = mounted
    ? cards.filter((c) => c.status === "coming_soon").length
    : 0;

  return (
    <div className="min-h-screen bg-[#111210] text-[#F6F4EE] pt-24 sm:pt-28 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Top Admin Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-[#F4B400]/15 text-[#F4B400] border border-[#F4B400]/30">
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>{locale === "ml" ? "അഡ്മിൻ ഡാഷ്‌ബോർഡ്" : "Admin Dashboard"}</span>
            </div>
            <h1 className="font-heading text-2xl sm:text-4xl font-bold text-[#F6F4EE]">
              {locale === "ml"
                ? "പുണ്യ തീർത്ഥ യാത്രകൾ — മാനേജ്മെന്റ്"
                : "Punniya Theertha Yathrakal Manager"}
            </h1>
            <p className="text-xs sm:text-sm text-[#B3B0A6]">
              {locale === "ml"
                ? "ഹോം പേജിലെ 'Punniya Theertha Yathrakal' വിഭാഗത്തിലെ കാർഡുകളും വിശദാംശങ്ങളും ഇവിടെ ചേർക്കാനും എഡിറ്റ് ചെയ്യാനും നിയന്ത്രിക്കാനും സാധിക്കും."
                : "Add, edit, publish, and manage Punniya Theertha Yathrakal cards and details shown on the homepage (persisted locally for backend integration)."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link
              href="/#punniya-theertha-yathrakal"
              className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border border-white/15 bg-[#181916] hover:border-[#F4B400] text-[#F6F4EE] flex items-center gap-1.5 transition-colors"
            >
              <span>{locale === "ml" ? "ഹോം പേജിൽ കാണുക" : "View on Homepage"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <button
              type="button"
              onClick={openCreateForm}
              className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-[#F4B400] hover:bg-[#D99A00] text-[#111210] flex items-center gap-1.5 shadow-md transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>{locale === "ml" ? "പുതിയ കാർഡ് ചേർക്കുക" : "Add New Card"}</span>
            </button>
          </div>
        </div>

        {/* Overview KPI Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-[#181916] border border-white/10">
            <span className="text-xs text-[#B3B0A6] uppercase tracking-wider font-semibold">
              {locale === "ml" ? "ആകെ കാർഡുകൾ" : "Total Cards"}
            </span>
            <div className="font-heading text-3xl font-bold text-[#F6F4EE] mt-1">
              {mounted ? cards.length : 0}
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-[#181916] border border-[#3E7D32]/40">
            <span className="text-xs text-[#8CE99A] uppercase tracking-wider font-semibold">
              {locale === "ml" ? "പ്രസിദ്ധീകരിച്ചവ" : "Published on Homepage"}
            </span>
            <div className="font-heading text-3xl font-bold text-[#8CE99A] mt-1">
              {publishedCount}
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-[#181916] border border-[#F4B400]/40">
            <span className="text-xs text-[#F4B400] uppercase tracking-wider font-semibold">
              {locale === "ml" ? "Coming Soon കാർഡുകൾ" : "Coming Soon"}
            </span>
            <div className="font-heading text-3xl font-bold text-[#F4B400] mt-1">
              {comingSoonCount}
            </div>
          </div>
        </div>

        {/* Create / Edit Modal or Inline Panel */}
        {showForm && (
          <div className="p-6 sm:p-8 rounded-3xl bg-[#181916] border-2 border-[#F4B400]/50 shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#F4B400]">
                {editingId
                  ? locale === "ml"
                    ? "യാത്രാ കാർഡ് എഡിറ്റ് ചെയ്യുക"
                    : "Edit Punniya Theertha Yathra Card"
                  : locale === "ml"
                  ? "പുതിയ യാത്രാ കാർഡ് ചേർക്കുക"
                  : "Create New Punniya Theertha Yathra Card"}
              </h2>

              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-[#B3B0A6]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCard} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#F6F4EE] mb-1.5">
                    Title (English) *
                  </label>
                  <input
                    type="text"
                    value={form.titleEn}
                    onChange={(e) => setForm({ ...form, titleEn: e.target.value })}
                    placeholder="e.g. Kollur Mookambika Punniya Yathra"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-white/15 bg-black/50 text-white focus:outline-none focus:border-[#F4B400]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#F6F4EE] mb-1.5">
                    Title (Malayalam)
                  </label>
                  <input
                    type="text"
                    value={form.titleMl}
                    onChange={(e) => setForm({ ...form, titleMl: e.target.value })}
                    placeholder="ഉദാ: കൊല്ലൂർ മൂകാംബിക പുണ്യ തീർത്ഥയാത്ര"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-white/15 bg-black/50 text-white focus:outline-none focus:border-[#F4B400]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#F6F4EE] mb-1.5">
                    Destination (English)
                  </label>
                  <input
                    type="text"
                    value={form.destinationEn}
                    onChange={(e) => setForm({ ...form, destinationEn: e.target.value })}
                    placeholder="e.g. Kollur, Udupi, Karnataka"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-white/15 bg-black/50 text-white focus:outline-none focus:border-[#F4B400]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#F6F4EE] mb-1.5">
                    Destination (Malayalam)
                  </label>
                  <input
                    type="text"
                    value={form.destinationMl}
                    onChange={(e) => setForm({ ...form, destinationMl: e.target.value })}
                    placeholder="ഉദാ: കൊല്ലൂർ, കർണാടക"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-white/15 bg-black/50 text-white focus:outline-none focus:border-[#F4B400]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#F6F4EE] mb-1.5">
                    Status Label
                  </label>
                  <select
                    value={form.status}
                    onChange={(e) =>
                      setForm({ ...form, status: e.target.value as YathraCardStatus })
                    }
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-white/15 bg-black/70 text-white focus:outline-none focus:border-[#F4B400]"
                  >
                    <option value="coming_soon">Coming Soon</option>
                    <option value="open">Open / Active</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#F6F4EE] mb-1.5">
                    Date / Schedule Label (EN)
                  </label>
                  <input
                    type="text"
                    value={form.dateEn}
                    onChange={(e) => setForm({ ...form, dateEn: e.target.value })}
                    placeholder="e.g. February 2027 / Coming Soon"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-white/15 bg-black/50 text-white focus:outline-none focus:border-[#F4B400]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#F6F4EE] mb-1.5">
                    Duration (EN)
                  </label>
                  <input
                    type="text"
                    value={form.durationEn}
                    onChange={(e) => setForm({ ...form, durationEn: e.target.value })}
                    placeholder="e.g. 3 Days / 2 Nights"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-white/15 bg-black/50 text-white focus:outline-none focus:border-[#F4B400]"
                  />
                </div>
              </div>

              {/* Image URL & Presets */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-[#F6F4EE]">
                  Card Image URL (or choose preset)
                </label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {presetImages.map((preset) => (
                    <button
                      key={preset.url}
                      type="button"
                      onClick={() => setForm({ ...form, imageUrl: preset.url })}
                      className={`px-3 py-1 rounded-lg text-xs font-semibold border transition-colors ${
                        form.imageUrl === preset.url
                          ? "bg-[#F4B400] text-[#111210] border-[#F4B400]"
                          : "bg-black/40 text-[#DDD9CE] border-white/15 hover:border-[#F4B400]"
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  value={form.imageUrl}
                  onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                  placeholder="/assets/punniya-theertha-yathra.jpg or https://..."
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-white/15 bg-black/50 text-white focus:outline-none focus:border-[#F4B400]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#F6F4EE] mb-1.5">
                    Short Description (English)
                  </label>
                  <textarea
                    rows={3}
                    value={form.shortDescEn}
                    onChange={(e) => setForm({ ...form, shortDescEn: e.target.value })}
                    placeholder="Concise summary shown on the homepage card..."
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-white/15 bg-black/50 text-white focus:outline-none focus:border-[#F4B400]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#F6F4EE] mb-1.5">
                    Short Description (Malayalam)
                  </label>
                  <textarea
                    rows={3}
                    value={form.shortDescMl}
                    onChange={(e) => setForm({ ...form, shortDescMl: e.target.value })}
                    placeholder="ഹോം പേജ് കാർഡിൽ കാണിക്കുന്ന ചുരുങ്ങിയ വിവരണം..."
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-white/15 bg-black/50 text-white focus:outline-none focus:border-[#F4B400]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#F6F4EE] mb-1.5">
                    Full Details & Itinerary (English)
                  </label>
                  <textarea
                    rows={4}
                    value={form.fullDetailsEn}
                    onChange={(e) => setForm({ ...form, fullDetailsEn: e.target.value })}
                    placeholder="Detailed temple schedule, inclusions, travel guidance..."
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-white/15 bg-black/50 text-white focus:outline-none focus:border-[#F4B400]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#F6F4EE] mb-1.5">
                    Highlights (one per line)
                  </label>
                  <textarea
                    rows={4}
                    value={form.highlightsText}
                    onChange={(e) => setForm({ ...form, highlightsText: e.target.value })}
                    placeholder={"Guided Temple Darshan\nSatvik Food Included\nVolunteer Assistance"}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-white/15 bg-black/50 text-white focus:outline-none focus:border-[#F4B400]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                <div>
                  <label className="block text-xs font-semibold text-[#F6F4EE] mb-1.5">
                    Helpline Contact Phone
                  </label>
                  <input
                    type="text"
                    value={form.contactPhone}
                    onChange={(e) => setForm({ ...form, contactPhone: e.target.value })}
                    placeholder="95620 39084"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-white/15 bg-black/50 text-white focus:outline-none focus:border-[#F4B400]"
                  />
                </div>

                <label className="flex items-center gap-3 p-3.5 rounded-xl bg-black/40 border border-white/10 cursor-pointer mt-2 sm:mt-5">
                  <input
                    type="checkbox"
                    checked={form.isPublished}
                    onChange={(e) => setForm({ ...form, isPublished: e.target.checked })}
                    className="w-4 h-4 accent-[#3E7D32]"
                  />
                  <span className="text-xs sm:text-sm font-semibold text-[#F6F4EE]">
                    {locale === "ml"
                      ? "ഹോം പേജിൽ പ്രദർശിപ്പിക്കുക (Publish)"
                      : "Publish Card on Homepage"}
                  </span>
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border border-white/15 text-[#DDD9CE]"
                >
                  {locale === "ml" ? "റദ്ദാക്കുക" : "Cancel"}
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-[#3E7D32] hover:bg-[#276239] text-white flex items-center gap-2 shadow-md"
                >
                  <Save className="w-4 h-4" />
                  <span>{editingId ? "Update Card" : "Save Card"}</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Managed Cards Table / Grid */}
        {!mounted ? (
          <div className="p-12 text-center text-sm text-[#B3B0A6]">Loading cards...</div>
        ) : cards.length === 0 ? (
          <div className="p-10 sm:p-14 rounded-3xl bg-[#181916] border border-white/10 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-[#F4B400]/15 border border-[#F4B400]/30 flex items-center justify-center">
              <Compass className="w-7 h-7 text-[#F4B400]" />
            </div>
            <h2 className="font-heading text-2xl font-bold text-[#F6F4EE]">
              {locale === "ml"
                ? "യാത്രാ കാർഡുകൾ ഒന്നും ചേർത്തിട്ടില്ല (Coming Soon സജീവമാണ്)"
                : "No Cards Added Yet — Homepage Shows 'Coming Soon'"}
            </h2>
            <p className="text-xs sm:text-sm text-[#B3B0A6] max-w-md mx-auto leading-relaxed">
              {locale === "ml"
                ? "ഹോം പേജിൽ 'Punniya Theertha Yathrakal' വിഭാഗത്തിൽ 'Coming Soon' ലേബൽ കാണിക്കുന്നുണ്ട്. പുതിയ യാത്രകൾ ഇവിടെ നിന്നും ചേർക്കാം."
                : "Your homepage 'Punniya Theertha Yathrakal' section currently displays the Coming Soon showcase. Click below to add your first pilgrimage card."}
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={openCreateForm}
                className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-[#F4B400] hover:bg-[#D99A00] text-[#111210] flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Add Custom Card</span>
              </button>
              <button
                type="button"
                onClick={handleAddSample}
                className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border border-[#3E7D32] text-[#8CE99A] hover:bg-[#3E7D32]/20 flex items-center gap-1.5"
              >
                <Sparkles className="w-4 h-4" />
                <span>Add Sample Card</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-xl font-bold text-[#F6F4EE]">
                {locale === "ml"
                  ? "നിലവിലുള്ള യാത്രാ കാർഡുകൾ"
                  : `Managed Cards (${cards.length})`}
              </h2>
              <button
                type="button"
                onClick={() => {
                  resetCards();
                  showToast("Cleared all cards — homepage returned to Coming Soon", "info");
                }}
                className="text-xs font-semibold text-red-400 hover:underline flex items-center gap-1"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset to Default Coming Soon</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {cards.map((card) => (
                <div
                  key={card.id}
                  className="p-5 rounded-2xl bg-[#181916] border border-white/10 flex flex-col justify-between gap-4"
                >
                  <div className="flex gap-4">
                    <div className="relative w-24 h-24 rounded-xl overflow-hidden shrink-0 bg-stone-900 border border-white/10">
                      <Image
                        src={card.imageUrl || defaultYathraImage}
                        alt={getLocalized(card.title)}
                        fill
                        className="object-cover"
                      />
                    </div>

                    <div className="flex-1 min-w-0 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                            card.status === "open"
                              ? "bg-[#3E7D32]/25 text-[#8CE99A]"
                              : card.status === "closed"
                              ? "bg-stone-800 text-stone-300"
                              : "bg-[#F4B400]/20 text-[#F4B400]"
                          }`}
                        >
                          {card.status.replace("_", " ")}
                        </span>

                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            card.isPublished
                              ? "bg-emerald-950 text-emerald-300 border border-emerald-700/50"
                              : "bg-stone-900 text-stone-400 border border-white/10"
                          }`}
                        >
                          {card.isPublished ? "Published" : "Hidden"}
                        </span>
                      </div>

                      <h3 className="font-heading text-lg font-bold text-[#F6F4EE] truncate">
                        {getLocalized(card.title)}
                      </h3>

                      <div className="flex flex-wrap gap-3 text-xs text-[#B3B0A6]">
                        {getLocalized(card.destination) && (
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-[#F4B400]" />
                            {getLocalized(card.destination)}
                          </span>
                        )}
                        {getLocalized(card.dateLabel) && (
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3 text-[#3E7D32]" />
                            {getLocalized(card.dateLabel)}
                          </span>
                        )}
                        {getLocalized(card.duration) && (
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3 text-[#F4B400]" />
                            {getLocalized(card.duration)}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-[#DDD9CE] line-clamp-2 leading-relaxed">
                    {getLocalized(card.shortDescription)}
                  </p>

                  <div className="flex flex-wrap items-center justify-end gap-2 pt-3 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => togglePublish(card.id)}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-white/15 text-[#DDD9CE] hover:border-[#F4B400] flex items-center gap-1.5"
                    >
                      {card.isPublished ? (
                        <>
                          <EyeOff className="w-3.5 h-3.5" />
                          <span>Hide</span>
                        </>
                      ) : (
                        <>
                          <Eye className="w-3.5 h-3.5 text-[#8CE99A]" />
                          <span>Publish</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => openEditForm(card)}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#F4B400]/15 text-[#F4B400] hover:bg-[#F4B400] hover:text-[#111210] flex items-center gap-1.5 transition-colors"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        deleteCard(card.id);
                        showToast("Card deleted", "info");
                      }}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-red-950/60 text-red-300 hover:bg-red-700 hover:text-white flex items-center gap-1.5 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
