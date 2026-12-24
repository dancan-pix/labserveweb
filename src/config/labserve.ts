export const labserve = {
  portal:
    process.env.NEXT_PUBLIC_LABSERVE_PORTAL_URL || 'http://127.0.0.1:3100/',
  email: 'edward@labserve.consulting',
  phone: '+1 838 200 8142',
  services: '/services',
  testing: '/water-testing',
  contact: '/contact-us',
  booking: '/book',
  about: '/about-us',
  resources: '/resources',
  instruments: '/services/instruments',
  consulting: '/services/consulting',
  power: '/services/power-quality',
  name: 'LabServe Consulting',
  tagline: 'Instrument service and consulting for analytical labs.',
  description:
    'From a stalled chromatography run to a new laboratory setup, LabServe helps teams across New York and the Northeast keep their instruments working.',
  testingRequests: new URL(
    'testing-requests/',
    process.env.NEXT_PUBLIC_LABSERVE_PORTAL_URL || 'http://127.0.0.1:3100/'
  ).href,
};

export type LabNavItem = {
  label: string;
  href: string;
  description?: string;
  children?: LabNavItem[];
};

export const labserveNav: LabNavItem[] = [
  {
    label: 'Services',
    href: labserve.services,
    description:
      'Support for your instruments, staff and laboratory infrastructure.',
    children: [
      { label: 'All services', href: labserve.services },
      { label: 'Instrument service', href: labserve.instruments },
      { label: 'Consulting & training', href: labserve.consulting },
      { label: 'Power quality & UPS', href: labserve.power },
    ],
  },
  { label: 'Water testing', href: labserve.testing },
  { label: 'About', href: labserve.about },
  { label: 'Resources', href: labserve.resources },
  { label: 'Contact', href: labserve.contact },
];

export const labserveLinks = {
  social: [
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/company/labserve-consulting/',
    },
    { label: 'Facebook', href: 'https://facebook.com/labserveconsulting' },
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/labserve.consulting',
    },
    { label: 'X', href: 'https://twitter.com/the_labserve' },
  ],
  legal: 'https://labserve.consulting/legal/',
  privacy: 'https://labserve.consulting/professional-privacy-policy/',
  terms: 'https://labserve.consulting/terms-and-conditions/',
};
