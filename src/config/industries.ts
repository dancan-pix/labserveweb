import { labserve } from '@/config/labserve';
import type { MediaId } from '@/config/media';

export const industries: {
  id: string;
  title: string;
  summary: string;
  body: string;
  needs: string[];
  image: MediaId;
  /** The services this sector asks for first. */
  links: { label: string; href: string }[];
}[] = [
  {
    id: 'environmental',
    title: 'Environmental',
    summary: 'Water, soil and air testing on regulatory deadlines',
    body: 'Holding times do not wait for a repair. LabServe supports the GC, GC-MS and LC-MS/MS systems behind water, soil and air methods, and helps launch and validate new ones.',
    needs: [
      'Method support for EPA 533, 537.1, 522, 8260 and 1633',
      'ISO 17025 and ELAP preparation',
      'Maintenance scheduled around sample load',
    ],
    image: 'industry-environmental',
    links: [
      { label: 'Method validation', href: labserve.compliance },
      { label: 'Instrument repair', href: labserve.instruments },
    ],
  },
  {
    id: 'pharmaceutical',
    title: 'Pharmaceutical and biotech',
    summary: 'GxP-aligned service for QC and R&D',
    body: 'Quality control and research laboratories need instruments that perform and records that prove it. LabServe plans maintenance and qualification together, so a system is down once.',
    needs: [
      'Preventive maintenance and operational qualification',
      'Validation protocols and support',
      'Data integrity practices for 21 CFR Part 11',
    ],
    image: 'pharmaceutical-capsules',
    links: [
      { label: 'Operational qualification', href: labserve.qualification },
      { label: 'Data integrity support', href: labserve.compliance },
    ],
  },
  {
    id: 'cannabis',
    title: 'Cannabis testing',
    summary: 'Stable methods for licensed laboratories',
    body: 'Difficult matrices are hard on columns, sources and pumps. LabServe helps licensed testing laboratories set methods up, keep them stable and make maintenance predictable.',
    needs: [
      'Method setup and stability',
      'Predictable maintenance intervals',
      'Preventive maintenance and repair',
    ],
    image: 'cannabis-leaf',
    links: [
      { label: 'Lab startup consulting', href: labserve.consulting },
      { label: 'Preventive maintenance', href: labserve.instruments },
    ],
  },
  {
    id: 'academic',
    title: 'Academic and research',
    summary: 'Shared instruments and changing users',
    body: 'Shared instruments see many hands and long service lives. LabServe keeps older systems running, trains new users and helps plan teaching laboratories.',
    needs: [
      'Service for older instruments',
      'User training on site or online',
      'Teaching laboratory planning',
    ],
    image: 'industry-academic',
    links: [
      { label: 'Training', href: labserve.consulting },
      { label: 'Block hours and plans', href: labserve.plans },
    ],
  },
  {
    id: 'industrial',
    title: 'Industrial quality control',
    summary: 'Analytical support close to production',
    body: 'When a result holds up a batch, the instrument is part of the production line. Talk to LabServe about maintenance, repair and backup power for a plant laboratory.',
    needs: [
      'Preventive maintenance and repair',
      'Operational qualification',
      'Backup and conditioned power',
    ],
    image: 'industry-industrial',
    links: [
      { label: 'Preventive maintenance', href: labserve.instruments },
      { label: 'Backup power', href: labserve.power },
    ],
  },
];
