import type { APIRoute } from 'astro';

import { formattedAddress, site } from '../config/site';
import { areas, areaPath } from '../data/areas';
import { services, servicePath } from '../data/services';

export const GET: APIRoute = () => {
  const page = (path: string, label: string, note: string) =>
    `- [${label}](${new URL(path, site.url).href}): ${note}`;

  const body = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    `${site.legalName ?? site.name} is a family-owned general contractor based in Fort Myers, Florida.`,
    `Phone: ${site.business.phone}`,
    `Address: ${formattedAddress}`,
    `Hours: ${site.business.hoursLabel ?? site.business.hours.join(', ')}`,
    'Years in business: 15+',
    'Estimates: free and on site, no obligation.',
    '',
    'Naples is in Collier County. Fort Myers, Cape Coral, Bonita Springs, Estero, and Lehigh Acres are in Lee County.',
    '',
    '## Pages',
    '',
    page('/', 'Home', 'Who we are, the services, and where we work.'),
    page('/our-services/', 'Our Services', 'Hub for all six services.'),
    page('/service-areas/', 'Service Areas', 'The six cities this crew covers.'),
    page('/about-us/', 'About', 'Family-owned, licensed Florida contractor, 15+ years.'),
    page('/contact-us/', 'Contact', 'Free estimate request, hours, and what to have ready.'),
    '',
    '## Services',
    '',
    ...services.map((service) =>
      page(servicePath(service.slug), service.name, service.description),
    ),
    '',
    '## Service areas',
    '',
    ...areas.map((area) => page(areaPath(area.slug), area.name, area.summary)),
    '',
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
