'use client';

import Link from 'next/link';

import { useState, type FormEvent } from 'react';
import { PageHeader } from '@/components/shared/page-header';
import { Container, Section } from '@/components/shared/section';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function Page() {
  const [saved, setSaved] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  async function subscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setPending(true);
    setError('');
    try {
      const response = await fetch('/api/labserve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: 'newsletter',
          email: data.get('email'),
          consent: data.has('consent'),
        }),
      });
      if (response.ok) setSaved(true);
      else setError((await response.json()).message);
    } catch {
      setError('Could not save your subscription. Please try again.');
    } finally {
      setPending(false);
    }
  }
  return (
    <>
      <PageHeader
        eyebrow='LabServe Consulting'
        title='LabServe newsletter'
        lead='Get practical tips on instrument maintenance, troubleshooting and laboratory operations.'
      />
      <Section>
        <Container className='max-w-xl'>
          {saved ? (
            <p role='status' className='type-body'>
              Your subscription is saved locally. Email delivery is disabled in
              this preview.
            </p>
          ) : (
            <form onSubmit={subscribe} className='flex flex-col gap-5'>
              <label
                htmlFor='newsletter-email'
                className='type-label flex flex-col gap-2'
              >
                Email address
                <Input
                  id='newsletter-email'
                  name='email'
                  type='email'
                  required
                  autoComplete='email'
                  maxLength={254}
                />
              </label>
              <label className='type-body-sm flex items-start gap-3'>
                <input name='consent' type='checkbox' required />I agree to
                receive the LabServe newsletter.
              </label>
              <Link
                className='type-label text-fg-link hover:underline'
                href='/policies/privacy'
              >
                Privacy policy
              </Link>
              {error && (
                <p role='alert' className='type-body-sm text-error-text'>
                  {error}
                </p>
              )}
              <Button type='submit' disabled={pending} className='self-start'>
                {pending ? 'Saving…' : 'Subscribe'}
              </Button>
            </form>
          )}
        </Container>
      </Section>
    </>
  );
}
