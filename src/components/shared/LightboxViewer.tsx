"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
  Layers,
  MapPin,
  FileText,
} from "lucide-react";

export interface LightboxItem {
  id: string;
  title: string;
  subtitle?: string;
  badge?: string;
  image: string;
  alt: string;
  secondaryImage?: string;
  secondaryLabel?: string;
  fullSlideImage?: string;
  meta?: { label: string; value: string }[];
  footnote?: string;
}

interface LightboxViewerProps {
  items: LightboxItem[];
  initialIndex: number;
  isOpen: boolean;
  onClose: () => void;
}

export function LightboxViewer({
  items,
  initialIndex,
  isOpen,
  onClose,
}: LightboxViewerProps) {
  const [index, setIndex] = useState(initialIndex);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [viewMode, setViewMode] = useState<"primary" | "secondary" | "slide">(
    "primary"
  );

  const dragStartRef = useRef<{
    x: number;
    y: number;
    panX: number;
    panY: number;
  } | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (isOpen) {
      setIndex(initialIndex);
      setZoom(1);
      setPan({ x: 0, y: 0 });
      setViewMode("primary");
    }
  }, [initialIndex, isOpen]);

  const currentItem = items[index];

  const resetZoom = useCallback(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, []);

  const goPrev = useCallback(() => {
    setIndex((prev) => (prev - 1 + items.length) % items.length);
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setViewMode("primary");
  }, [items.length]);

  const goNext = useCallback(() => {
    setIndex((prev) => (prev + 1) % items.length);
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setViewMode("primary");
  }, [items.length]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") goPrev();
      else if (e.key === "ArrowRight") goNext();
      else if (e.key === "+" || e.key === "=")
        setZoom((z) => Math.min(3.5, Number((z + 0.5).toFixed(2))));
      else if (e.key === "-")
        setZoom((z) => {
          const next = Math.max(1, Number((z - 0.5).toFixed(2)));
          if (next === 1) setPan({ x: 0, y: 0 });
          return next;
        });
      else if (e.key === "0") resetZoom();
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, onClose, goPrev, goNext, resetZoom]);

  if (!isOpen || !currentItem) return null;

  const activeImage =
    viewMode === "secondary" && currentItem.secondaryImage
      ? currentItem.secondaryImage
      : viewMode === "slide" && currentItem.fullSlideImage
      ? currentItem.fullSlideImage
      : currentItem.image;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (zoom <= 1) return;
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setPan({
      x: dragStartRef.current.panX + dx,
      y: dragStartRef.current.panY + dy,
    });
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    dragStartRef.current = null;
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (zoom > 1 || e.touches.length !== 1) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (zoom > 1 || !touchStartRef.current || e.changedTouches.length !== 1)
      return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx > 0) goPrev();
      else goNext();
    }
    touchStartRef.current = null;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={currentItem.title}
      className="fixed inset-0 z-50 flex flex-col bg-obsidian-950/95 text-travertine-50 backdrop-blur-md"
    >
      {/* Top Toolbar */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-travertine-100/15 bg-obsidian-950/95 px-4 py-3 sm:px-6">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2.5">
            {currentItem.badge ? (
              <span className="shrink-0 rounded-full border border-bronze-400/40 bg-bronze-400/15 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-bronze-300">
                {currentItem.badge}
              </span>
            ) : null}
            <span className="text-xs font-medium text-travertine-200/70">
              {index + 1} / {items.length}
            </span>
          </div>
          <h3 className="mt-1 truncate font-serif text-lg font-medium text-travertine-50 sm:text-xl">
            {currentItem.title}
          </h3>
          {currentItem.subtitle ? (
            <p className="truncate text-xs text-travertine-200/70">
              {currentItem.subtitle}
            </p>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {currentItem.secondaryImage || currentItem.fullSlideImage ? (
            <div className="flex items-center rounded-lg border border-travertine-100/15 bg-obsidian-900 p-1 text-xs">
              <button
                type="button"
                onClick={() => {
                  setViewMode("primary");
                  resetZoom();
                }}
                className={`flex items-center gap-1 rounded-md px-2.5 py-1 transition ${
                  viewMode === "primary"
                    ? "bg-bronze-400 font-semibold text-obsidian-950"
                    : "text-travertine-200 hover:text-white"
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                <span>Plan</span>
              </button>
              {currentItem.secondaryImage ? (
                <button
                  type="button"
                  onClick={() => {
                    setViewMode("secondary");
                    resetZoom();
                  }}
                  className={`flex items-center gap-1 rounded-md px-2.5 py-1 transition ${
                    viewMode === "secondary"
                      ? "bg-bronze-400 font-semibold text-obsidian-950"
                      : "text-travertine-200 hover:text-white"
                  }`}
                >
                  <MapPin className="h-3.5 w-3.5" />
                  <span>{currentItem.secondaryLabel ?? "Key Plan"}</span>
                </button>
              ) : null}
              {currentItem.fullSlideImage ? (
                <button
                  type="button"
                  onClick={() => {
                    setViewMode("slide");
                    resetZoom();
                  }}
                  className={`flex items-center gap-1 rounded-md px-2.5 py-1 transition ${
                    viewMode === "slide"
                      ? "bg-bronze-400 font-semibold text-obsidian-950"
                      : "text-travertine-200 hover:text-white"
                  }`}
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>PDF Slide</span>
                </button>
              ) : null}
            </div>
          ) : null}

          <div className="flex items-center gap-1 rounded-lg border border-travertine-100/15 bg-obsidian-900 p-1">
            <button
              type="button"
              onClick={() =>
                setZoom((z) => {
                  const next = Math.max(1, Number((z - 0.5).toFixed(2)));
                  if (next === 1) setPan({ x: 0, y: 0 });
                  return next;
                })
              }
              aria-label="Zoom out"
              className="rounded-md p-1.5 text-travertine-100 hover:bg-obsidian-800 disabled:opacity-40"
              disabled={zoom <= 1}
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <span className="min-w-[3rem] text-center text-xs font-semibold tabular-nums">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() =>
                setZoom((z) => Math.min(3.5, Number((z + 0.5).toFixed(2))))
              }
              aria-label="Zoom in"
              className="rounded-md p-1.5 text-travertine-100 hover:bg-obsidian-800 disabled:opacity-40"
              disabled={zoom >= 3.5}
            >
              <ZoomIn className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={resetZoom}
              aria-label="Reset zoom"
              className="rounded-md p-1.5 text-travertine-100 hover:bg-obsidian-800"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close viewer"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-travertine-100/20 bg-obsidian-900 text-travertine-100 transition hover:border-bronze-400 hover:text-bronze-300"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Main Viewport */}
      <div className="flex min-h-0 flex-1 overflow-hidden">
        {/* Image Canvas + Left/Right Arrows */}
        <div className="relative flex min-h-0 flex-1 overflow-hidden">
          {items.length > 1 ? (
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous item"
              className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-travertine-100/20 bg-obsidian-950/90 text-travertine-100 shadow-lg backdrop-blur-sm transition hover:border-bronze-400 hover:text-bronze-300 sm:left-5"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          ) : null}

          <div
            className={`flex h-full w-full select-none items-center justify-center overflow-hidden px-14 py-4 sm:px-20 sm:py-6 ${
              zoom > 1 ? (isDragging ? "cursor-grabbing" : "cursor-grab") : "cursor-zoom-in"
            }`}
            onClick={() => {
              if (zoom === 1) setZoom(2);
            }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="flex h-full w-full items-center justify-center transition-transform duration-150 ease-out"
              style={{
                transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeImage}
                alt={currentItem.alt}
                draggable={false}
                className="max-h-full max-w-full rounded-lg bg-white object-contain shadow-2xl"
              />
            </div>
          </div>

          {items.length > 1 ? (
            <button
              type="button"
              onClick={goNext}
              aria-label="Next item"
              className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-travertine-100/20 bg-obsidian-950/90 text-travertine-100 shadow-lg backdrop-blur-sm transition hover:border-bronze-400 hover:text-bronze-300 sm:right-5"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          ) : null}
        </div>

        {/* Specifications Sidebar */}
        {currentItem.meta && currentItem.meta.length > 0 ? (
          <aside className="hidden w-80 shrink-0 flex-col justify-between overflow-y-auto border-l border-travertine-100/15 bg-obsidian-900/90 p-6 lg:flex">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze-300">
                Unit Specifications
              </p>
              <dl className="mt-4 space-y-3.5">
                {currentItem.meta.map((m) => (
                  <div
                    key={m.label}
                    className="border-b border-travertine-100/15 pb-2.5"
                  >
                    <dt className="text-[11px] uppercase tracking-wider text-travertine-200/60">
                      {m.label}
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium text-travertine-50">
                      {m.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="space-y-3 pt-4">
              {currentItem.footnote ? (
                <p className="text-xs leading-relaxed text-travertine-200/70">
                  {currentItem.footnote}
                </p>
              ) : null}
              <p className="flex items-center gap-1.5 text-[11px] text-bronze-300/90">
                <Maximize2 className="h-3.5 w-3.5" />
                Click image or use + / − to zoom and drag to inspect dimensions.
              </p>
            </div>
          </aside>
        ) : null}
      </div>

      <div className="shrink-0 border-t border-travertine-100/15 bg-obsidian-950/95 px-4 py-2.5 text-center text-xs text-travertine-200/70 sm:px-6">
        {currentItem.meta && currentItem.meta.length > 0 ? (
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 lg:hidden">
            {currentItem.meta.slice(0, 4).map((m) => (
              <span key={m.label}>
                <strong className="text-bronze-300">{m.label}:</strong> {m.value}
              </span>
            ))}
          </div>
        ) : null}
        <p className="mt-0.5 text-[11px] text-travertine-200/60">
          Swipe left/right on mobile or use arrow keys · Tap zoom controls to inspect fine details
        </p>
      </div>
    </div>
  );
}
