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
  qualification: '/services/qualification',
  compliance: '/services/compliance',
  plans: '/services/plans',
  industries: '/industries',
  faq: '/faq',
  area: '/service-area',
  name: 'LabServe Consulting',
  tagline: 'Instrument service and consulting for analytical labs.',
  description:
    'From a stalled chromatography run to a new laboratory setup, LabServe helps teams across New York and the Northeast keep their instruments working.',
  testingRequests: new URL(
    'testing-requests/',
    process.env.NEXT_PUBLIC_LABSERVE_PORTAL_URL || 'http://127.0.0.1:3100/'
  ).href,
};

export const telHref = 'tel:' + labserve.phone.replaceAll(' ', '');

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
      {
        label: 'Instrument service',
        href: labserve.instruments,
        description: 'Repair, maintenance and installation for GC, LC and MS',
      },
      {
        label: 'Qualification',
        href: labserve.qualification,
        description: 'Independent IQ, OQ and PQ across manufacturers',
      },
      {
        label: 'Compliance & validation',
        href: labserve.compliance,
        description: 'ISO 17025, ELAP and GMP readiness, method validation',
      },
      {
        label: 'Consulting & training',
        href: labserve.consulting,
        description: 'Lab startup, workflow, automation and staff training',
      },
      {
        label: 'Service plans',
        href: labserve.plans,
        description: 'Subscription, annual, project or block hours',
      },
      {
        label: 'Power quality & UPS',
        href: labserve.power,
        description: 'Backup and conditioned power for instruments',
      },
      { label: 'All services', href: labserve.services },
    ],
  },
  { label: 'Industries', href: labserve.industries },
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
};
