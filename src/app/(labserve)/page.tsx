import type { Metadata } from 'next';
import Image from 'next/image';
import { LinkButton } from '@/components/custom/link-button';
import { ArticleCard } from '@/features/labserve/article-card';
import { CapabilityRow } from '@/components/shared/capability-row';
import {
  DisplayHeading,
  SectionRule,
} from '@/components/shared/display-heading';
import { Eyebrow } from '@/components/shared/eyebrow';
import { Reveal } from '@/components/shared/reveal';
import { Container, Section } from '@/components/shared/section';
import { HomeHero } from '@/features/home/hero';
import { labserveArticles } from '@/config/labserve-articles';
import { labserve } from '@/config/labserve';

export const metadata: Metadata = {
  title: { absolute: 'LabServe Consulting | Analytical laboratory services' },
  description: labserve.description,
  applicationName: labserve.name,
  openGraph: {
    title: labserve.name,
    description: labserve.description,
    siteName: labserve.name,
  },
  twitter: {
    card: 'summary',
    title: labserve.name,
    description: labserve.description,
  },
  robots: { index: false, follow: false },
};

const services = [
  {
    title: 'Instrument service',
    subtitle: 'Installation, repair and maintenance',
    body: (
      <div id='instruments' className='scroll-mt-24'>
        Get help with GC, LC, HPLC and mass spectrometry systems. Arrange a
        repair, preventive maintenance, calibration or equipment qualification.
        Ask about removal and recycling for equipment you’re retiring.{' '}
        <a className='text-fg-link underline' href={labserve.instruments}>
          Instrument service options
        </a>
      </div>
    ),
  },
  {
    title: 'Consulting & training',
    subtitle: 'From startup to expansion',
    body: (
      <div id='consulting' className='scroll-mt-24'>
        Plan a new laboratory or expand an existing one. LabServe can help you
        choose equipment, train staff, automate repetitive steps and prepare
        documentation for an audit.{' '}
        <a className='text-fg-link underline' href={labserve.consulting}>
          Consulting and training options
        </a>
      </div>
    ),
  },
  {
    title: 'Power quality & UPS',
    subtitle: 'Protect instruments and data',
    body: (
      <div id='power' className='scroll-mt-24'>
        Discuss power conditioning and backup systems for chromatography and
        mass spectrometry equipment.{' '}
        <a className='text-fg-link underline' href={labserve.power}>
          Explore NXT Power options
        </a>
        .
      </div>
    ),
  },
];

