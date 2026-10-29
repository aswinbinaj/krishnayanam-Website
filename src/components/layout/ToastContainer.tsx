"use client";

import React from "react";
import { useToastStore } from "@/store/toastStore";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useToastStore();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="fixed bottom-6 left-6 z-50 flex flex-col gap-2.5 max-w-sm pointer-events-none"
    >
      {toasts.map((toast) => {
        const isSuccess = toast.type === "success" || !toast.type;
        const isError = toast.type === "error";

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-2xl shadow-xl backdrop-blur-md border text-xs sm:text-sm font-medium animate-in slide-in-from-bottom duration-300 ${
              isSuccess
                ? "bg-[#1F4D2B]/95 text-white border-[#3E7D32]"
                : isError
                ? "bg-red-800/95 text-white border-red-600"
                : "bg-stone-900/95 text-white border-stone-700"
            }`}
          >
            {isSuccess && <CheckCircle2 className="w-4 h-4 text-[#F4B400] shrink-0" />}
            {isError && <AlertCircle className="w-4 h-4 text-red-300 shrink-0" />}
            {!isSuccess && !isError && <Info className="w-4 h-4 text-sky-400 shrink-0" />}

            <span className="flex-1 leading-snug">{toast.message}</span>

            <button
              onClick={() => removeToast(toast.id)}
              aria-label="Dismiss toast"
              className="p-1 hover:opacity-75 transition-opacity"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
