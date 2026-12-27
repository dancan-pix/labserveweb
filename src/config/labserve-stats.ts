/**
 * Performance figures, in one place.
 *
 * Every value comes from LabServe's earlier websites and is waiting for the
 * client to confirm or replace it. While `confirmed` is false the page says so
 * beside the figure. To approve one, correct the value and set it to true.
 *
 * Conflicts between sources are recorded in
 * docs/website-migration/verification-report.md.
 */
export type Stat = {
  value: string;
  label: string;
  note?: string;
  source: string;
  confirmed: boolean;
};

const old = 'labsciinc.com';

export const stats = {
  firstVisit: {
    value: '95%',
    label: 'First-visit fix rate',
    note: 'Faults resolved without a second trip',
    source: old + '/services',
    confirmed: false,
  },
  experience: {
    value: '50+',
    label: 'Years of combined experience',
    note: 'Across the field service team',
    source: old + '/services',
    confirmed: false,
  },
  instruments: {
    value: '300+',
    label: 'Instruments under contract',
    note: 'GC, LC and MS systems',
    source:
      'labserve.consulting/laboratory-instrumentation-compliance-services',
    confirmed: false,
  },
  audits: {
    value: '40+',
    label: 'Labs passed their audit first time',
    note: 'With LabServe’s preparation',
    source:
      'labserve.consulting/laboratory-instrumentation-compliance-services',
    confirmed: false,
  },
  multiYear: {
    value: '85%',
    label: 'Clients on multi-year plans',
    source: old + '/about-us',
    confirmed: false,
  },
  price: {
    value: '70–95%',
    label: 'Of the manufacturer’s contract price',
    note: 'Typical LabServe service contract',
    source: old + '/services (also shown as 70–85%)',
    confirmed: false,
  },
  response: {
    value: '1–2 days',
    label: 'Typical response in the Capital District',
    source: old + '/about-us (next business day and same day also appear)',
    confirmed: false,
  },
} satisfies Record<string, Stat>;

export type StatId = keyof typeof stats;
