"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useCartStore } from "@/store/cartStore";
import { useLanguage } from "@/i18n/LanguageContext";
import { useToastStore } from "@/store/toastStore";
import { PageHero } from "@/components/ui/PageHero";
import {
  CreditCard,
  ShieldCheck,
  CheckCircle2,
  Lock,
  ArrowRight,
  Smartphone,
  Building,
  Truck,
} from "lucide-react";

const checkoutSchema = z.object({
  fullName: z.string().min(2, "പേര് നൽകുക / Please enter your full name"),
  phone: z.string().min(10, "സാധുവായ ഫോൺ നമ്പർ / Valid 10-digit phone number"),
  email: z.string().email("സാധുവായ ഇമെയിൽ / Valid email address"),
  addressLine1: z.string().min(3, "വിലാസം നൽകുക / Address line 1 required"),
  addressLine2: z.string().optional(),
  city: z.string().min(2, "നഗരം / സിറ്റി / City or Panchayat"),
  district: z.string().min(2, "ജില്ല / District"),
  state: z.string(),
  pincode: z
    .string()
    .regex(/^6[0-9]{5}$/, "സാധുവായ കേരള പിൻകോഡ് നൽകുക (6XXXXX) / Must be a 6-digit Kerala PIN starting with 6"),
  paymentMethod: z.enum(["upi", "card", "netbanking", "cod"]),
  orderNotes: z.string().optional(),
});

type CheckoutFormData = z.infer<typeof checkoutSchema>;

