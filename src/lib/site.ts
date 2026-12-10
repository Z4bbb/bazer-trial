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
      "Pumps and lift stations carry wastewater uphill or to a distant drain field. We service the equipment that keeps it moving.",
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

// One combined "approach + process" section. The lead line describes how the
// company works; the steps follow a natural customer journey. None of it makes
// promises about timing, pricing or guarantees.
// CONFIRM WITH CLIENT: "one company for the whole system" and the wording of
// step 3 (that options are explained before work starts).
export const approachLead =
  "One company for the whole system: tank, drain field, pumps, lift stations, risers and lids.";

export const steps = [
  {
    title: "Get in touch",
    detail:
      "Call or send a request online. It helps to have ready what you're seeing, when it started, and how old your system is.",
  },
  {
    title: "Understand the issue",
    detail:
      "We check the tank, lines and drain field to pinpoint what's causing the problem and how serious it is.",
  },
  {
    title: "Discuss the next steps",
    detail:
      "Some problems call for a repair, others for a new tank or drain field. We walk through which applies and what comes next.",
  },
] as const;

export const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#how", label: "How it works" },
  { href: "#estimate", label: "Estimate" },
] as const;

// Photos come from Wikimedia Commons and Flickr. Credits are shown in the footer.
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
    author: "Raquel Baranow",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Infiltrator_Quick4_leach_field_septic_system.jpg",
  },
  {
    use: "Risers and lids photo",
    author: "Wikideas1",
    license: "CC0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Septic_tank_man_hole.jpg",
  },
] as const;
