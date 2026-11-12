import type { FaqItem } from './services';

export interface PlaceRef {
  type: 'City' | 'AdministrativeArea';
  name: string;
}

export interface AreaRecord {
  slug: string;
  name: string;
  /** Short line under the city name in the menu. */
  navDescription: string;
  /** One or two sentences for city cards on the home page and the area index. */
  summary: string;
  title: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  h1Accent?: string;
  intro: string;
  heroAlt: string;
  /** Places this page's Service node should name. Not the full company list. */
  serviceArea: PlaceRef[];
  section: {
    eyebrow: string;
    title: string;
    titleAccent?: string;
    body: string;
    imageAlt: string;
  };
  faqs: FaqItem[];
}

export const areaPath = (slug: string) => `/service-areas/${slug}/`;

export const areas: AreaRecord[] = [
  {
    slug: 'fort-myers',
    name: 'Fort Myers',
    navDescription: 'Office and Lee County base',
    summary:
      'Our only office, at 11000 Metro Parkway. Lee County permits and the base for every other city we serve.',
    title: 'Tile Contractor in Fort Myers, FL | Markle Tile',
    metaDescription:
      'Markle Tile is a Fort Myers general contractor for tile, kitchen and bath remodels, windows, doors, trim, and veneer. Office on Metro Parkway. Call (239) 490-3631.',
    eyebrow: 'Fort Myers',
    h1: 'Tile and renovation in Fort Myers',
    h1Accent: 'Fort Myers',
    intro:
      'Markle Tile is a licensed general contractor based in Fort Myers, Florida. From 11000 Metro Parkway, Unit 24, we install tile and remodel kitchens and bathrooms for Fort Myers homeowners, and we pull permits in the city and in Lee County. Estimates are free. Call (239) 490-3631.',
    heroAlt: 'Aerial view of Fort Myers along the Caloosahatchee River',
    serviceArea: [
      { type: 'City', name: 'Fort Myers' },
      { type: 'AdministrativeArea', name: 'Lee County' },
    ],
    section: {
      eyebrow: 'Home base',
      title: 'The office Southwest Florida jobs start from',
      titleAccent: 'jobs start from',
      imageAlt: 'Palm-lined street in downtown Fort Myers',
      body: 'Fort Myers is the shop, not a satellite. The address is 11000 Metro Parkway, Unit 24, Fort Myers, FL 33966. Hours are Monday through Friday, 9am to 5pm. The free estimate is on site at the house, not only at the office.\n\nLee County permit work for Fort Myers renovations is handled by our crew. The same team also covers Cape Coral, Bonita Springs, Estero, Naples, and Lehigh Acres, but Fort Myers is where the business lives. We have worked here for 15+ years.',
    },
    faqs: [
      {
        question: 'Do you serve Fort Myers?',
        answer:
          'Yes. Fort Myers is our home city. Markle Tile & Renovation installs tile and handles kitchen, bathroom, window, door, trim, and veneer projects for Fort Myers homeowners and businesses.',
      },
      {
        question: 'Where is the Markle Tile office?',
        answer:
          'The office is at 11000 Metro Parkway, Unit 24, Fort Myers, FL 33966. We are there Monday through Friday, 9am to 5pm. Project estimates happen at your property.',
      },
      {
        question: 'Do you pull permits in Fort Myers and Lee County?',
        answer:
          'Yes. As a licensed Florida general contractor, we handle required renovation permits in Fort Myers, Lee County, and surrounding municipalities. You do not file them on your own.',
      },
      {
        question: 'What do Fort Myers homeowners usually hire you for?',
        answer:
          'Most Fort Myers calls are tile installation, kitchen remodels, or bathroom remodels, including large-format tile. Windows, doors, trim, and exterior veneer are available in the same estimate when the house needs them.',
      },
    ],
  },
  {
    slug: 'cape-coral',
    name: 'Cape Coral',
    navDescription: 'Permits and on-site estimates',
    summary:
      'On-site estimates across the Caloosahatchee, with Cape Coral renovation permits handled by our crew.',
    title: 'Tile Contractor in Cape Coral, FL | Markle Tile',
    metaDescription:
      'Tile, kitchen, and bathroom remodeling for Cape Coral homes, with permits handled by a licensed Fort Myers contractor. Free on-site estimates. Call (239) 490-3631.',
    eyebrow: 'Cape Coral',
    h1: 'Tile and renovation in Cape Coral',
    h1Accent: 'Cape Coral',
    intro:
      'Markle Tile serves Cape Coral from our Fort Myers office, across the Caloosahatchee. We install tile, remodel kitchens and bathrooms, and handle Cape Coral renovation permits as a licensed Florida general contractor. Estimates are free and on site. Call (239) 490-3631.',
    heroAlt: 'Southwest Florida waterfront associated with the Cape Coral service area',
    serviceArea: [{ type: 'City', name: 'Cape Coral' }],
    section: {
      eyebrow: 'Cape Coral',
      title: 'On-site estimates and city permits',
      titleAccent: 'city permits',
      imageAlt: 'Coastal Southwest Florida neighborhood in the Cape Coral service area',
      body: 'Cape Coral jobs are scheduled from Fort Myers, not from a second shop. The estimate is still at your house so we can see the substrate, the moisture, and the layout before we quote.\n\nPermit handling is explicit for Cape Coral. Kitchen and bathroom renovations that need a city permit are filed by our crew, the same way we do in Fort Myers and the rest of Lee County. Canal-lot homes get the same waterproofing approach we use on other Southwest Florida bathrooms.',
    },
    faqs: [
      {
        question: 'Do you serve Cape Coral?',
        answer:
          'Yes. Cape Coral is one of the cities we name in our service area. Tile installation, kitchen remodels, bathroom remodels, windows, doors, trim, and veneer are all available there.',
      },
      {
        question: 'Do you pull permits in Cape Coral?',
        answer:
          'Yes. We handle required renovation permits in Cape Coral, as well as Fort Myers, Lee County, and surrounding municipalities. A licensed general contractor files them as part of the project.',
      },
      {
        question: 'Do you have a Cape Coral office?',
        answer:
          'No. The only office is 11000 Metro Parkway, Unit 24, Fort Myers, FL 33966. Cape Coral estimates are on site at the property, Monday through Friday, 9am to 5pm.',
      },
      {
        question: 'What projects do you take in Cape Coral?',
        answer:
          'Cape Coral calls are usually bathroom tile, kitchen floors and backsplashes, or a full remodel. Large-format tile, from 24×24 to 48×48, is available. Tell us the city when you book so the visit is scheduled on the Cape Coral side of the river.',
      },
    ],
  },
  {
    slug: 'bonita-springs',
    name: 'Bonita Springs',
    navDescription: 'Between Fort Myers and Naples',
    summary: 'Kitchen tile and remodels for homes between the Fort Myers office and Naples.',
    title: 'Tile Contractor in Bonita Springs, FL | Markle Tile',
    metaDescription:
      'Kitchen tile, backsplashes, and remodeling for Bonita Springs homes, between our Fort Myers office and Naples. Free estimates. Call (239) 490-3631.',
    eyebrow: 'Bonita Springs',
    h1: 'Tile and renovation in Bonita Springs',
    h1Accent: 'Bonita Springs',
    intro:
      'Markle Tile works in Bonita Springs, between our Fort Myers office and Naples. Kitchen tile, backsplashes, and full remodels are the work we already do for Bonita Springs homeowners, along with bathrooms and the rest of our services. Estimates are free. Call (239) 490-3631.',
    heroAlt: 'Southwest Florida neighborhood between Fort Myers and Naples',
    serviceArea: [{ type: 'City', name: 'Bonita Springs' }],
    section: {
      eyebrow: 'Bonita Springs',
      title: 'Kitchen tile between Fort Myers and Naples',
      titleAccent: 'Fort Myers and Naples',
      imageAlt: 'Residential street in the Bonita Springs service area',
      body: 'Bonita Springs sits south of Fort Myers and north of Naples, and it is inside the area we drive for estimates. Kitchen projects here follow the same path as in Fort Myers: a free on-site visit, then demolition, substrate, tile, and grout if you hire us.\n\nWe do not keep a Bonita Springs storefront. Scheduling runs from 11000 Metro Parkway in Fort Myers, Monday through Friday, 9am to 5pm. If the kitchen also needs a bathroom, windows, or trim, those can be on the same visit.',
    },
    faqs: [
      {
        question: 'Do you work in Bonita Springs?',
        answer:
          'Yes. Bonita Springs is part of our Southwest Florida service area. We schedule free on-site estimates there from our Fort Myers office.',
      },
      {
        question: 'Is Bonita Springs inside Lee County work?',
        answer:
          'Bonita Springs is one of the cities we serve by name, south of Fort Myers and north of Naples. Permit needs for a renovation are confirmed for that address at the estimate. Our Fort Myers and Lee County permit work is the same licensed crew.',
      },
      {
        question: 'What kitchen and tile work do you do in Bonita Springs?',
        answer:
          'Bonita Springs kitchen work includes backsplashes, floor tile, and full rebuilds. We also install ceramic, porcelain, stone, and large-format tile in the rest of the house.',
      },
      {
        question: 'How do I schedule a Bonita Springs estimate?',
        answer:
          'Call (239) 490-3631 or use the contact form and name Bonita Springs. Visits are free, on site, Monday through Friday, 9am to 5pm.',
      },
    ],
  },
  {
    slug: 'estero',
    name: 'Estero',
    navDescription: 'Bathrooms and tile south of Fort Myers',
    summary:
      'Bathroom remodels and tile south of Fort Myers, built for Southwest Florida humidity.',
    title: 'Tile Contractor in Estero, FL | Markle Tile',
    metaDescription:
      'Bathroom remodels and tile installation for Estero homes, served from our Fort Myers office. Waterproofing for the Florida climate. Call (239) 490-3631.',
    eyebrow: 'Estero',
    h1: 'Tile and renovation in Estero',
    h1Accent: 'Estero',
    intro:
      'Markle Tile serves Estero from Fort Myers, with bathroom remodels and tile as the work we already name for this community. Showers, tubs, and floors are built for Southwest Florida humidity. Estimates are free and on site. Call (239) 490-3631.',
    heroAlt: 'Tile work for a bathroom remodel in the Estero service area',
    serviceArea: [{ type: 'City', name: 'Estero' }],
    section: {
      eyebrow: 'Estero',
      title: 'Bathrooms and tile south of Fort Myers',
      titleAccent: 'south of Fort Myers',
      imageAlt: 'Bathroom wall tile of the kind installed for Estero remodels',
      body: 'Estero is south of Fort Myers, on the way toward Bonita Springs and Naples. We already include it when we describe bathroom work: walk-in showers, tubs, vanity surrounds, and heated floors, with waterproofing done before the finish tile.\n\nThere is no Estero office. The crew comes from 11000 Metro Parkway, Unit 24, Fort Myers. A standard bathroom tile installation is often 3–5 days once the schedule is set at the estimate. Kitchens, windows, doors, trim, and veneer can be quoted on the same visit.',
    },
    faqs: [
      {
        question: 'Do you serve Estero?',
        answer:
          'Yes. Estero is one of the communities we serve from Fort Myers, along with Cape Coral, Bonita Springs, Naples, and Lehigh Acres.',
      },
      {
        question: 'What bathroom work do you do in Estero?',
        answer:
          'Estero bathroom projects include walk-in tile showers, tubs, vanity surrounds, and heated floor tile. Waterproofing is included because of Southwest Florida humidity. A standard bathroom tile installation typically takes 3–5 days.',
      },
      {
        question: 'Is Estero part of the Fort Myers service area?',
        answer:
          'Yes. Estero is covered by the Fort Myers crew. We do not have a separate Estero shop. Estimates are on site at the house.',
      },
      {
        question: 'Who do I call for an Estero estimate?',
        answer:
          'Call Markle Tile at (239) 490-3631, Monday through Friday, 9am to 5pm. The visit is free and has no obligation. Say that the house is in Estero when you book.',
      },
    ],
  },
  {
    slug: 'naples',
    name: 'Naples',
    navDescription: 'Collier County, south end of the area',
    summary: 'The south end of the service area. Naples is in Collier County, not Lee County.',
    title: 'Tile Contractor in Naples, FL | Markle Tile',
    metaDescription:
      'Tile and bathroom remodeling in Naples, Collier County, at the south end of Markle Tile’s Southwest Florida service area. Free estimates. Call (239) 490-3631.',
    eyebrow: 'Naples',
    h1: 'Tile and renovation in Naples',
    h1Accent: 'Naples',
    intro:
      'Markle Tile serves Naples at the south end of our Southwest Florida area. Naples is in Collier County, not Lee County. We still schedule on-site tile and bathroom estimates there from our Fort Myers office. Call (239) 490-3631.',
    heroAlt: 'Southwest Florida coast near the Naples end of the service area',
    serviceArea: [
      { type: 'City', name: 'Naples' },
      { type: 'AdministrativeArea', name: 'Collier County' },
    ],
    section: {
      eyebrow: 'Collier County',
      title: 'The southern end of the service area',
      titleAccent: 'service area',
      imageAlt: 'Coastal Southwest Florida, the setting for Naples project estimates',
      body: 'Naples is the farthest south of the cities we name. It is in Collier County. Our office and Lee County permit work stay in Fort Myers. A Naples renovation permit is handled for that jurisdiction, not filed as a Lee County permit.\n\nBathroom remodels are the Naples work we already describe alongside Estero: showers, tubs, and tile built for humidity and salt air. Kitchen tile, windows, doors, trim, and veneer can be included when we see the house. The estimate is free, Monday through Friday.',
    },
    faqs: [
      {
        question: 'Do you serve Naples?',
        answer:
          'Yes. Naples is part of our service area. We drive there from our Fort Myers office for free on-site estimates. There is no Naples showroom.',
      },
      {
        question: 'Is Naples in Lee County?',
        answer:
          'No. Naples is in Collier County. Fort Myers, Cape Coral, Estero, and Lehigh Acres are the Lee County side of our map. We still take Naples projects, and permits follow Collier County rules for that address.',
      },
      {
        question: 'What work do you take in Naples?',
        answer:
          'Naples projects we already call out are bathroom remodels and tile, including showers and tubs suited to the coastal climate. Kitchens, windows, doors, trim, and ledgestone can be quoted in the same visit.',
      },
      {
        question: 'How do estimates work in Naples?',
        answer:
          'Call (239) 490-3631 and tell us the house is in Naples. We schedule a free on-site visit Monday through Friday, 9am to 5pm, from 11000 Metro Parkway in Fort Myers.',
      },
    ],
  },
  {
    slug: 'lehigh-acres',
    name: 'Lehigh Acres',
    navDescription: 'Eastern Lee County',
    summary:
      'Eastern Lee County. Tile and remodels scheduled from the Fort Myers office, with Lee County permits when the job needs them.',
    title: 'Tile Contractor in Lehigh Acres, FL | Markle Tile',
    metaDescription:
      'Tile and renovation for Lehigh Acres in eastern Lee County, scheduled from our Fort Myers office. Free on-site estimates. Call (239) 490-3631.',
    eyebrow: 'Lehigh Acres',
    h1: 'Tile and renovation in Lehigh Acres',
    h1Accent: 'Lehigh Acres',
    intro:
      'Markle Tile serves Lehigh Acres in eastern Lee County from our Fort Myers office. Tile, kitchen and bathroom remodels, and the rest of our services are available there. The estimate is free, at the house. Call (239) 490-3631.',
    heroAlt: 'Residential Southwest Florida street in eastern Lee County',
    serviceArea: [
      { type: 'City', name: 'Lehigh Acres' },
      { type: 'AdministrativeArea', name: 'Lee County' },
    ],
    section: {
      eyebrow: 'Eastern Lee County',
      title: 'Lehigh Acres, east of the Fort Myers office',
      titleAccent: 'Fort Myers office',
      imageAlt: 'Palm-lined residential street typical of eastern Lee County',
      body: 'Lehigh Acres is the eastern Lee County community on our list. It is not a coastal job. We still plan tile and bathrooms for Florida humidity, and we still file Lee County renovation permits when the project needs them.\n\nThe drive starts at 11000 Metro Parkway, Unit 24, Fort Myers. We do not ask Lehigh Acres clients to haul samples across town if a photo will do, but a loose tile sample helps when you need a repair match. Hours for booking are Monday through Friday, 9am to 5pm.',
    },
    faqs: [
      {
        question: 'Do you serve Lehigh Acres?',
        answer:
          'Yes. Lehigh Acres is part of our service area. We schedule free on-site estimates there from Fort Myers.',
      },
      {
        question: 'Is Lehigh Acres in Lee County?',
        answer:
          'Yes. Lehigh Acres is in eastern Lee County. Renovation permits for those projects are handled with Lee County and the local municipality, by our licensed crew, not by you.',
      },
      {
        question: 'What projects do you take in Lehigh Acres?',
        answer:
          'The full service list applies: tile installation and repair, kitchen remodels, bathroom remodels, windows and doors, trim and molding, and exterior ledgestone or brick veneer.',
      },
      {
        question: 'Do you come to the house for the estimate?',
        answer:
          'Yes. Lehigh Acres estimates are on site and free. Call (239) 490-3631 Monday through Friday, 9am to 5pm. A photo or a tile sample helps if the job is a repair.',
      },
    ],
  },
];

export const getArea = (slug: string) => areas.find((area) => area.slug === slug);
