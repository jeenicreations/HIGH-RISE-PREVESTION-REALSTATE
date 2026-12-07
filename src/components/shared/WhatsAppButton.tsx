"use client";

import { MessageCircle } from "lucide-react";
import { PROJECT_1_CONTACT_CONFIG } from "@/data/project1";

export function WhatsAppButton() {
  const cleanNumber = PROJECT_1_CONTACT_CONFIG.whatsappNumber.replace(/\D/g, "");
  const hasOfficialNumber = cleanNumber.length >= 10;

  if (hasOfficialNumber) {
    const message = encodeURIComponent(
      "Hello, I would like to enquire about High Rise Presentation (Island Flats near IDL Lake, Kukatpally, Hyderabad)."
    );
    return (
      <a
        href={`https://wa.me/${cleanNumber}?text=${message}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enquire on WhatsApp"
        className="fixed bottom-5 right-5 z-30 flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-700 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-white shadow-xl transition hover:scale-105 hover:bg-emerald-600 sm:bottom-7 sm:right-7"
      >
        <MessageCircle className="h-4 w-4" />
        <span className="hidden sm:inline">WhatsApp Enquiry</span>
      </a>
    );
  }

  return (
    <a
      href="#contact"
      aria-label="Consult Mekala Vamsi on WhatsApp or Site Visit"
      className="fixed bottom-5 right-5 z-30 flex items-center gap-2 rounded-full border border-bronze-400/50 bg-obsidian-950/95 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-bronze-300 shadow-2xl backdrop-blur-md transition hover:scale-105 hover:bg-obsidian-900 sm:bottom-7 sm:right-7"
    >
      <MessageCircle className="h-4 w-4 text-emerald-400" />
      <span className="hidden sm:inline">Connect · Mekala Vamsi</span>
    </a>
  );
}
