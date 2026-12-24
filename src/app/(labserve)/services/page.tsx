import { LabPage } from '@/features/labserve/lab-page';
import { labserve } from '@/config/labserve';

export const metadata = {
  title: { absolute: 'Laboratory services | LabServe Consulting' },
  description:
    'Choose the support you need for your instruments, team or facility.',
};

export default function Page() {
  return (
    <LabPage
      title='Laboratory services'
      lead='Choose the support you need for your instruments, team or facility.'
      items={[
        {
          title: 'Instrument service',
          body: 'Repair, preventive maintenance and qualification for chromatography and mass spectrometry systems.',
          href: labserve.instruments,
        },
        {
          title: 'Consulting & training',
          body: 'Plan a new lab, improve a workflow or train your team.',
          href: labserve.consulting,
        },
        {
          title: 'Power quality & UPS',
          body: 'Protect equipment and data during power interruptions.',
          href: labserve.power,
        },
        {
          title: 'Water testing',
          body: 'Ask about drinking water analysis and sample submission.',
          href: labserve.testing,
        },
      ]}
      action={{ label: 'Book a consultation', href: labserve.booking }}
    />
  );
}
