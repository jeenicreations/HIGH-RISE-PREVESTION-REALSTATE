"use client";

import { useState } from "react";
import {
  MapPin,
  Waves,
  GraduationCap,
  Cross,
  Building2,
  ShoppingBag,
  Route,
  Maximize2,
} from "lucide-react";
import { PROJECT_1_LOCATION } from "@/data/project1";
import { Reveal, SectionHeading } from "@/components/shared/MotionPrimitives";
import { LightboxViewer } from "@/components/shared/LightboxViewer";

const ICON_MAP: Record<string, typeof MapPin> = {
  roads: Route,
  lake: Waves,
  schools: GraduationCap,
  hospitals: Cross,
  "it-hubs": Building2,
  malls: ShoppingBag,
};

export function LocationSection() {
  const [mapOpen, setMapOpen] = useState(false);
  const [activeCat, setActiveCat] = useState<string>("all");

  const visibleCategories =
    activeCat === "all"
      ? PROJECT_1_LOCATION.categories
      : PROJECT_1_LOCATION.categories.filter((c) => c.id === activeCat);

  return (
    <section
      id="location"
      className="scroll-mt-20 bg-travertine-100 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            kicker={PROJECT_1_LOCATION.kicker}
            heading={PROJECT_1_LOCATION.heading}
          />

          {/* Interactive Category Filter Bar */}
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setActiveCat("all")}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                activeCat === "all"
                  ? "bg-obsidian-950 text-bronze-300"
                  : "border border-obsidian-900/15 bg-white text-obsidian-900 hover:border-bronze-500"
              }`}
            >
              All Landmarks
            </button>
            {PROJECT_1_LOCATION.categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCat(cat.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  activeCat === cat.id
                    ? "bg-obsidian-950 text-bronze-300"
                    : "border border-obsidian-900/15 bg-white text-obsidian-900 hover:border-bronze-500"
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-12">
          {/* Original Aerial Map (PDF Page 2) */}
          <div className="lg:col-span-6">
            <Reveal>
              <div className="group overflow-hidden rounded-2xl border border-obsidian-900/15 bg-white p-3 shadow-xl">
                <button
                  type="button"
                  onClick={() => setMapOpen(true)}
                  aria-label="Enlarge original location map"
                  className="relative block w-full overflow-hidden rounded-xl focus:outline-none"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={PROJECT_1_LOCATION.mapImage}
                    alt="Aerial location map showing Kukatpally project site near IDL Lake, Metro stations, Green Hills Road, and highways"
                    className="w-full object-cover transition duration-500 group-hover:scale-[1.015]"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-obsidian-950/90 px-4 py-2 text-xs font-medium text-travertine-50 shadow-lg backdrop-blur-sm transition group-hover:bg-bronze-400 group-hover:text-obsidian-950">
                    <Maximize2 className="h-3.5 w-3.5" />
                    <span>Inspect Map</span>
                  </span>
                </button>
              </div>
              <p className="mt-4 text-xs text-obsidian-800/65">
                {PROJECT_1_LOCATION.footnote}
              </p>
            </Reveal>
          </div>

          {/* Editorial Distance Ledger */}
          <div className="lg:col-span-6">
            <div className="divide-y divide-obsidian-900/15 border-y border-obsidian-900/15 bg-white/80 px-6 backdrop-blur-sm">
              {visibleCategories.map((cat) => {
                const Icon = ICON_MAP[cat.id] ?? MapPin;
                return (
                  <div key={cat.id} className="py-5">
                    <div className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4 text-bronze-600" />
                      <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-obsidian-950">
                        {cat.title}
                      </h3>
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-x-5 gap-y-1.5 text-sm leading-relaxed text-obsidian-800/85">
                      {cat.items.map((item) => (
                        <span key={item} className="inline-flex items-center gap-2">
                          <span className="h-1 w-1 rounded-full bg-bronze-500" />
                          <span>{item}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <LightboxViewer
        isOpen={mapOpen}
        onClose={() => setMapOpen(false)}
        initialIndex={0}
        items={[
          {
            id: "location-map",
            title: "Location Map — In the heart of Kukatpally, near IDL Lake",
            subtitle:
              "IDL Lake, Green Hills Road, Kukatpally Highway, Metro stations & surrounding landmarks",
            badge: "PDF Page 02",
            image: PROJECT_1_LOCATION.mapImage,
            alt: "Original aerial location map from PDF Page 2",
            fullSlideImage: PROJECT_1_LOCATION.fullPageImage,
            footnote: PROJECT_1_LOCATION.footnote,
          },
        ]}
      />
    </section>
  );
}
