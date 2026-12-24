import { z } from 'zod';

export const requestSchema = z
  .object({
    kind: z.enum(['contact', 'booking']),
    name: z.string().trim().min(1, 'Enter your name.').max(120),
    email: z.email('Enter a valid email address.').max(254),
    organization: z.string().trim().max(180),
    message: z
      .string()
      .trim()
      .min(1, 'Describe what you need help with.')
      .max(3000),
    slot: z.string().max(30),
    consent: z.literal(true, {
      message: 'Please agree to be contacted about your request.',
    }),
  })
  .strict();

const eastern = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'America/New_York',
  dateStyle: 'short',
  timeStyle: 'short',
});

export function consultationSlots(now: Date) {
  const current = eastern.format(now);
  const date = new Date(current.slice(0, 10) + 'T00:00:00Z');
  const slots: string[] = [];
  for (let day = 0; day < 14; day++) {
    if (date.getUTCDay() !== 0 && date.getUTCDay() !== 6) {
      const label = date.toISOString().slice(0, 10);
      for (let hour = 8; hour < 18; hour++) {
        const slot = label + ' ' + String(hour).padStart(2, '0') + ':00';
        if (slot > current) slots.push(slot);
      }
    }
    date.setUTCDate(date.getUTCDate() + 1);
  }
  return slots;
}
