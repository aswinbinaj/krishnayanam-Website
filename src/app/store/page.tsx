"use client";

import React, { useState, useMemo } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { PageHero } from "@/components/ui/PageHero";
import { ProductCard } from "@/components/ui/ProductCard";
import { productsData, productCategories } from "@/data/products";
import { Search, SlidersHorizontal, ArrowUpDown } from "lucide-react";

export default function StorePage() {
  const { locale, getLocalized, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"newest" | "price-asc" | "price-desc">("newest");

  const filteredAndSortedProducts = useMemo(() => {
    let result = [...productsData];

    // Filter by Category
    if (selectedCategory !== "all") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Filter by Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.ml.toLowerCase().includes(q) ||
          p.name.en.toLowerCase().includes(q) ||
          p.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    }

    // Sort
    if (sortBy === "price-asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [selectedCategory, searchQuery, sortBy]);

  return (
    <div className="flex flex-col">
      <PageHero
        badge={locale === "ml" ? "സാത്വിക ഉൽപ്പന്നങ്ങൾ" : "Consecrated Offerings"}
        title={t.store.title}
        subtitle={t.store.subtitle}
        breadcrumbs={[{ label: t.nav.store }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 w-full">
        {/* Controls: Search, Category Tabs, Sort */}
        <div className="space-y-6 mb-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.store.searchPlaceholder}
                className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm rounded-xl border border-[#1A1A1A]/12 dark:border-white/15 bg-[#FFFDF8] dark:bg-[#181916] focus:outline-none focus:border-[#3E7D32]"
              />
            </div>

            {/* Sort Selector */}
            <div className="flex items-center gap-2 w-full md:w-auto justify-end">
              <span className="text-xs text-[#737373] dark:text-[#B3B0A6] hidden sm:inline">
                {t.store.sortBy}:
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-3.5 py-2 text-xs font-semibold rounded-xl border border-[#1A1A1A]/12 dark:border-white/15 bg-[#FFFDF8] dark:bg-[#181916] text-[#1A1A1A] dark:text-[#F6F4EE] focus:outline-none"
              >
                <option value="newest">{t.store.sortNewest}</option>
                <option value="price-asc">{t.store.sortPriceLowHigh}</option>
                <option value="price-desc">{t.store.sortPriceHighLow}</option>
              </select>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-[#1A1A1A]/8 dark:border-white/10">
            {productCategories.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors ${
                    isSelected
                      ? "bg-[#3E7D32] text-white shadow-sm"
                      : "bg-transparent text-stone-600 dark:text-stone-300 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5"
                  }`}
                >
                  {getLocalized(cat.label)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        {filteredAndSortedProducts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-base text-stone-500">
              {locale === "ml"
                ? "ഉൽപ്പന്നങ്ങൾ ഒന്നും കണ്ടെത്തിയില്ല."
                : "No items found matching your criteria."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredAndSortedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
