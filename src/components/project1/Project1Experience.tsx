import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { HeroSection } from "@/components/project1/HeroSection";
import { OverviewSection } from "@/components/project1/OverviewSection";
import { LocationSection } from "@/components/project1/LocationSection";
import { UspSection } from "@/components/project1/UspSection";
import { FloorPlansSection } from "@/components/project1/FloorPlansSection";
import { ClubhouseSection } from "@/components/project1/ClubhouseSection";
import { LandscapeSection } from "@/components/project1/LandscapeSection";
import { StatusAndApprovalsSection } from "@/components/project1/StatusAndApprovalsSection";
import { PresentationGallerySection } from "@/components/project1/PresentationGallerySection";
import { ContactSection } from "@/components/project1/ContactSection";

export function Project1Experience() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ApartmentComplex",
    name: "High Rise Presentation",
    description:
      "Island flats: an exclusive private lobby for every home. 3 BHK & 4 BHK (1,690 – 3,185 sft) across 7 towers on 10.11 acres near IDL Lake, Kukatpally, Hyderabad.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kukatpally, Near IDL Lake",
      addressRegion: "Hyderabad, Telangana",
      addressCountry: "IN",
    },
    numberOfAccommodationUnits: "4 to 8 flats per floor across 7 towers (A to G)",
  };

  return (
    <div className="min-h-screen bg-travertine-100 text-obsidian-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Navbar activeProjectId="project-1" />
      <main>
        <HeroSection />
        <OverviewSection />
        <LocationSection />
        <UspSection />
        <FloorPlansSection />
        <ClubhouseSection />
        <LandscapeSection />
        <StatusAndApprovalsSection />
        <PresentationGallerySection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
