import { LinkButton } from '@/components/custom/link-button';
import { CheckList } from '@/components/shared/check-list';
import { CtaBand } from '@/components/shared/cta-band';
import { PageHero } from '@/components/shared/page-hero';
import { SplitSection } from '@/components/shared/split-section';
import { industries } from '@/config/industries';
import { labserve } from '@/config/labserve';
import { pageMetadata } from '@/config/site';

const lead =
  'Environmental, pharmaceutical, cannabis, academic and industrial laboratories use the same instruments under very different pressures.';

export const metadata = pageMetadata({
  title: 'Industries served',
  description:
    'Instrument service and compliance support for environmental, pharmaceutical, cannabis, academic and industrial laboratories.',
  path: labserve.industries,
});

export default function Page() {
  return (
    <>
      <PageHero
        trail={[{ label: 'Industries', href: labserve.industries }]}
        title='The same instruments, very different deadlines'
        lead={lead}
      >
        {industries.map(industry => (
          <LinkButton
            key={industry.id}
            href={'#' + industry.id}
            variant='outline'
          >
            {industry.title}
          </LinkButton>
        ))}
      </PageHero>
      {industries.map((industry, i) => (
        <SplitSection
          key={industry.id}
          id={industry.id}
          title={industry.title}
          image={industry.image}
          imageSide={i % 2 ? 'left' : 'right'}
          ground={i % 2 ? 'inset' : 'canvas'}
        >
          <p className='type-lead text-fg-secondary max-w-prose'>
            {industry.body}
          </p>
          <CheckList items={industry.needs} />
          <div className='flex flex-wrap gap-3'>
            {industry.links.map(link => (
              <LinkButton key={link.label} href={link.href} variant='outline'>
                {link.label}
              </LinkButton>
            ))}
          </div>
        </SplitSection>
      ))}
      <CtaBand
        title='Don’t see your kind of lab?'
        body='If it runs a GC, an LC or a mass spec, LabServe can probably help. Ask us.'
        action={{ label: 'Contact LabServe', href: labserve.contact }}
      />
    </>
  );
}
