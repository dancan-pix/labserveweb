import type { Signal } from '@/lib/chromatogram';

const run = [
  { at: 0.12, height: 0.3, width: 0.008 },
  { at: 0.27, height: 0.72, width: 0.009 },
  { at: 0.4, height: 0.2, width: 0.009 },
  { at: 0.56, height: 0.5, width: 0.011 },
  { at: 0.74, height: 0.62, width: 0.012 },
  { at: 0.87, height: 0.26, width: 0.013 },
];

/** The same six peaks on a good day. Every fault is drawn against this. */
export const goodRun: Signal = { peaks: run, background: 0.05 };

export type Symptom = {
  id: string;
  label: string;
  signal: Signal;
  /** What the plot shows, for people who cannot see it. */
  description: string;
  explanation: string;
  record: string[];
  article: { slug: string; label: string };
};

/** Drawn from LabServe's own troubleshooting articles. */
export const symptoms: Symptom[] = [
  {
    id: 'rising-baseline',
    label: 'The baseline keeps rising',
    signal: { peaks: run, background: 0.05, drift: 0.32 },
    description:
      'The baseline climbs steadily through the run while the peaks keep their shape.',
    explanation:
      'Look outside the instrument as well as inside it. One lab’s baseline rose after about eight hours each day. The cause was a missing oven exhaust deflector, which let hot air warm the gas lines.',
    record: [
      'When in the day or the sequence it starts',
      'Whether other instruments on the same gas supply do it too',
      'What was moved, removed or serviced in the last two weeks',
    ],
    article: {
      slug: 'does-your-laboratory-instrument-have-gas',
      label: 'Does your instrument have gas?',
    },
  },
  {
    id: 'tailing-peaks',
    label: 'Peaks are tailing or carrying over',
    signal: {
      peaks: run.map(p => ({ ...p, height: p.height * 0.78, tail: 4.2 })),
      background: 0.05,
    },
    description:
      'Each peak rises normally, then falls away slowly and runs into the next one.',
    explanation:
      'Check whether the injection fits the inlet. In one method, a water injection made almost twice the vapor the liner could hold. The result was tailing, carryover and three days of results nobody could repeat.',
    record: [
      'Solvent and injection volume',
      'Liner type and inlet temperature',
      'When the liner, septum and seals were last changed',
    ],
    article: {
      slug: 'a-vapor-volume-calculator-saves-time-and-capital',
      label: 'How a vapor volume calculator helps',
    },
  },
  {
    id: 'shifting-retention',
    label: 'Retention times are shifting',
    signal: {
      peaks: run.map(p => ({ ...p, at: p.at + p.at * p.at * 0.075 })),
      background: 0.05,
      noise: 0.008,
    },
    description:
      'Early peaks line up with the last good run. Later peaks arrive progressively late.',
    explanation:
      'On an LC, look at degassing first. When the gas dissolved in your solvent changes, later peaks move and the baseline wanders. Gradients make both worse. Most built-in degassers are not meant to do the whole job.',
    record: [
      'When the mobile phase was prepared, and how it was degassed',
      'Whether early peaks move as well, or only late ones',
      'Any degasser or pump pressure alarms',
    ],
    article: {
      slug: 'troubleshooting-a-vacuum-degasser-liquid-chromatography',
      label: 'Troubleshooting a vacuum degasser',
    },
  },
  {
    id: 'high-background',
    label: 'The background is high and noisy',
    signal: {
      peaks: run.map(p => ({ ...p, height: p.height * 0.7 })),
      background: 0.27,
      noise: 0.034,
    },
    description:
      'The whole trace sits well above the last good run, with heavy noise over the peaks.',
    explanation:
      'Treat a GC as four smaller systems: autosampler, inlet, oven and detector. Within your method’s limits, warm the inlet, then the column, then the detector. The step that moves the background is where to look.',
    record: [
      'Whether it began after a gas cylinder change',
      'Which zone changes the background when warmed',
      'Results from a blank run',
    ],
    article: {
      slug: 'simple-gas-chromatograph-troubleshooting-procedure',
      label: 'A simple GC troubleshooting procedure',
    },
  },
  {
    id: 'missing-peaks',
    label: 'Peaks are small or missing',
    signal: {
      peaks: run.map((p, i) => ({
        ...p,
        height: p.height * [0.35, 0.3, 0, 0.28, 0.32, 0][i],
      })),
      background: 0.05,
    },
    description:
      'Four peaks are about a third of their usual height, and two have disappeared.',
    explanation:
      'Start with the last thing done to the instrument, then ask what has not been done. An overdue septum, liner, gold seal or split vent line explains many of these calls, and so does a leak at any sealing point.',
    record: [
      'The last maintenance, and who did it',
      'Dates for the needle, septum, liner, gold seal and split filter',
      'Whether a leak check has been done, and how',
    ],
    article: {
      slug: 'troubleshooting-a-flame-ionization-detector-fid',
      label: 'Troubleshooting an FID',
    },
  },
];
