import Link from 'next/link';

import { LinkButton } from '@/components/custom/link-button';
import { CtaBand } from '@/components/shared/cta-band';
import { DetailRows } from '@/components/shared/detail-rows';
import { JsonLd } from '@/components/shared/json-ld';
import { MediaFrame } from '@/components/shared/media-frame';
import { Container, Section } from '@/components/shared/section';
import { SplitSection } from '@/components/shared/split-section';
import { industries } from '@/config/industries';
import { labserve } from '@/config/labserve';
import { situations } from '@/config/services';
import { absolute, pageMetadata } from '@/config/site';
import { testimonials } from '@/config/testimonials';
import { articles, toCard } from '@/content/articles';
import { HomeHero } from '@/features/home/hero';
import { ArticleCard } from '@/features/labserve/article-card';
import { CoverageMap } from '@/features/labserve/coverage-map';
import { LogoStrip } from '@/features/labserve/logo-strip';
import { StatBand } from '@/features/labserve/stat-band';
import { SymptomExplorer } from '@/features/labserve/symptom-explorer';
import { cn } from '@/lib/utils';

export const metadata = pageMetadata({
  title: 'LabServe Consulting | GC, LC and MS instrument service',
  description:
    'Instrument repair, maintenance, qualification and compliance support for laboratories in New York and the Northeast. Free remote troubleshooting.',
  path: '/',
});

const picks = [
  'does-your-laboratory-instrument-have-gas',
  'iso-17025-5-hidden-pitfalls',
  'laboratory-instrument-contract-consideration',
];

const [lead, ...quotes] = testimonials;

