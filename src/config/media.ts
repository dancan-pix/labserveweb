/**
 * Every image the site uses, in one list.
 *
 * An item with `src` is a file we have. An item with `prompt` is generated:
 * until its file exists, <MediaFrame> draws a placeholder that shows the title,
 * the dimensions and the prompt.
 *
 * TO SUPPLY AN IMAGE: save it as public/media/generated/<id>.webp (.jpg and
 * .png also work). It appears on the next refresh in development, or the next
 * build. No code changes. A supplied file also replaces an existing photo with
 * the same id.
 *
 * `pnpm media:prompts` writes docs/image-prompts.md from this list.
 */
export type MediaItem = {
  title: string;
  width: number;
  height: number;
  alt: string;
  src?: string;
  prompt?: string;
};

const photo = (
  file: string,
  title: string,
  width: number,
  height: number,
  alt: string
): MediaItem => ({
  title,
  width,
  height,
  alt,
  src: '/media/' + file + '.webp',
});

const wanted = (
  title: string,
  width: number,
  height: number,
  alt: string,
  scene: string
): MediaItem => ({ title, width, height, alt, prompt: scene });

/** Added to every prompt so the set looks like one photographer took it. */
export const promptStyle =
  'Editorial documentary photograph, full-frame camera, 35mm lens, f/2.8. Cool daylight from large windows, graphite grey tones with pale sky blue accents. Clean, lived-in working laboratory. Shallow depth of field, natural skin, realistic instrument detail. No logos, no brand names, no readable text, no watermark, no glowing holograms.';

