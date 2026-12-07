"use client";

import { useMemo, useState } from "react";
import {
  Compass,
  Expand,
  Filter,
  RotateCcw,
  Building,
  Sparkles,
} from "lucide-react";
import {
  PROJECT_1_FLOOR_PLANS,
  PROJECT_1_UNIT_SUMMARY,
  type BHKCategory,
  type FacingDirection,
  type TowerLetter,
} from "@/data/project1";
import { Reveal, SectionHeading } from "@/components/shared/MotionPrimitives";
import { LightboxViewer, type LightboxItem } from "@/components/shared/LightboxViewer";

const TOWERS: TowerLetter[] = ["A", "B", "C", "D", "E", "F", "G"];
const SIZES = [1690, 1885, 1950, 2450, 2535, 2885, 2920, 3185];

export function FloorPlansSection() {
  const [bhkFilter, setBhkFilter] = useState<"ALL" | BHKCategory>("ALL");
  const [facingFilter, setFacingFilter] = useState<"ALL" | FacingDirection>("ALL");
  const [towerFilter, setTowerFilter] = useState<"ALL" | TowerLetter>("ALL");
  const [sizeFilter, setSizeFilter] = useState<"ALL" | number>("ALL");
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);

  const filteredPlans = useMemo(() => {
    return PROJECT_1_FLOOR_PLANS.filter((unit) => {
      if (bhkFilter !== "ALL" && unit.bhkCategory !== bhkFilter) return false;
      if (facingFilter !== "ALL" && unit.facing !== facingFilter) return false;
      if (towerFilter !== "ALL" && !unit.towers.includes(towerFilter)) return false;
      if (sizeFilter !== "ALL" && unit.sizeSft !== sizeFilter) return false;
      return true;
    });
  }, [bhkFilter, facingFilter, towerFilter, sizeFilter]);

  const lightboxItems: LightboxItem[] = useMemo(
    () =>
      filteredPlans.map((unit) => ({
        id: unit.id,
        title: `${unit.sizeLabel} · ${unit.typeLabel} · ${unit.facing}-facing`,
        subtitle: `${unit.towersLabel}${
          unit.balconyDirection ? ` · ${unit.balconyDirection}` : ""
        }`,
        badge: `Page ${unit.pageNumber}`,
        image: unit.floorPlanImage,
        alt: `${unit.sizeLabel} ${unit.typeLabel} ${unit.facing}-facing floor plan for ${unit.towersLabel}`,
        secondaryImage: unit.keyPlanImage,
        secondaryLabel: "Key Plan",
        fullSlideImage: unit.fullPageImage,
        meta: [
          { label: "Carpet / Saleable Size", value: unit.sizeLabel },
          { label: "Configuration", value: unit.typeLabel },
          { label: "Orientation", value: `${unit.facing}-facing (Vastu compliant)` },
          { label: "Towers", value: unit.towersLabel },
          ...(unit.balconyDirection
            ? [{ label: "Balcony Direction", value: unit.balconyDirection }]
            : []),
          {
            label: "Exclusive Private Lobby",
            value: `${unit.lobbyAreaApprox} (${unit.lobbyDimensions})`,
          },
          ...(unit.specialNote
            ? [{ label: "Additional Space", value: unit.specialNote }]
            : []),
          { label: "Tower Key Plan", value: unit.keyPlanLabel },
        ],
        footnote: unit.footerNote,
      })),
    [filteredPlans]
  );

  const hasActiveFilters =
    bhkFilter !== "ALL" ||
    facingFilter !== "ALL" ||
    towerFilter !== "ALL" ||
    sizeFilter !== "ALL";

  const resetFilters = () => {
    setBhkFilter("ALL");
    setFacingFilter("ALL");
    setTowerFilter("ALL");
    setSizeFilter("ALL");
  };

  return (
    <section
      id="floor-plans"
      className="scroll-mt-20 border-t border-travertine-300 bg-travertine-100 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker="UNIT CONFIGURATIONS & FLOOR PLANS · PAGES 14–36"
          heading={PROJECT_1_UNIT_SUMMARY.heading}
          subtitle="All 22 original architectural floor plans across 8 unit sizes (1,690 to 3,185 sft). Every flat includes a free, usable private entrance lobby outside the saleable area."
        />

        {/* Eight Sizes Summary Table (PDF Page 14) */}
        <Reveal delay={0.08}>
          <div className="mt-10 overflow-hidden rounded-2xl border border-obsidian-900/15 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-obsidian-950 text-travertine-50">
                    <th className="px-4 py-3.5 font-semibold">Size</th>
                    <th className="px-4 py-3.5 font-semibold">Type</th>
                    <th className="px-4 py-3.5 font-semibold">Towers</th>
                    <th className="px-4 py-3.5 font-semibold">Lobby size</th>
                  </tr>
                </thead>
                <tbody>
                  {PROJECT_1_UNIT_SUMMARY.rows.map((row, idx) => {
                    const numericSize = Number(row.size.replace(/\D/g, ""));
                    const isSelected = sizeFilter === numericSize;
                    return (
                      <tr
                        key={row.size}
                        onClick={() =>
                          setSizeFilter((curr) =>
                            curr === numericSize ? "ALL" : numericSize
                          )
                        }
                        className={`cursor-pointer transition ${
                          isSelected
                            ? "bg-bronze-400/20"
                            : idx % 2 === 0
                            ? "bg-white hover:bg-travertine-50"
                            : "bg-travertine-50/70 hover:bg-travertine-200/40"
                        }`}
                      >
                        <td className="border-t border-travertine-200 px-4 py-3 font-semibold text-obsidian-950">
                          {row.size}
                        </td>
                        <td className="border-t border-travertine-200 px-4 py-3 text-obsidian-800">
                          {row.type}
                        </td>
                        <td className="border-t border-travertine-200 px-4 py-3 text-obsidian-800">
                          {row.towers}
                        </td>
                        <td className="border-t border-travertine-200 px-4 py-3 text-obsidian-800">
                          {row.lobbySize}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
          <p className="mt-3 text-xs text-obsidian-800/65">
            {PROJECT_1_UNIT_SUMMARY.footnote} · Click any row to filter floor plans by size.
          </p>
        </Reveal>

        {/* Interactive Filter Controls */}
        <div className="mt-12 rounded-2xl border border-obsidian-900/15 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-travertine-200 pb-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-obsidian-950">
              <Filter className="h-4 w-4 text-bronze-600" />
              <span>Filter Floor Plans</span>
              <span className="ml-2 rounded-full bg-obsidian-950 px-2.5 py-0.5 text-xs font-medium text-bronze-300">
                {filteredPlans.length} of {PROJECT_1_FLOOR_PLANS.length} Plans
              </span>
            </div>

            {hasActiveFilters ? (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 rounded-full border border-obsidian-900/15 px-3.5 py-1.5 text-xs font-semibold text-obsidian-900 transition hover:border-bronze-500 hover:bg-travertine-100"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Filters</span>
              </button>
            ) : null}
          </div>

          <div className="mt-5 grid gap-5 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <div>
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-obsidian-800/65">
                  Configuration
                </p>
                <div className="flex flex-wrap gap-2">
                  {(["ALL", "3 BHK", "4 BHK"] as const).map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setBhkFilter(val)}
                      className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                        bhkFilter === val
                          ? "bg-obsidian-950 text-bronze-300 shadow"
                          : "border border-obsidian-900/15 bg-travertine-50 text-obsidian-900 hover:border-bronze-500"
                      }`}
                    >
                      {val === "ALL" ? "All Configurations" : val}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-obsidian-800/65">
                  Orientation (Vastu Compliant)
                </p>
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      { label: "All Facings", val: "ALL" },
                      { label: "East Facing", val: "East" },
                      { label: "West Facing", val: "West" },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.val}
                      type="button"
                      onClick={() => setFacingFilter(item.val)}
                      className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                        facingFilter === item.val
                          ? "bg-obsidian-950 text-bronze-300 shadow"
                          : "border border-obsidian-900/15 bg-travertine-50 text-obsidian-900 hover:border-bronze-500"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-7">
              <div>
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-obsidian-800/65">
                  Tower
                </p>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setTowerFilter("ALL")}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                      towerFilter === "ALL"
                        ? "bg-obsidian-950 text-bronze-300 shadow"
                        : "border border-obsidian-900/15 bg-travertine-50 text-obsidian-900 hover:border-bronze-500"
                    }`}
                  >
                    All Towers
                  </button>
                  {TOWERS.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTowerFilter(t)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                        towerFilter === t
                          ? "bg-obsidian-950 text-bronze-300 shadow"
                          : "border border-obsidian-900/15 bg-travertine-50 text-obsidian-900 hover:border-bronze-500"
                      }`}
                    >
                      Tower {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-obsidian-800/65">
                  Apartment Size (SFT)
                </p>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSizeFilter("ALL")}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                      sizeFilter === "ALL"
                        ? "bg-bronze-400 text-obsidian-950 shadow"
                        : "border border-obsidian-900/15 bg-travertine-50 text-obsidian-900 hover:border-bronze-500"
                    }`}
                  >
                    All Sizes
                  </button>
                  {SIZES.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSizeFilter(s)}
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold tabular-nums transition ${
                        sizeFilter === s
                          ? "bg-bronze-400 text-obsidian-950 shadow"
                          : "border border-obsidian-900/15 bg-travertine-50 text-obsidian-900 hover:border-bronze-500"
                      }`}
                    >
                      {s.toLocaleString("en-IN")}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Floor Plan Cards Grid */}
        {filteredPlans.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-obsidian-900/10 bg-white p-12 text-center shadow-sm">
            <p className="font-serif text-2xl font-medium text-obsidian-950">
              No floor plans match this combination
            </p>
            <p className="mt-2 text-sm text-obsidian-800/75">
              For example, Towers B & F feature 4 BHK units (2,920 & 3,185 sft), while Towers A, C, E & G feature 3 BHK units.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 rounded-full bg-obsidian-950 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-bronze-300"
            >
              Show All 22 Floor Plans
            </button>
          </div>
        ) : (
          <div className="mt-10 grid gap-7 md:grid-cols-2">
            {filteredPlans.map((unit, idx) => (
              <article
                key={unit.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-obsidian-900/15 bg-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-bronze-500/60 hover:shadow-xl"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-travertine-200 bg-obsidian-950 px-5 py-4 text-travertine-50">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze-300">
                      {unit.towersLabel}
                    </p>
                    <h3 className="mt-0.5 font-serif text-2xl font-medium">
                      {unit.sizeLabel}{" "}
                      <span className="text-lg font-normal text-travertine-200/80">
                        · {unit.typeLabel}
                      </span>
                    </h3>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        unit.facing === "East"
                          ? "bg-bronze-400 text-obsidian-950"
                          : "border border-travertine-100/25 bg-obsidian-900 text-travertine-100"
                      }`}
                    >
                      {unit.facing}-facing
                    </span>
                    <span className="rounded-full border border-travertine-100/20 px-2.5 py-1 text-[11px] text-travertine-200/75">
                      p.{unit.pageNumber}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setViewerIndex(idx)}
                  aria-label={`Inspect ${unit.sizeLabel} ${unit.typeLabel} ${unit.facing}-facing floor plan for ${unit.towersLabel}`}
                  className="relative flex items-center justify-center bg-white p-4 focus:outline-none sm:p-5"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={unit.floorPlanImage}
                    alt={`${unit.sizeLabel} ${unit.typeLabel} ${unit.facing}-facing floor plan (${unit.towersLabel})`}
                    decoding="async"
                    className="aspect-[1342/1000] w-full object-contain transition duration-300 group-hover:scale-[1.015]"
                  />
                  <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-obsidian-950/90 px-3.5 py-2 text-xs font-semibold text-travertine-50 shadow-lg backdrop-blur-sm transition group-hover:bg-bronze-400 group-hover:text-obsidian-950">
                    <Expand className="h-3.5 w-3.5" />
                    <span>Inspect & Zoom</span>
                  </span>
                </button>

                <div className="mt-auto grid gap-4 border-t border-travertine-200 bg-travertine-50/80 p-5 sm:grid-cols-12 sm:items-center">
                  <div className="space-y-2 sm:col-span-8">
                    <div className="inline-flex items-center gap-2 rounded-lg bg-obsidian-950 px-3 py-1.5 text-xs text-travertine-50">
                      <Sparkles className="h-3.5 w-3.5 text-bronze-400" />
                      <span>
                        <strong>Exclusive Lobby {unit.lobbyAreaApprox}</strong> ·{" "}
                        {unit.lobbyDimensions}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-obsidian-800/85">
                      <span className="inline-flex items-center gap-1">
                        <Compass className="h-3.5 w-3.5 text-bronze-600" />
                        {unit.facing}-facing · Vastu compliant
                      </span>
                      {unit.balconyDirection ? (
                        <span className="font-semibold text-bronze-600">
                          {unit.balconyDirection}
                        </span>
                      ) : null}
                      {unit.specialNote ? (
                        <span className="inline-flex items-center gap-1 font-medium text-obsidian-950">
                          <Building className="h-3.5 w-3.5 text-bronze-600" />
                          {unit.specialNote}
                        </span>
                      ) : null}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 sm:col-span-4 sm:justify-end">
                    <button
                      type="button"
                      onClick={() => setViewerIndex(idx)}
                      className="flex items-center gap-2.5 rounded-xl border border-obsidian-900/15 bg-white p-1.5 text-left transition hover:border-bronze-500"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={unit.keyPlanImage}
                        alt={unit.keyPlanLabel}
                        decoding="async"
                        className="h-16 w-12 shrink-0 object-contain"
                      />
                      <span className="text-[11px] leading-tight text-obsidian-800/80">
                        {unit.keyPlanLabel}
                      </span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <LightboxViewer
        isOpen={viewerIndex !== null}
        onClose={() => setViewerIndex(null)}
        initialIndex={viewerIndex ?? 0}
        items={lightboxItems}
      />
    </section>
  );
}
