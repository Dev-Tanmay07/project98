// All content sourced from the existing jselectricalswindon.co.uk website.
// Nothing here is invented.

export const business = {
  name: "J's Electrical Ltd",
  short: "J's Electrical",
  phone: "+44 7883 307 308",
  phoneHref: "tel:+447883307308",
  area: "Swindon, Wiltshire",
  established: "2007",
  checkatrade: "https://www.checkatrade.com/trades/jselectricalswindonltd/reviews",
  website: "https://www.jselectricalswindon.co.uk",
  tagline: "Domestic · Commercial · Renewable",
};

/** Site-wide nav. Hash targets are prefixed with "/" so they work from any page. */
export const navLinks = [
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Projects", to: "/projects" },
  { label: "Reviews", to: "/testimonials" },
  { label: "FAQs", to: "/faqs" },
  { label: "Contact", to: "/contact" },
] as const;

export type Service = {
  id: string;
  title: string;
  path: string;
  blurb: string;
  tags: string[];
  href: string;
  metaTitle: string;
  metaDescription: string;
  heading: string;
  intro: string;
  includes: { title: string; body: string }[];
};

export const services: Service[] = [
  {
    id: "solar",
    title: "Solar & Battery Storage",
    path: "/services/solar-battery-storage",
    blurb:
      "Roof-mounted PV with hybrid inverters and home battery storage. MCS-compliant route, monitored installation, payback documented per quote.",
    tags: ["MCS route", "Inverters", "Storage"],
    href: "https://www.jselectricalswindon.co.uk/services/solar-panels",
    metaTitle: "Solar Panels & Battery Storage Installation in Swindon | J's Electrical Ltd",
    metaDescription:
      "Solar PV and home battery storage installed across Swindon and Wiltshire. Hybrid inverters, MCS-compliant route, payback documented on every written quote.",
    heading: "Solar & battery storage, installed properly",
    intro:
      "Roof-mounted PV with hybrid inverters and home battery storage, designed around how your property actually uses electricity. We follow the MCS-compliant route, monitor the installation, and document the payback on your quote rather than in a sales pitch.",
    includes: [
      {
        title: "Roof-mounted PV arrays",
        body: "Array layout designed for your roof pitch and orientation, installed and tested by the same team that quoted it.",
      },
      {
        title: "Hybrid inverters",
        body: "Inverter selection matched to the array and to any future battery expansion, commissioned and monitored on handover.",
      },
      {
        title: "Home battery storage",
        body: "Battery storage sized to your consumption so generation is used at home instead of exported at a loss.",
      },
      {
        title: "Documented payback",
        body: "Payback set out per quote in writing. Quoted, not estimated — what we said it'd cost is what it costs.",
      },
    ],
  },
  {
    id: "ev",
    title: "EV Charger Installation",
    path: "/services/ev-charger-installation",
    blurb:
      "Domestic and commercial charge-point installation — Zappi, Ohme, Easee, Pod-Point. We mount, terminate, and commission on the same visit.",
    tags: ["7.4 kW", "22 kW", "Commercial"],
    href: "https://www.jselectricalswindon.co.uk/services/ev-charging",
    metaTitle: "EV Charger Installation in Swindon & Wiltshire | J's Electrical Ltd",
    metaDescription:
      "NICEIC approved EV charge point installation in Swindon. Zappi, Ohme, Easee and Pod-Point units mounted, terminated and commissioned on the same visit.",
    heading: "EV charger installation, commissioned same visit",
    intro:
      "Domestic and commercial charge-point installation across Swindon and Wiltshire. Zappi, Ohme, Easee and Pod-Point — we mount, terminate and commission on the same visit, so you drive away charging that day.",
    includes: [
      {
        title: "7.4 kW home charge points",
        body: "Single-phase domestic units sited where the cable reaches without crossing a footpath, cable runs kept neat and clipped.",
      },
      {
        title: "22 kW three-phase",
        body: "Faster three-phase charging where the supply supports it, with the load assessed before we quote.",
      },
      {
        title: "Commercial installations",
        body: "Charge points for workplaces and fleet parking, including multi-unit runs and load management.",
      },
      {
        title: "Tested and certified",
        body: "Every install signed off to BS 7671 with the certificate in your inbox before we've left the street.",
      },
    ],
  },
  {
    id: "electrical",
    title: "Electrical Services",
    path: "/services/electrical-services",
    blurb:
      "Rewires, consumer unit upgrades, lighting design, fault-finding. Full or partial — and always with the floorboards put back the way they came up.",
    tags: ["Rewires", "Lighting", "Fault-find"],
    href: "https://www.jselectricalswindon.co.uk/services/electrical-services",
    metaTitle: "Electricians in Swindon — Rewires & Consumer Units | J's Electrical Ltd",
    metaDescription:
      "NICEIC approved electricians in Swindon for full and partial rewires, consumer unit upgrades, lighting design and fault-finding. Quoted in writing, not estimated.",
    heading: "Everyday electrical work, done to the letter of the regs",
    intro:
      "Rewires, consumer unit upgrades, lighting design and fault-finding — full or partial, and always with the floorboards put back the way they came up. Work signed off to BS 7671 by the electrician who quoted it.",
    includes: [
      {
        title: "Full and partial rewires",
        body: "Whole-property or room-by-room rewiring with dust sheets down and floorboards lifted carefully.",
      },
      {
        title: "Consumer unit upgrades",
        body: "Modern boards with RCBO protection — and every breaker labelled, because a job isn't finished until it is.",
      },
      {
        title: "Lighting design",
        body: "Interior and exterior lighting planned around the room rather than the ceiling rose that happens to be there.",
      },
      {
        title: "Fault-finding",
        body: "Methodical diagnosis of tripping circuits and intermittent faults, explained in plain English before any work starts.",
      },
    ],
  },
  {
    id: "inspection",
    title: "Inspection & Testing (EICR)",
    path: "/services/inspection-testing-eicr",
    blurb:
      "EICRs, periodic inspection reports, landlord certificates and PAT testing. Same-week turnaround, plain-English summary attached.",
    tags: ["EICR", "PAT", "Landlord"],
    href: "https://www.jselectricalswindon.co.uk/services/electrical-inspection",
    metaTitle: "EICR Inspection & Testing in Swindon | J's Electrical Ltd",
    metaDescription:
      "EICRs, periodic inspection reports, landlord certificates and PAT testing in Swindon and Wiltshire. Same-week turnaround with a plain-English summary attached.",
    heading: "Inspection & testing, reported in plain English",
    intro:
      "EICRs, periodic inspection reports, landlord certificates and PAT testing. Same-week turnaround with a plain-English summary attached, so you know what the observations actually mean before anyone quotes remedial work.",
    includes: [
      {
        title: "EICR reports",
        body: "Condition reports confirming the installation is safe and still compliant with BS 7671.",
      },
      {
        title: "Landlord certificates",
        body: "The documentation landlords, insurers and inspectors ask for, turned around within the same week.",
      },
      {
        title: "Periodic inspection",
        body: "We assess the installation and set the recommended re-inspection interval on your report.",
      },
      {
        title: "PAT testing",
        body: "Portable appliance testing for domestic, rental and commercial premises.",
      },
    ],
  },
  {
    id: "commercial",
    title: "Commercial Electrical",
    path: "/services/commercial-electrical",
    blurb:
      "Workshops, offices and light industrial. Installation, testing and charge-point infrastructure kept compliant and out of your way.",
    tags: ["Workshops", "Offices", "Testing"],
    href: "https://www.jselectricalswindon.co.uk",
    metaTitle: "Commercial Electricians in Swindon & Wiltshire | J's Electrical Ltd",
    metaDescription:
      "Commercial electrical contractors in Swindon. Workshop, office and light industrial installation, inspection and testing, and commercial EV charge points. NICEIC approved.",
    heading: "Commercial electrical work, without the disruption",
    intro:
      "Workshops, offices and light industrial premises across Swindon and Wiltshire. Installation, inspection and charge-point infrastructure kept compliant, documented, and scheduled around the way you actually trade.",
    includes: [
      {
        title: "Commercial installation",
        body: "Power, distribution and lighting for workshops, offices and light industrial units.",
      },
      {
        title: "Inspection & testing",
        body: "Fixed-wire testing and PAT for commercial premises, with reports your insurer will accept.",
      },
      {
        title: "Commercial EV charging",
        body: "Workplace and fleet charge points, including multi-unit installations and load management.",
      },
      {
        title: "Solar for business",
        body: "Roof-mounted PV and storage sized against your daytime consumption profile.",
      },
    ],
  },
];

