"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Compass, Maximize2, Layers } from "lucide-react";
import { PROJECT_1_CONTACT_CONFIG, PROJECT_1_HERO } from "@/data/project1";
import { LightboxViewer } from "@/components/shared/LightboxViewer";

export function HeroSection() {
  const [viewerOpen, setViewerOpen] = useState(false);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-obsidian-950 pt-24 text-travertine-50"
    >
      {/* Subtle architectural texture gradient */}
      <div className="pointer-events-none absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={PROJECT_1_HERO.heroImage}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover opacity-15 blur-[3px] scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-obsidian-950 via-obsidian-950/95 to-forest-950/85" />
      </div>

      {/* Main Asymmetric Editorial Canvas */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 items-center gap-12 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-16">
        {/* Left Editorial Typography */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <div className="inline-flex items-center gap-2.5 border-b border-bronze-400/40 pb-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-bronze-300">
            <Compass className="h-3.5 w-3.5 text-bronze-400" />
            <span>{PROJECT_1_HERO.eyebrow}</span>
          </div>

          <h1 className="mt-6 font-serif text-5xl font-medium leading-[0.98] tracking-tight text-travertine-50 sm:text-6xl lg:text-[4.5rem]">
            {PROJECT_1_HERO.title}
          </h1>

          <p className="mt-6 max-w-xl font-serif text-xl font-normal italic leading-snug text-travertine-200 sm:text-2xl">
            {PROJECT_1_HERO.subtitle}
          </p>

          <p className="mt-6 text-sm font-medium tracking-wider text-bronze-300 sm:text-base">
            {PROJECT_1_HERO.configuration}
          </p>

          {/* CTAs + Mekala Vamsi Advisor Badge */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#overview"
              className="group inline-flex items-center gap-2.5 rounded-full bg-bronze-400 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-obsidian-950 shadow-xl transition hover:bg-bronze-300"
            >
              <span>Explore Project</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#floor-plans"
              className="inline-flex items-center gap-2.5 rounded-full border border-travertine-100/25 bg-obsidian-900/60 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-travertine-50 backdrop-blur-sm transition hover:border-bronze-400 hover:text-bronze-300"
            >
              <Layers className="h-4 w-4 text-bronze-400" />
              <span>View Floor Plans</span>
            </a>
          </div>

          {/* Stylish Advisor Pill linking to Contact */}
          <div className="mt-10 flex flex-wrap items-center gap-4 pb-2">
            <a
              href="#contact"
              className="group inline-flex items-center gap-3.5 rounded-full border border-bronze-400/30 bg-obsidian-900/75 py-1.5 pl-1.5 pr-5 backdrop-blur-md transition hover:border-bronze-400/70"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={PROJECT_1_CONTACT_CONFIG.advisorPhoto}
                alt={PROJECT_1_CONTACT_CONFIG.contactName}
                className="h-10 w-10 rounded-full border border-bronze-400/60 object-cover object-top"
              />
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-travertine-200/65">
                  Presented By
                </p>
                <p className="text-xs font-semibold tracking-[0.14em] text-bronze-300 group-hover:text-travertine-50">
                  {PROJECT_1_CONTACT_CONFIG.contactName}
                </p>
              </div>
            </a>
            <span className="text-[11px] text-travertine-200/55">
              {PROJECT_1_HERO.footnote}
            </span>
          </div>
        </motion.div>

        {/* Right Architectural Window + Portrait Inset */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-6"
        >
          <div className="group relative overflow-hidden rounded-t-[2.5rem] rounded-b-xl border border-bronze-400/30 bg-obsidian-900 p-2 shadow-2xl">
            <button
              type="button"
              onClick={() => setViewerOpen(true)}
              aria-label="Enlarge original PDF Page 1 architectural hero visual"
              className="relative block w-full overflow-hidden rounded-t-[2rem] rounded-b-lg text-left focus:outline-none"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={PROJECT_1_HERO.heroImage}
                alt="High Rise Presentation — Original Architectural Hero Visual from PDF Page 1"
                className="aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-bronze-300">
                    Original PDF Page 01 Visual
                  </span>
                  <p className="text-xs text-travertine-100/90">
                    Poolside Deck & High-Rise Architectural Render
                  </p>
                </div>
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-travertine-100/30 bg-obsidian-950/80 text-travertine-50 backdrop-blur-sm transition group-hover:border-bronze-400 group-hover:text-bronze-300">
                  <Maximize2 className="h-4 w-4" />
                </span>
              </div>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Bottom Architectural Key Strip (web-native hairline band instead of PDF pills) */}
      <div className="relative z-10 border-t border-travertine-100/15 bg-obsidian-900/70 backdrop-blur-md">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-travertine-100/10 px-4 pr-16 sm:px-6 sm:pr-20 md:grid-cols-4 lg:px-8 lg:pr-20">
          {PROJECT_1_HERO.highlights.map((item, idx) => (
            <div key={item} className="px-4 py-4 sm:px-6">
              <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-bronze-400">
                0{idx + 1} · Signature
              </span>
              <span className="mt-1 block text-xs font-medium tracking-wide text-travertine-100 sm:text-sm">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>

      <LightboxViewer
        isOpen={viewerOpen}
        onClose={() => setViewerOpen(false)}
        initialIndex={0}
        items={[
          {
            id: "hero-page-01",
            title: "High Rise Presentation — Architectural Hero (PDF Page 1)",
            subtitle: PROJECT_1_HERO.eyebrow,
            badge: "Page 01",
            image: PROJECT_1_HERO.heroImage,
            alt: "High Rise Presentation — Original Architectural Hero Visual from PDF Page 1",
            footnote: PROJECT_1_HERO.footnote,
          },
        ]}
      />
    </section>
  );
}
