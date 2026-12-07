export type FacingDirection = "East" | "West";
export type BHKCategory = "3 BHK" | "4 BHK";
export type TowerLetter = "A" | "B" | "C" | "D" | "E" | "F" | "G";

export interface FloorPlanUnit {
  id: string;
  pageNumber: number;
  sizeSft: number;
  sizeLabel: string;
  bhkCategory: BHKCategory;
  typeLabel: string;
  facing: FacingDirection;
  towers: TowerLetter[];
  towersLabel: string;
  balconyDirection?: string;
  lobbyAreaApprox: string;
  lobbyDimensions: string;
  lobbyNote: string;
  specialNote?: string;
  keyPlanLabel: string;
  footerNote: string;
  floorPlanImage: string;
  keyPlanImage: string;
  fullPageImage: string;
}

export interface PresentationSlide {
  pageNumber: number;
  title: string;
  category:
    | "Hero & Overview"
    | "Location & Master Plan"
    | "Unique Selling Points"
    | "Floor Plans"
    | "Clubhouse & Landscape"
    | "Status, Approvals & Contact";
  image: string;
}

/**
 * Editable Contact Configuration (PDF Page 42 reference)
 * Name & portrait provided by project owner; remaining fields stay editable until official launch details are provided.
 */
export const PROJECT_1_CONTACT_CONFIG = {
  contactName: "MEKALA VAMSI",
  advisorPhoto: "/projects/project-1/assets/mekala-vamsi.jpg",
  email: "[email]",
  officeAddress: "[office address]",
  whatsappNumber: "", // e.g., "9198XXXXXXXX" — leave empty until official number is configured
  siteProgressVideoUrl: "", // PDF Page 40: "[Site progress video: link to be added]"
  developerLabel: "Buildcraft Solutions Kukatpally",
  disclaimer:
    "This presentation is for information only. Plans, areas, amenities and timelines are subject to change and to final approvals. Renders are artist’s impressions.",
};

export const PROJECT_1_HERO = {
  eyebrow: "KUKATPALLY – HI-TECH CITY · NEAR IDL LAKE · HYDERABAD",
  title: "HIGH RISE PRESENTATION",
  subtitle: "Island flats: an exclusive private lobby for every home",
  highlights: [
    "Island flats",
    "Vastu compliant",
    "Only 4 to 8 flats per floor",
    "3.15 m floor height",
  ],
  configuration: "3 BHK & 4 BHK · 1,690 – 3,185 sft · 7 towers · 10.11 acres",
  footnote: "Renders are artist’s impressions",
  heroImage: "/projects/project-1/assets/hero-page-01.webp",
};

export const PROJECT_1_OVERVIEW = {
  kicker: "PROJECT AT A GLANCE",
  heading: "Seven towers on 10.11 acres",
  metrics: [
    { value: "10.11", label: "acres of land" },
    { value: "7", label: "towers, A to G" },
    { value: "32", label: "residential floors" },
    { value: "3.15 m", label: "floor height" },
    { value: "Island flats", label: "an exclusive lobby for each flat" },
    {
      value: "6 m stilt",
      label: "vehicle-free podium with 1 lakh+ sft of amenities",
    },
    { value: "70,000", label: "sft clubhouse, G+8 floors" },
    { value: "4 to 8", label: "flats per floor in a tower" },
  ],
  badges: [
    "Vastu compliant",
    "No opposite flats",
    "3 BHK and 4 BHK · 1,690 to 3,185 sft",
  ],
  footnote: "Figures are subject to final approvals",
  masterPlan: {
    kicker: "MASTER PLAN",
    heading: "Towers around one grand courtyard",
    points: [
      "Seven towers, A to G, placed around a grand courtyard.",
      "Homes look out over the courtyard and the landscape.",
      "Frontage on a 100 ft wide road.",
      "G+8 clubhouse with a terrace infinity pool",
      "Vastu compliant planning.",
      "No opposite flats.",
    ],
    footnote: "Subject to final approvals",
    image: "/projects/project-1/assets/master-plan.webp",
    fullPageImage: "/projects/project-1/pages/page-04.webp",
  },
  phasing: {
    kicker: "PHASING",
    heading: "Built in two phases",
    phases: [
      {
        name: "PHASE 1",
        towers: "Towers A, B, C, D",
        details: "3 BHK and 4 BHK, 1,690 to 3,185 sft.",
      },
      {
        name: "PHASE 2",
        towers: "Towers E, F, G",
        details: "3 BHK and 4 BHK, 1,690 to 3,185 sft.",
      },
    ],
    footnote: "Buildcraft Solutions Kukatpally",
  },
  sevenReasons: {
    kicker: "WHY THIS PROJECT",
    heading: "Seven reasons to choose this project",
    reasons: [
      "Island flats with an exclusive lobby",
      "3.15 m floor height",
      "A raised ground floor",
      "A vehicle-free stilt full of amenities",
      "Theme-based design",
      "Only 4 to 8 flats a floor, with no opposite flats",
      "Vastu compliant",
    ],
  },
};

export const PROJECT_1_LOCATION = {
  kicker: "LOCATION",
  heading: "In the heart of Kukatpally, near IDL Lake",
  mapImage: "/projects/project-1/assets/location-map.webp",
  fullPageImage: "/projects/project-1/pages/page-02.webp",
  footnote:
    "Distances are straight-line and approximate · Buildcraft Solutions Kukatpally",
  categories: [
    {
      id: "roads",
      title: "ROADS",
      items: [
        "100 ft road along the frontage, plus the new access road at the side",
        "IDL Lake Road 0.5 km",
        "Green Hills Road 0.8 km",
        "Kukatpally Highway 0.9 km",
      ],
    },
    {
      id: "lake",
      title: "IDL LAKE",
      items: ["About 0.5 km away, right beside the project"],
    },
    {
      id: "schools",
      title: "SCHOOLS",
      items: [
        "Narayana High School 0.8 km",
        "Kennedy High 1.7 km",
        "DAV Public School 2.0 km",
      ],
    },
    {
      id: "hospitals",
      title: "HOSPITALS",
      items: [
        "Yashoda Hospitals 3.1 km",
        "People's 0.8 km",
        "OMNI 1.0 km",
        "Ramdev Rao 1.5 km",
      ],
    },
    {
      id: "it-hubs",
      title: "IT HUBS AND JUNCTIONS",
      items: [
        "Kukatpally Junction 1.0 km",
        "Balanagar Junction 1.4 km",
        "JNTU 3.2 km",
        "HITEC City ≈ 4 km",
        "Raidurg ≈ 7 km",
      ],
    },
    {
      id: "malls",
      title: "MALLS",
      items: [
        "Lake Shore Mall 1.6 km",
        "Ashoka One Mall 1.0 km",
        "Lulu Mall 2.2 km",
        "Nexus Hyderabad Mall 2.2 km",
      ],
    },
  ],
};

