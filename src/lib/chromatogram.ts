/**
 * Draws chromatograms from a description of their peaks, so the hero and the
 * symptom explorer share one shape and nothing is a hand-copied path.
 */
export type Peak = {
  /** Position along the run, 0 to 1. */
  at: number;
  /** Height, 0 to 1. */
  height: number;
  /** Half-width of the leading edge, as a fraction of the run. */
  width: number;
  /** How much wider the trailing edge is. 0 is symmetrical. */
  tail?: number;
};

export type Signal = {
  peaks: Peak[];
  /** Rise of the baseline by the end of the run, 0 to 1. */
  drift?: number;
  /** Constant background, 0 to 1. */
  background?: number;
  noise?: number;
};

export const POINTS = 480;

/** Repeatable noise: the server and the browser must draw the same line. */
const jitter = (i: number) =>
  Math.sin(i * 12.9898) * 0.5 +
  Math.sin(i * 4.1414 + 1.3) * 0.3 +
  Math.sin(i * 0.733) * 0.2;

export function sample({
  peaks,
  drift = 0,
  background = 0,
  noise = 0.004,
}: Signal): number[] {
  return Array.from({ length: POINTS }, (_, i) => {
    const x = i / (POINTS - 1);
    const signal = peaks.reduce((sum, peak) => {
      const spread =
        x < peak.at ? peak.width : peak.width * (1 + (peak.tail ?? 0.35));
      return sum + peak.height * Math.exp(-(((x - peak.at) / spread) ** 2));
    }, 0);
    return background + drift * x * x + signal + noise * jitter(i);
  });
}

/** Turns samples into an SVG path. Values run 0 (bottom) to 1 (top). */
export function toPath(
  values: number[],
  width: number,
  height: number,
  from = 0,
  to = 1
): string {
  const last = POINTS - 1;
  const points: string[] = [];
  values.forEach((value, i) => {
    const x = i / last;
    if (x < from || x > to) return;
    points.push(
      (((x - from) / (to - from)) * width).toFixed(1) +
        ' ' +
        (height - value * height).toFixed(1)
    );
  });
  return 'M' + points.join('L');
}
