"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, Building2, Lock } from "lucide-react";
import { PORTFOLIO_PROJECTS } from "@/data/projects";

interface NavbarProps {
  activeProjectId?: string;
}

const NAV_LINKS = [
  { label: "Overview", href: "#overview" },
  { label: "Location", href: "#location" },
  { label: "Architecture", href: "#usps" },
  { label: "Floor Plans", href: "#floor-plans" },
  { label: "Clubhouse", href: "#clubhouse" },
  { label: "Landscape", href: "#landscape" },
  { label: "Status", href: "#status" },
  { label: "Dossier", href: "#presentation-gallery" },
];

export function Navbar({ activeProjectId = "project-1" }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [portfolioOpen, setPortfolioOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!portfolioOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPortfolioOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [portfolioOpen]);

  const activeProject =
    PORTFOLIO_PROJECTS.find((p) => p.id === activeProjectId) ??
    PORTFOLIO_PROJECTS[0];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-bronze-400/25 bg-obsidian-950/95 py-3 shadow-2xl backdrop-blur-md"
          : "bg-gradient-to-b from-obsidian-950/95 via-obsidian-950/75 to-transparent py-3.5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand & Portfolio Switcher */}
        <div className="flex shrink-0 items-center gap-3">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-travertine-50 focus:outline-none"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-bronze-400/50 bg-obsidian-900 text-bronze-300">
              <Building2 className="h-4 w-4" />
            </span>
            <div className="leading-tight whitespace-nowrap">
              <span className="block font-serif text-base font-semibold tracking-wide text-travertine-50 xl:text-lg">
                High Rise Presentation
              </span>
              <span className="block text-[9px] font-medium uppercase tracking-[0.2em] text-bronze-300 xl:text-[10px]">
                Mekala Vamsi · Project 01
              </span>
            </div>
          </Link>

          {/* Portfolio Switcher */}
          <div className="relative z-40 hidden sm:block">
            <button
              type="button"
              onClick={() => setPortfolioOpen((v) => !v)}
              aria-expanded={portfolioOpen}
              className="flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-travertine-100/20 bg-obsidian-900/90 px-3 py-1.5 text-xs font-medium text-travertine-100 transition hover:border-bronze-400/60 hover:text-bronze-300"
            >
              <span>Projects (1/4)</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${
                  portfolioOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {portfolioOpen ? (
              <>
                <div
                  className="fixed inset-0 z-30"
                  onClick={() => setPortfolioOpen(false)}
                />
                <div className="absolute left-0 z-50 mt-2 w-72 overflow-hidden rounded-xl border border-bronze-400/25 bg-obsidian-950/95 p-2 shadow-2xl backdrop-blur-xl">
                  <p className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-bronze-300">
                    Development Portfolio
                  </p>
                  {PORTFOLIO_PROJECTS.map((proj) => {
                    const isActive = proj.id === activeProject.id;
                    const isComingSoon = proj.status === "coming-soon";
                    return (
                      <Link
                        key={proj.id}
                        href={proj.href}
                        onClick={() => setPortfolioOpen(false)}
                        className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-left transition ${
                          isActive
                            ? "bg-bronze-400/15 text-bronze-300"
                            : "text-travertine-100/85 hover:bg-obsidian-800/80"
                        }`}
                      >
                        <div>
                          <div className="flex items-center gap-2 text-xs font-semibold">
                            <span className="text-bronze-400">
                              {proj.number}
                            </span>
                            <span>{proj.title}</span>
                          </div>
                          <p className="mt-0.5 text-[11px] text-travertine-200/60">
                            {proj.subtitle}
                          </p>
                        </div>
                        {isComingSoon ? (
                          <span className="inline-flex items-center gap-1 rounded-full border border-travertine-200/20 px-2 py-0.5 text-[10px] text-travertine-200/70">
                            <Lock className="h-2.5 w-2.5" /> Soon
                          </span>
                        ) : (
                          <span className="rounded-full bg-bronze-400/20 px-2 py-0.5 text-[10px] font-semibold text-bronze-300">
                            Active
                          </span>
                        )}
                      </Link>
                    );
                  })}
                </div>
              </>
            ) : null}
          </div>
        </div>

        {/* Desktop Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-3.5 lg:flex xl:gap-5"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.14em] text-travertine-100/85 transition hover:text-bronze-300"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="shrink-0 whitespace-nowrap rounded-full bg-bronze-400 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-obsidian-950 transition hover:bg-bronze-300"
          >
            Enquire
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-travertine-100/20 bg-obsidian-900/90 text-travertine-50 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <div className="border-t border-bronze-400/20 bg-obsidian-950/95 px-4 pb-6 pt-4 backdrop-blur-xl lg:hidden">
          <div className="mb-4 rounded-xl border border-travertine-100/15 bg-obsidian-900/85 p-3">
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-bronze-300">
              Portfolio Switcher
            </p>
            <div className="grid grid-cols-2 gap-2">
              {PORTFOLIO_PROJECTS.map((proj) => (
                <Link
                  key={proj.id}
                  href={proj.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg border px-2.5 py-2 text-xs ${
                    proj.id === activeProject.id
                      ? "border-bronze-400/60 bg-bronze-400/15 text-bronze-300"
                      : "border-travertine-100/15 text-travertine-200/75"
                  }`}
                >
                  <span className="font-semibold">
                    {proj.number} · {proj.title}
                  </span>
                  <span className="mt-0.5 block text-[10px] opacity-75">
                    {proj.status === "active" ? "Live Project" : "Coming Soon"}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <nav className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg border border-travertine-100/15 px-3 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-travertine-100 hover:border-bronze-400/50 hover:text-bronze-300"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="mt-4 block w-full rounded-full bg-bronze-400 py-3 text-center text-xs font-semibold uppercase tracking-[0.18em] text-obsidian-950"
          >
            Request a Site Visit
          </a>
        </div>
      ) : null}
    </header>
  );
}