export const PROJECT_1_USPS = {
  usp1: {
    kicker: "USP 1 · ISLAND FLATS",
    heading: "Every flat has its own private lobby",
    image: "/projects/project-1/assets/usp-private-lobby.webp",
    imageCaption: "Entrance lobby, 6'6\" × 13'0\" · Artist's impression",
    footnote: "Lobby sizes vary by unit; see the unit plans",
    cards: [
      {
        title: "Free of cost",
        body: "For every flat, the lobby is ₹0. It is outside the saleable area, so you pay only for your flat.",
      },
      {
        title: "Usable space, and it stays yours",
        body: "Private to your flat. Use it for decor, a small landscaped porch or storage.",
      },
      {
        title: "≈ 78 to 165 sft",
        body: "The smallest lobby is about 78 sft (6'6\" × 12'0\"); the largest is about 165 sft (8'0\" × 20'8\").",
      },
    ],
  },
  usp2And3: {
    kicker: "USP 2 AND 3 · HEIGHT",
    heading: "Taller floors heights, and a ground floor that starts high",
    footnote: "Diagrams are indicative, not to scale",
    floorHeight: {
      title: "3.15 m (10 ft 4 in) floor height",
      body: "Against 3.0 m (9 ft 10 in) to other projects. Rooms feel bigger, with better ventilation.",
      image: "/projects/project-1/assets/usp-height-comparison.webp",
    },
    raisedGround: {
      title: "Our ground floor is their second floor",
      body: "Even the lowest home here starts at the height of another project’s second floor.",
      image: "/projects/project-1/assets/usp-ground-floor.webp",
    },
  },
  usp4: {
    kicker: "USP 4 · VEHICLE-FREE STILT",
    heading: "A vehicle-free stilt, all amenities and no parking",
    image: "/projects/project-1/assets/usp-vehicle-free-stilt.webp",
    statHeadline: "1 lakh+ sft",
    statSubline: "of amenities under the towers",
    features: [
      {
        title: "Pickleball court",
        body: "Play in the shade, right below home",
      },
      {
        title: "Gaming zones",
        body: "Indoor play for all ages",
      },
      {
        title: "Themed zones",
        body: "A dedicated space for activities",
      },
      {
        title: "And many more",
        body: "Amenity zones under every tower",
      },
    ],
    pills: [
      "6 m stilt",
      "Podium and stilt: no cars, no noise",
      "2 entrances with an express ramp from Cellar 1 & Podium",
    ],
    footnote: "Artist's impression · Indicative and subject to change",
  },
  usp5: {
    kicker: "USP 5 · THEME-BASED DESIGN",
    heading: "Theme-based design, across the project",
    cards: [
      {
        title: "Themed parts",
        body: "Some parts of the project are designed around a theme.",
      },
      {
        title: "Other concepts",
        body: "More design concepts are planned alongside the themes.",
      },
      {
        title: "Spread throughout",
        body: "They are allocated across the whole project, not in one corner.",
      },
    ],
    footnote: "Details to follow · Indicative and subject to change",
  },
  usp6: {
    kicker: "USP 6 · LOW-DENSITY FLOORS",
    heading: "Only 4 to 8 flats on a floor",
    subline:
      "Fewer neighbours on every floor and no opposite flats: more privacy, more calm.",
    footnote: "Sketches are indicative · As per the current site plan",
    tiers: [
      {
        count: "4",
        label: "flats per floor",
        towers: "Towers B and F",
        image: "/projects/project-1/assets/usp-density-4.webp",
      },
      {
        count: "6",
        label: "flats per floor",
        towers: "Tower D",
        image: "/projects/project-1/assets/usp-density-6.webp",
      },
      {
        count: "8",
        label: "flats per floor",
        towers: "Towers A, C, E and G",
        image: "/projects/project-1/assets/usp-density-8.webp",
      },
    ],
  },
  usp7: {
    kicker: "USP 7 · VASTU",
    heading: "Vastu compliant",
    body: "Every flat in every tower is planned to Vastu, in east-facing and west-facing options.",
    image: "/projects/project-1/assets/usp-vastu-compass.webp",
    footnote: "Buildcraft Solutions Kukatpally",
  },
  competition: {
    kicker: "VERSUS THE COMPETITION",
    heading: "Four things the competition is not giving",
    image: "/projects/project-1/assets/competition-elevation.webp",
    rows: [
      {
        feature: "Floor height",
        thisProject: "3.15 m on every floor",
        competition: "Not offered",
      },
      {
        feature: "Private lobby for each flat",
        thisProject: "Yes, free and outside saleable area",
        competition: "Not offered",
      },
      {
        feature: "Island flat layout",
        thisProject: "Yes, across the project",
        competition: "Not offered",
      },
      {
        feature: "Stilt amenities",
        thisProject: "6 m vehicle-free stilt, 1 lakh+ sft of amenities",
        competition: "Not offered",
      },
    ],
    note: "And all four come at no extra cost to the buyer.",
    footnote:
      "Comparison based on our team’s market study; buyers should verify competitor details",
  },
};

