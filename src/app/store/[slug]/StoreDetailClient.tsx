"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound, useRouter } from "next/navigation";
import { productsData } from "@/data/products";
import { useLanguage } from "@/i18n/LanguageContext";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";
import { useToastStore } from "@/store/toastStore";
import { PageHero } from "@/components/ui/PageHero";
import { ProductCard } from "@/components/ui/ProductCard";
import {
  ShoppingBag,
  Heart,
  Plus,
  Minus,
  Truck,
  ShieldCheck,
  RotateCcw,
} from "lucide-react";

export default function StoreDetailClient({ slug }: { slug: string }) {
  const router = useRouter();
  const { locale, getLocalized, t } = useLanguage();
  const { addItem } = useCartStore();
  const { isInWishlist, toggleWishlist } = useWishlistStore();
  const { showToast } = useToastStore();

  const product = productsData.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState(
    product.variants?.[0]?.id || "default"
  );
  const [activeTab, setActiveTab] = useState<"desc" | "details" | "shipping">("desc");

  const inWishlist = isInWishlist(product.id);

  const currentPrice = (() => {
    if (!product || !product.variants) return product ? product.price : 0;
    const variant = product.variants.find((v) => v.id === selectedVariant);
    return product.price + (variant?.priceModifier || 0);
  })();

  const handleAddToCart = () => {
    if (!product.inStock) {
      showToast(t.store.outOfStock, "error");
      return;
    }

    addItem(
      {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        price: currentPrice,
        image: product.images[activeImageIndex],
        selectedVariant,
      },
      quantity
    );

    showToast(
      locale === "ml"
        ? `"${getLocalized(product.name)}" കാർട്ടിൽ ചേർത്തു (${quantity} എണ്ണം)`
        : `Added ${quantity} of "${getLocalized(product.name)}" to cart`,
      "success"
    );
  };

  const handleBuyNow = () => {
    handleAddToCart();
    router.push("/checkout");
  };

  const relatedProducts = productsData
    .filter((p) => p.id !== product.id && p.category === product.category)
    .concat(productsData.filter((p) => p.id !== product.id && p.category !== product.category))
    .slice(0, 4);

  return (
    <div className="flex flex-col">
      <PageHero
        badge={getLocalized(product.categoryName)}
        title={getLocalized(product.name)}
        breadcrumbs={[
          { label: t.nav.store, href: "/store" },
          { label: getLocalized(product.name) },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 w-full">
        {/* Product Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Gallery with Main Image and Thumbnails */}
          <div className="space-y-4">
            <div className="relative aspect-square w-full rounded-3xl overflow-hidden bg-stone-100 dark:bg-stone-900 border border-[#1A1A1A]/8 dark:border-white/10 shadow-lg">
              <Image
                src={product.images[activeImageIndex]}
                alt={getLocalized(product.name)}
                fill
                priority
                className="object-cover transition-all duration-300"
              />
            </div>

            {/* Thumbnails Row */}
            {product.images.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-2">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-20 h-20 rounded-2xl overflow-hidden shrink-0 border-2 transition-all ${
                      activeImageIndex === idx
                        ? "border-[#3E7D32] ring-2 ring-[#3E7D32]/20 scale-105"
                        : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`Thumbnail ${idx + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Meta & Purchase Options */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#3E7D32] dark:text-[#F4B400]">
                  {getLocalized(product.categoryName)}
                </span>
                <button
                  onClick={() => {
                    const isAdded = toggleWishlist(product.id);
                    showToast(
                      isAdded ? t.store.addedToWishlist : t.store.removedFromWishlist,
                      "info"
                    );
                  }}
                  className={`p-2 rounded-full border ${
                    inWishlist
                      ? "bg-red-50 text-red-500 border-red-200"
                      : "text-stone-500 border-stone-200 hover:text-red-500"
                  }`}
                >
                  <Heart className={`w-5 h-5 ${inWishlist ? "fill-current" : ""}`} />
                </button>
              </div>

              <h1 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE] leading-tight mb-3">
                {getLocalized(product.name)}
              </h1>

              {/* Price & Compare At Price */}
              <div className="flex items-baseline gap-3 mb-4">
                <span className="font-heading text-3xl font-bold text-[#1F4D2B] dark:text-[#F4B400]">
                  ₹{currentPrice}
                </span>
                {product.compareAtPrice && product.compareAtPrice > currentPrice && (
                  <span className="text-base text-stone-400 line-through">
                    ₹{product.compareAtPrice}
                  </span>
                )}
                {product.inStock ? (
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#3E7D32]/10 text-[#1F4D2B] dark:text-[#F4B400]">
                    {locale === "ml" ? "സ്റ്റോക്കുണ്ട്" : "In Stock"}
                  </span>
                ) : (
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-red-100 text-red-700">
                    {t.store.outOfStock}
                  </span>
                )}
              </div>

              <p className="text-sm text-[#525252] dark:text-[#B3B0A6] leading-relaxed">
                {getLocalized(product.shortDescription)}
              </p>
            </div>

            {/* Variant Selector */}
            {product.variants && product.variants.length > 0 && (
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-[#1A1A1A] dark:text-[#F6F4EE]">
                  {locale === "ml" ? "വകഭേദം തിരഞ്ഞെടുക്കുക" : "Select Option / Size"}
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((v) => {
                    const isSelected = selectedVariant === v.id;
                    return (
                      <button
                        key={v.id}
                        onClick={() => setSelectedVariant(v.id)}
                        className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                          isSelected
                            ? "bg-[#3E7D32] text-white border-[#3E7D32] shadow-sm"
                            : "bg-white dark:bg-black/30 border-[#1A1A1A]/10 text-stone-700 dark:text-stone-300 hover:border-[#3E7D32]"
                        }`}
                      >
                        {getLocalized(v.name)}
                        {v.priceModifier ? ` (+₹${v.priceModifier})` : ""}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity Selector */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-[#1A1A1A] dark:text-[#F6F4EE]">
                {t.cart.quantity}
              </label>
              <div className="inline-flex items-center border border-[#1A1A1A]/15 dark:border-white/15 rounded-xl bg-white dark:bg-black/40">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="p-3 hover:text-[#3E7D32]"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 text-sm font-bold min-w-[40px] text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="p-3 hover:text-[#3E7D32]"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="flex-1 flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl text-sm font-bold bg-[#3E7D32] hover:bg-[#1F4D2B] disabled:bg-stone-300 text-white transition-colors shadow-md"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{t.store.addToCart}</span>
              </button>

              <button
                onClick={handleBuyNow}
                disabled={!product.inStock}
                className="flex-1 flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl text-sm font-bold bg-[#F4B400] hover:bg-[#D99A00] disabled:bg-stone-300 text-[#1A1A1A] transition-colors shadow-md"
              >
                <span>{t.store.buyNow}</span>
              </button>
            </div>

            {/* Trust Badges */}
            <div className="pt-4 grid grid-cols-3 gap-3 border-t border-[#1A1A1A]/8 dark:border-white/10 text-center text-[11px] text-[#737373] dark:text-[#B3B0A6]">
              <div className="flex flex-col items-center gap-1">
                <ShieldCheck className="w-5 h-5 text-[#3E7D32]" />
                <span>100% Satvik Purity</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <Truck className="w-5 h-5 text-[#3E7D32]" />
                <span>Fast Kerala Shipping</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <RotateCcw className="w-5 h-5 text-[#3E7D32]" />
                <span>Authentic Temple Origin</span>
              </div>
            </div>
          </div>
        </div>

        {/* Product Information Tabs */}
        <div className="mt-20">
          <div className="flex items-center gap-4 border-b border-[#1A1A1A]/10 dark:border-white/10 mb-8">
            <button
              onClick={() => setActiveTab("desc")}
              className={`pb-3 text-sm font-bold border-b-2 transition-colors ${
                activeTab === "desc"
                  ? "border-[#3E7D32] text-[#1F4D2B] dark:text-[#F4B400]"
                  : "border-transparent text-stone-500 hover:text-black dark:hover:text-white"
              }`}
            >
              {t.store.description}
            </button>
            <button
              onClick={() => setActiveTab("details")}
              className={`pb-3 text-sm font-bold border-b-2 transition-colors ${
                activeTab === "details"
                  ? "border-[#3E7D32] text-[#1F4D2B] dark:text-[#F4B400]"
                  : "border-transparent text-stone-500 hover:text-black dark:hover:text-white"
              }`}
            >
              {t.store.specifications}
            </button>
            <button
              onClick={() => setActiveTab("shipping")}
              className={`pb-3 text-sm font-bold border-b-2 transition-colors ${
                activeTab === "shipping"
                  ? "border-[#3E7D32] text-[#1F4D2B] dark:text-[#F4B400]"
                  : "border-transparent text-stone-500 hover:text-black dark:hover:text-white"
              }`}
            >
              {t.store.shippingReturns}
            </button>
          </div>

          <div className="max-w-3xl">
            {activeTab === "desc" && (
              <p className="text-sm sm:text-base text-[#525252] dark:text-[#B3B0A6] leading-relaxed">
                {getLocalized(product.longDescription)}
              </p>
            )}

            {activeTab === "details" && (
              <div className="space-y-3">
                {product.details?.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex justify-between py-2 border-b border-[#1A1A1A]/5 text-xs sm:text-sm"
                  >
                    <span className="font-semibold text-[#1A1A1A] dark:text-[#F6F4EE]">
                      {getLocalized(item.label)}
                    </span>
                    <span className="text-[#525252] dark:text-[#B3B0A6]">
                      {getLocalized(item.value)}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "shipping" && (
              <div className="space-y-3 text-xs sm:text-sm text-[#525252] dark:text-[#B3B0A6]">
                <p>{getLocalized(product.shippingInfo)}</p>
                <p>
                  {locale === "ml"
                    ? "ഉൽപ്പന്നങ്ങൾക്ക് കേടുപാടുകൾ സംഭവിച്ചാൽ 7 ദിവസത്തിനകം തിരികെ അയക്കാവുന്നതാണ്."
                    : "Safe transit guaranteed. Damaged deliveries eligible for free replacements within 7 days."}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* You May Also Like Row */}
        <div className="mt-20 pt-12 border-t border-[#1A1A1A]/8 dark:border-white/10">
          <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE] mb-8">
            {t.store.relatedProducts}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
