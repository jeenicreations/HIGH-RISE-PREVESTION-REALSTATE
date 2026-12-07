"use client";

import { useState } from "react";
import { Check, Maximize2, Minus } from "lucide-react";
import { PROJECT_1_USPS } from "@/data/project1";
import { Reveal, SectionHeading } from "@/components/shared/MotionPrimitives";
import { LightboxViewer, type LightboxItem } from "@/components/shared/LightboxViewer";

export function UspSection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const uspGalleryItems: LightboxItem[] = [
    {
      id: "usp1",
      title: PROJECT_1_USPS.usp1.heading,
      subtitle: PROJECT_1_USPS.usp1.imageCaption,
      badge: "PDF Page 07",
      image: PROJECT_1_USPS.usp1.image,
      alt: "Entrance lobby 6'6\" x 13'0\" artist's impression",
      fullSlideImage: "/projects/project-1/pages/page-07.webp",
      footnote: PROJECT_1_USPS.usp1.footnote,
    },
    {
      id: "usp2",
      title: PROJECT_1_USPS.usp2And3.floorHeight.title,
      subtitle: PROJECT_1_USPS.usp2And3.floorHeight.body,
      badge: "PDF Page 08",
      image: PROJECT_1_USPS.usp2And3.floorHeight.image,
      alt: "3.15 m floor height comparison diagram",
      fullSlideImage: "/projects/project-1/pages/page-08.webp",
      footnote: PROJECT_1_USPS.usp2And3.footnote,
    },
    {
      id: "usp3",
      title: PROJECT_1_USPS.usp2And3.raisedGround.title,
      subtitle: PROJECT_1_USPS.usp2And3.raisedGround.body,
      badge: "PDF Page 08",
      image: PROJECT_1_USPS.usp2And3.raisedGround.image,
      alt: "Raised ground floor elevation comparison diagram",
      fullSlideImage: "/projects/project-1/pages/page-08.webp",
      footnote: PROJECT_1_USPS.usp2And3.footnote,
    },
    {
      id: "usp4",
      title: PROJECT_1_USPS.usp4.heading,
      subtitle: "6.00 m Stilt Height · Vehicle-free podium with 1 lakh+ sft of amenities",
      badge: "PDF Page 09",
      image: PROJECT_1_USPS.usp4.image,
      alt: "Vehicle-free 6 m stilt amenities render",
      fullSlideImage: "/projects/project-1/pages/page-09.webp",
      footnote: PROJECT_1_USPS.usp4.footnote,
    },
    {
      id: "usp7",
      title: PROJECT_1_USPS.usp7.heading,
      subtitle: PROJECT_1_USPS.usp7.body,
      badge: "PDF Page 12",
      image: PROJECT_1_USPS.usp7.image,
      alt: "Vastu compliant compass diagram",
      fullSlideImage: "/projects/project-1/pages/page-12.webp",
      footnote: PROJECT_1_USPS.usp7.footnote,
    },
    {
      id: "comp",
      title: PROJECT_1_USPS.competition.heading,
      subtitle: "6.00 m Stilt Height and 3.15 m First Floor Elevation",
      badge: "PDF Page 13",
      image: PROJECT_1_USPS.competition.image,
      alt: "Elevation render showing 6.00 m stilt height and 3.15 m floor height",
      fullSlideImage: "/projects/project-1/pages/page-13.webp",
      footnote: PROJECT_1_USPS.competition.footnote,
    },
  ];

  return (
    <section id="usps" className="scroll-mt-20">
      {/* USP 1: Island Flats — Asymmetric Editorial Showcase (PDF Page 7) */}
      <div className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker={PROJECT_1_USPS.usp1.kicker}
            heading={PROJECT_1_USPS.usp1.heading}
          />

          <div className="mt-12 grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Reveal>
                <div className="group overflow-hidden rounded-2xl border border-obsidian-900/10 bg-travertine-50 p-3 shadow-xl">
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(0)}
                    className="relative block w-full overflow-hidden rounded-xl focus:outline-none"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={PROJECT_1_USPS.usp1.image}
                      alt="Entrance lobby 6'6 x 13'0 artist's impression"
                      className="w-full object-cover transition duration-500 group-hover:scale-[1.015]"
                    />
                    <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-obsidian-950/85 text-travertine-50 backdrop-blur-sm transition group-hover:bg-bronze-400 group-hover:text-obsidian-950">
                      <Maximize2 className="h-4 w-4" />
                    </span>
                  </button>
                </div>
                <p className="mt-3 text-xs text-obsidian-800/65">
                  {PROJECT_1_USPS.usp1.imageCaption} · {PROJECT_1_USPS.usp1.footnote}
                </p>
              </Reveal>
            </div>

            <div className="divide-y divide-travertine-200 border-y border-travertine-200 lg:col-span-6">
              {PROJECT_1_USPS.usp1.cards.map((card, idx) => (
                <Reveal key={card.title} delay={idx * 0.08}>
                  <div className="py-6">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze-600">
                      0{idx + 1} · Private Lobby Advantage
                    </span>
                    <h3 className="mt-1.5 font-serif text-2xl font-medium text-obsidian-950 sm:text-3xl">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-obsidian-800/80 sm:text-base">
                      {card.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* USP 2 & 3: Floor Height & Raised Ground Floor (PDF Page 8) */}
      <div className="bg-travertine-100 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker={PROJECT_1_USPS.usp2And3.kicker}
            heading={PROJECT_1_USPS.usp2And3.heading}
          />

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            <Reveal>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-obsidian-900/10 bg-white p-7 shadow-sm">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze-600">
                    USP 2 · 3.15 m Floor Height
                  </span>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-obsidian-950 sm:text-3xl">
                    {PROJECT_1_USPS.usp2And3.floorHeight.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-obsidian-800/80 sm:text-base">
                    {PROJECT_1_USPS.usp2And3.floorHeight.body}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(1)}
                  className="group relative mt-6 overflow-hidden rounded-xl border border-travertine-200 bg-travertine-50 focus:outline-none"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={PROJECT_1_USPS.usp2And3.floorHeight.image}
                    alt="Comparison of 3.15 m vs 3.0 m floor height"
                    className="w-full object-contain transition duration-300 group-hover:scale-[1.01]"
                  />
                </button>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="flex h-full flex-col justify-between rounded-2xl bg-obsidian-900 p-7 text-travertine-50 shadow-xl">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze-300">
                    USP 3 · Raised Ground Floor
                  </span>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-bronze-300 sm:text-3xl">
                    {PROJECT_1_USPS.usp2And3.raisedGround.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-travertine-200/80 sm:text-base">
                    {PROJECT_1_USPS.usp2And3.raisedGround.body}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(2)}
                  className="group relative mt-6 overflow-hidden rounded-xl border border-travertine-100/15 bg-obsidian-950 focus:outline-none"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={PROJECT_1_USPS.usp2And3.raisedGround.image}
                    alt="Raised ground floor diagram comparing Ours vs Others"
                    className="w-full object-contain transition duration-300 group-hover:scale-[1.01]"
                  />
                </button>
              </div>
            </Reveal>
          </div>
          <p className="mt-5 text-xs text-obsidian-800/60">
            {PROJECT_1_USPS.usp2And3.footnote}
          </p>
        </div>
      </div>

      {/* USP 4: Vehicle-Free Stilt (PDF Page 9) — Obsidian Architectural Panorama */}
      <div className="bg-obsidian-950 py-20 text-travertine-50 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker={PROJECT_1_USPS.usp4.kicker}
            heading={PROJECT_1_USPS.usp4.heading}
            theme="dark"
          />

          <Reveal delay={0.08}>
            <div className="group relative mt-10 overflow-hidden rounded-2xl border border-bronze-400/25 bg-obsidian-900 shadow-2xl">
              <button
                type="button"
                onClick={() => setLightboxIndex(3)}
                className="relative block w-full focus:outline-none"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={PROJECT_1_USPS.usp4.image}
                  alt="6.00 m Stilt Height vehicle-free amenity podium render"
                  className="w-full object-cover transition duration-500 group-hover:scale-[1.01]"
                />
                <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-obsidian-950/90 px-4 py-2 text-xs font-medium text-travertine-50 backdrop-blur-sm transition group-hover:bg-bronze-400 group-hover:text-obsidian-950">
                  <Maximize2 className="h-3.5 w-3.5" />
                  <span>Enlarge Stilt Render</span>
                </span>
              </button>
            </div>
          </Reveal>

          <div className="mt-10 grid border-y border-travertine-100/15 sm:grid-cols-2 lg:grid-cols-5">
            <div className="border-b border-travertine-100/10 p-5 sm:border-r lg:border-b-0">
              <p className="font-serif text-3xl font-medium text-bronze-300">
                {PROJECT_1_USPS.usp4.statHeadline}
              </p>
              <p className="mt-1.5 text-sm text-travertine-200/85">
                {PROJECT_1_USPS.usp4.statSubline}
              </p>
            </div>
            {PROJECT_1_USPS.usp4.features.map((feat) => (
              <div
                key={feat.title}
                className="border-b border-travertine-100/10 p-5 sm:border-r lg:border-b-0 lg:last:border-r-0"
              >
                <h3 className="text-base font-semibold text-travertine-50">
                  {feat.title}
                </h3>
                <p className="mt-1.5 text-sm text-travertine-200/70">
                  {feat.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-2.5">
            {PROJECT_1_USPS.usp4.pills.map((pill) => (
              <span
                key={pill}
                className="rounded-full border border-bronze-400/45 bg-bronze-400/15 px-4 py-1.5 text-xs font-medium text-bronze-300"
              >
                {pill}
              </span>
            ))}
          </div>
          <p className="mt-5 text-xs text-travertine-200/55">
            {PROJECT_1_USPS.usp4.footnote}
          </p>
        </div>
      </div>

      {/* USP 5, 6, 7 — Unified Architectural Monograph Grid (Pages 10–12) */}
      <div className="bg-travertine-100 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-20 px-4 sm:px-6 lg:px-8">
          {/* USP 5: Theme-Based Design */}
          <div>
            <SectionHeading
              kicker={PROJECT_1_USPS.usp5.kicker}
              heading={PROJECT_1_USPS.usp5.heading}
            />
            <div className="mt-10 grid divide-y divide-obsidian-900/10 border-y border-obsidian-900/15 bg-white md:grid-cols-3 md:divide-x md:divide-y-0">
              {PROJECT_1_USPS.usp5.cards.map((card, idx) => (
                <div key={card.title} className="p-7">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze-600">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-obsidian-950">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-obsidian-800/80 sm:text-base">
                    {card.body}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-obsidian-800/60">
              {PROJECT_1_USPS.usp5.footnote}
            </p>
          </div>

          {/* USP 6: Low-Density Floors */}
          <div>
            <SectionHeading
              kicker={PROJECT_1_USPS.usp6.kicker}
              heading={PROJECT_1_USPS.usp6.heading}
              subtitle={PROJECT_1_USPS.usp6.subline}
            />
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {PROJECT_1_USPS.usp6.tiers.map((tier, idx) => (
                <Reveal key={tier.towers} delay={idx * 0.06}>
                  <div className="overflow-hidden rounded-2xl border border-obsidian-900/10 bg-white p-3 shadow-sm">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={tier.image}
                      alt={`${tier.count} ${tier.label} — ${tier.towers}`}
                      className="w-full rounded-xl object-contain"
                    />
                    <div className="px-3 pb-2 pt-4">
                      <p className="font-serif text-2xl font-medium text-obsidian-950">
                        {tier.count} {tier.label}
                      </p>
                      <p className="mt-1 text-sm font-medium text-bronze-600">
                        {tier.towers}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
            <p className="mt-4 text-xs text-obsidian-800/60">
              {PROJECT_1_USPS.usp6.footnote}
            </p>
          </div>
        </div>
      </div>

      {/* USP 7: Vastu Compliant (PDF Page 12) — Deep Forest Section */}
      <div className="bg-forest-950 py-20 text-travertine-50 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(4)}
                  className="mx-auto block w-full max-w-xs overflow-hidden rounded-full border border-bronze-400/30 bg-obsidian-950/50 p-4 shadow-2xl transition hover:border-bronze-400/70 focus:outline-none"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={PROJECT_1_USPS.usp7.image}
                    alt="Vastu Compliant Compass Graphic"
                    className="w-full object-contain"
                  />
                </button>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <SectionHeading
                kicker={PROJECT_1_USPS.usp7.kicker}
                heading={PROJECT_1_USPS.usp7.heading}
                subtitle={PROJECT_1_USPS.usp7.body}
                theme="dark"
              />
              <p className="mt-6 text-xs text-travertine-200/55">
                {PROJECT_1_USPS.usp7.footnote}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Versus the Competition (PDF Page 13) */}
      <div className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker={PROJECT_1_USPS.competition.kicker}
            heading={PROJECT_1_USPS.competition.heading}
          />

          <div className="mt-12 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Reveal>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(5)}
                  className="group relative block w-full overflow-hidden rounded-2xl border border-travertine-300 shadow-xl focus:outline-none"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={PROJECT_1_USPS.competition.image}
                    alt="Architectural elevation showing 6.00 m stilt height and 3.15 m floor height"
                    className="w-full object-cover transition duration-500 group-hover:scale-[1.015]"
                  />
                  <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-obsidian-950/85 text-travertine-50 backdrop-blur-sm transition group-hover:bg-bronze-400 group-hover:text-obsidian-950">
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </button>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <Reveal delay={0.1}>
                <div className="overflow-hidden rounded-2xl border border-obsidian-900/15 shadow-md">
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left text-sm">
                      <thead>
                        <tr className="bg-obsidian-950 text-travertine-50">
                          <th className="px-4 py-3.5 font-semibold">
                            What the buyer gets
                          </th>
                          <th className="px-4 py-3.5 font-semibold text-bronze-300">
                            This project
                          </th>
                          <th className="px-4 py-3.5 font-semibold">
                            Competition nearby
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {PROJECT_1_USPS.competition.rows.map((row, idx) => (
                          <tr
                            key={row.feature}
                            className={
                              idx % 2 === 0 ? "bg-white" : "bg-travertine-50"
                            }
                          >
                            <td className="border-t border-travertine-200 px-4 py-3.5 font-semibold text-obsidian-950">
                              {row.feature}
                            </td>
                            <td className="border-t border-travertine-200 px-4 py-3.5 text-obsidian-900">
                              <span className="inline-flex items-start gap-1.5">
                                <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                                <span>{row.thisProject}</span>
                              </span>
                            </td>
                            <td className="border-t border-travertine-200 px-4 py-3.5 text-obsidian-800/65">
                              <span className="inline-flex items-center gap-1.5">
                                <Minus className="h-3.5 w-3.5 text-obsidian-800/40" />
                                <span>{row.competition}</span>
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <p className="mt-5 font-medium text-obsidian-950">
                  {PROJECT_1_USPS.competition.note}
                </p>
                <p className="mt-2 text-xs text-obsidian-800/60">
                  {PROJECT_1_USPS.competition.footnote}
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </div>

      <LightboxViewer
        isOpen={lightboxIndex !== null}
        onClose={() => setLightboxIndex(null)}
        initialIndex={lightboxIndex ?? 0}
        items={uspGalleryItems}
      />
    </section>
  );
}