export const PROJECT_1_UNIT_SUMMARY = {
  heading: "Eight sizes, from 1,690 to 3,185 sft",
  footnote:
    "Every flat is an island flat; the lobby is free of cost and usable space · Lobby sizes are approximate and vary by unit position",
  rows: [
    {
      size: "1,690 sft",
      type: "3 BHK",
      towers: "A, C, E, G",
      lobbySize: "≈ 78 to 98 sft",
    },
    {
      size: "1,885 sft",
      type: "3 BHK",
      towers: "A, C, E, G",
      lobbySize: "≈ 85 sft",
    },
    {
      size: "1,950 sft",
      type: "3 BHK + powder room",
      towers: "A, C, D, E, G",
      lobbySize: "≈ 85 sft",
    },
    {
      size: "2,450 sft",
      type: "3 BHK + powder room",
      towers: "A, C, D, E, G",
      lobbySize: "≈ 78 to 91 sft",
    },
    {
      size: "2,535 sft",
      type: "3 BHK + powder room",
      towers: "A, C, E, G",
      lobbySize: "≈ 91 sft",
    },
    {
      size: "2,885 sft",
      type: "4 BHK",
      towers: "D",
      lobbySize: "≈ 91 sft",
    },
    {
      size: "2,920 sft",
      type: "4 BHK",
      towers: "B, F",
      lobbySize: "≈ 120 to 165 sft",
    },
    {
      size: "3,185 sft",
      type: "4 BHK + maid room",
      towers: "B, F",
      lobbySize: "≈ 94 to 130 sft",
    },
  ],
};

