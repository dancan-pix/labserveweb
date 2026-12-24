import Link from 'next/link';
import { Container } from '@/components/shared/section';
import { labserve, labserveLinks } from '@/config/labserve';

export function SiteFooter() {
  return (
    <footer
      id='contact'
      data-ground='dark'
      className='bg-surface-dark text-fg-on-dark scroll-mt-24'
    >
      <Container className='grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4'>
        <div className='flex flex-col gap-3'>
          <h2 className='type-h3'>LabServe Consulting Inc.</h2>
          <p className='type-body-sm text-fg-on-dark-secondary'>
            Albany, New York
          </p>
          <Link className='type-body-sm hover:underline' href='/newsletter'>
            Subscribe to the newsletter
          </Link>
          <nav
            aria-label='Social media'
            className='type-body-sm flex flex-wrap gap-3'
          >
            {labserveLinks.social.map(({ label, href }) => (
              <a key={label} href={href} className='hover:underline'>
                {label}
              </a>
            ))}
          </nav>
        </div>
        <div className='flex flex-col gap-3'>
          <h2 className='type-overline text-fg-on-dark-accent'>Contact</h2>
          <p className='type-body-sm text-fg-on-dark-secondary'>
            Monday–Friday, 8 am–6 pm
          </p>
          <a
            className='type-body-sm break-words hover:underline'
            href={'mailto:' + labserve.email}
          >
            {labserve.email}
          </a>
          <a
            className='type-body-sm hover:underline'
            href={'tel:' + labserve.phone.replaceAll(' ', '')}
          >
            {labserve.phone}
          </a>
          <Link
            className='type-body-sm hover:underline'
            href={labserve.contact}
          >
            Contact LabServe
          </Link>
        </div>
        <div className='flex flex-col gap-3'>
          <h2 className='type-overline text-fg-on-dark-accent'>
            Client access
          </h2>
          <a className='type-body-sm hover:underline' href={labserve.portal}>
            Client portal
          </a>
          <a
            className='type-body-sm hover:underline'
            href={labserve.testingRequests}
          >
            Testing requests
          </a>
        </div>
        <div className='flex flex-col gap-3'>
          <h2 className='type-overline text-fg-on-dark-accent'>Policies</h2>
          <Link className='type-body-sm hover:underline' href='/policies/legal'>
            Legal
          </Link>
          <Link
            className='type-body-sm hover:underline'
            href='/policies/privacy'
          >
            Privacy policy
          </Link>
          <Link className='type-body-sm hover:underline' href='/policies/terms'>
            Terms and conditions
          </Link>
        </div>
      </Container>
    </footer>
  );
}
