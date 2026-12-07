export type ProjectStatus = "active" | "coming-soon";

export interface PortfolioProject {
  id: string;
  number: string;
  slug: string;
  status: ProjectStatus;
  title: string;
  subtitle: string;
  location?: string;
  configuration?: string;
  href: string;
}

/**
 * Master portfolio registry designed for 4 planned projects.
 * Project 1 is fully implemented from "High Rise Presentation.pdf".
 * Projects 2, 3, and 4 are architectural placeholders with no invented details.
 */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "project-1",
    number: "01",
    slug: "high-rise-presentation",
    status: "active",
    title: "High Rise Presentation",
    subtitle: "Island flats: an exclusive private lobby for every home",
    location: "Kukatpally – Hi-Tech City · Near IDL Lake · Hyderabad",
    configuration: "3 BHK & 4 BHK · 1,690 – 3,185 sft · 7 Towers · 10.11 Acres",
    href: "/projects/project-1",
  },
  {
    id: "project-2",
    number: "02",
    slug: "project-2",
    status: "coming-soon",
    title: "Project 2",
    subtitle: "Coming Soon",
    href: "/projects/project-2",
  },
  {
    id: "project-3",
    number: "03",
    slug: "project-3",
    status: "coming-soon",
    title: "Project 3",
    subtitle: "Coming Soon",
    href: "/projects/project-3",
  },
  {
    id: "project-4",
    number: "04",
    slug: "project-4",
    status: "coming-soon",
    title: "Project 4",
    subtitle: "Coming Soon",
    href: "/projects/project-4",
  },
];
