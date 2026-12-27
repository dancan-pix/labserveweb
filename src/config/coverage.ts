/** Where LabServe works, and how. Regions as described on the earlier site. */
export const regions = [
  {
    id: 'capital',
    name: 'New York Capital District',
    states: ['NY'],
    role: 'Home base, fastest response',
    body: 'Environmental, academic, pharmaceutical and cannabis laboratories from Albany through the greater Capital District.',
  },
  {
    id: 'new-york',
    name: 'New York, statewide',
    states: ['NY'],
    role: 'Scheduled and emergency service',
    body: 'GC, LC and MS service from upstate to New York City, for regulatory, research and manufacturing laboratories.',
  },
  {
    id: 'southern-new-england',
    name: 'Massachusetts, Connecticut and Rhode Island',
    states: ['MA', 'CT', 'RI'],
    role: 'GxP-aligned service',
    body: 'Rapid troubleshooting and documented service for busy research and pharmaceutical laboratories.',
  },
  {
    id: 'mid-atlantic',
    name: 'New Jersey and Pennsylvania',
    states: ['NJ', 'PA'],
    role: 'Qualification and repair',
    body: 'Preventive maintenance, operational qualification, validation support and repair for QC laboratories and production facilities.',
  },
  {
    id: 'northern-new-england',
    name: 'Vermont, New Hampshire and Maine',
    states: ['VT', 'NH', 'ME'],
    role: 'Scheduled routes and remote support',
    body: 'Planned maintenance routes, remote optimization and on-site support when you need it.',
  },
] as const;

export type RegionId = (typeof regions)[number]['id'];