const articles = labserveArticles.slice(0, 3);

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <section className='border-border-subtle bg-surface-canvas border-y py-10'>
        <Container className='flex flex-col items-center gap-6'>
          <p className='type-caption text-fg-muted'>
            Instrument manufacturers we support
          </p>
          <ul className='type-h3 flex flex-wrap items-center justify-center gap-x-14 gap-y-6'>
            <li>Agilent</li>
            <li>PerkinElmer</li>
            <li>Waters</li>
          </ul>
        </Container>
      </section>
      <Section id='about' className='scroll-mt-24'>
        <Container className='grid gap-10 lg:grid-cols-2 lg:gap-16'>
          <Reveal direction='left' className='flex flex-col items-start gap-5'>
            <SectionRule align='start' />
            <Eyebrow>About LabServe</Eyebrow>
            <DisplayHeading align='start'>
              A service plan built around your lab
            </DisplayHeading>
            <p className='type-body text-fg-secondary'>
              Founder Edward Smathers brings more than 20 years of experience
              with analytical instruments. Based in New York’s Capital Region,
              LabServe works with small and midsize labs, universities,
              government agencies and businesses.
            </p>
            <p className='type-body text-fg-secondary'>
              Start with complimentary remote troubleshooting. If you need a
              visit or ongoing support, the team can tailor a service agreement
              to your equipment and budget. LabServe is fully insured.
            </p>
            <a
              href={labserve.about}
              className='type-label text-fg-link underline-offset-4 hover:underline'
            >
              Meet the founder
            </a>
          </Reveal>
          <Reveal direction='right'>
            <Image
              src='/media/labserve-instrument.webp'
              alt='Engineer inspecting a gas chromatograph'
              width={1774}
              height={887}
              className='w-full rounded-xl'
            />
          </Reveal>
        </Container>
      </Section>
      <Section id='services' className='scroll-mt-24' ground='inset'>
        <Container className='flex flex-col gap-10'>
          <div className='flex flex-col items-start gap-4'>
            <Eyebrow>Laboratory services</Eyebrow>
            <h2 className='type-h2'>
              Support for your equipment and your team
            </h2>
          </div>
          <Reveal>
            <CapabilityRow items={services} />
          </Reveal>
          <a
            href={labserve.services}
            className='type-label text-fg-link underline-offset-4 hover:underline'
          >
            Explore all services
          </a>
        </Container>
      </Section>
      <Section id='testing' className='scroll-mt-24'>
        <Container className='flex max-w-5xl flex-col items-start gap-5'>
          <Eyebrow>Water testing</Eyebrow>
          <h2 className='type-h2'>1,4-dioxane in drinking water</h2>
          <p className='type-body text-fg-secondary'>
            Ask LabServe about EPA Method 522. Confirm availability, sample
            collection instructions and turnaround before sending samples.
            Connected clients can submit a request in the portal and follow the
            laboratory’s decision.
          </p>
          <LinkButton href={labserve.testingRequests}>
            Request testing
          </LinkButton>
        </Container>
      </Section>
      <Section ground='dark'>
        <Container className='grid gap-10 lg:grid-cols-2 lg:gap-16'>
          <div className='flex flex-col items-start gap-4'>
            <DisplayHeading onDark align='start'>
              I need help with an instrument
            </DisplayHeading>
            <p className='type-body-sm text-fg-on-dark-secondary'>
              Tell us the instrument model and what happened. For a new lab,
              describe the work you’re planning.
            </p>
            <LinkButton href={labserve.booking} variant='accent' size='lg'>
              Request a consultation
            </LinkButton>
          </div>
          <div className='flex flex-col items-start gap-4'>
            <DisplayHeading onDark align='start'>
              I’m already a client
            </DisplayHeading>
            <p className='type-body-sm text-fg-on-dark-secondary'>
              Sign in to track requests, check service history and access
              documents shared with your organisation.
            </p>
            <LinkButton href={labserve.portal} variant='outline' size='lg'>
              Open client portal
            </LinkButton>
          </div>
        </Container>
      </Section>
      <Section id='testimonials' className='scroll-mt-24'>
        <Container className='flex flex-col gap-5'>
          <h2 className='type-h2'>What clients say</h2>
          <div className='grid gap-8 md:grid-cols-2'>
            <blockquote className='type-body text-fg-secondary'>
              “The knowledge of various instrumentation has been invaluable.”
              <footer className='type-caption text-fg-muted'>
                Forensic Scientist III
              </footer>
            </blockquote>
            <blockquote className='type-body text-fg-secondary'>
              “He did a great job narrowing things down to find our CI GC/MS
              issue.”
              <footer className='type-caption text-fg-muted'>
                John, Yale University
              </footer>
            </blockquote>
          </div>
        </Container>
      </Section>
      <Section id='resources' className='scroll-mt-24'>
        <Container className='flex flex-col gap-8'>
          <div className='flex flex-col items-center gap-4 text-center'>
            <SectionRule />
            <Eyebrow>LabServe blog</Eyebrow>
            <DisplayHeading>Practical advice for your lab</DisplayHeading>
          </div>
          <ul className='grid gap-4 md:grid-cols-3'>
            {articles.map(article => (
              <li key={article.href}>
                <ArticleCard article={article} />
              </li>
            ))}
          </ul>
          <a
            className='type-label text-fg-link mx-auto underline-offset-4 hover:underline'
            href={labserve.resources}
          >
            All articles
          </a>
          <a
            href='/newsletter'
            className='type-label text-fg-link mx-auto hover:underline'
          >
            Get LabServe’s newsletter
          </a>
        </Container>
      </Section>
    </>
  );
}
