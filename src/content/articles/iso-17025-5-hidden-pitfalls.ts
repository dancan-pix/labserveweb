import type { Article } from './types';

export const iso170255HiddenPitfalls: Article = {
  slug: 'iso-17025-5-hidden-pitfalls',
  title: 'ISO 17025: 5 Hidden Pitfalls (and How to Dodge Them)',
  deck: 'The five most common traps our field engineers see, and the proven fixes',
  summary:
    'Five ISO 17025 traps, from scope creep to missed internal audits, and how to avoid each one.',
  published: '2025-11-15',
  category: 'Compliance',
  service: 'compliance',
  cover: 'calibration-records-iso',
  blocks: [
    {
      type: 'p',
      text: 'Roughly 30% of first-time ISO 17025 applicants stumble on hidden requirements, often after investing months in documentation. Skip the pain: learn the five most common traps our field engineers see every quarter and the proven fixes.',
    },
    {
      type: 'note',
      text: 'Editor’s note: this article is reproduced as first published. Check clause numbers and audit intervals against the current edition of ISO/IEC 17025 before relying on them. In the 2017 edition, personnel competence is covered in clause 6.2, and clause 8.8 asks for internal audits at planned intervals.',
    },
    {
      type: 'h2',
      text: 'Pitfall 1 — Undefined Scope Creep',
    },
    {
      type: 'p',
      text: 'Symptom: New methods quietly slide into routine work; competence evidence, measurement uncertainty studies, and SOP updates lag behind.',
    },
    {
      type: 'p',
      text: 'Risk: Audit non-conformity under Clauses 5.2 and 7.2.',
    },
    {
      type: 'p',
      text: 'Fast Fix: Work from a living Scope Matrix—a single sheet that maps each accredited activity to the method or activity, competent staff, validated instruments, supporting SOP or work instruction, and the MU or uncertainty file.',
    },
    {
      type: 'h2',
      text: 'Pitfall 2 — Calibration Record Gaps',
    },
    {
      type: 'p',
      text: 'Even spotless benches fail when calibration records miss one of ISO’s “Big Five” required fields:',
    },
    {
      type: 'ol',
      items: [
        'Instrument ID',
        'Reference standard used',
        'Pre and post readings',
        'Tolerance and decision rule',
        'Name and date of authorised reviewer',
      ],
    },
    {
      type: 'p',
      text: 'Pro tip: When a calibration drifts out of tolerance, pair the entry with a concise corrective-action log. This closes Clause 7.10 loops before the auditor even asks.',
    },
    {
      type: 'h2',
      text: 'Pitfall 3 — Incomplete Method Validation',
    },
    {
      type: 'p',
      text: 'Many labs validate accuracy and precision but forget limit of quantitation or matrix effects.',
    },
    {
      type: 'p',
      text: 'A complete validation should cover accuracy, precision, LoQ, selectivity, and matrix effects where applicable. Grouping similar matrices into a “matrix family” can legitimately reduce validation workload by up to 40%.',
    },
    {
      type: 'h2',
      text: 'Pitfall 4 — Vendor-Locked Software',
    },
    {
      type: 'p',
      text: 'Proprietary data formats limit traceability.',
    },
    {
      type: 'p',
      text: 'Work-around: Export analytical runs as PDF/A files and generate a SHA-256 checksum file. Store both on your secure LIMS server so auditors can verify data integrity without needing access to vendor-locked formats.',
    },
    {
      type: 'h2',
      text: 'Pitfall 5 — Ignored Internal Audits',
    },
    {
      type: 'p',
      text: 'ISO requires an annual, documented internal audit according to Clause 8.8.',
    },
    {
      type: 'p',
      text: 'Mini roadmap:',
    },
    {
      type: 'ol',
      items: [
        'Plan: Pick clauses, schedule, assign auditor.',
        'Execute: Gather evidence and score findings.',
        'Report: Summarise non-conformities and observations.',
        'Follow-up: Log corrective actions and verify close-out.',
      ],
    },
    {
      type: 'p',
      text: 'A 10-question internal audit checklist is recommended to standardise review consistency.',
    },
    {
      type: 'h2',
      text: 'Quick Reference Summary',
    },
    {
      type: 'p',
      text: 'Pitfall 1: Clauses 5.2 and 7.2 - Risk: Missing competence evidence - Fix: Maintain a Scope Matrix and proper change control.',
    },
    {
      type: 'p',
      text: 'Pitfall 2: Clause 6.4 - Risk: Invalid calibration - Fix: Include the Big Five fields and link to corrective actions.',
    },
    {
      type: 'p',
      text: 'Pitfall 3: Clause 7.2 - Risk: LoQ or matrix gaps - Fix: Use a full validation-parameter checklist.',
    },
    {
      type: 'p',
      text: 'Pitfall 4: Clause 7.11 - Risk: Data-integrity loss - Fix: Use PDF/A and checksum archiving.',
    },
    {
      type: 'p',
      text: 'Pitfall 5: Clause 8.8 - Risk: Major non-conformity for missing internal audit - Fix: Maintain an annual plan and checklist.',
    },
    {
      type: 'h2',
      text: 'Conclusion: Audit Day Confidence in Three Steps',
    },
    {
      type: 'ol',
      items: [
        'Map your scope today and plug gaps before auditors find them.',
        'Embed the Big Five fields into every calibration form.',
        'Schedule your next internal audit now.',
      ],
    },
  ],
};
