/**
 * One nav tree, rendered two ways. `Header` reads it for the simple desktop
 * nav today; `MegaMenu` and `MobileNav` read the same tree in Phase 4, so the
 * upgrade is additive rather than a rewrite.
 */
import { areas, areaPath } from '../data/areas';
import { services, servicePath } from '../data/services';

export interface NavLink {
  label: string;
  href: string;
  description?: string;
  /** astro-icon name, e.g. 'lucide:wrench'. */
  icon?: string;
}

export interface MegaColumn {
  heading?: string;
  links: NavLink[];
}

export interface MegaPanel {
  kind: 'mega';
  columns: MegaColumn[];
  featured?: {
    title: string;
    body: string;
    href: string;
    cta: string;
  };
}

export interface LinkListPanel {
  kind: 'links';
  links: NavLink[];
}

export interface NavItem {
  label: string;
  /** Present when the top-level item is itself a destination. */
  href?: string;
  panel?: MegaPanel | LinkListPanel;
}

export interface NavigationConfig {
  primary: NavItem[];
  /** Right-hand call to action in the header. */
  cta?: { label: string; href: string };
  footer: { heading: string; links: NavLink[] }[];
  legal: NavLink[];
}

export const navigation: NavigationConfig = {
  primary: [
    { label: 'Home', href: '/' },
    {
      label: 'Our Services',
      href: '/our-services/',
      panel: {
        kind: 'mega',
        columns: [
          {
            heading: 'Services',
            links: [
              {
                label: 'All services',
                href: '/our-services/',
                description: 'Tile, remodels, windows, trim, and veneer',
              },
              ...services.map((service) => ({
                label: service.name,
                href: servicePath(service.slug),
                description: service.navDescription,
                icon: service.icon,
              })),
            ],
          },
          {
            heading: 'Service areas',
            links: [
              {
                label: 'All service areas',
                href: '/service-areas/',
                description: 'Fort Myers and Southwest Florida',
              },
              ...areas.map((area) => ({
                label: area.name,
                href: areaPath(area.slug),
                description: area.navDescription,
                icon: 'lucide:map-pin',
              })),
            ],
          },
        ],
        featured: {
          title: 'Free on-site estimate',
          body: 'Tell us the city and the room. We schedule a no-obligation visit Monday through Friday.',
          href: '/contact-us/',
          cta: 'Request an estimate',
        },
      },
    },
    { label: 'About Us', href: '/about-us/' },
    { label: 'Contact Us', href: '/contact-us/' },
  ],

  cta: { label: 'Call Us: (239) 490-3631', href: 'tel:+12394903631' },

  footer: [
    {
      heading: 'Quick Links',
      links: [
        { label: 'Home', href: '/' },
        { label: 'Our Services', href: '/our-services/' },
        { label: 'Service Areas', href: '/service-areas/' },
        { label: 'About Us', href: '/about-us/' },
        { label: 'Contact Us', href: '/contact-us/' },
      ],
    },
    {
      heading: 'Services',
      links: services.map((service) => ({
        label: service.name,
        href: servicePath(service.slug),
      })),
    },
    {
      heading: 'Service Areas',
      links: areas.map((area) => ({
        label: area.name,
        href: areaPath(area.slug),
      })),
    },
  ],

  legal: [],
};
