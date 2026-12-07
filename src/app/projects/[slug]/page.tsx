import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Lock, Building2 } from "lucide-react";
import { PORTFOLIO_PROJECTS } from "@/data/projects";

export function generateStaticParams() {
  return PORTFOLIO_PROJECTS.filter((p) => p.status === "coming-soon").map(
    (p) => ({
      slug: p.id,
    })
  );
}

export default async function ComingSoonProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PORTFOLIO_PROJECTS.find(
    (p) => (p.id === slug || p.slug === slug) && p.status === "coming-soon"
  );

  if (!project) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col justify-between bg-obsidian-950 px-4 py-12 text-travertine-50 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-4xl items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-travertine-100/20 bg-obsidian-900/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-travertine-100 transition hover:border-bronze-400 hover:text-bronze-300"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Project 01</span>
        </Link>
        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-bronze-300">
          Portfolio · {project.number} of 04
        </span>
      </div>

      <main className="mx-auto my-auto max-w-2xl py-20 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-bronze-400/35 bg-obsidian-900 text-bronze-300">
          <Lock className="h-7 w-7" />
        </div>
        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.24em] text-bronze-300">
          Future Development Slot
        </p>
        <h1 className="mt-3 font-serif text-4xl font-medium text-travertine-50 sm:text-5xl">
          {project.title} — Coming Soon
        </h1>
        <p className="mt-4 text-base leading-relaxed text-travertine-200/75">
          This architectural slot is reserved in the four-project portfolio. Project details, renders, and floor plans will be added once the official presentation is released.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {PORTFOLIO_PROJECTS.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition ${
                item.status === "active"
                  ? "bg-bronze-400 text-obsidian-950 hover:bg-bronze-300"
                  : item.id === project.id
                  ? "border border-bronze-400/60 bg-obsidian-900 text-bronze-300"
                  : "border border-travertine-100/15 bg-obsidian-900/50 text-travertine-200/75 hover:border-travertine-100/35"
              }`}
            >
              <Building2 className="h-3.5 w-3.5" />
              <span>
                {item.number} · {item.title}
              </span>
            </Link>
          ))}
        </div>
      </main>

      <footer className="mx-auto w-full max-w-4xl border-t border-travertine-100/10 pt-6 text-center text-xs text-travertine-200/50">
        Buildcraft Solutions · Modular Portfolio Architecture (Projects 01–04)
      </footer>
    </div>
  );
}
