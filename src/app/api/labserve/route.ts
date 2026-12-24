import { z } from 'zod';
import { randomUUID } from 'node:crypto';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { consultationSlots, requestSchema } from '@/features/labserve/requests';
import { clientIp, createRateLimiter } from '@/lib/rate-limit';

const limited = createRateLimiter({ windowMs: 60_000, max: 5 });

function openInbox() {
  const directory = join(process.cwd(), '.labserve');
  mkdirSync(directory, { recursive: true, mode: 0o700 });
  const inbox = new DatabaseSync(join(directory, 'requests.sqlite'));
  inbox.exec(`CREATE TABLE IF NOT EXISTS requests (
    reference TEXT PRIMARY KEY, created TEXT NOT NULL, kind TEXT NOT NULL,
    name TEXT NOT NULL, email TEXT NOT NULL, organization TEXT NOT NULL,
    message TEXT NOT NULL, slot TEXT UNIQUE
  )`);
  return inbox;
}

export async function GET() {
  const inbox = openInbox();
  try {
    const booked = new Set(
      inbox
        .prepare('SELECT slot FROM requests WHERE slot IS NOT NULL')
        .all()
        .map(row => row.slot)
    );
    return Response.json(
      consultationSlots(new Date()).filter(slot => !booked.has(slot)),
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } finally {
    inbox.close();
  }
}

export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  const host = request.headers.get('host');
  if (
    !host ||
    !origin ||
    !['http://' + host, 'https://' + host].includes(origin)
  ) {
    return Response.json(
      { message: 'Open the form directly on this site.' },
      { status: 403 }
    );
  }
  if (limited(clientIp(request))) {
    return Response.json(
      { message: 'Please wait a minute before trying again.' },
      { status: 429 }
    );
  }
  const payload = await request.json().catch(() => null);
  if (payload?.kind === 'newsletter') {
    const signup = z
      .object({
        kind: z.literal('newsletter'),
        email: z.email().max(254),
        consent: z.literal(true),
      })
      .strict()
      .safeParse(payload);
    if (!signup.success)
      return Response.json(
        { message: 'Enter a valid email and confirm your subscription.' },
        { status: 422 }
      );
    const inbox = openInbox();
    try {
      inbox.exec(
        'CREATE TABLE IF NOT EXISTS subscribers (email TEXT PRIMARY KEY, created TEXT NOT NULL)'
      );
      inbox
        .prepare(
          'INSERT INTO subscribers (email,created) VALUES (?,?) ON CONFLICT(email) DO NOTHING'
        )
        .run(signup.data.email.toLowerCase(), new Date().toISOString());
      return Response.json({ ok: true });
    } finally {
      inbox.close();
    }
  }
  const parsed = requestSchema.safeParse(payload);
  if (!parsed.success)
    return Response.json(
      { errors: parsed.error.flatten().fieldErrors },
      { status: 422 }
    );
  const { kind, name, email, organization, message, slot } = parsed.data;
  const now = new Date();
  if (kind === 'booking' && !consultationSlots(now).includes(slot)) {
    return Response.json(
      { message: 'Choose a current appointment time.' },
      { status: 409 }
    );
  }
  const inbox = openInbox();
  try {
    const reference = randomUUID();
    const result = inbox
      .prepare(
        `INSERT INTO requests
      (reference,created,kind,name,email,organization,message,slot)
      VALUES (?,?,?,?,?,?,?,?) ON CONFLICT(slot) DO NOTHING`
      )
      .run(
        reference,
        now.toISOString(),
        kind,
        name,
        email,
        organization,
        message,
        kind === 'booking' ? slot : null
      );
    if (!result.changes)
      return Response.json(
        { message: 'That time was just booked. Choose another time.' },
        { status: 409 }
      );
    return Response.json({ reference }, { status: 201 });
  } finally {
    inbox.close();
  }
}
