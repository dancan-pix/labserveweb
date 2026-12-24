import { notFound } from 'next/navigation';
import { LabPage } from '@/features/labserve/lab-page';
import { labserveLinks } from '@/config/labserve';

const policies = [
  {
    slug: 'legal',
    title: 'Master terms of service',
    source: labserveLinks.legal,
    lead: 'Overview of LabServe’s service terms effective January 1, 2026. Refer to the applicable quotation and original terms for the agreement.',
    items: [
      {
        title: 'Scope of work',
        body: 'The quotation or statement of work defines the services. Check it for any calibration certification, sample custody or regulatory responsibilities.',
      },
      {
        title: 'Preparing for a visit',
        body: 'The customer prepares the instrument, utilities and environment. Its condition on arrival can change the classification of the work.',
      },
      {
        title: 'Verification and compatibility',
        body: 'Functional checks after service have a different purpose from certified calibration. Ask whether software updates, compatibility work or revalidation are included.',
      },
      {
        title: 'Parts and workmanship',
        body: 'The terms address ownership of supplied parts, risk of loss and a 30-day workmanship warranty for errors attributable to the service.',
      },
      {
        title: 'Payment and disputes',
        body: 'Review the invoice due date, liability and indemnity provisions, delays outside the parties’ control and New York governing law.',
      },
    ],
  },
  {
    slug: 'privacy',
    title: 'Privacy policy',
    source: labserveLinks.privacy,
    lead: 'Overview of LabServe’s privacy notice dated January 1, 2024.',
    items: [
      {
        title: 'Contact information',
        body: 'The notice covers personal information used to identify or contact visitors, including email addresses and names.',
      },
      {
        title: 'Website usage',
        body: 'The notice describes usage data and session or persistent cookies. It explains how visitors can manage cookies in their browsers.',
      },
      {
        title: 'Local preview',
        body: 'This preview stores the name, email, organisation, message and requested appointment in a local inbox. It does not send an email.',
      },
    ],
  },
  {
    slug: 'terms',
    title: 'Website terms and conditions',
    source: labserveLinks.terms,
    lead: 'Overview of LabServe’s website terms updated January 1, 2024.',
    items: [
      {
        title: 'Use of the website',
        body: 'The terms cover access to the site, intellectual property and circumstances in which access may end.',
      },
      {
        title: 'External websites',
        body: 'Review the terms and privacy notices of third-party websites when following external links.',
      },
      {
        title: 'Changes and questions',
        body: 'The original document contains the disclaimer, governing law, update process and contact information for questions.',
      },
    ],
  },
];

export function generateStaticParams() {
  return policies.map(({ slug }) => ({ slug }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const policy = policies.find(item => item.slug === slug);
  if (!policy) notFound();
  return (
    <LabPage
      title={policy.title}
      lead={policy.lead}
      items={policy.items}
      action={{
        label: 'Read the full policy on LabServe',
        href: policy.source,
      }}
    />
  );
}
