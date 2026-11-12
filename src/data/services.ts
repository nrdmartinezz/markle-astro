export interface FaqItem {
  question: string;
  answer: string;
}

export type CardTone = 'copper' | 'blue' | 'sage';

export type MediaKey =
  | 'heroPage'
  | 'tileInstall'
  | 'tileWork'
  | 'kitchenRemodel'
  | 'kitchenHome'
  | 'bathroom'
  | 'contractor'
  | 'localBusiness'
  | 'serviceArea';

export interface ServiceSection {
  eyebrow: string;
  title: string;
  titleAccent?: string;
  body: string;
  imageKey: MediaKey;
  imageAlt: string;
}

export interface ServiceRecord {
  slug: string;
  name: string;
  /** One- or two-sentence scope used in schema, the contact form, and cards. */
  description: string;
  navDescription: string;
  icon: string;
  tone: CardTone;
  title: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  h1Accent?: string;
  intro: string;
  heroAlt: string;
  sections: ServiceSection[];
  faqs: FaqItem[];
}

export const servicePath = (slug: string) => `/services/${slug}/`;

export const services: ServiceRecord[] = [
  {
    slug: 'tile-installation',
    name: 'Tile Installation',
    description:
      'Ceramic, porcelain, and natural stone tile installation for floors, walls, backsplashes, and repairs.',
    navDescription: 'Floors, walls, backsplashes, and repairs',
    icon: 'lucide:layout-grid',
    tone: 'copper',
    title: 'Tile Installation in Fort Myers, FL | Markle Tile',
    metaDescription:
      'Ceramic, porcelain, stone, and large-format tile installation and repair in Fort Myers and Southwest Florida. Free estimates. Call (239) 490-3631.',
    eyebrow: 'Tile installation',
    h1: 'Tile installation in Fort Myers',
    h1Accent: 'Fort Myers',
    intro:
      'Markle Tile installs ceramic, porcelain, natural stone, glass mosaic, and large-format tile for floors, walls, and backsplashes in Fort Myers and Southwest Florida. Repairs for cracked tile and worn grout are part of the same work. Estimates are free. Call (239) 490-3631.',
    heroAlt: 'Installer setting a large-format floor tile in a Fort Myers home',
    sections: [
      {
        eyebrow: 'Materials',
        title: 'Tile we install',
        titleAccent: 'we install',
        imageKey: 'tileInstall',
        imageAlt: 'Installer setting a large-format floor tile into combed mortar',
        body: 'Residential and commercial jobs use ceramic, porcelain, marble, travertine, slate, granite, and glass mosaic. Large-format panels run from 24×24 to 48×48. Floors, walls, shower surrounds, and kitchen backsplashes are all in scope.\n\nMarkle Tile & Renovation installs large-format tile with leveling systems, large-format mortar, and substrate preparation so oversized pieces stay flat in Southwest Florida’s climate.',
      },
      {
        eyebrow: 'Repairs',
        title: 'Repair and matching',
        titleAccent: 'matching',
        imageKey: 'tileWork',
        imageAlt: 'Kitchen remodel underway with new cabinetry and tile',
        body: 'Cracked, chipped, or poorly grouted tile can be repaired without replacing the whole room when a match is available. Bring a sample or a clear photo to the estimate.\n\nIf the original tile is discontinued, we suggest a complementary piece that sits next to the existing floor or wall instead of forcing a mismatch.',
      },
    ],
    faqs: [
      {
        question: 'What types of tile do you install?',
        answer:
          'We install ceramic, porcelain, natural stone (marble, travertine, slate, and granite), glass mosaic, and large-format panels up to 48×48. The work covers floors, walls, backsplashes, and showers for residential and commercial clients in Fort Myers and Southwest Florida.',
      },
      {
        question: 'How long does a tile installation take?',
        answer:
          'A standard bathroom tile installation typically takes 3–5 days. Larger floors, showers, and layouts that need extra substrate work take longer. We give you a project schedule at the free estimate, before any work starts.',
      },
      {
        question: 'Can you match existing tile for repairs?',
        answer:
          'We try to match existing tile for repair work. Bring a sample or a photo to the estimate. If an exact match is no longer made, we recommend a complementary tile that blends with the floor or wall you already have.',
      },
      {
        question: 'Do you install large-format tile?',
        answer:
          'Yes. Large-format tile from 24×24 to 48×48 is a regular part of our Fort Myers work. Installation uses leveling systems, mortar suited to large pieces, and substrate prep so the surface stays flat.',
      },
    ],
  },
  {
    slug: 'kitchen-remodels',
    name: 'Kitchen Remodels',
    description:
      'Kitchen updates and full overhauls, from backsplashes and floor tile to complete rebuilds.',
    navDescription: 'Backsplashes, floors, and full rebuilds',
    icon: 'lucide:cooking-pot',
    tone: 'blue',
    title: 'Kitchen Remodels in Fort Myers, FL | Markle Tile',
    metaDescription:
      'Kitchen remodels in Fort Myers, Cape Coral, and Bonita Springs, from backsplash and floor tile to a full rebuild. Licensed GC. Free estimates. Call (239) 490-3631.',
    eyebrow: 'Kitchen remodels',
    h1: 'Kitchen remodels in Fort Myers',
    h1Accent: 'Fort Myers',
    intro:
      'Markle Tile remodels kitchens in Fort Myers, Cape Coral, Bonita Springs, and the rest of Southwest Florida, from a new backsplash or floor to a full rebuild. We are a licensed Florida general contractor and handle the permits those projects require. Estimates are free. Call (239) 490-3631.',
    heroAlt: 'Kitchen remodel in progress with new cabinets and a center island',
    sections: [
      {
        eyebrow: 'Scope',
        title: 'From a backsplash to a full rebuild',
        titleAccent: 'full rebuild',
        imageKey: 'kitchenRemodel',
        imageAlt: 'Kitchen remodel in progress with new cabinets and a center island',
        body: 'A kitchen project can be a dated backsplash, worn floor tile, or a gut and rebuild. We work from the first conversation through material selection and installation, including demolition, substrate prep, tile layout, and grout.\n\nHomeowners in Fort Myers, Cape Coral, and Bonita Springs use the same crew for that work. A full kitchen remodel typically takes 1–3 weeks, depending on scope.',
      },
      {
        eyebrow: 'Permits',
        title: 'Permits for kitchen renovations',
        titleAccent: 'kitchen renovations',
        imageKey: 'kitchenHome',
        imageAlt: 'Glazed blue tile installed in a running bond pattern',
        body: 'As a licensed general contractor in Florida, we pull the permits a kitchen renovation needs in Fort Myers, Cape Coral, Lee County, and surrounding municipalities. You do not have to run that process yourself.\n\nThe estimate visit is free and on site. We use it to confirm what the kitchen actually needs before anyone quotes a timeline.',
      },
    ],
    faqs: [
      {
        question: 'What does a kitchen remodel include?',
        answer:
          'Kitchen work ranges from a backsplash or floor tile replacement to a full rebuild. The crew handles demolition, substrate preparation, tile layout, and grout. We walk through materials with you before installation starts.',
      },
      {
        question: 'How long does a kitchen remodel take?',
        answer:
          'A full kitchen remodel typically takes 1–3 weeks. A backsplash or floor by itself is shorter. You get a written schedule at the free estimate so the timeline is clear before work begins.',
      },
      {
        question: 'Do you handle kitchen permits?',
        answer:
          'Yes. As a licensed general contractor in Florida, we handle required permits for renovation projects in Fort Myers, Cape Coral, Lee County, and surrounding municipalities, from application through the process.',
      },
      {
        question: 'Can you update only the backsplash or the floor?',
        answer:
          'Yes. A kitchen project does not have to be a gut remodel. We replace backsplashes and floor tile on their own when that is all the room needs.',
      },
    ],
  },
  {
    slug: 'bathroom-remodels',
    name: 'Bathroom Remodels',
    description:
      'Bathroom renovations of any size, including showers, tubs, vanities, and heated floors, built for Southwest Florida’s climate.',
    navDescription: 'Showers, tubs, vanities, and heated floors',
    icon: 'lucide:bath',
    tone: 'sage',
    title: 'Bathroom Remodels in Fort Myers, FL | Markle Tile',
    metaDescription:
      'Bathroom remodels in Fort Myers, Cape Coral, Estero, and Naples, including walk-in showers, tubs, vanities, and heated floors. Free estimates. Call (239) 490-3631.',
    eyebrow: 'Bathroom remodels',
    h1: 'Bathroom remodels in Fort Myers',
    h1Accent: 'Fort Myers',
    intro:
      'Markle Tile remodels bathrooms in Fort Myers, Cape Coral, Estero, and Naples, including walk-in showers, tubs, vanity surrounds, and heated floor tile. Waterproofing is part of the job because of Southwest Florida’s humidity. Estimates are free. Call (239) 490-3631.',
    heroAlt: 'Tile setter installing wall tile in a bathroom remodel',
    sections: [
      {
        eyebrow: 'What we build',
        title: 'Showers, tubs, and heated floors',
        titleAccent: 'heated floors',
        imageKey: 'bathroom',
        imageAlt: 'Tile setter installing wall tile in a bathroom remodel',
        body: 'Bathroom projects run from a refresh to a full primary-bath rebuild. Typical work includes walk-in tile showers, freestanding tubs, custom vanity surrounds, and heated floor tile.\n\nWe build those rooms for a warm, humid climate: waterproofing and moisture-resistant materials come before the finish tile. A standard bathroom tile installation usually takes 3–5 days. A larger remodel takes longer, and the estimate spells out the schedule.',
      },
      {
        eyebrow: 'Where',
        title: 'Bathrooms across Southwest Florida',
        titleAccent: 'Southwest Florida',
        imageKey: 'serviceArea',
        imageAlt: 'Aerial view of the Fort Myers area along the water',
        body: 'The same bathroom crew works in Fort Myers, Cape Coral, Estero, and Naples. Naples sits in Collier County, at the south end of the area we cover from our Fort Myers office.\n\nPermits for a bathroom renovation are handled by our licensed general contractor team in Fort Myers, Cape Coral, Lee County, and surrounding municipalities.',
      },
    ],
    faqs: [
      {
        question: 'What bathroom work do you do?',
        answer:
          'We remodel bathrooms of any size, including walk-in tile showers, tubs, vanity surrounds, and heated floor tile. A job can be a refresh or a full primary-bath rebuild.',
      },
      {
        question: 'How do you handle humidity in a Florida bathroom?',
        answer:
          'Waterproofing and moisture-resistant materials are part of the installation, not an add-on. Southwest Florida’s humidity is why the substrate and waterproofing are finished before the tile goes in.',
      },
      {
        question: 'How long does a bathroom tile installation take?',
        answer:
          'A standard bathroom tile installation typically takes 3–5 days. A full remodel with a shower, tub, or layout change takes longer. The free estimate includes a schedule before we start.',
      },
      {
        question: 'Do you handle bathroom permits?',
        answer:
          'Yes. We handle required permits for bathroom renovations in Fort Myers, Cape Coral, Lee County, and surrounding municipalities. You do not file them yourself.',
      },
    ],
  },
  {
    slug: 'windows-and-doors',
    name: 'Windows & Doors',
    description: 'Window and door replacement for energy efficiency and curb appeal.',
    navDescription: 'Replacement windows and doors',
    icon: 'lucide:door-open',
    tone: 'copper',
    title: 'Window and Door Replacement in Fort Myers, FL',
    metaDescription:
      'Window and door replacement in Fort Myers and Southwest Florida for energy efficiency and curb appeal, often alongside tile and remodel work. Call (239) 490-3631.',
    eyebrow: 'Windows and doors',
    h1: 'Window and door replacement in Fort Myers',
    h1Accent: 'Fort Myers',
    intro:
      'Markle Tile replaces windows and doors for Fort Myers and Southwest Florida homes, for energy efficiency and curb appeal. The work often lands in the same project as a kitchen, bathroom, or trim update. Estimates are free. Call (239) 490-3631.',
    heroAlt: 'Kitchen remodel in progress showing new windows beside unfinished tile work',
    sections: [
      {
        eyebrow: 'Replacement',
        title: 'Windows and doors, replaced as a set',
        titleAccent: 'replaced as a set',
        imageKey: 'tileWork',
        imageAlt: 'Kitchen remodel underway with new cabinetry and windows',
        body: 'Replacement covers windows and exterior doors that are drafty, dated, or part of a larger renovation. The goal is a tighter opening and a finished look from the street and from inside the room.\n\nWe are a licensed general contractor, so window and door work can sit inside a permitted remodel instead of being handed to a separate crew. Ask at the estimate if the opening needs a permit in your city.',
      },
      {
        eyebrow: 'With other work',
        title: 'Paired with tile and trim',
        titleAccent: 'tile and trim',
        imageKey: 'kitchenHome',
        imageAlt: 'Finished tile field next to a remodeled kitchen',
        body: 'New windows and doors are frequently scheduled with kitchen tile, bathroom tile, or new casing. Doing them together keeps the openings, the trim, and the adjacent tile on one timeline.\n\nTrim and molding for those openings is its own service when you only need the finish work. We will say which scope fits when we see the house.',
      },
    ],
    faqs: [
      {
        question: 'Do you replace windows and doors?',
        answer:
          'Yes. We replace windows and doors for Fort Myers and Southwest Florida homes, for energy efficiency and curb appeal. Call (239) 490-3631 to book a free on-site estimate.',
      },
      {
        question: 'Will new windows and doors help with energy use?',
        answer:
          'Replacement is aimed at energy efficiency as well as appearance. A tighter window or door cuts drafts around the opening. We confirm the right unit for the opening during the estimate.',
      },
      {
        question: 'Can window replacement be part of a remodel?',
        answer:
          'Yes. Window and door replacement is often scheduled with a kitchen or bathroom remodel so the openings, tile, and trim are one project. We are a licensed general contractor and can include that scope in the same estimate.',
      },
      {
        question: 'Do you also install the trim around new windows and doors?',
        answer:
          'Yes, when the opening needs casing, base, or other finish trim. Trim-only work is listed as its own service if you are not replacing the window or door.',
      },
    ],
  },
  {
    slug: 'trim-and-molding',
    name: 'Trim & Molding',
    description: 'Baseboard, crown molding, and window and door trim for a finished look.',
    navDescription: 'Baseboard, crown, and casing',
    icon: 'lucide:ruler',
    tone: 'blue',
    title: 'Trim and Molding Installation in Fort Myers, FL',
    metaDescription:
      'Baseboard, crown molding, and window and door trim in Fort Myers and Southwest Florida. Finish work for remodels and standalone rooms. Call (239) 490-3631.',
    eyebrow: 'Trim and molding',
    h1: 'Trim and molding in Fort Myers',
    h1Accent: 'Fort Myers',
    intro:
      'Markle Tile installs baseboard, crown molding, and window and door trim in Fort Myers and Southwest Florida. The work finishes a remodel or updates a room on its own. Estimates are free. Call (239) 490-3631.',
    heroAlt: 'Interior renovation work in a Fort Myers-area home',
    sections: [
      {
        eyebrow: 'Profiles',
        title: 'Baseboard, crown, and casing',
        titleAccent: 'crown, and casing',
        imageKey: 'contractor',
        imageAlt: 'Contractor reviewing finish work inside a home',
        body: 'Trim work covers baseboard, crown molding, and the casing around windows and doors. We install it so the corners, returns, and joints read as one finish instead of a patchwork of pieces.\n\nUse it to close out a kitchen or bathroom remodel, or to replace worn molding without changing the tile.',
      },
      {
        eyebrow: 'Matching',
        title: 'Matching trim you already have',
        titleAccent: 'already have',
        imageKey: 'localBusiness',
        imageAlt: 'Fort Myers neighborhood street lined with palms',
        body: 'If part of a room already has molding, bring a photo or a short offcut to the estimate. We match the profile when it is still available and tell you when a close profile is the honest option.\n\nThe visit is free, on site, Monday through Friday, 9am to 5pm.',
      },
    ],
    faqs: [
      {
        question: 'What kinds of trim do you install?',
        answer:
          'We install baseboard, crown molding, and window and door trim. The work is available across Fort Myers and Southwest Florida, either on its own or at the end of a remodel.',
      },
      {
        question: 'Can you match existing molding?',
        answer:
          'We try to match the profile already in the room. Bring a photo or an offcut to the estimate. If that profile is no longer sold, we will say so and suggest a close alternative.',
      },
      {
        question: 'Is trim included in a kitchen or bathroom remodel?',
        answer:
          'It can be. Baseboard and casing are often the last step of a kitchen or bathroom project. If you only need trim, book the trim service and we will keep the scope to that.',
      },
      {
        question: 'Do you install interior trim only?',
        answer:
          'The trim service is interior finish work: baseboard, crown, and window and door casing. Exterior stone and brick faces are a separate ledgestone and brick veneer service.',
      },
    ],
  },
  {
    slug: 'ledgestone-and-brick-veneer',
    name: 'Ledgestone & Brick Veneer',
    description: 'Exterior stacked ledgestone and brick veneer installation.',
    navDescription: 'Exterior stacked stone and brick veneer',
    icon: 'lucide:brick-wall',
    tone: 'sage',
    title: 'Ledgestone and Brick Veneer in Fort Myers, FL',
    metaDescription:
      'Exterior stacked ledgestone and brick veneer installation in Fort Myers and Southwest Florida. Architectural faces on homes and remodels. Call (239) 490-3631.',
    eyebrow: 'Ledgestone and brick veneer',
    h1: 'Ledgestone and brick veneer in Fort Myers',
    h1Accent: 'Fort Myers',
    intro:
      'Markle Tile installs exterior stacked ledgestone and brick veneer on homes in Fort Myers and Southwest Florida. The face is a veneer, not a full structural brick wall. Estimates are free. Call (239) 490-3631.',
    heroAlt: 'Southwest Florida home exterior in the Fort Myers service area',
    sections: [
      {
        eyebrow: 'Exterior faces',
        title: 'Stacked ledgestone and brick veneer',
        titleAccent: 'brick veneer',
        imageKey: 'localBusiness',
        imageAlt: 'Palm-lined street of homes in the Fort Myers area',
        body: 'Ledgestone and brick veneer are applied as an exterior architectural face: entries, accents, and walls that need the look of stacked stone or brick without building a full masonry wall.\n\nWe install that veneer as its own project or alongside a renovation. Salt air and summer heat in Southwest Florida are part of how we plan the installation so the face holds up.',
      },
      {
        eyebrow: 'How to book',
        title: 'See the wall before we quote it',
        titleAccent: 'before we quote it',
        imageKey: 'serviceArea',
        imageAlt: 'Aerial view of Fort Myers, where exterior veneer projects are estimated on site',
        body: 'Exterior veneer depends on the wall that is already there. The free estimate is on site so we can see the substrate, the height, and how the face meets openings and trim.\n\nOur office is at 11000 Metro Parkway, Unit 24, Fort Myers. We schedule those visits Monday through Friday, 9am to 5pm.',
      },
    ],
    faqs: [
      {
        question: 'Where can ledgestone and brick veneer go?',
        answer:
          'We install stacked ledgestone and brick veneer on exteriors, including entries, accent walls, and other faces that need that architectural look. The estimate confirms the wall can take the veneer.',
      },
      {
        question: 'Is veneer a full brick wall?',
        answer:
          'No. Ledgestone and brick veneer are a face applied to the existing wall. They are not a structural brick wall. We will tell you if the wall you have is a fit.',
      },
      {
        question: 'Do you install ledgestone on exteriors in Southwest Florida?',
        answer:
          'Yes. Exterior stacked ledgestone and brick veneer are installed for homes in Fort Myers and Southwest Florida. Coastal salt air and heat are part of how the installation is planned.',
      },
      {
        question: 'Can veneer be part of a larger renovation?',
        answer:
          'Yes. An exterior veneer can be scheduled with other renovation work, or booked on its own. Either way the quote starts with a free on-site visit. Call (239) 490-3631.',
      },
    ],
  },
];

export const serviceOffers = services.map((service) => ({
  name: service.name,
  description: service.description,
  url: servicePath(service.slug),
}));

export const getService = (slug: string) => services.find((service) => service.slug === slug);
