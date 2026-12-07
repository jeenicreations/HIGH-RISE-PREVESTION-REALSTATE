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
        title="Enquire on WhatsApp"
        className="fixed bottom-4 right-4 z-30 flex h-12 w-12 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-700 text-white shadow-xl transition hover:scale-105 hover:bg-emerald-600 sm:bottom-6 sm:right-6"
      >
        <MessageCircle className="h-5 w-5" />
      </a>
    );
  }

  return (
    <a
      href="#contact"
      aria-label="Connect with Mekala Vamsi"
      title="Connect with Mekala Vamsi"
      className="fixed bottom-4 right-4 z-30 flex h-12 w-12 items-center justify-center rounded-full border border-bronze-400/60 bg-obsidian-950/95 text-emerald-400 shadow-2xl backdrop-blur-md transition hover:scale-105 hover:border-bronze-300 hover:bg-obsidian-900 sm:bottom-6 sm:right-6"
    >
      <MessageCircle className="h-5 w-5" />
    </a>
  );
}
