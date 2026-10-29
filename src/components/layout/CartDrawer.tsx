"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCartStore } from "@/store/cartStore";
import { useLanguage } from "@/i18n/LanguageContext";
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";

export const CartDrawer: React.FC = () => {
  const { items, isOpen, closeCart, updateQuantity, removeItem, getSubtotal } = useCartStore();
  const { getLocalized, t } = useLanguage();

  const subtotal = getSubtotal();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm"
      onClick={closeCart}
    >
      <div
        className="relative w-full max-w-md h-full bg-[#FFFDF8] dark:bg-[#181916] shadow-2xl flex flex-col z-10 animate-in slide-in-from-right duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between p-5 border-b border-[#1A1A1A]/8 dark:border-white/10">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#3E7D32] dark:text-[#F4B400]" />
            <h3 className="font-heading text-lg font-bold text-[#1A1A1A] dark:text-[#F6F4EE]">
              {t.cart.title}
            </h3>
            <span className="text-xs px-2 py-0.5 rounded-full bg-[#F4B400]/20 text-[#D99A00] font-semibold">
              {items.reduce((acc, curr) => acc + curr.quantity, 0)}
            </span>
          </div>

          <button
            onClick={closeCart}
            aria-label="Close cart drawer"
            className="p-2 rounded-full hover:bg-stone-100 dark:hover:bg-white/10 text-stone-500 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Line Items List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 rounded-full bg-stone-100 dark:bg-stone-800 flex items-center justify-center text-stone-400 mb-4">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h4 className="font-heading text-lg font-bold text-[#1A1A1A] dark:text-[#F6F4EE] mb-1">
                {t.cart.emptyTitle}
              </h4>
              <p className="text-xs text-[#737373] dark:text-[#B3B0A6] max-w-xs mb-6">
                {t.cart.emptySubtitle}
              </p>
              <Link
                href="/store"
                onClick={closeCart}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-[#3E7D32] text-white hover:bg-[#1F4D2B] transition-colors"
              >
                <span>{t.cart.continueShopping}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={`${item.productId}-${item.selectedVariant || "default"}`}
                className="flex items-center gap-3.5 p-3 rounded-2xl border border-[#1A1A1A]/6 dark:border-white/10 bg-white dark:bg-black/30"
              >
                <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-stone-100 dark:bg-stone-800 shrink-0">
                  <Image
                    src={item.image}
                    alt={getLocalized(item.name)}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <h4 className="text-xs sm:text-sm font-semibold text-[#1A1A1A] dark:text-[#F6F4EE] truncate">
                    {getLocalized(item.name)}
                  </h4>
                  <div className="text-xs font-bold text-[#1F4D2B] dark:text-[#F4B400] mt-0.5">
                    ₹{item.price}
                  </div>

                  <div className="flex items-center gap-2 mt-2">
                    <div className="inline-flex items-center border border-[#1A1A1A]/10 dark:border-white/15 rounded-lg bg-stone-50 dark:bg-black/40">
                      <button
                        onClick={() =>
                          updateQuantity(item.productId, item.quantity - 1, item.selectedVariant)
                        }
                        aria-label="Decrease quantity"
                        className="p-1 hover:text-[#3E7D32]"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2 text-xs font-bold">{item.quantity}</span>
                      <button
                        onClick={() =>
                          updateQuantity(item.productId, item.quantity + 1, item.selectedVariant)
                        }
                        aria-label="Increase quantity"
                        className="p-1 hover:text-[#3E7D32]"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <button
                      onClick={() => removeItem(item.productId, item.selectedVariant)}
                      aria-label="Remove item"
                      className="p-1 text-stone-400 hover:text-red-500 transition-colors ml-auto"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && (
          <div className="p-5 border-t border-[#1A1A1A]/8 dark:border-white/10 bg-white/50 dark:bg-black/20 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#525252] dark:text-[#B3B0A6]">{t.cart.subtotal}</span>
              <span className="font-heading text-lg font-bold text-[#1A1A1A] dark:text-[#F6F4EE]">
                ₹{subtotal}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2">
              <Link
                href="/cart"
                onClick={closeCart}
                className="flex items-center justify-center py-2.5 px-3 rounded-xl text-xs font-semibold border border-[#1A1A1A]/15 dark:border-white/15 hover:bg-stone-100 dark:hover:bg-white/10 text-stone-800 dark:text-stone-200 transition-colors text-center"
              >
                {t.nav.cart}
              </Link>
              <Link
                href="/checkout"
                onClick={closeCart}
                className="flex items-center justify-center py-2.5 px-3 rounded-xl text-xs font-semibold bg-[#3E7D32] hover:bg-[#1F4D2B] text-white shadow-md transition-colors text-center"
              >
                {t.checkout.placeOrder}
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