export const PROJECT_1_FLOOR_PLANS: FloorPlanUnit[] = [
  {
    id: "p15-1690-east-ag",
    pageNumber: 15,
    sizeSft: 1690,
    sizeLabel: "1,690 sft",
    bhkCategory: "3 BHK",
    typeLabel: "3 BHK",
    facing: "East",
    towers: ["A", "G"],
    towersLabel: "TOWERS A, G",
    lobbyAreaApprox: "≈ 78 sft",
    lobbyDimensions: "6'6\" × 12'0\", in addition to the flat area and not charged",
    lobbyNote: "Free exclusive lobby outside saleable area",
    keyPlanLabel: "East-facing flats in Towers A, G",
    footerNote: "East-facing unit · Vastu compliant · Lobby size varies by unit position",
    floorPlanImage: "/projects/project-1/floor-plans/plan-p15.webp",
    keyPlanImage: "/projects/project-1/key-plans/key-p15.webp",
    fullPageImage: "/projects/project-1/pages/page-15.webp",
  },
  {
    id: "p16-1690-west-ce",
    pageNumber: 16,
    sizeSft: 1690,
    sizeLabel: "1,690 sft",
    bhkCategory: "3 BHK",
    typeLabel: "3 BHK",
    facing: "West",
    towers: ["C", "E"],
    towersLabel: "TOWERS C, E",
    lobbyAreaApprox: "≈ 98 sft",
    lobbyDimensions: "6'6\" × 15'0\", in addition to the flat area and not charged",
    lobbyNote: "Free exclusive lobby outside saleable area",
    keyPlanLabel: "West-facing flats in Towers C, E",
    footerNote: "West-facing unit · Vastu compliant · Lobby size varies by unit position",
    floorPlanImage: "/projects/project-1/floor-plans/plan-p16.webp",
    keyPlanImage: "/projects/project-1/key-plans/key-p16.webp",
    fullPageImage: "/projects/project-1/pages/page-16.webp",
  },
  {
    id: "p17-1885-east-ce",
    pageNumber: 17,
    sizeSft: 1885,
    sizeLabel: "1,885 sft",
    bhkCategory: "3 BHK",
    typeLabel: "3 BHK",
    facing: "East",
    towers: ["C", "E"],
    towersLabel: "TOWERS C, E",
    lobbyAreaApprox: "≈ 85 sft",
    lobbyDimensions: "6'6\" × 13'0\", in addition to the flat area and not charged",
    lobbyNote: "Free exclusive lobby outside saleable area",
    keyPlanLabel: "East-facing flats in Towers C, E",
    footerNote: "East-facing unit · Vastu compliant · Lobby size varies by unit position",
    floorPlanImage: "/projects/project-1/floor-plans/plan-p17.webp",
    keyPlanImage: "/projects/project-1/key-plans/key-p17.webp",
    fullPageImage: "/projects/project-1/pages/page-17.webp",
  },
  {
    id: "p18-1885-west-ag",
    pageNumber: 18,
    sizeSft: 1885,
    sizeLabel: "1,885 sft",
    bhkCategory: "3 BHK",
    typeLabel: "3 BHK",
    facing: "West",
    towers: ["A", "G"],
    towersLabel: "TOWERS A, G",
    lobbyAreaApprox: "≈ 85 sft",
    lobbyDimensions: "6'6\" × 13'0\", in addition to the flat area and not charged",
    lobbyNote: "Free exclusive lobby outside saleable area",
    keyPlanLabel: "West-facing flats in Towers A, G",
    footerNote: "West-facing unit · Vastu compliant · Lobby size varies by unit position",
    floorPlanImage: "/projects/project-1/floor-plans/plan-p18.webp",
    keyPlanImage: "/projects/project-1/key-plans/key-p18.webp",
    fullPageImage: "/projects/project-1/pages/page-18.webp",
  },
  {
    id: "p19-1950-east-acdeg",
    pageNumber: 19,
    sizeSft: 1950,
    sizeLabel: "1,950 sft",
    bhkCategory: "3 BHK",
    typeLabel: "3 BHK + powder room",
    facing: "East",
    towers: ["A", "C", "D", "E", "G"],
    towersLabel: "TOWERS A, C, D, E, G",
    lobbyAreaApprox: "≈ 85 sft",
    lobbyDimensions: "6'6\" × 13'0\", in addition to the flat area and not charged",
    lobbyNote: "Free exclusive lobby outside saleable area",
    keyPlanLabel: "East-facing flats in Towers A, C, D, E, G",
    footerNote: "East-facing unit · Vastu compliant · Lobby size varies by unit position",
    floorPlanImage: "/projects/project-1/floor-plans/plan-p19.webp",
    keyPlanImage: "/projects/project-1/key-plans/key-p19.webp",
    fullPageImage: "/projects/project-1/pages/page-19.webp",
  },
  {
    id: "p20-1950-west-aceg",
    pageNumber: 20,
    sizeSft: 1950,
    sizeLabel: "1,950 sft",
    bhkCategory: "3 BHK",
    typeLabel: "3 BHK + powder room",
    facing: "West",
    towers: ["A", "C", "E", "G"],
    towersLabel: "TOWERS A, C, E, G",
    lobbyAreaApprox: "≈ 85 sft",
    lobbyDimensions: "6'6\" × 13'0\", in addition to the flat area and not charged",
    lobbyNote: "Free exclusive lobby outside saleable area",
    keyPlanLabel: "West-facing flats in Towers A, C, E, G",
    footerNote: "West-facing unit · Vastu compliant · Lobby size varies by unit position",
    floorPlanImage: "/projects/project-1/floor-plans/plan-p20.webp",
    keyPlanImage: "/projects/project-1/key-plans/key-p20.webp",
    fullPageImage: "/projects/project-1/pages/page-20.webp",
  },
  {
    id: "p21-2450-east-acg",
    pageNumber: 21,
    sizeSft: 2450,
    sizeLabel: "2,450 sft",
    bhkCategory: "3 BHK",
    typeLabel: "3 BHK + powder room",
    facing: "East",
    towers: ["A", "C", "G"],
    towersLabel: "TOWERS A, C, G",
    balconyDirection: "Balcony on the south",
    lobbyAreaApprox: "≈ 78 sft",
    lobbyDimensions: "6'6\" × 12'0\", in addition to the flat area and not charged",
    lobbyNote: "Free exclusive lobby outside saleable area",
    keyPlanLabel: "East-facing flats in Towers A, C, G",
    footerNote:
      "East-facing unit · Balcony on the south · Vastu compliant · Lobby size varies by unit position",
    floorPlanImage: "/projects/project-1/floor-plans/plan-p21.webp",
    keyPlanImage: "/projects/project-1/key-plans/key-p21.webp",
    fullPageImage: "/projects/project-1/pages/page-21.webp",
  },
  {
    id: "p22-2450-east-cde",
    pageNumber: 22,
    sizeSft: 2450,
    sizeLabel: "2,450 sft",
    bhkCategory: "3 BHK",
    typeLabel: "3 BHK + powder room",
    facing: "East",
    towers: ["C", "D", "E"],
    towersLabel: "TOWERS C, D, E",
    balconyDirection: "Balcony on the west",
    lobbyAreaApprox: "≈ 91 sft",
    lobbyDimensions: "6'6\" × 14'0\", in addition to the flat area and not charged",
    lobbyNote: "Free exclusive lobby outside saleable area",
    keyPlanLabel: "East-facing flats in Towers C, D, E",
    footerNote:
      "East-facing unit · Balcony on the west · Vastu compliant · Lobby size varies by unit position",
    floorPlanImage: "/projects/project-1/floor-plans/plan-p22.webp",
    keyPlanImage: "/projects/project-1/key-plans/key-p22.webp",
    fullPageImage: "/projects/project-1/pages/page-22.webp",
  },
  {
    id: "p23-2450-west-acg",
    pageNumber: 23,
    sizeSft: 2450,
    sizeLabel: "2,450 sft",
    bhkCategory: "3 BHK",
    typeLabel: "3 BHK + powder room",
    facing: "West",
    towers: ["A", "C", "G"],
    towersLabel: "TOWERS A, C, G",
    balconyDirection: "Balcony on the south",
    lobbyAreaApprox: "≈ 78 sft",
    lobbyDimensions: "6'6\" × 12'0\", in addition to the flat area and not charged",
    lobbyNote: "Free exclusive lobby outside saleable area",
    keyPlanLabel: "West-facing flats in Towers A, C, G",
    footerNote:
      "West-facing unit · Balcony on the south · Vastu compliant · Lobby size varies by unit position",
    floorPlanImage: "/projects/project-1/floor-plans/plan-p23.webp",
    keyPlanImage: "/projects/project-1/key-plans/key-p23.webp",
    fullPageImage: "/projects/project-1/pages/page-23.webp",
  },
  {
    id: "p24-2450-west-d",
    pageNumber: 24,
    sizeSft: 2450,
    sizeLabel: "2,450 sft",
    bhkCategory: "3 BHK",
    typeLabel: "3 BHK + powder room",
    facing: "West",
    towers: ["D"],
    towersLabel: "TOWER D",
    balconyDirection: "Balcony on the east",
    lobbyAreaApprox: "≈ 91 sft",
    lobbyDimensions: "6'6\" × 14'0\", in addition to the flat area and not charged",
    lobbyNote: "Free exclusive lobby outside saleable area",
    keyPlanLabel: "West-facing flats in Tower D",
    footerNote:
      "West-facing unit · Balcony on the east · Vastu compliant · Lobby size varies by unit position",
    floorPlanImage: "/projects/project-1/floor-plans/plan-p24.webp",
    keyPlanImage: "/projects/project-1/key-plans/key-p24.webp",
    fullPageImage: "/projects/project-1/pages/page-24.webp",
  },
  {
    id: "p25-2535-east-aeg",
    pageNumber: 25,
    sizeSft: 2535,
    sizeLabel: "2,535 sft",
    bhkCategory: "3 BHK",
    typeLabel: "3 BHK + powder room",
    facing: "East",
    towers: ["A", "E", "G"],
    towersLabel: "TOWERS A, E, G",
    lobbyAreaApprox: "≈ 91 sft",
    lobbyDimensions: "6'6\" × 14'0\", in addition to the flat area and not charged",
    lobbyNote: "Free exclusive lobby outside saleable area",
    keyPlanLabel: "East-facing flats in Towers A, E, G",
    footerNote: "East-facing unit · Vastu compliant · Lobby size varies by unit position",
    floorPlanImage: "/projects/project-1/floor-plans/plan-p25.webp",
    keyPlanImage: "/projects/project-1/key-plans/key-p25.webp",
    fullPageImage: "/projects/project-1/pages/page-25.webp",
  },
  {
    id: "p26-2535-west-aeg",
    pageNumber: 26,
    sizeSft: 2535,
    sizeLabel: "2,535 sft",
    bhkCategory: "3 BHK",
    typeLabel: "3 BHK + powder room",
    facing: "West",
    towers: ["A", "E", "G"],
    towersLabel: "TOWERS A, E, G",
    balconyDirection: "Balcony on the north",
    lobbyAreaApprox: "≈ 91 sft",
    lobbyDimensions: "6'6\" × 14'0\", in addition to the flat area and not charged",
    lobbyNote: "Free exclusive lobby outside saleable area",
    keyPlanLabel: "West-facing flats in Towers A, E, G",
    footerNote:
      "West-facing unit · Balcony on the north · Vastu compliant · Lobby size varies by unit position",
    floorPlanImage: "/projects/project-1/floor-plans/plan-p26.webp",
    keyPlanImage: "/projects/project-1/key-plans/key-p26.webp",
    fullPageImage: "/projects/project-1/pages/page-26.webp",
  },
  {
    id: "p27-2535-west-ce",
    pageNumber: 27,
    sizeSft: 2535,
    sizeLabel: "2,535 sft",
    bhkCategory: "3 BHK",
    typeLabel: "3 BHK + powder room",
    facing: "West",
    towers: ["C", "E"],
    towersLabel: "TOWERS C, E",
    balconyDirection: "Balcony on the east",
    lobbyAreaApprox: "≈ 91 sft",
    lobbyDimensions: "6'6\" × 14'0\", in addition to the flat area and not charged",
    lobbyNote: "Free exclusive lobby outside saleable area",
    keyPlanLabel: "West-facing flats in Towers C, E",
    footerNote:
      "West-facing unit · Balcony on the east · Vastu compliant · Lobby size varies by unit position",
    floorPlanImage: "/projects/project-1/floor-plans/plan-p27.webp",
    keyPlanImage: "/projects/project-1/key-plans/key-p27.webp",
    fullPageImage: "/projects/project-1/pages/page-27.webp",
  },
  {
    id: "p28-2885-west-d",
    pageNumber: 28,
    sizeSft: 2885,
    sizeLabel: "2,885 sft",
    bhkCategory: "4 BHK",
    typeLabel: "4 BHK",
    facing: "West",
    towers: ["D"],
    towersLabel: "TOWER D",
    lobbyAreaApprox: "≈ 91 sft",
    lobbyDimensions: "11'4\" × 8'0\", in addition to the flat area and not charged",
    lobbyNote: "Free exclusive lobby outside saleable area",
    keyPlanLabel: "West-facing flats in Tower D",
    footerNote: "West-facing unit · Vastu compliant · Lobby size varies by unit position",
    floorPlanImage: "/projects/project-1/floor-plans/plan-p28.webp",
    keyPlanImage: "/projects/project-1/key-plans/key-p28.webp",
    fullPageImage: "/projects/project-1/pages/page-28.webp",
  },
  {
    id: "p29-2920-east-b",
    pageNumber: 29,
    sizeSft: 2920,
    sizeLabel: "2,920 sft",
    bhkCategory: "4 BHK",
    typeLabel: "4 BHK",
    facing: "East",
    towers: ["B"],
    towersLabel: "TOWER B",
    balconyDirection: "Balcony on the south",
    lobbyAreaApprox: "≈ 120 sft",
    lobbyDimensions: "8'0\" × 15'0\", in addition to the flat area and not charged",
    lobbyNote: "Free exclusive lobby outside saleable area",
    keyPlanLabel: "East-facing flats in Tower B",
    footerNote:
      "East-facing unit · Balcony on the south · Vastu compliant · Lobby size varies by unit position",
    floorPlanImage: "/projects/project-1/floor-plans/plan-p29.webp",
    keyPlanImage: "/projects/project-1/key-plans/key-p29.webp",
    fullPageImage: "/projects/project-1/pages/page-29.webp",
  },
  {
    id: "p30-2920-east-f",
    pageNumber: 30,
    sizeSft: 2920,
    sizeLabel: "2,920 sft",
    bhkCategory: "4 BHK",
    typeLabel: "4 BHK",
    facing: "East",
    towers: ["F"],
    towersLabel: "TOWER F",
    balconyDirection: "Balcony on the north",
    lobbyAreaApprox: "≈ 120 sft",
    lobbyDimensions: "8'0\" × 15'0\", in addition to the flat area and not charged",
    lobbyNote: "Free exclusive lobby outside saleable area",
    keyPlanLabel: "East-facing flats in Tower F",
    footerNote:
      "East-facing unit · Balcony on the north · Vastu compliant · Lobby size varies by unit position",
    floorPlanImage: "/projects/project-1/floor-plans/plan-p30.webp",
    keyPlanImage: "/projects/project-1/key-plans/key-p30.webp",
    fullPageImage: "/projects/project-1/pages/page-30.webp",
  },
  {
    id: "p31-2920-west-b",
    pageNumber: 31,
    sizeSft: 2920,
    sizeLabel: "2,920 sft",
    bhkCategory: "4 BHK",
    typeLabel: "4 BHK",
    facing: "West",
    towers: ["B"],
    towersLabel: "TOWER B",
    balconyDirection: "Balcony on the south",
    lobbyAreaApprox: "≈ 165 sft",
    lobbyDimensions: "8'0\" × 20'8\", in addition to the flat area and not charged",
    lobbyNote: "Free exclusive lobby outside saleable area",
    keyPlanLabel: "West-facing flats in Tower B",
    footerNote:
      "West-facing unit · Balcony on the south · Vastu compliant · Lobby size varies by unit position",
    floorPlanImage: "/projects/project-1/floor-plans/plan-p31.webp",
    keyPlanImage: "/projects/project-1/key-plans/key-p31.webp",
    fullPageImage: "/projects/project-1/pages/page-31.webp",
  },
  {
    id: "p32-2920-west-f",
    pageNumber: 32,
    sizeSft: 2920,
    sizeLabel: "2,920 sft",
    bhkCategory: "4 BHK",
    typeLabel: "4 BHK",
    facing: "West",
    towers: ["F"],
    towersLabel: "TOWER F",
    balconyDirection: "Balcony on the north",
    lobbyAreaApprox: "≈ 120 sft",
    lobbyDimensions: "8'0\" × 15'0\", in addition to the flat area and not charged",
    lobbyNote: "Free exclusive lobby outside saleable area",
    keyPlanLabel: "West-facing flats in Tower F",
    footerNote:
      "West-facing unit · Balcony on the north · Vastu compliant · Lobby size varies by unit position",
    floorPlanImage: "/projects/project-1/floor-plans/plan-p32.webp",
    keyPlanImage: "/projects/project-1/key-plans/key-p32.webp",
    fullPageImage: "/projects/project-1/pages/page-32.webp",
  },
  {
    id: "p33-3185-east-b",
    pageNumber: 33,
    sizeSft: 3185,
    sizeLabel: "3,185 sft",
    bhkCategory: "4 BHK",
    typeLabel: "4 BHK + maid room",
    facing: "East",
    towers: ["B"],
    towersLabel: "TOWER B",
    balconyDirection: "Balcony on the north",
    lobbyAreaApprox: "≈ 94 sft",
    lobbyDimensions: "8'6\" × 11'0\", in addition to the flat area and not charged",
    lobbyNote: "Free exclusive lobby outside saleable area",
    specialNote: "Separate maid room with its own toilet, shown beside the lobby",
    keyPlanLabel: "East-facing flats in Tower B",
    footerNote:
      "East-facing unit · Balcony on the north · Vastu compliant · Lobby size varies by unit position",
    floorPlanImage: "/projects/project-1/floor-plans/plan-p33.webp",
    keyPlanImage: "/projects/project-1/key-plans/key-p33.webp",
    fullPageImage: "/projects/project-1/pages/page-33.webp",
  },
  {
    id: "p34-3185-east-f",
    pageNumber: 34,
    sizeSft: 3185,
    sizeLabel: "3,185 sft",
    bhkCategory: "4 BHK",
    typeLabel: "4 BHK + maid room",
    facing: "East",
    towers: ["F"],
    towersLabel: "TOWER F",
    balconyDirection: "Balcony on the south",
    lobbyAreaApprox: "≈ 130 sft",
    lobbyDimensions: "10'0\" × 13'0\", in addition to the flat area and not charged",
    lobbyNote: "Free exclusive lobby outside saleable area",
    specialNote: "Separate maid room with its own toilet, shown beside the lobby",
    keyPlanLabel: "East-facing flats in Tower F",
    footerNote:
      "East-facing unit · Balcony on the south · Vastu compliant · Lobby size varies by unit position",
    floorPlanImage: "/projects/project-1/floor-plans/plan-p34.webp",
    keyPlanImage: "/projects/project-1/key-plans/key-p34.webp",
    fullPageImage: "/projects/project-1/pages/page-34.webp",
  },
  {
    id: "p35-3185-west-b",
    pageNumber: 35,
    sizeSft: 3185,
    sizeLabel: "3,185 sft",
    bhkCategory: "4 BHK",
    typeLabel: "4 BHK + maid room",
    facing: "West",
    towers: ["B"],
    towersLabel: "TOWER B",
    balconyDirection: "Balcony on the north",
    lobbyAreaApprox: "≈ 119 sft",
    lobbyDimensions: "8'6\" × 14'0\", in addition to the flat area and not charged",
    lobbyNote: "Free exclusive lobby outside saleable area",
    specialNote: "Separate maid room with its own toilet, shown beside the lobby",
    keyPlanLabel: "West-facing flats in Tower B",
    footerNote:
      "West-facing unit · Balcony on the north · Vastu compliant · Lobby size varies by unit position",
    floorPlanImage: "/projects/project-1/floor-plans/plan-p35.webp",
    keyPlanImage: "/projects/project-1/key-plans/key-p35.webp",
    fullPageImage: "/projects/project-1/pages/page-35.webp",
  },
  {
    id: "p36-3185-west-f",
    pageNumber: 36,
    sizeSft: 3185,
    sizeLabel: "3,185 sft",
    bhkCategory: "4 BHK",
    typeLabel: "4 BHK + maid room",
    facing: "West",
    towers: ["F"],
    towersLabel: "TOWER F",
    balconyDirection: "Balcony on the south",
    lobbyAreaApprox: "≈ 130 sft",
    lobbyDimensions: "10'0\" × 13'0\", in addition to the flat area and not charged",
    lobbyNote: "Free exclusive lobby outside saleable area",
    specialNote: "Separate maid room with its own toilet, shown beside the lobby",
    keyPlanLabel: "West-facing flats in Tower F",
    footerNote:
      "West-facing unit · Balcony on the south · Vastu compliant · Lobby size varies by unit position",
    floorPlanImage: "/projects/project-1/floor-plans/plan-p36.webp",
    keyPlanImage: "/projects/project-1/key-plans/key-p36.webp",
    fullPageImage: "/projects/project-1/pages/page-36.webp",
  },
];

