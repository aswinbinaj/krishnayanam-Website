"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCartStore } from "@/store/cartStore";
import { useLanguage } from "@/i18n/LanguageContext";
import { useToastStore } from "@/store/toastStore";
import { PageHero } from "@/components/ui/PageHero";
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  Tag,
  ShieldCheck,
  RotateCcw,
} from "lucide-react";

export default function CartPage() {
  const { items, updateQuantity, removeItem, clearCart, getSubtotal } = useCartStore();
  const { locale, getLocalized, t } = useLanguage();
  const { showToast } = useToastStore();

  const [couponCode, setCouponCode] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [discountAmount, setDiscountAmount] = useState(0);

  const subtotal = getSubtotal();
  const estimatedShipping = subtotal > 500 ? 0 : 50;
  const total = Math.max(0, subtotal - discountAmount + (subtotal > 0 ? estimatedShipping : 0));

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode.trim()) return;

    if (couponCode.toUpperCase() === "YAGAM2026" || couponCode.toUpperCase() === "KRISHNA") {
      const discount = Math.round(subtotal * 0.1);
      setDiscountAmount(discount);
      setCouponApplied(true);
      showToast(
        locale === "ml"
          ? `കൂപ്പൺ പ്രയോഗിച്ചു! ₹${discount} കിഴിവ് ലഭിച്ചു.`
          : `Coupon applied! ₹${discount} discount added.`,
        "success"
      );
    } else {
      showToast(
        locale === "ml" ? "സാധുതയില്ലാത്ത കൂപ്പൺ കോഡ് (Try: YAGAM2026)" : "Invalid coupon code (Try: YAGAM2026)",
        "error"
      );
    }
  };

  return (
    <div className="flex flex-col">
      <PageHero
        badge={t.nav.cart}
        title={t.cart.title}
        subtitle={
          locale === "ml"
            ? "നിങ്ങൾ തിരഞ്ഞെടുത്ത പവിത്ര ഉൽപ്പന്നങ്ങളുടെ പട്ടിക."
            : "Review your selected consecrated items and proceed to checkout."
        }
        breadcrumbs={[{ label: t.nav.store, href: "/store" }, { label: t.nav.cart }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 w-full">
        {items.length === 0 ? (
          <div className="text-center py-20 max-w-md mx-auto">
            <div className="w-20 h-20 rounded-full bg-stone-100 dark:bg-stone-800 flex items-center justify-center text-stone-400 mx-auto mb-6">
              <ShoppingBag className="w-10 h-10" />
            </div>
            <h2 className="font-heading text-2xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE] mb-2">
              {t.cart.emptyTitle}
            </h2>
            <p className="text-sm text-[#525252] dark:text-[#B3B0A6] mb-8">
              {t.cart.emptySubtitle}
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
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            {/* Cart Items Table */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center justify-between pb-4 border-b border-[#1A1A1A]/8 dark:border-white/10 text-xs font-semibold text-[#737373] uppercase tracking-wider">
                <span>{t.cart.product}</span>
                <button
                  onClick={clearCart}
                  className="text-red-500 hover:underline capitalize"
                >
                  {t.cart.clearCart}
                </button>
              </div>

              {items.map((item) => (
                <div
                  key={`${item.productId}-${item.selectedVariant || "default"}`}
                  className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 rounded-2xl bg-[#FFFDF8] dark:bg-[#181916] border border-[#1A1A1A]/8 dark:border-white/10"
                >
                  <div className="flex items-center gap-4">
                    <div className="relative w-20 h-20 rounded-2xl overflow-hidden bg-stone-100 dark:bg-stone-800 shrink-0">
                      <Image
                        src={item.image}
                        alt={getLocalized(item.name)}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <Link href={`/store/${item.slug}`}>
                        <h4 className="font-heading text-base font-bold text-[#1A1A1A] dark:text-[#F6F4EE] hover:text-[#3E7D32] transition-colors">
                          {getLocalized(item.name)}
                        </h4>
                      </Link>
                      <div className="text-xs text-[#737373] dark:text-[#B3B0A6] mt-0.5">
                        ₹{item.price} each
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-0 border-[#1A1A1A]/5">
                    {/* Quantity controls */}
                    <div className="inline-flex items-center border border-[#1A1A1A]/12 dark:border-white/15 rounded-xl bg-white dark:bg-black/40">
                      <button
                        onClick={() =>
                          updateQuantity(item.productId, item.quantity - 1, item.selectedVariant)
                        }
                        className="p-2 hover:text-[#3E7D32]"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-3 text-xs font-bold">{item.quantity}</span>
                      <button
                        onClick={() =>
                          updateQuantity(item.productId, item.quantity + 1, item.selectedVariant)
                        }
                        className="p-2 hover:text-[#3E7D32]"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <span className="font-heading text-base font-bold text-[#1F4D2B] dark:text-[#F4B400] min-w-[70px] text-right">
                      ₹{item.price * item.quantity}
                    </span>

                    <button
                      onClick={() => removeItem(item.productId, item.selectedVariant)}
                      className="p-2 text-stone-400 hover:text-red-500 transition-colors"
                      title={t.cart.removeItem}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}

              <div className="pt-4 flex justify-between items-center">
                <Link
                  href="/store"
                  className="text-xs font-semibold text-[#3E7D32] dark:text-[#F4B400] hover:underline"
                >
                  ← {t.cart.continueShopping}
                </Link>
              </div>
            </div>

            {/* Order Summary & Coupon */}
            <div className="p-6 sm:p-8 rounded-3xl bg-[#FFFDF8] dark:bg-[#181916] border border-[#1A1A1A]/8 dark:border-white/10 shadow-lg space-y-6">
              <h3 className="font-heading text-xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE] pb-3 border-b border-[#1A1A1A]/8 dark:border-white/10">
                {t.cart.orderSummary}
              </h3>

              {/* Coupon Form */}
              <form onSubmit={handleApplyCoupon} className="space-y-2">
                <label className="text-xs font-semibold text-[#737373]">
                  {t.cart.couponCode}
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      placeholder="e.g. YAGAM2026"
                      className="w-full pl-9 pr-3 py-2 text-xs uppercase font-mono rounded-xl border border-[#1A1A1A]/15 dark:border-white/15 bg-white dark:bg-black/40 focus:outline-none focus:border-[#3E7D32]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 text-xs font-bold rounded-xl bg-[#3E7D32] hover:bg-[#1F4D2B] text-white transition-colors"
                  >
                    {t.cart.applyCoupon}
                  </button>
                </div>
                {couponApplied && (
                  <span className="text-[11px] text-[#3E7D32] font-semibold block">
                    ✓ YAGAM2026 (10% Discount applied)
                  </span>
                )}
              </form>

              {/* Subtotal & Breakdown */}
              <div className="space-y-3 pt-2 text-xs sm:text-sm border-t border-[#1A1A1A]/8 dark:border-white/10">
                <div className="flex justify-between">
                  <span className="text-[#525252] dark:text-[#B3B0A6]">{t.cart.subtotal}</span>
                  <span className="font-semibold text-[#1A1A1A] dark:text-[#F6F4EE]">₹{subtotal}</span>
                </div>

                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#3E7D32]">
                    <span>Discount</span>
                    <span className="font-semibold">- ₹{discountAmount}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span className="text-[#525252] dark:text-[#B3B0A6]">
                    {t.cart.estimatedShipping}
                  </span>
                  <span className="font-semibold text-[#1A1A1A] dark:text-[#F6F4EE]">
                    {estimatedShipping === 0 ? t.cart.free : `₹${estimatedShipping}`}
                  </span>
                </div>

                <div className="flex justify-between text-base sm:text-lg font-heading font-bold pt-3 border-t border-[#1A1A1A]/8 dark:border-white/10 text-[#1F4D2B] dark:text-[#F4B400]">
                  <span>{t.cart.total}</span>
                  <span>₹{total}</span>
                </div>
              </div>

              {/* Proceed to Checkout CTA */}
              <Link
                href="/checkout"
                className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-2xl text-sm font-bold bg-[#3E7D32] hover:bg-[#1F4D2B] text-white shadow-lg transition-colors text-center"
              >
                <span>{t.cart.proceedToCheckout}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
