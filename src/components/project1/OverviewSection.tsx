"use client";

import { useState } from "react";
import { CheckCircle2, Maximize2, ArrowUpRight } from "lucide-react";
import { PROJECT_1_OVERVIEW } from "@/data/project1";
import { Reveal, SectionHeading } from "@/components/shared/MotionPrimitives";
import { LightboxViewer } from "@/components/shared/LightboxViewer";

export function OverviewSection() {
  const [masterPlanOpen, setMasterPlanOpen] = useState(false);

  return (
    <section id="overview" className="scroll-mt-20">
      {/* PART A: Architectural Specification Ledger (PDF Page 3) — Warm Travertine */}
      <div className="bg-travertine-100 py-20 text-obsidian-900 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              kicker={PROJECT_1_OVERVIEW.kicker}
              heading={PROJECT_1_OVERVIEW.heading}
            />
            <div className="flex flex-wrap gap-2">
              {PROJECT_1_OVERVIEW.badges.map((badge) => (
                <span
                  key={badge}
                  className="rounded-full border border-obsidian-900/15 bg-white px-4 py-1.5 text-xs font-semibold text-obsidian-900"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Hairline Architectural Matrix — NO slide-deck boxes */}
          <div className="mt-14 grid border-y border-obsidian-900/15 sm:grid-cols-2 lg:grid-cols-4">
            {PROJECT_1_OVERVIEW.metrics.map((metric, idx) => (
              <Reveal key={metric.value + metric.label} delay={idx * 0.04}>
                <div className="flex h-full flex-col justify-between border-b border-obsidian-900/10 p-6 sm:border-r sm:odd:border-r lg:border-r lg:[&:nth-child(4n)]:border-r-0 lg:[&:nth-child(n+5)]:border-b-0">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-bronze-600">
                    0{idx + 1}
                  </span>
                  <div className="mt-6">
                    <p className="font-serif text-4xl font-medium tracking-tight text-obsidian-950 sm:text-5xl">
                      {metric.value}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-obsidian-800/75">
                      {metric.label}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-4 text-xs text-obsidian-800/60">
            {PROJECT_1_OVERVIEW.footnote}
          </p>
        </div>
      </div>

      {/* PART B: Master Plan Editorial Split (PDF Page 4) — Crisp Alabaster */}
      <div className="border-t border-travertine-300 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Reveal>
                <div className="group relative overflow-hidden rounded-2xl border border-obsidian-900/10 bg-travertine-50 p-3 shadow-xl sm:p-5">
                  <button
                    type="button"
                    onClick={() => setMasterPlanOpen(true)}
                    aria-label="Inspect full-screen Master Plan"
                    className="relative block w-full overflow-hidden rounded-xl focus:outline-none"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={PROJECT_1_OVERVIEW.masterPlan.image}
                      alt="Master Plan — Seven towers A to G around one grand courtyard"
                      className="mx-auto max-h-[640px] w-full object-contain transition duration-500 group-hover:scale-[1.015]"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-obsidian-950/90 px-4 py-2 text-xs font-medium text-travertine-50 shadow-lg backdrop-blur-sm transition group-hover:bg-bronze-400 group-hover:text-obsidian-950">
                      <Maximize2 className="h-3.5 w-3.5" />
                      <span>Zoom Master Plan</span>
                    </span>
                  </button>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <SectionHeading
                kicker={PROJECT_1_OVERVIEW.masterPlan.kicker}
                heading={PROJECT_1_OVERVIEW.masterPlan.heading}
              />

              <Reveal delay={0.1}>
                <ul className="mt-8 divide-y divide-travertine-200 border-y border-travertine-200">
                  {PROJECT_1_OVERVIEW.masterPlan.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 py-3.5 text-sm text-obsidian-900 sm:text-base"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-bronze-600" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-xs text-obsidian-800/60">
                  {PROJECT_1_OVERVIEW.masterPlan.footnote}
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </div>

      {/* PART C: Phasing & Seven Reasons (PDF Pages 5–6) — Deep Forest + Travertine */}
      <div className="bg-forest-950 py-20 text-travertine-50 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-14 lg:grid-cols-12">
            {/* Phasing Timeline */}
            <div className="lg:col-span-5">
              <SectionHeading
                kicker={PROJECT_1_OVERVIEW.phasing.kicker}
                heading={PROJECT_1_OVERVIEW.phasing.heading}
                theme="dark"
              />
              <div className="mt-8 space-y-6 border-l border-bronze-400/35 pl-6">
                {PROJECT_1_OVERVIEW.phasing.phases.map((phase, idx) => (
                  <Reveal key={phase.name} delay={idx * 0.08}>
                    <div className="relative">
                      <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-bronze-400" />
                      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-bronze-300">
                        {phase.name}
                      </p>
                      <h3 className="mt-1.5 font-serif text-3xl font-medium text-travertine-50">
                        {phase.towers}
                      </h3>
                      <p className="mt-1.5 text-sm text-travertine-200/75">
                        {phase.details}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
              <p className="mt-8 text-xs text-travertine-200/55">
                {PROJECT_1_OVERVIEW.phasing.footnote}
              </p>
            </div>

            {/* Seven Reasons Editorial Index */}
            <div className="lg:col-span-7">
              <Reveal delay={0.1}>
                <div className="rounded-2xl border border-bronze-400/25 bg-obsidian-950/60 p-7 backdrop-blur-md sm:p-10">
                  <div className="flex items-center justify-between">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-bronze-300">
                      {PROJECT_1_OVERVIEW.sevenReasons.kicker}
                    </p>
                    <a
                      href="#floor-plans"
                      className="inline-flex items-center gap-1 text-xs font-medium text-bronze-300 hover:text-travertine-50"
                    >
                      <span>See Unit Plans</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                  <h3 className="mt-3 font-serif text-3xl font-medium text-travertine-50 sm:text-4xl">
                    {PROJECT_1_OVERVIEW.sevenReasons.heading}
                  </h3>
                  <ol className="mt-7 divide-y divide-travertine-100/10">
                    {PROJECT_1_OVERVIEW.sevenReasons.reasons.map(
                      (reason, idx) => (
                        <li
                          key={reason}
                          className="flex items-baseline gap-4 py-3 text-sm text-travertine-100 sm:text-base"
                        >
                          <span className="font-serif text-xl font-semibold text-bronze-400">
                            0{idx + 1}
                          </span>
                          <span>{reason}</span>
                        </li>
                      )
                    )}
                  </ol>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>

      <LightboxViewer
        isOpen={masterPlanOpen}
        onClose={() => setMasterPlanOpen(false)}
        initialIndex={0}
        items={[
          {
            id: "master-plan",
            title: "Master Plan — Towers around one grand courtyard",
            subtitle: "Seven residential towers A to G on 10.11 acres",
            badge: "PDF Page 04",
            image: PROJECT_1_OVERVIEW.masterPlan.image,
            alt: "Master Plan showing Towers A to G around central courtyard and G+8 Clubhouse",
            fullSlideImage: PROJECT_1_OVERVIEW.masterPlan.fullPageImage,
            footnote: PROJECT_1_OVERVIEW.masterPlan.footnote,
          },
        ]}
      />
    </section>
  );
}
