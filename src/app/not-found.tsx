"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Home, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-24">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="relative w-24 h-24 mx-auto opacity-75 animate-spin-slow">
          <Image
            src="/assets/logo.svg"
            alt="Krishnayanam Lotus Mandala"
            fill
            className="object-contain"
          />
        </div>

        <div className="space-y-2">
          <span className="font-mono text-sm font-bold text-[#F4B400] uppercase tracking-wider">
            404 • പേജ് കണ്ടെത്താനായില്ല / Page Not Found
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE]">
            ശാന്തിയുടെ പുണ്യവഴിയിലേക്ക് മടങ്ങാം
          </h1>
          <p className="text-sm text-[#525252] dark:text-[#B3B0A6]">
            The sacred path you are looking for does not exist or has been moved. Return to our home shrine to continue your journey.
          </p>
        </div>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl text-xs sm:text-sm font-semibold bg-[#3E7D32] hover:bg-[#1F4D2B] text-white shadow-md transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>പ്രധാന പേജിലേക്ക് / Home</span>
          </Link>

          <Link
            href="/panchamahayagam"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold border border-[#1A1A1A]/15 dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
          >
            <Compass className="w-4 h-4" />
            <span>പഞ്ചമഹായജ്ഞം 2026</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
