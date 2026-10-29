"use client";

import React from "react";
import Link from "next/link";
import { useWishlistStore } from "@/store/wishlistStore";
import { productsData } from "@/data/products";
import { useLanguage } from "@/i18n/LanguageContext";
import { PageHero } from "@/components/ui/PageHero";
import { ProductCard } from "@/components/ui/ProductCard";
import { Heart, ArrowRight } from "lucide-react";

export default function WishlistPage() {
  const { items, clearWishlist } = useWishlistStore();
  const { locale, getLocalized, t } = useLanguage();

  const savedProducts = productsData.filter((p) => items.includes(p.id));

  return (
    <div className="flex flex-col">
      <PageHero
        badge={t.nav.wishlist}
        title={t.nav.wishlist}
        subtitle={
          locale === "ml"
            ? "നിങ്ങൾ പിന്നീട് വാങ്ങാനായി തിരഞ്ഞെടുത്ത പ്രിയപ്പെട്ട ഉൽപ്പന്നങ്ങൾ."
            : "Your saved collection of consecrated sacred items and divine books."
        }
        breadcrumbs={[{ label: t.nav.store, href: "/store" }, { label: t.nav.wishlist }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 w-full">
        {savedProducts.length === 0 ? (
          <div className="text-center py-20 max-w-md mx-auto">
            <div className="w-20 h-20 rounded-full bg-stone-100 dark:bg-stone-800 flex items-center justify-center text-stone-400 mx-auto mb-6">
              <Heart className="w-10 h-10" />
            </div>
            <h2 className="font-heading text-2xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE] mb-2">
              {locale === "ml" ? "ഇഷ്ടപ്പെട്ടവ പട്ടിക ശൂന്യമാണ്" : "Your Wishlist is Empty"}
            </h2>
            <p className="text-sm text-[#525252] dark:text-[#B3B0A6] mb-8">
              {locale === "ml"
                ? "സ്റ്റോറിൽ നിന്ന് ഹൃദയ ചിഹ്നത്തിൽ ക്ലിക്ക് ചെയ്ത് ഉൽപ്പന്നങ്ങൾ ഇവിടെ സൂക്ഷിക്കാം."
                : "Explore the store and tap the heart icon on items you wish to save for later."}
            </p>
            <Link
              href="/store"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-semibold bg-[#3E7D32] hover:bg-[#1F4D2B] text-white shadow-md transition-colors"
            >
              <span>{t.cart.continueShopping}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div>
            <div className="flex justify-between items-center mb-8">
              <span className="text-xs sm:text-sm font-semibold text-[#737373]">
                {savedProducts.length} {locale === "ml" ? "ഉൽപ്പന്നങ്ങൾ" : "Items Saved"}
              </span>
              <button
                onClick={clearWishlist}
                className="text-xs text-red-500 hover:underline font-semibold"
              >
                {locale === "ml" ? "പട്ടിക ശൂന്യമാക്കുക" : "Clear All"}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {savedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
