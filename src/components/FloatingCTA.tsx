"use client";

import React from "react";
import { MessageSquare, Phone, Calendar } from "lucide-react";
import { gymConfig } from "@/config/gymConfig";

export default function FloatingCTA() {
  const { whatsappNumber, whatsappWelcomeMessage, phone } = gymConfig.branding;

  // Prefilled message for WhatsApp URL encoding
  const encodedMessage = encodeURIComponent(whatsappWelcomeMessage);
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
  const phoneUrl = `tel:${phone.replace(/\s+/g, "")}`;

  return (
    <>
      {/* Floating WhatsApp Button (Positioned higher on mobile to clear the floating bar) */}
      <div className="fixed bottom-24 lg:bottom-8 right-6 z-40">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-105"
          aria-label="Chat on WhatsApp"
        >
          {/* Custom SVG WhatsApp Logo styled beautifully */}
          <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white">
            <path d="M12.012 2c-5.506 0-9.988 4.482-9.988 9.988 0 1.761.46 3.473 1.334 4.985l-1.358 4.98 5.096-1.336c1.458.795 3.1 1.216 4.916 1.216 5.507 0 9.989-4.482 9.989-9.988 0-5.507-4.482-9.989-9.989-9.989zm5.305 14.15c-.244.69-1.22 1.34-1.694 1.41-.458.07-1.03.13-2.946-.62-2.45-.96-4.04-3.46-4.16-3.62-.125-.16-1.025-1.36-1.025-2.6 0-1.235.65-1.84.88-2.085.244-.245.54-.31.72-.31.18 0 .36 0 .51.01.16 0 .37-.06.58.45.215.53.74 1.8.8 1.93.065.12.11.27.02.45-.09.18-.135.29-.27.45-.135.16-.29.36-.41.48-.135.13-.28.27-.12.54.16.27.715 1.18 1.53 1.91.685.61 1.26.8 1.53.94.27.135.425.12.585-.06.16-.18.685-.8.88-1.08.19-.28.39-.23.65-.13.26.1.1.66 1.33 1.28c.36.18.59.27.68.41.09.15.09.85-.155 1.54z" />
          </svg>
        </a>
      </div>

      {/* Floating Mobile CTA Pill (Lifts above bottom safe-areas, grid-aligned, and text-wrap proof) */}
      <div className="lg:hidden fixed bottom-6 left-4 right-4 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 sm:w-full sm:max-w-md z-45 bg-zinc-950/90 border border-zinc-900/60 backdrop-blur-lg p-3 grid grid-cols-2 gap-3 rounded-2xl shadow-2xl shadow-black/80">
        <a
          href={phoneUrl}
          className="w-full border border-zinc-850 hover:border-white bg-zinc-900/60 text-white font-bold text-center uppercase tracking-wider text-[10px] sm:text-xs py-3 px-2 rounded-xl flex items-center justify-center gap-1.5 transition-all duration-300 whitespace-nowrap"
        >
          <Phone size={12} />
          <span>Call Now</span>
        </a>
        <a
          href="#contact"
          className="w-full bg-primary hover:bg-red-700 text-white font-bold text-center uppercase tracking-wider text-[10px] sm:text-xs py-3 px-2 rounded-xl flex items-center justify-center gap-1.5 transition-all duration-300 shadow-lg shadow-red-650/10 whitespace-nowrap"
        >
          <Calendar size={12} />
          <span>Book Trial</span>
        </a>
      </div>
    </>
  );
}
