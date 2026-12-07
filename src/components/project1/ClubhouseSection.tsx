"use client";

import { useState } from "react";
import {
  Dumbbell,
  Gamepad2,
  PartyPopper,
  ShoppingCart,
  BedDouble,
  Waves,
  Sparkles,
  Users,
  Trophy,
  Maximize2,
} from "lucide-react";
import { PROJECT_1_CLUBHOUSE } from "@/data/project1";
import { Reveal, SectionHeading } from "@/components/shared/MotionPrimitives";
import { LightboxViewer } from "@/components/shared/LightboxViewer";

const ICON_MAP: Record<string, typeof Users> = {
  banquet: Users,
  gym: Dumbbell,
  games: Gamepad2,
  party: PartyPopper,
  badminton: Trophy,
  grocery: ShoppingCart,
  guest: BedDouble,
  pool: Waves,
};

export function ClubhouseSection() {
  const [slideOpen, setSlideOpen] = useState(false);

  return (
    <section
      id="clubhouse"
      className="scroll-mt-20 bg-obsidian-950 py-20 text-travertine-50 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            kicker={PROJECT_1_CLUBHOUSE.kicker}
            heading={PROJECT_1_CLUBHOUSE.heading}
            theme="dark"
          />

          <button
            type="button"
            onClick={() => setSlideOpen(true)}
            className="inline-flex items-center gap-2 rounded-full border border-bronze-400/45 bg-obsidian-900 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-bronze-300 transition hover:bg-bronze-400 hover:text-obsidian-950"
          >
            <Maximize2 className="h-3.5 w-3.5" />
            <span>View Original Page 37 Slide</span>
          </button>
        </div>

        {/* Hairline Architectural Directory instead of boxed slide cards */}
        <div className="mt-14 grid border-y border-travertine-100/15 sm:grid-cols-2 lg:grid-cols-4">
          {PROJECT_1_CLUBHOUSE.featuredAmenities.map((amenity, idx) => {
            const Icon = ICON_MAP[amenity.icon] ?? Sparkles;
            const isHighlighted = Boolean(amenity.highlight);
            return (
              <Reveal key={amenity.title} delay={idx * 0.04}>
                <div
                  className={`flex h-full flex-col justify-between border-b border-travertine-100/10 p-6 sm:border-r lg:[&:nth-child(4n)]:border-r-0 lg:[&:nth-child(n+5)]:border-b-0 ${
                    isHighlighted
                      ? "bg-bronze-400/15"
                      : "hover:bg-obsidian-900/70"
                  } transition`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-full border ${
                        isHighlighted
                          ? "border-bronze-300 bg-bronze-400 text-obsidian-950"
                          : "border-bronze-400/35 bg-obsidian-900 text-bronze-300"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-travertine-200/45">
                      0{idx + 1}
                    </span>
                  </div>

                  <div className="mt-7">
                    <h3
                      className={`font-serif text-2xl font-medium ${
                        isHighlighted ? "text-bronze-300" : "text-travertine-50"
                      }`}
                    >
                      {amenity.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-travertine-200/75">
                      {amenity.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Additional Amenities Bar */}
        <Reveal delay={0.15}>
          <div className="mt-10 flex flex-col justify-between gap-4 border-b border-travertine-100/15 pb-8 lg:flex-row lg:items-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-bronze-300">
              Also Inside the G+8 Clubhouse
            </p>
            <div className="flex flex-wrap gap-2.5">
              {PROJECT_1_CLUBHOUSE.additionalAmenities.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-travertine-100/20 bg-obsidian-900 px-4 py-1.5 text-xs font-medium text-travertine-100"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
          <p className="mt-4 text-xs text-travertine-200/55">
            {PROJECT_1_CLUBHOUSE.footnote}
          </p>
        </Reveal>
      </div>

      <LightboxViewer
        isOpen={slideOpen}
        onClose={() => setSlideOpen(false)}
        initialIndex={0}
        items={[
          {
            id: "clubhouse-p37",
            title: "Clubhouse — Nine floors of amenities, with a rooftop infinity pool",
            subtitle: PROJECT_1_CLUBHOUSE.kicker,
            badge: "PDF Page 37",
            image: PROJECT_1_CLUBHOUSE.fullPageImage,
            alt: "Original PDF Page 37 Clubhouse amenities slide",
            footnote: PROJECT_1_CLUBHOUSE.footnote,
          },
        ]}
      />
    </section>
  );
}
