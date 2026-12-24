import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '@/components/shared/page-header';
import { Container, Section } from '@/components/shared/section';
import { LinkButton } from '@/components/custom/link-button';
import { AccentCard } from '@/components/shared/accent-card';
import { labserve } from '@/config/labserve';

type LabPageProps = {
  title: string;
  lead: string;
  items: { title: string; body: string; href?: string }[];
  action: { label: string; href: string };
};

export function LabPage({ title, lead, items, action }: LabPageProps) {
  return (
    <>
      <PageHeader eyebrow={labserve.name} title={title} lead={lead}>
        <LinkButton href={action.href} size='lg'>
          {action.label}
          <ArrowRight aria-hidden />
        </LinkButton>
      </PageHeader>
      <Section>
        <Container className='flex max-w-5xl flex-col gap-8'>
          <ul className='grid gap-5 md:grid-cols-2'>
            {items.map(item => (
              <li key={item.title}>
                <AccentCard
                  title={item.title}
                  href={item.href}
                  className='h-full'
                  body={
                    <span className='type-body'>
                      {item.body}
                      {item.href && (
                        <ArrowRight
                          aria-hidden
                          className='text-fg-accent ml-2 inline size-4'
                        />
                      )}
                    </span>
                  }
                />
              </li>
            ))}
          </ul>
          <nav
            aria-label='More from LabServe'
            className='type-label text-fg-link flex flex-wrap gap-6'
          >
            <Link href='/' className='hover:underline'>
              Home
            </Link>
            <Link href={labserve.services} className='hover:underline'>
              All services
            </Link>
            <Link href={labserve.contact} className='hover:underline'>
              Contact LabServe
            </Link>
          </nav>
        </Container>
      </Section>
    </>
  );
}