export const PROJECT_1_CLUBHOUSE = {
  kicker: "CLUBHOUSE · G+8 FLOORS · 70,000 SFT",
  heading: "Nine floors of amenities, with a rooftop infinity pool",
  featuredAmenities: [
    {
      title: "Banquet hall",
      description: "Multipurpose hall for functions",
      icon: "banquet",
    },
    {
      title: "Gym",
      description: "With aerobics and pilates",
      icon: "gym",
    },
    {
      title: "Indoor games",
      description: "Plus a squash court",
      icon: "games",
    },
    {
      title: "Party areas",
      description: "Party terrace and BBQ deck",
      icon: "party",
    },
    {
      title: "Badminton courts",
      description: "Double-height indoor courts",
      icon: "badminton",
    },
    {
      title: "Grocery and daily needs",
      description: "Grocery, pharmacy, clinic, ATM",
      icon: "grocery",
    },
    {
      title: "Guest rooms",
      description: "Guest lounge, rooms and suites",
      icon: "guest",
    },
    {
      title: "Rooftop infinity pool",
      description: "On the terrace, with an infinity edge",
      icon: "pool",
      highlight: true,
    },
  ],
  additionalAmenities: [
    "Spa and salon",
    "Preview theatre",
    "Co-working lounge",
    "Coffee shop",
    "Senior citizens’ lounge",
  ],
  footnote:
    "Also: spa and salon, preview theatre, co-working lounge, coffee shop, senior citizens’ lounge · Subject to change",
  fullPageImage: "/projects/project-1/pages/page-37.webp",
};

