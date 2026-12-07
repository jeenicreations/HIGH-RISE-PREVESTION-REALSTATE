import Link from "next/link";
import { PORTFOLIO_PROJECTS } from "@/data/projects";
import { PROJECT_1_CONTACT_CONFIG } from "@/data/project1";

export function Footer() {
  return (
    <footer className="border-t border-bronze-400/20 bg-obsidian-950 text-travertine-200">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-bronze-300">
              {PROJECT_1_CONTACT_CONFIG.developerLabel}
            </p>
            <h3 className="mt-2 font-serif text-3xl font-medium text-travertine-50">
              High Rise Presentation
            </h3>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-travertine-200/75">
              Island flats: an exclusive private lobby for every home. Located
              at Kukatpally – Hi-Tech City · Near IDL Lake · Hyderabad.
            </p>
            <div className="mt-5 flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={PROJECT_1_CONTACT_CONFIG.advisorPhoto}
                alt={PROJECT_1_CONTACT_CONFIG.contactName}
                className="h-11 w-11 rounded-full border border-bronze-400/50 object-cover object-top"
              />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-travertine-50">
                  {PROJECT_1_CONTACT_CONFIG.contactName}
                </p>
                <p className="text-[11px] text-bronze-300">
                  Project Point of Contact
                </p>
              </div>
            </div>
            <p className="mt-5 inline-block rounded border border-travertine-200/20 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-travertine-200/65">
              STRICTLY FOR INTERNAL USE ONLY
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-bronze-300">
              Four-Project Portfolio
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {PORTFOLIO_PROJECTS.map((project) => (
                <li key={project.id}>
                  <Link
                    href={project.href}
                    className="group flex items-center justify-between rounded-lg border border-travertine-100/10 bg-obsidian-900/60 px-3 py-2 transition hover:border-bronze-400/40"
                  >
                    <span className="font-medium text-travertine-100 group-hover:text-bronze-300">
                      {project.number} · {project.title}
                    </span>
                    <span className="text-[11px] uppercase tracking-wider text-travertine-200/60">
                      {project.status === "active" ? "Project 1" : "Coming Soon"}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-bronze-300">
              Sections
            </p>
            <ul className="mt-4 space-y-2 text-sm text-travertine-200/80">
              <li>
                <a href="#overview" className="hover:text-bronze-300">
                  Overview & Master Plan
                </a>
              </li>
              <li>
                <a href="#location" className="hover:text-bronze-300">
                  Location Advantage
                </a>
              </li>
              <li>
                <a href="#usps" className="hover:text-bronze-300">
                  Architectural Distinctions
                </a>
              </li>
              <li>
                <a href="#floor-plans" className="hover:text-bronze-300">
                  Apartment Floor Plans (22 Units)
                </a>
              </li>
              <li>
                <a href="#clubhouse" className="hover:text-bronze-300">
                  Clubhouse & Landscape
                </a>
              </li>
              <li>
                <a href="#status" className="hover:text-bronze-300">
                  Construction & Approvals
                </a>
              </li>
              <li>
                <a href="#presentation-gallery" className="hover:text-bronze-300">
                  Complete 42-Page Presentation
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-travertine-100/10 pt-6 text-xs leading-relaxed text-travertine-200/60">
          <p>{PROJECT_1_CONTACT_CONFIG.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
