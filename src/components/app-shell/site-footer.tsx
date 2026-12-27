import Link from 'next/link';

import { BrandMark } from '@/components/app-shell/brand-mark';
import { CookieSettings } from '@/components/app-shell/cookie-consent';
import { Container } from '@/components/shared/section';
import { labserve, labserveLinks, telHref } from '@/config/labserve';

const columns = [
  {
    title: 'Services',
    links: [
      { label: 'Instrument service', href: labserve.instruments },
      { label: 'Qualification', href: labserve.qualification },
      { label: 'Compliance & validation', href: labserve.compliance },
      { label: 'Consulting & training', href: labserve.consulting },
      { label: 'Service plans', href: labserve.plans },
      { label: 'Power quality & UPS', href: labserve.power },
      { label: 'Water testing', href: labserve.testing },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About LabServe', href: labserve.about },
      { label: 'Industries', href: labserve.industries },
      { label: 'Service area', href: labserve.area },
      { label: 'Resources', href: labserve.resources },
      { label: 'Common questions', href: labserve.faq },
      { label: 'Newsletter', href: '/newsletter' },
    ],
  },
  {
    title: 'Clients',
    links: [
      { label: 'Client portal', href: labserve.portal },
      { label: 'Testing requests', href: labserve.testingRequests },
      { label: 'Book a consultation', href: labserve.booking },
      { label: 'Contact LabServe', href: labserve.contact },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer
      data-ground='dark'
      className='site-footer bg-surface-dark text-fg-on-dark'
    >
      <Container className='grid gap-12 py-16 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,2fr)] lg:gap-20'>
        <div className='flex flex-col items-start gap-5'>
          <BrandMark className='size-24 md:size-28' />
          <address className='type-body text-fg-on-dark-secondary flex flex-col gap-1 not-italic'>
            <span className='text-fg-on-dark'>LabServe Consulting Inc.</span>
            <span>Albany, New York</span>
            <span>Monday to Friday, 8 am to 6 pm Eastern</span>
            <a
              href={telHref}
              className='type-h3 text-fg-on-dark mt-3 underline-offset-4 hover:underline'
            >
              {labserve.phone}
            </a>
            <a
              href={'mailto:' + labserve.email}
              className='text-fg-on-dark break-words underline-offset-4 hover:underline'
            >
              {labserve.email}
            </a>
          </address>
        </div>
        <div className='grid gap-10 sm:grid-cols-3'>
          {columns.map(column => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className='type-h4 mb-3'>{column.title}</h2>
              <ul className='type-body-sm text-fg-on-dark-secondary flex flex-col'>
                {column.links.map(link => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className='hover:text-fg-on-dark inline-block py-1.5 underline-offset-4 hover:underline'
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </Container>
      <Container>
        <div className='border-border-on-dark type-body-sm text-fg-on-dark-secondary flex flex-col gap-4 border-t pt-6 pb-20 md:flex-row md:justify-between'>
          <ul aria-label='Policies' className='flex flex-wrap gap-x-6 gap-y-2'>
            {[
              ['Terms of service', '/policies/legal'],
              ['Privacy policy', '/policies/privacy'],
              ['Website terms', '/policies/terms'],
            ].map(([label, href]) => (
              <li key={href}>
                <Link href={href} className='hover:underline'>
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <CookieSettings className='cursor-pointer hover:underline' />
            </li>
          </ul>
          <ul
            aria-label='Social media'
            className='flex flex-wrap gap-x-6 gap-y-2'
          >
            {labserveLinks.social.map(({ label, href }) => (
              <li key={label}>
                <a href={href} className='hover:underline'>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
