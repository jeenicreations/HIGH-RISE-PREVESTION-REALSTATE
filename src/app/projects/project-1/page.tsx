import type { Metadata } from "next";
import { Project1Experience } from "@/components/project1/Project1Experience";

export const metadata: Metadata = {
  title: "Project 01 — High Rise Presentation | Island Flats, Kukatpally, Hyderabad",
  description:
    "Project 01 of 4: High Rise Presentation — Island flats with an exclusive private lobby for every home near IDL Lake, Kukatpally, Hyderabad.",
};

export default function Project1Page() {
  return <Project1Experience />;
}