export const PROJECT_1_LANDSCAPE = {
  centralPlay: {
    kicker: "LANDSCAPE · SAMPLE RENDER",
    heading: "A central landscape built for play",
    caption:
      "Sample renders: sports courts, lawns and walking tracks between the towers · Final design may vary",
    images: [
      {
        src: "/projects/project-1/assets/landscape-play-1.webp",
        alt: "Central landscape sample render showing sports courts and walking tracks",
      },
      {
        src: "/projects/project-1/assets/landscape-play-2.webp",
        alt: "Aerial landscape sample render showing lawns, sports courts and pathways between towers",
      },
    ],
  },
  grandWalk: {
    kicker: "LANDSCAPE",
    heading: "Grand walk and elevated tree walk",
    caption:
      "A raised walkway through the trees, with a semi-active zone below · Artist’s impressions; final design may vary",
    images: [
      {
        src: "/projects/project-1/assets/landscape-walk-1.webp",
        alt: "Elevated tree walk entrance portal and sculptural arch render",
      },
      {
        src: "/projects/project-1/assets/landscape-walk-2.webp",
        alt: "Shaded Grand Walk promenade beneath the elevated walkway",
      },
      {
        src: "/projects/project-1/assets/landscape-walk-3.webp",
        alt: "Aerial view of the elevated tree walk through landscaped greenery",
      },
    ],
  },
};

