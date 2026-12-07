"use client";

import { useMemo, useState } from "react";
import { BookOpen, Maximize2 } from "lucide-react";
import {
  PROJECT_1_PRESENTATION_PAGES,
  type PresentationSlide,
} from "@/data/project1";
import { SectionHeading } from "@/components/shared/MotionPrimitives";
import { LightboxViewer, type LightboxItem } from "@/components/shared/LightboxViewer";

const CATEGORIES: ("All 42 Pages" | PresentationSlide["category"])[] = [
  "All 42 Pages",
  "Hero & Overview",
  "Location & Master Plan",
  "Unique Selling Points",
  "Floor Plans",
  "Clubhouse & Landscape",
  "Status, Approvals & Contact",
];

export function PresentationGallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All 42 Pages" | PresentationSlide["category"]
  >("All 42 Pages");
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);

  const visibleSlides = useMemo(() => {
    if (selectedCategory === "All 42 Pages") return PROJECT_1_PRESENTATION_PAGES;
    return PROJECT_1_PRESENTATION_PAGES.filter(
      (s) => s.category === selectedCategory
    );
  }, [selectedCategory]);

  const lightboxItems: LightboxItem[] = useMemo(
    () =>
      visibleSlides.map((slide) => ({
        id: `slide-${slide.pageNumber}`,
        title: slide.title,
        subtitle: slide.category,
        badge: `Page ${String(slide.pageNumber).padStart(2, "0")} of 42`,
        image: slide.image,
        alt: `Original PDF presentation page ${slide.pageNumber}: ${slide.title}`,
        footnote:
          "Original presentation visual preserved from High Rise Presentation.pdf",
      })),
    [visibleSlides]
  );

  return (
    <section
      id="presentation-gallery"
      className="scroll-mt-20 border-t border-travertine-300 bg-travertine-100 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            kicker="COMPLETE ARCHITECTURAL DOSSIER · 42 ORIGINAL PAGES"
            heading="EXPLORE THE COMPLETE PROJECT PRESENTATION"
            subtitle="Every original visual from High Rise Presentation.pdf (Pages 1 to 42), preserved without alteration. Click any page to launch the full-screen zoomable viewer."
          />

          <button
            type="button"
            onClick={() => setViewerIndex(0)}
            className="inline-flex items-center gap-2 rounded-full bg-obsidian-950 px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-bronze-300 shadow-md transition hover:bg-obsidian-800"
          >
            <BookOpen className="h-4 w-4" />
            <span>Open Presentation Deck</span>
          </button>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                selectedCategory === category
                  ? "bg-obsidian-950 text-bronze-300 shadow"
                  : "border border-obsidian-900/15 bg-white text-obsidian-900 hover:border-bronze-500"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {visibleSlides.map((slide, idx) => {
            const pageStr = String(slide.pageNumber).padStart(2, "0");
            return (
              <button
                key={slide.pageNumber}
                type="button"
                onClick={() => setViewerIndex(idx)}
                className="group flex flex-col overflow-hidden rounded-xl border border-obsidian-900/15 bg-white text-left shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-bronze-500/60 hover:shadow-lg focus:outline-none"
              >
                <div className="relative overflow-hidden bg-travertine-200">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={slide.image}
                    alt={`Presentation page ${slide.pageNumber}: ${slide.title}`}
                    decoding="async"
                    className="aspect-[16/9] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-2.5 top-2.5 rounded-full bg-obsidian-950/90 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-bronze-300 backdrop-blur-sm">
                    PAGE {pageStr}
                  </span>
                  <span className="absolute bottom-2.5 right-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-obsidian-950/85 text-travertine-50 opacity-0 transition group-hover:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-3.5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-bronze-600">
                    {slide.category}
                  </p>
                  <p className="mt-1 line-clamp-2 text-xs font-medium text-obsidian-950">
                    {slide.title}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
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
