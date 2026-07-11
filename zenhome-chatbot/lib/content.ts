export type Service = {
  name: string;
  description: string;
  priceRange: string;
  duration: string;
  inHouse?: boolean;
};

export type ServiceCategory = {
  key: string;
  label: string;
  blurb: string;
  services: Service[];
};

export const contact = {
  phone: "401-407-5678",
  phoneHref: "tel:+14014075678",
};

export const about = {
  summary:
    "ZenHome is one team you call or text for any home project — repairs, renovations, maintenance — instead of finding and coordinating separate contractors. Available 24/7, usually responds in under a minute.",
};

export const howItWorks = [
  "Text or call anytime, 24/7 — we usually respond in under a minute.",
  "ZenHome's in-house team handles it, so you're not juggling multiple contractors.",
  "Same team, same number, for anything that comes up next.",
];

export const trust = {
  rating: "4.9 stars from 29+ Google reviews",
  licenses: ["MA HIC #215631", "RI GC #GC-51842"],
};

export const serviceArea = {
  states: ["Rhode Island", "Massachusetts"],
  cities: [
    "Providence",
    "Warwick",
    "Cranston",
    "Boston",
    "Cambridge",
    "Fall River",
  ],
  note: "Expanding over time.",
};

export const serviceAreaMessage = `We serve ${serviceArea.states.join(" and ")} — including ${serviceArea.cities.join(", ")} — and we're ${serviceArea.note.toLowerCase()}.`;

export const serviceCategories: ServiceCategory[] = [
  {
    key: "exterior",
    label: "Exterior",
    blurb:
      "Roofing, siding, painting, and everything that protects your home from the outside.",
    services: [
      {
        name: "Exterior Painting",
        description:
          "Full exterior paint jobs - prep, prime, and paint with weather-appropriate timing.",
        priceRange: "$1,850-$10,400+",
        duration: "3-7 days",
      },
      {
        name: "Gutter Cleaning & Repair",
        description:
          "Clear debris, fix sagging sections, and prevent water damage before it starts.",
        priceRange: "$120-$1,110+",
        duration: "2-4 hours",
        inHouse: true,
      },
      {
        name: "Roofing",
        description:
          "Repairs, replacements, and emergency tarping. Insurance coordination included.",
        priceRange: "$300-$15,000+",
        duration: "1-5 days",
      },
      {
        name: "Siding & Windows",
        description:
          "Siding replacement, window installs, and energy-efficiency upgrades.",
        priceRange: "$400-$22,000+",
        duration: "1 day-2 weeks",
      },
      {
        name: "Deck Repair & Staining",
        description:
          "Board replacement, power washing, staining, and structural repairs.",
        priceRange: "$450-$5,000+",
        duration: "1-3 days",
      },
      {
        name: "Mailbox Repair & Replacement",
        description:
          "From simple re-mounts to full brick column rebuilds after plow damage.",
        priceRange: "$80-$2,000+",
        duration: "1-3 hours",
        inHouse: true,
      },
    ],
  },
  {
    key: "interior",
    label: "Interior",
    blurb:
      "Kitchens, bathrooms, cleaning, flooring, and the spaces where you live every day.",
    services: [
      {
        name: "House Cleaning",
        description:
          "Standard, deep, and move-out cleaning for homes of any size.",
        priceRange: "$140-$600+",
        duration: "2-5 hours",
        inHouse: true,
      },
      {
        name: "Interior Painting",
        description:
          "Room painting, accent walls, trim work, and cabinet refinishing.",
        priceRange: "$400-$4,000+",
        duration: "1-4 days",
      },
      {
        name: "Flooring Installation",
        description:
          "Hardwood, LVP, tile, and carpet installation with subfloor prep.",
        priceRange: "$1,200-$8,000+",
        duration: "2-5 days",
      },
      {
        name: "Kitchen Remodeling",
        description:
          "Cabinet replacement, countertops, backsplash, and full kitchen renovations.",
        priceRange: "$5,000-$45,000+",
        duration: "2-8 weeks",
      },
      {
        name: "Bathroom Remodeling",
        description:
          "Tile work, vanity installs, shower upgrades, and full bathroom renovations.",
        priceRange: "$3,000-$25,000+",
        duration: "1-4 weeks",
      },
    ],
  },
  {
    key: "systems",
    label: "Systems",
    blurb:
      "Plumbing, electrical, HVAC - the critical infrastructure that keeps everything running.",
    services: [
      {
        name: "Plumbing",
        description:
          "Leak repairs, pipe replacement, water heater installs, and drain clearing.",
        priceRange: "$150-$5,000+",
        duration: "1 hour-2 days",
      },
      {
        name: "Electrical",
        description:
          "Panel upgrades, outlet installs, code-compliant wiring, and lighting.",
        priceRange: "$200-$4,000+",
        duration: "1 hour-2 days",
      },
      {
        name: "HVAC",
        description:
          "Furnace and AC repair, boiler replacement, ductwork, and mini-split installs.",
        priceRange: "$300-$12,000+",
        duration: "1 hour-3 days",
      },
    ],
  },
  {
    key: "grounds",
    label: "Grounds",
    blurb:
      "Landscaping, hardscaping, fencing, and everything outside your four walls.",
    services: [
      {
        name: "Landscaping & Yard Cleanup",
        description:
          "Spring cleanups, mulching, planting, lawn restoration, and garden beds.",
        priceRange: "$190-$3,200+",
        duration: "1-2 days",
        inHouse: true,
      },
      {
        name: "Hardscaping & Patios",
        description:
          "Patios, walkways, retaining walls, and outdoor living spaces.",
        priceRange: "$2,000-$15,000+",
        duration: "3-10 days",
      },
      {
        name: "Fencing",
        description: "Wood, vinyl, and chain link fence installation and repair.",
        priceRange: "$1,500-$8,000+",
        duration: "1-3 days",
      },
      {
        name: "Snow Removal",
        description:
          "Residential driveways, walkways, and commercial lots. Per-push and seasonal contracts.",
        priceRange: "$50-$500+",
        duration: "1-3 hours",
        inHouse: true,
      },
    ],
  },
  {
    key: "property-services",
    label: "Property Services",
    blurb:
      "In-house teams for landlords and property managers - vertically integrated for cost control and accountability.",
    services: [
      {
        name: "House Cleaning",
        description:
          "Standard, deep, and move-out cleaning with before/after documentation and condition reports.",
        priceRange: "$140-$600+",
        duration: "2-5 hours",
        inHouse: true,
      },
      {
        name: "Maintenance & Handyman",
        description:
          "Light plumbing, electrical, carpentry, turnover prep, and preventive maintenance.",
        priceRange: "$75-$200/hr",
        duration: "1-4 hours",
        inHouse: true,
      },
      {
        name: "Pest Control",
        description:
          "General pest, rodent, termite, and bed bug treatments. Preventive quarterly programs.",
        priceRange: "$150-$1,500+",
        duration: "1-3 hours",
        inHouse: true,
      },
      {
        name: "Snow Removal",
        description:
          "Residential and commercial snow plowing, de-icing, and seasonal contracts.",
        priceRange: "$50-$500+",
        duration: "1-3 hours",
        inHouse: true,
      },
    ],
  },
];

export const booking = {
  cta: `Ready to get started? Call or text us at ${contact.phone} — we usually respond in under a minute.`,
};

export const fallback = {
  message: `I don't have an answer for that yet — for anything specific, call or text us at ${contact.phone} and we'll help directly.`,
};