export const PROJECT_1_CONSTRUCTION_STATUS = {
  kicker: "WHERE WE ARE TODAY",
  heading: "Work on site is well under way",
  footnote: "Dates are targets and may change",
  done: {
    title: "Done",
    items: [
      "Land fully registered",
      "Site cleared and roads levelled",
      "Master plan approved by HMDA, October 2026",
      "Airport NOC received",
    ],
  },
  happeningNow: {
    title: "Happening now",
    items: [
      "Blasting and excavation are going on at full pace.",
      "Target: reach ground zero by the end of January 2027.",
    ],
  },
  seeItYourself: {
    title: "See it yourself",
    videoPlaceholder: "[Site progress video: link to be added]",
    siteVisitNote: "Site visits can be arranged on request.",
  },
};

export const PROJECT_1_APPROVALS = {
  kicker: "APPROVALS AND TIMELINE",
  heading: "The road from here to RERA",
  footnote: "All timelines are tentative and depend on the authorities",
  steps: [
    {
      stage: "Received",
      title: "Airport NOC",
      status: "received" as const,
    },
    {
      stage: "Next",
      title: "Fire NOC revision",
      status: "next" as const,
    },
    {
      stage: "Next",
      title: "Environment clearance revision",
      status: "next" as const,
    },
    {
      stage: "Then",
      title: "HMDA approval",
      status: "then" as const,
    },
    {
      stage: "Then",
      title: "RERA registration",
      status: "then" as const,
    },
  ],
};