export default function HomePage() {
  return (
    <>
      <HomeHero />

      <Section ground='dark' id='symptoms' className='scroll-mt-20'>
        <Container className='flex flex-col gap-10'>
          <div data-reveal='up' className='flex max-w-3xl flex-col gap-4'>
            <h2 className='type-h2 text-balance'>
              What does your chromatogram look like?
            </h2>
            <p className='type-lead text-fg-on-dark-secondary'>
              Choose what you’re seeing. You’ll get somewhere to start, and a
              message ready to send to an engineer.
            </p>
          </div>
          <SymptomExplorer />
        </Container>
      </Section>

      <Section id='services' className='scroll-mt-20'>
        <Container className='grid gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-20'>
          <div className='flex flex-col items-start gap-6 lg:sticky lg:top-28 lg:self-start'>
            <h2 className='type-h2 text-balance'>
              What brings you to LabServe?
            </h2>
            <p className='type-body text-fg-secondary max-w-prose'>
              LabServe is independent, so advice isn’t tied to selling you a new
              system. The team works on instruments from Agilent, PerkinElmer,
              Waters, Shimadzu, Thermo Fisher and Teledyne Tekmar.
            </p>
            <LinkButton href={labserve.services} variant='outline'>
              See all services
            </LinkButton>
            <MediaFrame
              id='gc-bench-gas-lines'
              className='mt-2 hidden lg:block'
              sizes='32rem'
            />
          </div>
          <DetailRows items={situations} />
        </Container>
      </Section>

      <Section ground='inset'>
        <Container className='flex flex-col gap-10'>
          <h2 className='type-h2 max-w-2xl text-balance'>
            Fewer return visits, and less time offline
          </h2>
          <StatBand
            ids={['firstVisit', 'experience', 'instruments', 'audits']}
          />
        </Container>
      </Section>

      <Section id='industries' className='scroll-mt-20'>
        <Container className='flex flex-col gap-10'>
          <div className='flex flex-col gap-4 md:flex-row md:items-end md:justify-between'>
            <h2 className='type-h2 max-w-2xl text-balance'>
              Laboratories with something riding on the result
            </h2>
            <Link
              href={labserve.industries}
              className='type-label text-fg-link shrink-0 underline underline-offset-4'
            >
              How LabServe helps each industry
            </Link>
          </div>
          <ul
            data-reveal='stagger'
            className='grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-6'
          >
            {industries.map((industry, i) => (
              <li
                key={industry.id}
                className={cn(
                  'card-lift group relative flex flex-col gap-4',
                  i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'
                )}
              >
                <MediaFrame
                  id={industry.image}
                  ratio={i < 2 ? '16 / 9' : '4 / 3'}
                  compact
                  decorative
                  sizes='(min-width: 40rem) 40rem, 100vw'
                />
                <div className='flex flex-col gap-1'>
                  <h3 className='type-h3'>
                    <Link
                      href={labserve.industries + '#' + industry.id}
                      className='underline-offset-4 group-hover:underline after:absolute after:inset-0'
                    >
                      {industry.title}
                    </Link>
                  </h3>
                  <p className='type-body text-fg-secondary'>
                    {industry.summary}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section
        ground='brand'
        id='testimonials'
        className='scroll-mt-20'
        aria-labelledby='testimonials-title'
      >
        <Container className='flex flex-col gap-14'>
          <h2 id='testimonials-title' className='sr-only'>
            What clients say
          </h2>
          <figure data-reveal='up' className='flex max-w-5xl flex-col gap-6'>
            <blockquote className='type-h2 text-balance'>
              “{lead.quote}”
            </blockquote>
            <figcaption className='type-body text-fg-secondary'>
              <span className='type-label text-fg'>{lead.name}</span>,{' '}
              {lead.role}
            </figcaption>
          </figure>
          <ul
            data-reveal='stagger'
            className='border-border-on-brand grid gap-8 border-t pt-10 sm:grid-cols-2 lg:grid-cols-4'
          >
            {quotes.map(item => (
              <li key={item.quote}>
                <figure className='flex h-full flex-col justify-between gap-4'>
                  <blockquote className='type-body text-fg'>
                    “{item.quote}”
                  </blockquote>
                  <figcaption className='type-body-sm text-fg-secondary'>
                    <span className='type-label text-fg block'>
                      {item.name}
                    </span>
                    {item.role}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section className='section-y-tight'>
        <Container className='flex flex-col gap-6'>
          <h2 className='type-h4'>Laboratories LabServe has worked with</h2>
          <LogoStrip />
        </Container>
      </Section>

      <SplitSection
        id='about'
        title='Founded by a service engineer'
        image='agilent-gc-ms'
        imageSide='left'
        ground='inset'
      >
        <p className='type-body text-fg-secondary max-w-prose'>
          Edward Smathers founded LabServe in Albany in 2016 to close the gap
          between manufacturers’ lead times and what a working laboratory needs.
          Edward has spent more than 20 years on GC, LC and MS systems.
        </p>
        <p className='type-body text-fg-secondary max-w-prose'>
          Every client gets free remote troubleshooting. Some faults never need
          a visit. When one does, you book it knowing what the engineer is
          coming to do.
        </p>
        <LinkButton href={labserve.about} variant='outline'>
          Meet the team
        </LinkButton>
      </SplitSection>

      <Section id='coverage' className='scroll-mt-20'>
        <Container className='flex flex-col gap-10'>
          <div className='flex max-w-3xl flex-col gap-4'>
            <h2 className='type-h2 text-balance'>
              On site across the Northeast, remote anywhere
            </h2>
            <p className='type-lead text-fg-secondary'>
              Select your state to see how LabServe covers it, or{' '}
              <Link
                href={labserve.area}
                className='text-fg-link underline underline-offset-4'
              >
                read about the whole service area
              </Link>
              .
            </p>
          </div>
          <CoverageMap />
        </Container>
      </Section>

      <Section ground='inset' id='resources' className='scroll-mt-20'>
        <Container className='flex flex-col gap-10'>
          <div className='flex flex-col gap-4 md:flex-row md:items-end md:justify-between'>
            <h2 className='type-h2 max-w-2xl text-balance'>
              Notes from the field
            </h2>
            <Link
              href={labserve.resources}
              className='type-label text-fg-link underline underline-offset-4'
            >
              All {articles.length} articles
            </Link>
          </div>
          <ul
            data-reveal='stagger'
            className='grid gap-x-8 gap-y-12 md:grid-cols-3'
          >
            {picks.map(slug => {
              const article = articles.find(item => item.slug === slug);
              return (
                article && (
                  <li key={slug}>
                    <ArticleCard article={toCard(article)} />
                  </li>
                )
              );
            })}
          </ul>
        </Container>
      </Section>

      <CtaBand
        title='Tell us about your lab'
        body='Pick an hour that suits you. Bring the instrument model, the symptom or the plan, and leave with a next step.'
      />

      <JsonLd
        data={{
          '@type': 'ProfessionalService',
          name: 'LabServe Consulting Inc.',
          description: labserve.description,
          url: absolute('/'),
          logo: absolute('/brand/labserve-logo.svg'),
          telephone: labserve.phone,
          email: labserve.email,
          foundingDate: '2016',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Albany',
            addressRegion: 'NY',
            addressCountry: 'US',
          },
          areaServed: ['NY', 'MA', 'CT', 'RI', 'NJ', 'PA', 'VT', 'NH', 'ME'],
          openingHours: 'Mo-Fr 08:00-18:00',
        }}
      />
    </>
  );
}
