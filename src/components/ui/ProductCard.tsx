"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Product } from "@/types";
import { useLanguage } from "@/i18n/LanguageContext";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";
import { useToastStore } from "@/store/toastStore";
import { ShoppingBag, Heart, Star } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { locale, getLocalized, t } = useLanguage();
  const { addItem } = useCartStore();
  const { isInWishlist, toggleWishlist } = useWishlistStore();
  const { showToast } = useToastStore();

  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!product.inStock) {
      showToast(t.store.outOfStock, "error");
      return;
    }

    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: product.images[0],
      selectedVariant: product.variants?.[0]?.id,
    }, 1);

    showToast(
      locale === "ml"
        ? `"${getLocalized(product.name)}" കാർട്ടിൽ ചേർത്തു`
        : `Added "${getLocalized(product.name)}" to cart`,
      "success"
    );
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const isNowAdded = toggleWishlist(product.id);
    if (isNowAdded) {
      showToast(t.store.addedToWishlist, "success");
    } else {
      showToast(t.store.removedFromWishlist, "info");
    }
  };

  return (
    <div className="group relative flex flex-col rounded-2xl overflow-hidden bg-[#FFFDF8] dark:bg-[#181916] border border-[#1A1A1A]/8 dark:border-white/10 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      {/* Product Image Box */}
      <div className="relative aspect-square w-full overflow-hidden bg-stone-50 dark:bg-stone-900">
        <Link href={`/store/${product.slug}`} className="block w-full h-full">
          <Image
            src={product.images[0]}
            alt={getLocalized(product.name)}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 group-hover:scale-108"
          />
        </Link>

        {/* Category Pill */}
        <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] sm:text-xs font-semibold bg-white/95 dark:bg-black/90 backdrop-blur-md text-[#1F4D2B] dark:text-[#F4B400] shadow-sm">
          {getLocalized(product.categoryName)}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={handleToggleWishlist}
          aria-label="Add to wishlist"
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-colors ${
            inWishlist
              ? "bg-red-500 text-white"
              : "bg-white/90 dark:bg-black/80 text-stone-700 dark:text-stone-300 hover:text-red-500"
          } shadow-sm`}
        >
          <Heart className={`w-4 h-4 ${inWishlist ? "fill-current" : ""}`} />
        </button>

        {/* Out of Stock Overlay */}
        {!product.inStock && (
          <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px] flex items-center justify-center">
            <span className="px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-red-600 text-white shadow-lg">
              {t.store.outOfStock}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4 sm:p-5 justify-between">
        <div>
          {/* Rating */}
          {product.rating && (
            <div className="flex items-center gap-1 text-[11px] text-[#D99A00] mb-1.5">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span className="font-semibold">{product.rating}</span>
              <span className="text-[#737373] dark:text-[#B3B0A6]">
                ({product.reviewsCount || 0})
              </span>
            </div>
          )}

          <Link href={`/store/${product.slug}`}>
            <h3 className="font-heading text-base sm:text-lg font-bold text-[#1A1A1A] dark:text-[#F6F4EE] group-hover:text-[#3E7D32] dark:group-hover:text-[#F4B400] transition-colors line-clamp-2 mb-1.5 leading-snug">
              {getLocalized(product.name)}
            </h3>
          </Link>

          <p className="text-xs text-[#525252] dark:text-[#B3B0A6] line-clamp-2 mb-3">
            {getLocalized(product.shortDescription)}
          </p>
        </div>

        {/* Price & Quick Add Button */}
        <div className="pt-3 border-t border-[#1A1A1A]/6 dark:border-white/10 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-heading text-lg sm:text-xl font-bold text-[#1F4D2B] dark:text-[#F4B400]">
              ₹{product.price}
            </span>
            {product.compareAtPrice && product.compareAtPrice > product.price && (
              <span className="text-xs text-[#737373] line-through">
                ₹{product.compareAtPrice}
              </span>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            aria-label="Add to cart"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-[#3E7D32] hover:bg-[#1F4D2B] disabled:bg-stone-300 dark:disabled:bg-stone-800 text-white transition-colors shadow-sm"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t.store.addToCart}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