export const PROJECT_1_PRESENTATION_PAGES: PresentationSlide[] = [
  { pageNumber: 1, title: "High Rise Presentation — Cover", category: "Hero & Overview", image: "/projects/project-1/pages/page-01.webp" },
  { pageNumber: 2, title: "Location — In the heart of Kukatpally, near IDL Lake", category: "Location & Master Plan", image: "/projects/project-1/pages/page-02.webp" },
  { pageNumber: 3, title: "Project at a Glance — Seven towers on 10.11 acres", category: "Hero & Overview", image: "/projects/project-1/pages/page-03.webp" },
  { pageNumber: 4, title: "Master Plan — Towers around one grand courtyard", category: "Location & Master Plan", image: "/projects/project-1/pages/page-04.webp" },
  { pageNumber: 5, title: "Phasing — Built in two phases", category: "Hero & Overview", image: "/projects/project-1/pages/page-05.webp" },
  { pageNumber: 6, title: "Why This Project — Seven reasons to choose this project", category: "Hero & Overview", image: "/projects/project-1/pages/page-06.webp" },
  { pageNumber: 7, title: "USP 1 · Island Flats — Every flat has its own private lobby", category: "Unique Selling Points", image: "/projects/project-1/pages/page-07.webp" },
  { pageNumber: 8, title: "USP 2 & 3 · Height — Taller floor heights & raised ground floor", category: "Unique Selling Points", image: "/projects/project-1/pages/page-08.webp" },
  { pageNumber: 9, title: "USP 4 · Vehicle-Free Stilt — All amenities and no parking", category: "Unique Selling Points", image: "/projects/project-1/pages/page-09.webp" },
  { pageNumber: 10, title: "USP 5 · Theme-Based Design — Across the project", category: "Unique Selling Points", image: "/projects/project-1/pages/page-10.webp" },
  { pageNumber: 11, title: "USP 6 · Low-Density Floors — Only 4 to 8 flats on a floor", category: "Unique Selling Points", image: "/projects/project-1/pages/page-11.webp" },
  { pageNumber: 12, title: "USP 7 · Vastu — Vastu compliant planning", category: "Unique Selling Points", image: "/projects/project-1/pages/page-12.webp" },
  { pageNumber: 13, title: "Versus the Competition — Four things competition is not giving", category: "Unique Selling Points", image: "/projects/project-1/pages/page-13.webp" },
  { pageNumber: 14, title: "Unit Sizes Overview — Eight sizes, from 1,690 to 3,185 sft", category: "Floor Plans", image: "/projects/project-1/pages/page-14.webp" },
  { pageNumber: 15, title: "Floor Plan — 1,690 sft · 3 BHK · East-facing · Towers A, G", category: "Floor Plans", image: "/projects/project-1/pages/page-15.webp" },
  { pageNumber: 16, title: "Floor Plan — 1,690 sft · 3 BHK · West-facing · Towers C, E", category: "Floor Plans", image: "/projects/project-1/pages/page-16.webp" },
  { pageNumber: 17, title: "Floor Plan — 1,885 sft · 3 BHK · East-facing · Towers C, E", category: "Floor Plans", image: "/projects/project-1/pages/page-17.webp" },
  { pageNumber: 18, title: "Floor Plan — 1,885 sft · 3 BHK · West-facing · Towers A, G", category: "Floor Plans", image: "/projects/project-1/pages/page-18.webp" },
  { pageNumber: 19, title: "Floor Plan — 1,950 sft · 3 BHK + P.rm · East · Towers A, C, D, E, G", category: "Floor Plans", image: "/projects/project-1/pages/page-19.webp" },
  { pageNumber: 20, title: "Floor Plan — 1,950 sft · 3 BHK + P.rm · West · Towers A, C, E, G", category: "Floor Plans", image: "/projects/project-1/pages/page-20.webp" },
  { pageNumber: 21, title: "Floor Plan — 2,450 sft · 3 BHK + P.rm · East · Towers A, C, G", category: "Floor Plans", image: "/projects/project-1/pages/page-21.webp" },
  { pageNumber: 22, title: "Floor Plan — 2,450 sft · 3 BHK + P.rm · East · Towers C, D, E", category: "Floor Plans", image: "/projects/project-1/pages/page-22.webp" },
  { pageNumber: 23, title: "Floor Plan — 2,450 sft · 3 BHK + P.rm · West · Towers A, C, G", category: "Floor Plans", image: "/projects/project-1/pages/page-23.webp" },
  { pageNumber: 24, title: "Floor Plan — 2,450 sft · 3 BHK + P.rm · West · Tower D", category: "Floor Plans", image: "/projects/project-1/pages/page-24.webp" },
  { pageNumber: 25, title: "Floor Plan — 2,535 sft · 3 BHK + P.rm · East · Towers A, E, G", category: "Floor Plans", image: "/projects/project-1/pages/page-25.webp" },
  { pageNumber: 26, title: "Floor Plan — 2,535 sft · 3 BHK + P.rm · West · Towers A, E, G", category: "Floor Plans", image: "/projects/project-1/pages/page-26.webp" },
  { pageNumber: 27, title: "Floor Plan — 2,535 sft · 3 BHK + P.rm · West · Towers C, E", category: "Floor Plans", image: "/projects/project-1/pages/page-27.webp" },
  { pageNumber: 28, title: "Floor Plan — 2,885 sft · 4 BHK · West-facing · Tower D", category: "Floor Plans", image: "/projects/project-1/pages/page-28.webp" },
  { pageNumber: 29, title: "Floor Plan — 2,920 sft · 4 BHK · East-facing · Tower B", category: "Floor Plans", image: "/projects/project-1/pages/page-29.webp" },
  { pageNumber: 30, title: "Floor Plan — 2,920 sft · 4 BHK · East-facing · Tower F", category: "Floor Plans", image: "/projects/project-1/pages/page-30.webp" },
  { pageNumber: 31, title: "Floor Plan — 2,920 sft · 4 BHK · West-facing · Tower B", category: "Floor Plans", image: "/projects/project-1/pages/page-31.webp" },
  { pageNumber: 32, title: "Floor Plan — 2,920 sft · 4 BHK · West-facing · Tower F", category: "Floor Plans", image: "/projects/project-1/pages/page-32.webp" },
  { pageNumber: 33, title: "Floor Plan — 3,185 sft · 4 BHK + Maid · East-facing · Tower B", category: "Floor Plans", image: "/projects/project-1/pages/page-33.webp" },
  { pageNumber: 34, title: "Floor Plan — 3,185 sft · 4 BHK + Maid · East-facing · Tower F", category: "Floor Plans", image: "/projects/project-1/pages/page-34.webp" },
  { pageNumber: 35, title: "Floor Plan — 3,185 sft · 4 BHK + Maid · West-facing · Tower B", category: "Floor Plans", image: "/projects/project-1/pages/page-35.webp" },
  { pageNumber: 36, title: "Floor Plan — 3,185 sft · 4 BHK + Maid · West-facing · Tower F", category: "Floor Plans", image: "/projects/project-1/pages/page-36.webp" },
  { pageNumber: 37, title: "Clubhouse — G+8 floors, 70,000 sft, rooftop infinity pool", category: "Clubhouse & Landscape", image: "/projects/project-1/pages/page-37.webp" },
  { pageNumber: 38, title: "Landscape Sample Render — A central landscape built for play", category: "Clubhouse & Landscape", image: "/projects/project-1/pages/page-38.webp" },
  { pageNumber: 39, title: "Landscape — Grand walk and elevated tree walk", category: "Clubhouse & Landscape", image: "/projects/project-1/pages/page-39.webp" },
  { pageNumber: 40, title: "Where We Are Today — Work on site is well under way", category: "Status, Approvals & Contact", image: "/projects/project-1/pages/page-40.webp" },
  { pageNumber: 41, title: "Approvals and Timeline — The road from here to RERA", category: "Status, Approvals & Contact", image: "/projects/project-1/pages/page-41.webp" },
  { pageNumber: 42, title: "Let's Connect — Contact details & disclaimers", category: "Status, Approvals & Contact", image: "/projects/project-1/pages/page-42.webp" },
];
