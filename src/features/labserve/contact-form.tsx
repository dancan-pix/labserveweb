'use client';

import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { enquiryText } from '@/config/enquiries';
import { requestSchema } from './requests';

export function ContactForm({ booking = false }: { booking?: boolean }) {
  const id = useId();
  const summary = useRef<HTMLDivElement>(null);
  const message = useRef<HTMLTextAreaElement>(null);
  const started = useRef('');
  const [slots, setSlots] = useState<string[]>([]);
  const [loading, setLoading] = useState(booking);
  const [errors, setErrors] = useState<Record<string, string[] | undefined>>(
    {}
  );
  const [failure, setFailure] = useState('');
  const [sending, setSending] = useState(false);
  const [receipt, setReceipt] = useState<{ reference: string; slot: string }>();
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    if (!booking) return;
    const controller = new AbortController();
    fetch('/api/labserve', { signal: controller.signal, cache: 'no-store' })
      .then(response => {
        if (!response.ok) throw new Error();
        return response.json();
      })
      .then(data => {
        setSlots(data);
        setLoading(false);
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
          setFailure(
            'Unable to load times. Refresh availability to try again.'
          );
        }
      });
    return () => controller.abort();
  }, [booking, refresh]);

  // Start the message from what the visitor was reading. Anything they have
  // typed themselves is left alone.
  useEffect(() => {
    const about = new URLSearchParams(window.location.search).get('about');
    const text = about ? enquiryText(about) : undefined;
    const box = message.current;
    if (!text || !box || box.value !== started.current) return;
    box.value = text;
    started.current = text;
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const data = new FormData(event.currentTarget);
    const parsed = requestSchema.safeParse({
      ...Object.fromEntries(data),
      kind: booking ? 'booking' : 'contact',
      slot: data.get('slot') ?? '',
      consent: data.has('consent'),
    });
    setFailure('');
    setErrors({});
    if (!parsed.success || (booking && !data.get('slot'))) {
      setErrors({
        ...(!parsed.success ? parsed.error.flatten().fieldErrors : {}),
        ...(booking && !data.get('slot')
          ? { slot: ['Choose a consultation time.'] }
          : {}),
      });
      summary.current?.focus();
      return;
    }
    setSending(true);
    try {
      const response = await fetch('/api/labserve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });
      const result = await response.json();
      if (response.ok)
        setReceipt({ reference: result.reference, slot: parsed.data.slot });
      else {
        setErrors(result.errors ?? {});
        setFailure(result.message ?? 'Check the highlighted fields.');
        if (response.status === 409) {
          setLoading(true);
          setRefresh(value => value + 1);
        }
      }
    } catch {
      setFailure(
        'We could not confirm your submission. Check with LabServe before trying again.'
      );
    } finally {
      setSending(false);
      summary.current?.focus();
    }
  }

  const field = (name: string) => ({
    name,
    id: id + '-' + name,
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? id + '-' + name + '-error' : undefined,
  });
  const error = (name: string) =>
    errors[name] && (
      <span
        id={id + '-' + name + '-error'}
        className='type-body-sm text-error-text'
      >
        {errors[name]?.[0]}
      </span>
    );
  return (
    <div className='flex flex-col gap-6'>
      <div ref={summary} tabIndex={-1}>
        {receipt ? (
          <Alert role='status'>
            <AlertTitle>
              {booking ? 'Consultation reserved' : 'Message saved'}
            </AlertTitle>
            <AlertDescription>
              {receipt.slot && <p>{receipt.slot} Eastern time, one hour</p>}
              <p>Reference {receipt.reference}</p>
              <p>Saved in the local LabServe inbox. No email was sent.</p>
            </AlertDescription>
          </Alert>
        ) : (
          (failure || Object.keys(errors).length > 0) && (
            <Alert variant='destructive'>
              <AlertTitle>{failure || 'Check your answers'}</AlertTitle>
              <AlertDescription>
                {Object.entries(errors).map(([name, messages]) => (
                  <a
                    key={name}
                    className='underline'
                    href={'#' + id + '-' + name}
                  >
                    {messages?.[0]}
                  </a>
                ))}
              </AlertDescription>
            </Alert>
          )
        )}
      </div>
      {!receipt && (
        <form noValidate onSubmit={submit} className='flex flex-col gap-5'>
          {booking && (
            <div className='flex flex-col gap-2'>
              <label htmlFor={id + '-slot'} className='type-label'>
                Consultation time (Eastern)
              </label>
              <select
                {...field('slot')}
                required
                disabled={loading || !slots.length}
                className='type-body-sm bg-surface-card border-border-strong rounded-lg border p-3'
              >
                <option value=''>
                  {loading
                    ? 'Loading available times…'
                    : slots.length
                      ? 'Choose a time'
                      : 'No times available'}
                </option>
                {slots.map(slot => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
              {error('slot')}
              <Button
                type='button'
                variant='link'
                className='self-start'
                disabled={loading}
                onClick={() => {
                  setFailure('');
                  setLoading(true);
                  setRefresh(value => value + 1);
                }}
              >
                Refresh availability
              </Button>
            </div>
          )}
          <div className='grid gap-5 sm:grid-cols-2'>
            <label className='type-label flex flex-col gap-2'>
              Your name
              <Input
                {...field('name')}
                required
                autoComplete='name'
                maxLength={120}
              />
              {error('name')}
            </label>
            <label className='type-label flex flex-col gap-2'>
              Email address
              <Input
                {...field('email')}
                required
                type='email'
                autoComplete='email'
                maxLength={254}
              />
              {error('email')}
            </label>
          </div>
          <label className='type-label flex flex-col gap-2'>
            Organization (optional)
            <Input
              {...field('organization')}
              autoComplete='organization'
              maxLength={180}
            />
            {error('organization')}
          </label>
          <label className='type-label flex flex-col gap-2'>
            How can we help?
            <Textarea
              {...field('message')}
              ref={message}
              required
              rows={7}
              maxLength={3000}
            />
            {error('message')}
          </label>
          <label className='type-body-sm flex items-start gap-3'>
            <input type='checkbox' required {...field('consent')} />I agree to
            be contacted about this request.
          </label>
          {error('consent')}
          <Button
            className='self-start'
            type='submit'
            size='lg'
            disabled={sending || (booking && !slots.length)}
          >
            {sending
              ? 'Saving…'
              : booking
                ? 'Reserve consultation'
                : 'Send message'}
          </Button>
          <p className='type-body-sm text-fg-muted'>
            Read how LabServe handles your details in the{' '}
            <Link
              href='/policies/privacy'
              className='text-fg-link underline underline-offset-4'
            >
              privacy policy
            </Link>
            .
          </p>
        </form>
      )}
    </div>
  );
}
