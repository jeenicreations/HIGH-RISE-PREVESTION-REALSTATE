"use client";

import { CheckCircle2, Clock, Video, ArrowRight, ShieldAlert } from "lucide-react";
import {
  PROJECT_1_APPROVALS,
  PROJECT_1_CONSTRUCTION_STATUS,
  PROJECT_1_CONTACT_CONFIG,
} from "@/data/project1";
import { Reveal, SectionHeading } from "@/components/shared/MotionPrimitives";

export function StatusAndApprovalsSection() {
  return (
    <section id="status" className="scroll-mt-20">
      {/* SECTION 8: Construction Status (PDF Page 40) */}
      <div className="border-t border-travertine-200 bg-travertine-100 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker={PROJECT_1_CONSTRUCTION_STATUS.kicker}
            heading={PROJECT_1_CONSTRUCTION_STATUS.heading}
          />

          <div className="mt-12 grid divide-y divide-obsidian-900/12 border-y border-obsidian-900/15 bg-white lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            <Reveal>
              <div className="p-7 sm:p-8">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-800">
                  <CheckCircle2 className="h-4 w-4" />
                  {PROJECT_1_CONSTRUCTION_STATUS.done.title}
                </span>
                <ul className="mt-6 space-y-3.5 text-sm leading-relaxed text-obsidian-900 sm:text-base">
                  {PROJECT_1_CONSTRUCTION_STATUS.done.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-700" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="h-full bg-obsidian-950 p-7 text-travertine-50 sm:p-8">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-bronze-300">
                  <Clock className="h-4 w-4" />
                  {PROJECT_1_CONSTRUCTION_STATUS.happeningNow.title}
                </span>
                <div className="mt-6 space-y-4 text-sm leading-relaxed text-travertine-100 sm:text-base">
                  {PROJECT_1_CONSTRUCTION_STATUS.happeningNow.items.map(
                    (item) => (
                      <p key={item}>{item}</p>
                    )
                  )}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="flex h-full flex-col justify-between p-7 sm:p-8">
                <div>
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-bronze-600">
                    <Video className="h-4 w-4" />
                    {PROJECT_1_CONSTRUCTION_STATUS.seeItYourself.title}
                  </span>
                  <p className="mt-6 rounded-xl border border-dashed border-obsidian-900/20 bg-travertine-50 p-4 text-sm font-medium text-obsidian-900">
                    {PROJECT_1_CONTACT_CONFIG.siteProgressVideoUrl ? (
                      <a
                        href={PROJECT_1_CONTACT_CONFIG.siteProgressVideoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-bronze-600 underline"
                      >
                        Watch Site Progress Video
                      </a>
                    ) : (
                      PROJECT_1_CONSTRUCTION_STATUS.seeItYourself
                        .videoPlaceholder
                    )}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-obsidian-800/85 sm:text-base">
                    {PROJECT_1_CONSTRUCTION_STATUS.seeItYourself.siteVisitNote}
                  </p>
                </div>

                <a
                  href="#contact"
                  className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-obsidian-950 hover:text-bronze-600"
                >
                  <span>Request a Site Visit</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </Reveal>
          </div>

          <p className="mt-5 text-xs text-obsidian-800/60">
            {PROJECT_1_CONSTRUCTION_STATUS.footnote}
          </p>
        </div>
      </div>

      {/* SECTION 9: Approvals & Timeline Rail (PDF Page 41) */}
      <div className="bg-forest-950 py-20 text-travertine-50 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker={PROJECT_1_APPROVALS.kicker}
            heading={PROJECT_1_APPROVALS.heading}
            theme="dark"
          />

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {PROJECT_1_APPROVALS.steps.map((step, idx) => {
              const isReceived = step.status === "received";
              const isNext = step.status === "next";
              return (
                <Reveal key={step.title} delay={idx * 0.06}>
                  <div
                    className={`flex h-full flex-col justify-between rounded-2xl p-6 ${
                      isReceived
                        ? "bg-bronze-400 text-obsidian-950 shadow-xl"
                        : isNext
                        ? "border border-bronze-400/50 bg-obsidian-950/70 text-travertine-50"
                        : "border border-travertine-100/12 bg-obsidian-950/40 text-travertine-200"
                    }`}
                  >
                    <span
                      className={`text-xs font-bold uppercase tracking-[0.2em] ${
                        isReceived
                          ? "text-obsidian-950/80"
                          : isNext
                          ? "text-bronze-300"
                          : "text-travertine-200/55"
                      }`}
                    >
                      {step.stage}
                    </span>
                    <h3 className="mt-4 font-serif text-2xl font-medium leading-snug">
                      {step.title}
                    </h3>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.2}>
            <div className="mt-8 flex items-start gap-3 rounded-xl border border-bronze-400/25 bg-obsidian-950/55 p-4 text-xs leading-relaxed text-travertine-200/80">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-bronze-300" />
              <p>
                {PROJECT_1_APPROVALS.footnote}. Airport NOC has been received; Fire NOC revision, Environment clearance revision, HMDA approval, and RERA registration are in progress/upcoming stages.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
