// Single source of truth for business details used across the page.

export const site = {
  name: "CS Septic & Services",
  // Placeholder number supplied for this build. Swap here to update everywhere.
  phoneDisplay: "(555) 010-0123",
  phoneHref: "tel:+15550100123",
  region: "South Carolina",
} as const;

export const services = [
  {
    name: "Septic repair",
    description:
      "Backups, slow drains, odors, soggy ground. We track down what's wrong and fix it.",
  },
  {
    name: "New septic systems",
    description:
      "Complete systems for new homes and for replacing a system that has failed.",
  },
  {
    name: "Drain fields",
    description:
      "Repair or replacement of the field that treats wastewater after it leaves the tank.",
  },
  {
    name: "Aerobic systems",
    description:
      "Aerobic systems add oxygen to treat wastewater, often where a conventional system won't work. We install and service them.",
  },
  {
    name: "Pumps & lift stations",
    description:
      "Service for the equipment that moves wastewater uphill or across your property.",
  },
  {
    name: "Risers & lids",
    description:
      "Bring tank access up to ground level so inspections and pumping are easier.",
  },
] as const;

// Required trust indicators, shown as quick labels in the hero.
// CONFIRM WITH CLIENT: "Licensed & insured" and "Fast response" are required by
// the brief but carry no license numbers, coverage details or response times.
export const trust = [
  { label: "Licensed & insured" },
  { label: "Local service" },
  { label: "Fast response" },
] as const;

// "Why call us" explains the approach. It deliberately does not repeat the
// trust labels and makes no claims about history, credentials or coverage.
// CONFIRM WITH CLIENT: the "repair or replace" statement describes how they
// advise customers.
export const approach = [
  {
    title: "Start with what you're seeing",
    detail:
      "Slow drains, odors, a wet spot in the yard: describe the symptoms and we'll narrow down where the problem is likely to be.",
  },
  {
    title: "Repair or replace, explained plainly",
    detail:
      "Some problems are a repair. Others mean a new tank or drain field. We'll tell you which one you're dealing with.",
  },
  {
    title: "One company for the whole system",
    detail:
      "Tank, drain field, pumps, lift stations, risers and lids: it all falls under one call.",
  },
] as const;

export const beforeYouCall =
  "Helpful to have ready: what you're seeing, when it started, and the age of your system if you know it.";

// CONFIRM WITH CLIENT: step 3 promises that options are explained before work.
export const steps = [
  {
    title: "Call or send a request",
    detail:
      "Describe what's happening, such as slow drains, odors or a wet spot, and leave a number to reach you.",
  },
  {
    title: "We assess the system",
    detail:
      "We look at the tank, lines and drain field to find what's failing.",
  },
  {
    title: "You get the options",
    detail:
      "Repair, replacement or a new system: we explain the choices and next steps.",
  },
] as const;

export const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#how", label: "How it works" },
  { href: "#estimate", label: "Estimate" },
] as const;

// Photos come from Wikimedia Commons and Flickr (public domain). Credits are shown in the footer.
export const photoCredits = [
  {
    use: "Hero photo",
    author: "City of Greenville, North Carolina",
    license: "Public Domain Mark",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    sourceUrl: "https://www.flickr.com/photos/cityofgreenvillenc/49705957237/",
  },
  {
    use: "Drain field photo",
    author: "Soil Science from Raleigh",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Septic_Systems_and_Steep_Slopes_(13)_(5097742640).jpg",
  },
  {
    use: "Risers and lids photo",
    author: "Wikideas1",
    license: "CC0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Septic_tank_man_hole.jpg",
  },
] as const;