export const serviceByPath = (path: string) => services.find((s) => s.path === path);

export const stats = [
  { value: "1,400+", label: "Domestic jobs" },
  { value: "180+", label: "EV chargers fitted" },
  { value: "5.0★", label: "Avg. customer rating" },
];

export const houseRules = [
  {
    title: "Twenty years on the tools.",
    body: "Two decades of fault-finding, rewiring, and quietly making other people's homes work the way they're supposed to.",
  },
  {
    title: "We label every breaker.",
    body: "Sounds small. It isn't. It's the difference between a job that's finished and a job that's just been left.",
  },
  {
    title: "Talk to the electrician, not a call-centre.",
    body: "The voice on the phone is the same one walking your loft. No project-handler theatre, no chasing.",
  },
  {
    title: "Compliant by default.",
    body: "NICEIC approved. BPEC certified. City & Guilds qualified. All work signed off to BS 7671 — your inspector will be bored.",
  },
  {
    title: "Quoted, not estimated.",
    body: "What we said it'd cost is what it costs. No 'we found something' on the day. No padding the invoice.",
  },
  {
    title: "Clean exit.",
    body: "Floorboards back. Dust sheets folded. The carpet you had before we arrived. The certificate in your inbox before we've left the street.",
  },
];

export const accreditations = [
  { name: "NICEIC", detail: "Approved Contractor", href: "https://www.niceic.com/" },
  { name: "BPEC", detail: "Certified Training", href: "https://bpec.org.uk/" },
  {
    name: "Buy With Confidence",
    detail: "Trading Standards",
    href: "https://www.buywithconfidence.gov.uk/",
  },
  { name: "City & Guilds", detail: "Qualified", href: "https://www.cityandguilds.com/" },
  {
    name: "Checkatrade",
    detail: "Top Rated",
    href: "https://www.checkatrade.com/trades/jselectricalswindonltd/reviews",
  },
];

