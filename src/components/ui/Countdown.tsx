"use client";

import React, { useEffect, useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";

interface CountdownProps {
  targetDate?: string; // ISO date string. Defaults to 2026-11-19T05:00:00+05:30
  compact?: boolean;
}

export const Countdown: React.FC<CountdownProps> = ({
  targetDate = "2026-11-19T05:00:00+05:30",
  compact = false,
}) => {
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isCompleted: false,
  });

  useEffect(() => {
    setMounted(true);
    const target = new Date(targetDate).getTime();

    const calculateTime = () => {
      const now = new Date().getTime();
      const difference = target - now;

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isCompleted: true });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds, isCompleted: false });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  const items = [
    { label: t.countdown.days, value: timeLeft.days },
    { label: t.countdown.hours, value: timeLeft.hours },
    { label: t.countdown.minutes, value: timeLeft.minutes },
    { label: t.countdown.seconds, value: timeLeft.seconds },
  ];

  if (compact) {
    return (
      <div className="flex items-center gap-3">
        {items.map((item, index) => (
          <div key={index} className="flex flex-col items-center">
            <span className="font-heading text-xl sm:text-2xl font-bold text-[#1F4D2B] dark:text-[#F4B400]">
              {mounted ? String(item.value).padStart(2, "0") : "--"}
            </span>
            <span className="text-[10px] uppercase tracking-wider text-[#525252] dark:text-[#B3B0A6]">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-2xl p-6 sm:p-10 border border-[#F4B400]/30 bg-gradient-to-br from-[#FFFDF8] via-[#F4EEDA] to-[#FFFDF8] dark:from-[#181916] dark:via-[#22231F] dark:to-[#181916] shadow-xl">
      <div className="relative z-10 text-center max-w-2xl mx-auto">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#F4B400]/20 text-[#D99A00] dark:text-[#F4B400] mb-3">
          19 – 23 November 2026
        </span>
        <h3 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-[#1A1A1A] dark:text-[#F6F4EE] mb-2">
          {t.countdown.heading}
        </h3>
        <p className="text-sm sm:text-base text-[#333333] dark:text-[#DDD9CE] mb-8 font-normal leading-relaxed">
          {t.countdown.venue}
        </p>

        {/* Counter Units */}
        <div className="grid grid-cols-4 gap-2 sm:gap-4 max-w-lg mx-auto">
          {items.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center p-3 sm:p-5 rounded-2xl bg-white/90 dark:bg-black/50 border border-amber-500/20 shadow-sm"
            >
              <span className="font-heading text-2xl sm:text-4xl md:text-5xl font-bold text-[#1F4D2B] dark:text-[#F4B400] leading-none">
                {mounted ? String(item.value).padStart(2, "0") : "--"}
              </span>
              <span className="text-[10px] sm:text-xs font-semibold text-[#444] dark:text-[#DDD9CE] uppercase tracking-wider mt-1.5">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
