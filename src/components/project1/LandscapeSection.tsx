"use client";

import { useState } from "react";
import { Maximize2 } from "lucide-react";
import { PROJECT_1_LANDSCAPE } from "@/data/project1";
import { Reveal, SectionHeading } from "@/components/shared/MotionPrimitives";
import { LightboxViewer, type LightboxItem } from "@/components/shared/LightboxViewer";

export function LandscapeSection() {
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);

  const galleryItems: LightboxItem[] = [
    {
      id: "landscape-play-1",
      title: PROJECT_1_LANDSCAPE.centralPlay.heading,
      subtitle: "Sports courts, lawns & walking tracks between the towers",
      badge: "PDF Page 38",
      image: PROJECT_1_LANDSCAPE.centralPlay.images[0].src,
      alt: PROJECT_1_LANDSCAPE.centralPlay.images[0].alt,
      fullSlideImage: "/projects/project-1/pages/page-38.webp",
      footnote: PROJECT_1_LANDSCAPE.centralPlay.caption,
    },
    {
      id: "landscape-play-2",
      title: PROJECT_1_LANDSCAPE.centralPlay.heading,
      subtitle: "Aerial view of central landscape & sports courts",
      badge: "PDF Page 38",
      image: PROJECT_1_LANDSCAPE.centralPlay.images[1].src,
      alt: PROJECT_1_LANDSCAPE.centralPlay.images[1].alt,
      fullSlideImage: "/projects/project-1/pages/page-38.webp",
      footnote: PROJECT_1_LANDSCAPE.centralPlay.caption,
    },
    {
      id: "landscape-walk-1",
      title: PROJECT_1_LANDSCAPE.grandWalk.heading,
      subtitle: "Elevated tree walk entrance portal",
      badge: "PDF Page 39",
      image: PROJECT_1_LANDSCAPE.grandWalk.images[0].src,
      alt: PROJECT_1_LANDSCAPE.grandWalk.images[0].alt,
      fullSlideImage: "/projects/project-1/pages/page-39.webp",
      footnote: PROJECT_1_LANDSCAPE.grandWalk.caption,
    },
    {
      id: "landscape-walk-2",
      title: PROJECT_1_LANDSCAPE.grandWalk.heading,
      subtitle: "Shaded Grand Walk promenade beneath the raised walkway",
      badge: "PDF Page 39",
      image: PROJECT_1_LANDSCAPE.grandWalk.images[1].src,
      alt: PROJECT_1_LANDSCAPE.grandWalk.images[1].alt,
      fullSlideImage: "/projects/project-1/pages/page-39.webp",
      footnote: PROJECT_1_LANDSCAPE.grandWalk.caption,
    },
    {
      id: "landscape-walk-3",
      title: PROJECT_1_LANDSCAPE.grandWalk.heading,
      subtitle: "Aerial perspective of the elevated tree walk",
      badge: "PDF Page 39",
      image: PROJECT_1_LANDSCAPE.grandWalk.images[2].src,
      alt: PROJECT_1_LANDSCAPE.grandWalk.images[2].alt,
      fullSlideImage: "/projects/project-1/pages/page-39.webp",
      footnote: PROJECT_1_LANDSCAPE.grandWalk.caption,
    },
  ];

  return (
    <section
      id="landscape"
      className="scroll-mt-20 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl space-y-20 px-4 sm:px-6 lg:px-8">
        <div>
          <SectionHeading
            kicker={PROJECT_1_LANDSCAPE.centralPlay.kicker}
            heading={PROJECT_1_LANDSCAPE.centralPlay.heading}
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <button
                type="button"
                onClick={() => setViewerIndex(0)}
                className="group relative block h-full w-full overflow-hidden rounded-2xl border border-obsidian-900/10 bg-travertine-50 p-2 shadow-lg focus:outline-none"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={PROJECT_1_LANDSCAPE.centralPlay.images[0].src}
                  alt={PROJECT_1_LANDSCAPE.centralPlay.images[0].alt}
                  className="h-full w-full rounded-xl object-cover transition duration-500 group-hover:scale-[1.02]"
                />
                <span className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-obsidian-950/85 text-travertine-50 backdrop-blur-sm transition group-hover:bg-bronze-400 group-hover:text-obsidian-950">
                  <Maximize2 className="h-4 w-4" />
                </span>
              </button>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7">
              <button
                type="button"
                onClick={() => setViewerIndex(1)}
                className="group relative block h-full w-full overflow-hidden rounded-2xl border border-obsidian-900/10 bg-travertine-50 p-2 shadow-lg focus:outline-none"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={PROJECT_1_LANDSCAPE.centralPlay.images[1].src}
                  alt={PROJECT_1_LANDSCAPE.centralPlay.images[1].alt}
                  className="h-full w-full rounded-xl object-cover transition duration-500 group-hover:scale-[1.02]"
                />
                <span className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-obsidian-950/85 text-travertine-50 backdrop-blur-sm transition group-hover:bg-bronze-400 group-hover:text-obsidian-950">
                  <Maximize2 className="h-4 w-4" />
                </span>
              </button>
            </Reveal>
          </div>
          <p className="mt-4 text-xs text-obsidian-800/65">
            {PROJECT_1_LANDSCAPE.centralPlay.caption}
          </p>
        </div>

        <div>
          <SectionHeading
            kicker={PROJECT_1_LANDSCAPE.grandWalk.kicker}
            heading={PROJECT_1_LANDSCAPE.grandWalk.heading}
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {PROJECT_1_LANDSCAPE.grandWalk.images.map((img, idx) => (
              <Reveal key={img.src} delay={idx * 0.06}>
                <button
                  type="button"
                  onClick={() => setViewerIndex(2 + idx)}
                  className="group relative block w-full overflow-hidden rounded-2xl border border-obsidian-900/10 bg-travertine-50 p-2 shadow-lg focus:outline-none"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="aspect-[11/15] w-full rounded-xl object-cover transition duration-500 group-hover:scale-[1.02]"
                  />
                  <span className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-obsidian-950/85 text-travertine-50 backdrop-blur-sm transition group-hover:bg-bronze-400 group-hover:text-obsidian-950">
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
          <p className="mt-4 text-xs text-obsidian-800/65">
            {PROJECT_1_LANDSCAPE.grandWalk.caption}
          </p>
        </div>
      </div>

      <LightboxViewer
        isOpen={viewerIndex !== null}
        onClose={() => setViewerIndex(null)}
        initialIndex={viewerIndex ?? 0}
        items={galleryItems}
      />
    </section>
  );
}
