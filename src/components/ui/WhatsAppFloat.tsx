"use client";

import React from "react";
import { FaWhatsapp } from "react-icons/fa";

export function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/918700727010"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[9999] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_30px_rgb(37,211,102,0.4)] transition-all duration-300 hover:scale-110 hover:shadow-[0_8px_40px_rgb(37,211,102,0.6)] active:scale-95 group sm:h-16 sm:w-16"
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp className="h-8 w-8 sm:h-10 sm:w-10 transition-transform group-hover:rotate-[10deg]" />
      
      {/* Tooltip or Label - optional but adds premium feel */}
      <span className="absolute right-full mr-4 hidden whitespace-nowrap rounded-lg bg-slate-900 px-3 py-1.5 text-sm font-bold text-white shadow-xl opacity-0 transition-all group-hover:opacity-100 lg:block pointer-events-none">
        Chat with us!
        <div className="absolute top-1/2 -right-1 -translate-y-1/2 border-8 border-transparent border-l-slate-900" />
      </span>
    </a>
  );
}