/** Trust proof points — every figure below already appears on the site. */
export const trustPoints = [
  {
    value: `Est. ${business.established}`,
    label: "Serving Wiltshire",
    body: `Working across Swindon and the surrounding Wiltshire towns since ${business.established} — two decades on the tools.`,
  },
  {
    value: "1,400+",
    label: "Domestic jobs completed",
    body: "Rewires, consumer units, charge points, solar arrays and reports, from Cirencester to Calne.",
  },
  {
    value: "180+",
    label: "EV chargers fitted",
    body: "Domestic and commercial charge points mounted, terminated and commissioned on the same visit.",
  },
  {
    value: "5.0★",
    label: "Checkatrade rating",
    body: "Top-rated on Checkatrade® for the seventh consecutive year, on verified customer reviews.",
  },
];

/** Guarantees — each one is a commitment already stated on the existing site. */
export const guarantees = [
  {
    title: "Certified to BS 7671",
    body: "Every installation is signed off to BS 7671 and the certificate is in your inbox before we've left the street.",
  },
  {
    title: "Quoted, not estimated",
    body: "The written quote is the price. No 'we found something' on the day, and no padding the invoice.",
  },
  {
    title: "NICEIC approved workmanship",
    body: "We work as an NICEIC Approved Contractor — registration verifiable on the body's own register.",
  },
  {
    title: "Clean exit, every time",
    body: "Dust sheets down, floorboards back, every breaker labelled, and the carpet you had before we arrived.",
  },
];

export const reviews = [
  {
    quote:
      "The entire process was seamless from start to finish. As a first-time EV owner, I had concerns, but everything was explained clearly. Their quick response, efficiency, and exceptional customer care were a breath of fresh air compared to larger corporate companies.",
    author: "Verified Customer",
    place: "SN25",
  },
  {
    quote:
      "Junab contacted me promptly and visited my property. I explained my requirements and he provided a quote promptly. The quote was acceptable and the work was arranged for the following week. The installation was completed in a couple of hours.",
    author: "Verified Customer",
    place: "SN6",
  },
  {
    quote: "This company can not be criticised. 10 out of 10. 100% would use again.",
    author: "Verified Customer",
    place: "SN2",
  },
  {
    quote:
      "Very efficient from beginning to end. Time arranged was kept. No mess left, polite. Price given was the price charged.",
    author: "Customer",
    place: "SN4",
  },
  {
    quote:
      "Josh and Junab were punctual and extremely courteous. They had some issues but explained how they had overcome them. I was extremely impressed and will use them again for future work.",
    author: "Verified Customer",
    place: "SN25",
  },
  {
    quote: "Work completed to a good standard in the agreed time.",
    author: "Verified Customer",
    place: "SN25",
  },
];

export const faqs = [
  {
    q: "Why is electrical inspection and testing important?",
    a: "Inspection and testing confirms an installation is safe and still compliant with BS 7671. It identifies deterioration, damage and defects before they become a hazard, and produces the documentation landlords, insurers and inspectors ask for.",
  },
  {
    q: "How often should inspections be carried out?",
    a: "Frequency depends on the property and how it is used. We assess the installation and set out the recommended interval on your report, so you know when the next inspection is due.",
  },
  {
    q: "What happens after the inspection?",
    a: "You receive your report with a plain-English summary attached, usually within the same week. Any observations are explained, and if remedial work is needed we quote it up front.",
  },
  {
    q: "Do you cover emergency callouts?",
    a:
      "Get in touch on " +
      business.phone +
      " and you'll speak to the electrician directly — not a call-centre — so we can tell you straight away what we can do and when.",
  },
];

/** Structured data used by the home and contact pages. */
export const localBusinessSchema = (description: string) => ({
  "@context": "https://schema.org",
  "@type": "Electrician",
  "@id": `${business.website}/#business`,
  name: business.name,
  telephone: business.phone,
  url: business.website,
  areaServed: "Swindon, Wiltshire, United Kingdom",
  foundingDate: business.established,
  priceRange: "££",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Swindon",
    addressRegion: "Wiltshire",
    addressCountry: "GB",
  },
  sameAs: [business.checkatrade],
  description,
});
