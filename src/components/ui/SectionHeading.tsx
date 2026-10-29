"use client";

import React from "react";
import Image from "next/image";

interface SectionHeadingProps {
  preTitle?: string;
  title: string;
  subtitle?: string;
  alignment?: "center" | "left";
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  preTitle,
  title,
  subtitle,
  alignment = "center",
  className = "",
}) => {
  const isCenter = alignment === "center";

  return (
    <div
      className={`relative mb-12 sm:mb-16 ${
        isCenter ? "text-center mx-auto max-w-3xl" : "text-left max-w-2xl"
      } ${className}`}
    >
      {preTitle && (
        <div
          className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider uppercase mb-3 bg-[#3E7D32]/10 text-[#1F4D2B] dark:bg-[#F4B400]/15 dark:text-[#F4B400]`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#F4B400] animate-pulse" />
          <span>{preTitle}</span>
        </div>
      )}

      <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-[#1A1A1A] dark:text-[#F6F4EE] leading-tight">
        {title}
      </h2>

      {/* Subtle Lotus Mandala flourish separator */}
      <div
        className={`flex items-center gap-3 my-4 ${
          isCenter ? "justify-center" : "justify-start"
        }`}
      >
        <span className="h-[1px] w-12 sm:w-16 bg-gradient-to-r from-transparent via-[#F4B400] to-transparent opacity-75" />
        <div className="relative w-4 h-4 opacity-80">
          <Image
            src="/assets/logo.svg"
            alt="flourish"
            fill
            className="object-contain"
          />
        </div>
        <span className="h-[1px] w-12 sm:w-16 bg-gradient-to-r from-transparent via-[#F4B400] to-transparent opacity-75" />
      </div>

      {subtitle && (
        <p className="text-base sm:text-lg text-[#525252] dark:text-[#B3B0A6] font-normal leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};
