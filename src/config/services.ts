import { labserve } from '@/config/labserve';
import type { MediaId } from '@/config/media';

/** What people arrive with, and where it leads. docs/personas.md */
export const situations = [
  {
    title: 'An instrument is down',
    body: 'On-site GC, HPLC and mass spectrometer repair, starting with free remote troubleshooting.',
    href: labserve.instruments,
  },
  {
    title: 'An audit is coming',
    body: 'ISO 17025, ELAP and GMP preparation: gap assessment, procedures and coaching.',
    href: labserve.compliance,
  },
  {
    title: 'An OQ is due',
    body: 'Independent operational qualification for GC, HPLC, LC-MS and more, with a full report.',
    href: labserve.qualification,
  },
  {
    title: 'The service contract is up for renewal',
    body: 'Multi-vendor service plans to compare with the manufacturer’s quote.',
    href: labserve.plans,
  },
  {
    title: 'We’re setting up a new lab',
    body: 'Vendor-neutral startup consulting, from floor plan to validated method.',
    href: labserve.consulting,
  },
  {
    title: 'Our analysts need training',
    body: 'Instrument, method development and data integrity courses, on site or online.',
    href: labserve.consulting + '#training',
  },
  {
    title: 'The power keeps failing',
    body: 'Laboratory UPS and power conditioning, sized for your instruments.',
    href: labserve.power,
  },
];

/** Every service, in the order visitors ask for them. */
export const services: {
  title: string;
  body: string;
  href: string;
  image: MediaId;
}[] = [
  {
    title: 'Instrument service',
    body: 'Repair, preventive maintenance, installation and tuning for GC, LC, mass spectrometry and ICP systems, including models the manufacturer no longer supports.',
    href: labserve.instruments,
    image: 'gc-bench-gas-lines',
  },
  {
    title: 'Qualification',
    body: 'Independent operational qualification with objective pass or fail results and a report an auditor can follow.',
    href: labserve.qualification,
    image: 'agilent-gc-ms',
  },
  {
    title: 'Compliance and validation',
    body: 'Preparation for ISO 17025, ELAP and GMP audits, plus method launch and validation.',
    href: labserve.compliance,
    image: 'compliance-records',
  },
  {
    title: 'Consulting and training',
    body: 'Help planning a new laboratory, smoothing a workflow, choosing equipment or training your analysts.',
    href: labserve.consulting,
    image: 'consulting-planning',
  },
  {
    title: 'Service plans',
    body: 'A monthly subscription, an annual contract, a fixed-scope project or a block of hours.',
    href: labserve.plans,
    image: 'service-plans',
  },
  {
    title: 'Power quality and UPS',
    body: 'Battery backup and power conditioning that protect an instrument, and the run in progress.',
    href: labserve.power,
    image: 'nxt-integrity-max-rt',
  },
  {
    title: 'Water testing',
    body: 'Ask about 1,4-dioxane in drinking water by EPA Method 522.',
    href: labserve.testing,
    image: 'water-sampling',
  },
];