export default function CheckoutPage() {
  const router = useRouter();
  const { items, getSubtotal, clearCart } = useCartStore();
  const { locale, getLocalized, t } = useLanguage();
  const { showToast } = useToastStore();

  const subtotal = getSubtotal();
  const shipping = subtotal > 500 ? 0 : 50;
  const total = subtotal + shipping;

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      state: "Kerala",
      paymentMethod: "upi",
    },
  });

  const selectedPaymentMethod = watch("paymentMethod");

  const onSubmit = (data: CheckoutFormData) => {
    // Mock order placement simulation
    const mockOrderNumber = `KRY-${Math.floor(100000 + Math.random() * 900000)}`;

    sessionStorage.setItem(
      "krishnayanam_last_order",
      JSON.stringify({
        orderNumber: mockOrderNumber,
        date: new Date().toLocaleDateString(),
        items,
        total,
        shippingAddress: data,
        paymentMethod: data.paymentMethod,
      })
    );

    clearCart();
    router.push("/order-confirmation");
  };

  return (
    <div className="flex flex-col">
      <PageHero
        badge={t.checkout.title}
        title={t.checkout.title}
        subtitle={t.checkout.subtitle}
        breadcrumbs={[
          { label: t.nav.store, href: "/store" },
          { label: t.nav.cart, href: "/cart" },
          { label: t.checkout.title },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 w-full">
        {items.length === 0 ? (
          <div className="text-center py-16">
            <h3 className="font-heading text-xl font-bold mb-4">{t.cart.emptyTitle}</h3>
            <Link
              href="/store"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#3E7D32] text-white text-xs font-semibold"
            >
              <span>{t.cart.continueShopping}</span>
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
              {/* Form Fields Column */}
              <div className="lg:col-span-2 space-y-8">
                {/* Contact Information */}
                <div className="p-6 sm:p-8 rounded-3xl bg-[#FFFDF8] dark:bg-[#181916] border border-[#1A1A1A]/8 dark:border-white/10 shadow-sm space-y-5">
                  <h3 className="font-heading text-lg sm:text-xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE]">
                    1. {t.checkout.contactInfo}
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        {t.checkout.fullName} *
                      </label>
                      <input
                        {...register("fullName")}
                        type="text"
                        placeholder="e.g. Radhakrishnan Pillai"
                        className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-[#1A1A1A]/15 dark:border-white/15 bg-white dark:bg-black/40 focus:outline-none focus:border-[#3E7D32]"
                      />
                      {errors.fullName && (
                        <span className="text-[11px] text-red-500 mt-1 block">
                          {errors.fullName.message}
                        </span>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        {t.checkout.phoneNumber} *
                      </label>
                      <input
                        {...register("phone")}
                        type="tel"
                        placeholder="9072333297"
                        className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-[#1A1A1A]/15 dark:border-white/15 bg-white dark:bg-black/40 focus:outline-none focus:border-[#3E7D32]"
                      />
                      {errors.phone && (
                        <span className="text-[11px] text-red-500 mt-1 block">
                          {errors.phone.message}
                        </span>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      {t.checkout.emailAddress} *
                    </label>
                    <input
                      {...register("email")}
                      type="email"
                      placeholder="devotee@example.com"
                      className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-[#1A1A1A]/15 dark:border-white/15 bg-white dark:bg-black/40 focus:outline-none focus:border-[#3E7D32]"
                    />
                    {errors.email && (
                      <span className="text-[11px] text-red-500 mt-1 block">
                        {errors.email.message}
                      </span>
                    )}
                  </div>
                </div>

                {/* Shipping Address */}
                <div className="p-6 sm:p-8 rounded-3xl bg-[#FFFDF8] dark:bg-[#181916] border border-[#1A1A1A]/8 dark:border-white/10 shadow-sm space-y-5">
                  <h3 className="font-heading text-lg sm:text-xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE]">
                    2. {t.checkout.shippingAddress}
                  </h3>

                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      {t.checkout.addressLine1} *
                    </label>
                    <input
                      {...register("addressLine1")}
                      type="text"
                      placeholder="House Name / Street / Ward"
                      className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-[#1A1A1A]/15 dark:border-white/15 bg-white dark:bg-black/40 focus:outline-none focus:border-[#3E7D32]"
                    />
                    {errors.addressLine1 && (
                      <span className="text-[11px] text-red-500 mt-1 block">
                        {errors.addressLine1.message}
                      </span>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      {t.checkout.addressLine2}
                    </label>
                    <input
                      {...register("addressLine2")}
                      type="text"
                      placeholder="Landmark / Locality"
                      className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-[#1A1A1A]/15 dark:border-white/15 bg-white dark:bg-black/40 focus:outline-none focus:border-[#3E7D32]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        {t.checkout.city} *
                      </label>
                      <input
                        {...register("city")}
                        type="text"
                        placeholder="e.g. South Mynagappally, Kollam"
                        className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-[#1A1A1A]/15 dark:border-white/15 bg-white dark:bg-black/40 focus:outline-none focus:border-[#3E7D32]"
                      />
                      {errors.city && (
                        <span className="text-[11px] text-red-500 mt-1 block">
                          {errors.city.message}
                        </span>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        {t.checkout.district} *
                      </label>
                      <input
                        {...register("district")}
                        type="text"
                        placeholder="e.g. Kollam"
                        className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-[#1A1A1A]/15 dark:border-white/15 bg-white dark:bg-black/40 focus:outline-none focus:border-[#3E7D32]"
                      />
                      {errors.district && (
                        <span className="text-[11px] text-red-500 mt-1 block">
                          {errors.district.message}
                        </span>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        {t.checkout.pincode} *
                      </label>
                      <input
                        {...register("pincode")}
                        type="text"
                        maxLength={6}
                        placeholder="691582"
                        className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-[#1A1A1A]/15 dark:border-white/15 bg-white dark:bg-black/40 focus:outline-none focus:border-[#3E7D32] font-mono"
                      />
                      {errors.pincode && (
                        <span className="text-[11px] text-red-500 mt-1 block">
                          {errors.pincode.message}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Payment Method Selector (Display Only) */}
                <div className="p-6 sm:p-8 rounded-3xl bg-[#FFFDF8] dark:bg-[#181916] border border-[#1A1A1A]/8 dark:border-white/10 shadow-sm space-y-4">
                  <h3 className="font-heading text-lg sm:text-xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE]">
                    3. {t.checkout.paymentMethod}
                  </h3>

                  <div className="space-y-3">
                    <label
                      className={`flex items-center gap-3 p-4 rounded-2xl border cursor-pointer transition-all ${
                        selectedPaymentMethod === "upi"
                          ? "border-[#3E7D32] bg-[#3E7D32]/5"
                          : "border-[#1A1A1A]/10 hover:bg-stone-50"
                      }`}
                    >
                      <input
                        type="radio"
                        value="upi"
                        {...register("paymentMethod")}
                        className="text-[#3E7D32] focus:ring-[#3E7D32]"
                      />
                      <Smartphone className="w-5 h-5 text-[#3E7D32]" />
                      <div className="flex-1">
                        <span className="text-xs sm:text-sm font-bold block">
                          {t.checkout.upiPayment}
                        </span>
                        <span className="text-[11px] text-[#737373]">
                          GPay, PhonePe, Paytm, BHIM UPI
                        </span>
                      </div>
                    </label>

                    <label
                      className={`flex items-center gap-3 p-4 rounded-2xl border cursor-pointer transition-all ${
                        selectedPaymentMethod === "card"
                          ? "border-[#3E7D32] bg-[#3E7D32]/5"
                          : "border-[#1A1A1A]/10 hover:bg-stone-50"
                      }`}
                    >
                      <input
                        type="radio"
                        value="card"
                        {...register("paymentMethod")}
                        className="text-[#3E7D32] focus:ring-[#3E7D32]"
                      />
                      <CreditCard className="w-5 h-5 text-[#3E7D32]" />
                      <div className="flex-1">
                        <span className="text-xs sm:text-sm font-bold block">
                          {t.checkout.cardPayment}
                        </span>
                        <span className="text-[11px] text-[#737373]">
                          Visa, Mastercard, RuPay Cards
                        </span>
                      </div>
                    </label>

                    <label
                      className={`flex items-center gap-3 p-4 rounded-2xl border cursor-pointer transition-all ${
                        selectedPaymentMethod === "netbanking"
                          ? "border-[#3E7D32] bg-[#3E7D32]/5"
                          : "border-[#1A1A1A]/10 hover:bg-stone-50"
                      }`}
                    >
                      <input
                        type="radio"
                        value="netbanking"
                        {...register("paymentMethod")}
                        className="text-[#3E7D32] focus:ring-[#3E7D32]"
                      />
                      <Building className="w-5 h-5 text-[#3E7D32]" />
                      <div className="flex-1">
                        <span className="text-xs sm:text-sm font-bold block">
                          {t.checkout.netBanking}
                        </span>
                        <span className="text-[11px] text-[#737373]">
                          SBI, Canara, Federal, South Indian Bank, HDFC
                        </span>
                      </div>
                    </label>

                    <label
                      className={`flex items-center gap-3 p-4 rounded-2xl border cursor-pointer transition-all ${
                        selectedPaymentMethod === "cod"
                          ? "border-[#3E7D32] bg-[#3E7D32]/5"
                          : "border-[#1A1A1A]/10 hover:bg-stone-50"
                      }`}
                    >
                      <input
                        type="radio"
                        value="cod"
                        {...register("paymentMethod")}
                        className="text-[#3E7D32] focus:ring-[#3E7D32]"
                      />
                      <Truck className="w-5 h-5 text-[#3E7D32]" />
                      <div className="flex-1">
                        <span className="text-xs sm:text-sm font-bold block">
                          {t.checkout.cashOnDelivery}
                        </span>
                        <span className="text-[11px] text-[#737373]">
                          Available across all Kerala pin codes
                        </span>
                      </div>
                    </label>
                  </div>

                  {/* Demo Notice Alert */}
                  <div className="p-3.5 rounded-xl bg-[#F4B400]/15 border border-[#F4B400]/30 text-xs text-[#1A1A1A] dark:text-[#F6F4EE]">
                    {t.checkout.demoNotice}
                  </div>
                </div>
              </div>

              {/* Order Summary Column */}
              <div className="p-6 sm:p-8 rounded-3xl bg-[#FFFDF8] dark:bg-[#181916] border border-[#1A1A1A]/8 dark:border-white/10 shadow-lg space-y-6 sticky top-28">
                <h3 className="font-heading text-xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE] pb-3 border-b border-[#1A1A1A]/8 dark:border-white/10">
                  {t.cart.orderSummary} ({items.length})
                </h3>

                <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                  {items.map((item) => (
                    <div
                      key={`${item.productId}-${item.selectedVariant || "default"}`}
                      className="flex items-center justify-between text-xs"
                    >
                      <div className="flex items-center gap-2 truncate max-w-[180px]">
                        <span className="font-semibold text-stone-500">{item.quantity}x</span>
                        <span className="truncate text-[#1A1A1A] dark:text-[#F6F4EE]">
                          {getLocalized(item.name)}
                        </span>
                      </div>
                      <span className="font-bold text-[#1F4D2B] dark:text-[#F4B400]">
                        ₹{item.price * item.quantity}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-[#1A1A1A]/8 dark:border-white/10 space-y-2 text-xs sm:text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#525252] dark:text-[#B3B0A6]">{t.cart.subtotal}</span>
                    <span className="font-semibold">₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#525252] dark:text-[#B3B0A6]">
                      {t.cart.estimatedShipping}
                    </span>
                    <span className="font-semibold">
                      {shipping === 0 ? t.cart.free : `₹${shipping}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-heading font-bold pt-3 border-t border-[#1A1A1A]/8 text-[#1F4D2B] dark:text-[#F4B400]">
                    <span>{t.cart.total}</span>
                    <span>₹{total}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-2xl text-sm font-bold bg-[#3E7D32] hover:bg-[#1F4D2B] text-white shadow-xl transition-colors"
                >
                  <Lock className="w-4 h-4" />
                  <span>
                    {isSubmitting ? t.common.submitting : t.checkout.placeOrder}
                  </span>
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
