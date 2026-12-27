import Link from 'next/link';

import { CtaBand } from '@/components/shared/cta-band';
import { FaqList } from '@/components/shared/faq-list';
import { PageHero } from '@/components/shared/page-hero';
import { Container, Section } from '@/components/shared/section';
import { generalFaqs } from '@/config/faqs';
import { labserve } from '@/config/labserve';
import { pageMetadata } from '@/config/site';

const lead = 'What LabServe does, where the team works and how to get started.';

export const metadata = pageMetadata({
  title: 'Common questions',
  description: lead,
  path: labserve.faq,
});

export default function Page() {
  return (
    <>
      <PageHero
        trail={[{ label: 'Common questions', href: labserve.faq }]}
        title='Common questions'
        lead={lead}
      />
      <Section>
        <Container className='grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-20'>
          <FaqList items={generalFaqs} />
          <aside className='bg-surface-brand-soft flex flex-col gap-3 self-start rounded-2xl p-6'>
            <h2 className='type-h4'>More detail</h2>
            <ul className='type-body flex flex-col gap-2'>
              {[
                ['Questions about qualification', labserve.qualification],
                ['Compare service plans', labserve.plans],
                ['Troubleshooting articles', labserve.resources],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className='text-fg-link underline underline-offset-4'
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </Container>
      </Section>
      <CtaBand
        title='Still have a question?'
        body='Write or call, and tell us what you’re working on.'
        action={{ label: 'Contact LabServe', href: labserve.contact }}
      />
    </>
  );
}
