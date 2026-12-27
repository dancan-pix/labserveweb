import { LinkButton } from '@/components/custom/link-button';
import { CtaBand } from '@/components/shared/cta-band';
import { DetailRows } from '@/components/shared/detail-rows';
import { MediaFrame } from '@/components/shared/media-frame';
import { PageHero } from '@/components/shared/page-hero';
import { Container, Section } from '@/components/shared/section';
import { ServiceJsonLd } from '@/components/shared/service-json-ld';
import { SplitSection } from '@/components/shared/split-section';
import { labserve } from '@/config/labserve';
import type { MediaId } from '@/config/media';
import { pageMetadata } from '@/config/site';

const lead =
  'Battery backup and power conditioning from NXT Power, chosen for chromatography and mass spectrometry systems.';

export const metadata = pageMetadata({
  title: 'Laboratory UPS and power quality',
  description: lead,
  path: labserve.power,
});

const products: {
  id: MediaId;
  name: string;
  range: string;
  body: string;
}[] = [
  {
    id: 'nxt-integrity-max',
    name: 'Integrity Max UPS',
    range: '2 to 10 kVA',
    body: 'Online double conversion for sensitive equipment, with a receptacle panel and line cord made to suit.',
  },
  {
    id: 'nxt-integrity-max-rt',
    name: 'Integrity Max R/T',
    range: '800 to 1,500 VA',
    body: 'Fits a rack or stands as a tower. A low-impedance isolation transformer keeps electrical noise away from the instrument.',
  },
  {
    id: 'nxt-conditioner',
    name: 'Integrity power conditioner',
    range: '2 to 7 kVA, 208/240 V',
    body: 'A single-phase conditioner with an isolation transformer, for sites with noisy power that don’t need battery backup.',
  },
];

export default function Page() {
  return (
    <>
      <PageHero
        trail={[
          { label: 'Services', href: labserve.services },
          { label: 'Power quality and UPS', href: labserve.power },
        ]}
        title='Don’t let a one-minute outage end the run'
        lead={lead}
        image='tangled-lines'
      >
        <LinkButton href={labserve.booking} size='lg'>
          Size a UPS with us
        </LinkButton>
      </PageHero>

      <Section>
        <Container className='flex flex-col gap-12'>
          <h2 className='type-h2'>Three ways to protect a system</h2>
          <ul
            data-reveal='stagger'
            className='grid gap-x-8 gap-y-12 md:grid-cols-3'
          >
            {products.map(product => (
              <li key={product.id} className='flex flex-col gap-4'>
                <MediaFrame id={product.id} contain ratio='1 / 1' />
                <div className='flex flex-col gap-1'>
                  <h3 className='type-h3'>{product.name}</h3>
                  <p className='type-label text-fg-accent'>{product.range}</p>
                </div>
                <p className='type-body text-fg-secondary'>{product.body}</p>
              </li>
            ))}
          </ul>
          <p className='type-body text-fg-secondary max-w-prose'>
            Specifications, manuals and warranty details are in the{' '}
            <a
              href='https://www.nxtpower.com/'
              className='text-fg-link underline underline-offset-4'
            >
              NXT Power knowledge center
            </a>
            .
          </p>
        </Container>
      </Section>

      <SplitSection
        title='What bad power looks like in a lab'
        image='exposed-wiring'
        imageSide='left'
        ground='inset'
      >
        <p className='type-body text-fg-secondary max-w-prose'>
          Outages are the obvious problem. Sags, surges and electrical noise are
          harder to spot, and can shorten the life of boards, pumps and
          detectors. One laboratory lost $85,000 in parts after a power cut of
          about a minute.
        </p>
        <LinkButton
          href='/resources/laboratory-power-quality-and-its-affect-on-analytical-equipment'
          variant='outline'
        >
          Read what happened
        </LinkButton>
      </SplitSection>

      <Section>
        <Container className='flex flex-col gap-10'>
          <h2 className='type-h2 max-w-2xl text-balance'>
            What we need to recommend a system
          </h2>
          <DetailRows
            items={[
              {
                title: 'Equipment list',
                body: 'Every item that should stay on, including pumps and computers.',
              },
              {
                title: 'Runtime',
                body: 'Long enough to finish a run, or long enough to shut down safely?',
              },
              {
                title: 'Space and outlets',
                body: 'Where the unit will sit, and which plugs and voltages it needs to serve.',
              },
            ]}
          />
        </Container>
      </Section>

      <CtaBand
        title='Protect the next run'
        body='Send your equipment list, or walk through it with us on a call.'
      />
      <ServiceJsonLd
        name='Laboratory UPS and power conditioning'
        description={lead}
        path={labserve.power}
      />
    </>
  );
}