const items = {
  /* ── Photos we have ──────────────────────────────────────────────── */
  'home-hero': photo(
    'labserve-instrument',
    'Analyst loading a gas chromatograph',
    1774,
    887,
    'Analyst placing a vial in the autosampler of a gas chromatograph'
  ),
  'edward-smathers': photo(
    'labserve/team/edward-smathers',
    'Edward Smathers',
    690,
    690,
    'Portrait of Edward Smathers, founder of LabServe Consulting'
  ),
  'bhrugesh-patel': photo(
    'labserve/team/bhrugesh-patel',
    'Bhrugesh “Bruce” Patel',
    690,
    690,
    'Portrait of Bhrugesh “Bruce” Patel, Vice President and COO'
  ),
  'agilent-gc-ms': photo(
    'labserve/instruments/agilent-gc-ms-on-bench',
    'GC with headspace sampler during qualification',
    1559,
    887,
    'Agilent gas chromatograph with its top cover raised, beside a headspace sampler and gas cylinders'
  ),
  'agilent-gc': photo(
    'labserve/instruments/agilent-7890b-gc',
    'Agilent 7890B gas chromatograph',
    1008,
    726,
    'Agilent 7890B gas chromatograph and workstation on a laboratory bench'
  ),
  'gc-bench-gas-lines': photo(
    'labserve/instruments/gc-bench-gas-lines',
    'Copper gas lines behind a row of GCs',
    1280,
    720,
    'Row of gas chromatographs seen from behind, with coiled copper gas lines'
  ),
  'gas-panel': photo(
    'labserve/instruments/gas-regulator-panel',
    'Gas regulator panel feeding a GC',
    1280,
    960,
    'Four gas regulators with copper lines running to the back of a gas chromatograph'
  ),
  'tangled-lines': photo(
    'labserve/instruments/tangled-lines-behind-instrument',
    'Tangled lines behind an instrument',
    1280,
    904,
    'Copper gas lines and cables tangled around two battery backup units'
  ),
  'pharmaceutical-capsules': photo(
    'labserve/industries/pharmaceutical-capsules',
    'Pharmaceutical capsules',
    1920,
    1282,
    'Gloved hands holding a mix of capsules and tablets'
  ),
  'cannabis-leaf': photo(
    'labserve/industries/cannabis-leaf-inspection',
    'Cannabis plant inspection',
    1920,
    1280,
    'Gloved hands inspecting the leaves of a cannabis plant'
  ),
  'nxt-integrity-max': photo(
    'labserve/power/nxt-integrity-max',
    'NXT Power Integrity Max UPS',
    1200,
    1533,
    'NXT Power Integrity Max floor-standing UPS'
  ),
  'nxt-integrity-max-rt': photo(
    'labserve/power/nxt-integrity-max-rt',
    'NXT Power Integrity Max R/T UPS',
    1280,
    969,
    'NXT Power Integrity Max R/T shown upright as a tower and flat for a rack'
  ),
  'nxt-conditioner': photo(
    'labserve/power/nxt-integrity-conditioner',
    'NXT Power Integrity power conditioner',
    1280,
    928,
    'NXT Power Integrity single-phase power conditioner'
  ),
  'circuit-board-repair': photo(
    'labserve/stock/circuit-board-repair',
    'Repairing a circuit board',
    1920,
    1371,
    'Technician in a lab coat working on a circuit board'
  ),
  'reagent-bottles': photo(
    'labserve/stock/reagent-bottles',
    'Reagent bottles',
    1280,
    854,
    'Labelled reagent bottles with orange caps on a shelf'
  ),
  'research-microscope': photo(
    'labserve/stock/research-microscope',
    'Research microscope',
    1280,
    854,
    'Research microscope and laser equipment on an optical table'
  ),
  'analysts-reviewing': photo(
    'labserve/stock/analysts-reviewing-notes',
    'Analysts reviewing notes',
    1280,
    854,
    'Two analysts in lab coats reviewing notes beside a microscope'
  ),
  'analyst-at-bench': photo(
    'labserve/stock/analyst-at-bench',
    'Analyst at a bench',
    1280,
    853,
    'Analyst working at a busy laboratory bench'
  ),
  'tungsten-filament': photo(
    'labserve/stock/tungsten-filament',
    'Tungsten filament',
    1280,
    815,
    'Glowing tungsten filaments inside a glass bulb'
  ),
  'planning-meeting': photo(
    'labserve/stock/planning-meeting',
    'Planning meeting',
    1280,
    853,
    'People talking through a plan around a table with a laptop'
  ),
  'green-sign': photo(
    'labserve/stock/green-sign',
    'Green sign in a park',
    1280,
    853,
    'Hand holding a sign that reads green in a tree-lined park'
  ),
  'exposed-wiring': photo(
    'labserve/stock/exposed-wiring',
    'Exposed electrical wiring',
    1280,
    853,
    'Bundles of exposed cable running into a wall-mounted electrical box'
  ),
  glassware: photo(
    'labserve/stock/laboratory-glassware',
    'Laboratory glassware',
    1280,
    505,
    'Empty beakers and flasks in low light'
  ),
  'phone-support': photo(
    'labserve/stock/phone-support',
    'Phone support',
    925,
    617,
    'Close-up of a person speaking into a headset'
  ),

  /* ── Generated images, with the prompt each came from ─────────────── */
  'instrument-service': wanted(
    'Field engineer servicing an LC-MS',
    1600,
    1200,
    'Field engineer working on an open LC-MS system in a laboratory',
    'A field service engineer in a plain graphite grey polo shirt and safety glasses kneels beside an open LC-MS system, checking tubing at the ion source with a small torch. An organised tool roll and labelled spare parts sit on the bench. The engineer is absorbed in the work and does not look at the camera.'
  ),
  'gc-inlet-service': wanted(
    'Replacing a GC inlet liner',
    1600,
    1200,
    'Gloved hands lifting a glass liner from the inlet of a gas chromatograph',
    'Macro view of gloved hands lifting a narrow glass liner out of the hot inlet of a gas chromatograph with fine tweezers. A new septum, O-ring and gold seal are lined up on a lint-free wipe in the foreground.'
  ),
  'consulting-planning': wanted(
    'Planning a new laboratory',
    1600,
    1200,
    'Consultant and laboratory manager reviewing a floor plan in an unfinished lab',
    'A consultant and a laboratory manager stand at an island bench in a half-finished laboratory, looking over a large printed floor plan. Empty benches, capped gas drops and power outlets are visible behind them. Morning light falls across the plan.'
  ),
  'training-workshop': wanted(
    'Hands-on instrument training',
    1600,
    1200,
    'Instructor showing two analysts how to maintain an HPLC pump',
    'An experienced instructor shows two analysts how to change a pump seal on an HPLC with its front panel open. One analyst holds the part while the other takes notes in a paper notebook. Relaxed, attentive mood.'
  ),
  'compliance-records': wanted(
    'Reviewing audit records',
    1600,
    1200,
    'Quality manager comparing a binder of records with a laptop',
    'A quality manager in a grey blazer compares a binder of tabbed instrument records with a laptop at a clean desk inside a laboratory office. Instruments are softly blurred through a glass wall behind. The pages are out of focus so no text can be read.'
  ),
  'method-validation': wanted(
    'Preparing validation standards',
    1600,
    1200,
    'Analyst pipetting a series of calibration standards into vials',
    'Close view of an analyst pipetting a graduated series of calibration standards into amber autosampler vials in a rack. Volumetric flasks stand behind in a neat row. Precise, calm, side-lit.'
  ),
  'service-plans': wanted(
    'Preventive maintenance kit',
    1600,
    1200,
    'Preventive maintenance parts laid out beside a service checklist',
    'Top-down view of a preventive maintenance kit laid out on a graphite bench mat: pump seals, frits, a lamp, ferrules, fittings, a torque driver and a blank checklist on a clipboard. Tidy grid arrangement, soft daylight from the left.'
  ),
  'industry-environmental': wanted(
    'Environmental laboratory',
    1600,
    1200,
    'Analyst loading water samples in an environmental laboratory',
    'An analyst in an environmental testing laboratory loads amber glass water sample bottles onto an extraction manifold. Rows of labelled sample bottles and a GC-MS stand in the background.'
  ),
  'industry-academic': wanted(
    'University teaching laboratory',
    1600,
    1200,
    'Lecturer and students gathered around a gas chromatograph',
    'A lecturer and three university students of mixed backgrounds stand around a gas chromatograph in a bright teaching laboratory. One student loads a vial while the others watch the instrument. Whiteboard blurred in the background.'
  ),
  'industry-industrial': wanted(
    'Industrial quality control laboratory',
    1600,
    1200,
    'Technician running a quality control sample beside a production area',
    'A technician in a hard hat and lab coat runs a quality control sample on a compact HPLC in a plant laboratory. A window behind shows stainless steel process vessels in soft focus.'
  ),
  'water-sampling': wanted(
    'Drinking water sample collection',
    1600,
    1200,
    'Gloved hands filling a sample bottle from a laboratory tap',
    'Close view of gloved hands filling an amber glass sample bottle from a clean stainless steel tap, water catching the light. A chain-of-custody form and an insulated cooler are blurred beside the sink.'
  ),
  'albany-hub': wanted(
    'Albany and the Hudson River',
    2400,
    1000,
    'Albany skyline beside the Hudson River in early morning',
    'Wide early morning view of Albany, New York across the Hudson River, with the Empire State Plaza towers on the skyline, light mist on the water and cool blue tones. Realistic, no people, generous sky in the upper third.'
  ),
  'inlet-liners': wanted(
    'GC inlet liners',
    1600,
    900,
    'Row of glass GC inlet liners in different diameters',
    'Macro row of six glass GC inlet liners in different internal diameters and shapes, one packed with glass wool, lying on a dark slate surface with soft rim lighting.'
  ),
  'new-instrument-delivery': wanted(
    'New instrument in its crate',
    1600,
    900,
    'New laboratory instrument partly unpacked from a wooden crate',
    'A new analytical instrument, partly unpacked from a wooden shipping crate in a laboratory loading area, still wrapped in clear film. Packing foam and a hand truck stand beside it.'
  ),
  'fid-detector': wanted(
    'Flame ionization detector',
    1600,
    900,
    'Close view of a flame ionization detector on top of a gas chromatograph',
    'Macro view of a flame ionization detector on top of an open gas chromatograph, showing the stainless steel collector, jet housing and thin gas lines. Warm metal highlights against cool shadows.'
  ),
  'lc-degasser': wanted(
    'LC solvent bottles and degasser',
    1600,
    900,
    'Solvent bottles on top of an HPLC with tubing running to the degasser',
    'Solvent bottles in a tray on top of an HPLC stack, with clear tubing running down to the degasser module. A few tiny bubbles are visible in one line, lit from behind.'
  ),
  'calibration-records': wanted(
    'Calibration weights and records',
    1600,
    900,
    'Calibration weights beside an open logbook',
    'A set of polished calibration weights in a wooden case beside an open logbook and pen on a laboratory bench. The page is out of focus so the writing cannot be read. Low side light.'
  ),

  /* ── Second and third versions, so no two pages repeat a picture ──── */
  'calibration-records-iso': photo(
    'generated/calibration-records-iso',
    'Calibration weights and records',
    1672,
    941,
    'Boxed calibration weights in front of an open logbook and a balance'
  ),
  'calibration-records-compliance': photo(
    'generated/calibration-records-compliance',
    'Calibration weights and records',
    1672,
    941,
    'Calibration weights in a wooden case beside a logbook and pen'
  ),
  'service-plans-maintenance': photo(
    'generated/service-plans-maintenance',
    'Preventive maintenance kit',
    1448,
    1086,
    'Seals, frits, a lamp and fittings laid out beside a screwdriver and checklist'
  ),
  'service-plans-subscription': photo(
    'generated/service-plans-subscription',
    'Preventive maintenance kit',
    1448,
    1086,
    'Maintenance parts in rows on a bench mat with a clipboard checklist'
  ),
  'industry-environmental-water': photo(
    'generated/industry-environmental-water',
    'Environmental laboratory',
    1448,
    1086,
    'Analyst setting out amber water sample bottles beside an extraction manifold'
  ),
} satisfies Record<string, MediaItem>;

export type MediaId = keyof typeof items;

export const media: Record<MediaId, MediaItem> = items;

export const fullPrompt = (item: MediaItem) =>
  item.prompt &&
  `${item.prompt} ${promptStyle} Aspect ratio ${item.width}:${item.height}, ${item.width} x ${item.height} pixels.`;
