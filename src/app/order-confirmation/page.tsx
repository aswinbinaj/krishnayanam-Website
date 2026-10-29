"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import confetti from "canvas-confetti";
import { useLanguage } from "@/i18n/LanguageContext";
import { PageHero } from "@/components/ui/PageHero";
import { CheckCircle2, ArrowRight, Package, Calendar, MapPin, ShoppingBag } from "lucide-react";

export default function OrderConfirmationPage() {
  const { locale, getLocalized, t } = useLanguage();
  const [orderData, setOrderData] = useState<any>(null);

  useEffect(() => {
    // Launch celebratory confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#F4B400", "#3E7D32", "#1F4D2B", "#D99A00"],
      });
    } catch {
      // Ignore
    }

    try {
      const data = sessionStorage.getItem("krishnayanam_last_order");
      if (data) {
        setOrderData(JSON.parse(data));
      } else {
        // Fallback mock
        setOrderData({
          orderNumber: "KRY-849201",
          date: new Date().toLocaleDateString(),
          total: 820,
          paymentMethod: "upi",
          shippingAddress: {
            fullName: "Bhakta Devotee",
            city: "Neendakara",
            district: "Kollam",
            pincode: "691582",
          },
        });
      }
    } catch {
      // Ignore
    }
  }, []);

  return (
    <div className="flex flex-col min-h-[80vh] justify-center">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 w-full">
        <div className="p-8 sm:p-12 rounded-3xl bg-[#FFFDF8] dark:bg-[#181916] border border-[#F4B400]/40 shadow-2xl text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-[#3E7D32]/10 text-[#3E7D32] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#D99A00]">
              {locale === "ml" ? "ഓർഡർ വിജയകരമായി സമർപ്പിച്ചു" : "Order Placed Successfully"}
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE]">
              {locale === "ml" ? "നന്ദി! നിങ്ങളുടെ ഓർഡർ സ്വീകരിച്ചു" : "Thank You For Your Order!"}
            </h1>
            <p className="text-sm text-[#525252] dark:text-[#B3B0A6] max-w-md mx-auto">
              {locale === "ml"
                ? "നിങ്ങൾ തിരഞ്ഞെടുത്ത പവിത്ര ഉൽപ്പന്നങ്ങൾ ശുദ്ധിയോടെ പാക്ക് ചെയ്ത് ഉടൻ അയയ്ക്കും."
                : "Your consecrated items are being packed with temple purity and will be dispatched promptly."}
            </p>
          </div>

          {orderData && (
            <div className="p-6 rounded-2xl bg-[#F4EEDA]/40 dark:bg-black/30 border border-[#1A1A1A]/8 dark:border-white/10 text-left space-y-4 max-w-lg mx-auto text-xs sm:text-sm">
              <div className="flex justify-between items-center pb-3 border-b border-[#1A1A1A]/8">
                <span className="text-[#737373]">
                  {locale === "ml" ? "ഓർഡർ നമ്പർ" : "Order Number"}:
                </span>
                <span className="font-mono font-bold text-[#1F4D2B] dark:text-[#F4B400]">
                  {orderData.orderNumber}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-[#737373]">{locale === "ml" ? "തീയതി" : "Date"}:</span>
                <span className="font-semibold">{orderData.date}</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-[#737373]">
                  {locale === "ml" ? "ആകെ തുക" : "Total Amount"}:
                </span>
                <span className="font-heading text-lg font-bold text-[#1F4D2B] dark:text-[#F4B400]">
                  ₹{orderData.total}
                </span>
              </div>

              {orderData.shippingAddress && (
                <div className="pt-2 border-t border-[#1A1A1A]/8 text-xs text-[#737373]">
                  <span className="block font-semibold text-[#1A1A1A] dark:text-[#F6F4EE] mb-1">
                    {locale === "ml" ? "ഡെലിവറി വിലാസം" : "Delivery To"}:
                  </span>
                  <span>
                    {orderData.shippingAddress.fullName},{" "}
                    {orderData.shippingAddress.city},{" "}
                    {orderData.shippingAddress.district} -{" "}
                    {orderData.shippingAddress.pincode}
                  </span>
                </div>
              )}
            </div>
          )}

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/store"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold bg-[#3E7D32] hover:bg-[#1F4D2B] text-white shadow-md transition-colors"
            >
              <span>{t.cart.continueShopping}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold border border-[#1A1A1A]/15 dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            >
              <span>{t.common.backToHome}</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
