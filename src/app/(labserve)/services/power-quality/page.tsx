import { LabPage } from '@/features/labserve/lab-page';
import { labserve } from '@/config/labserve';

export const metadata = {
  title: { absolute: 'Power quality & UPS | LabServe Consulting' },
  description:
    'Protect your instruments and electronic records from power disturbances during a run.',
};

export default function Page() {
  return (
    <LabPage
      title='Power quality & UPS'
      lead='Protect your instruments and electronic records from power disturbances during a run.'
      items={[
        {
          title: 'Integrity Max UPS',
          body: 'The 2–10 kVA range uses online double conversion for sensitive equipment. Ask about outlet and cord options for your system.',
        },
        {
          title: 'Integrity Max R/T',
          body: 'The 800–1,500 VA units fit a rack or stand upright as a tower. A low-impedance isolation transformer helps protect equipment from electrical disturbances.',
        },
        {
          title: 'Integrity single-phase power conditioner',
          body: 'For 208/240 V equipment, the 2–7 kVA range uses an isolation transformer to reduce electrical noise from the supply or connected load.',
        },
        {
          title: 'Product documentation',
          body: 'Find NXT Power specifications, manuals, warranty information and certifications in the NXT Power Knowledge Center.',
          href: 'https://www.nxtpower.com/',
        },
        {
          title: 'Planning a system',
          body: 'Share the equipment list, available space and required runtime so the team can recommend an appropriate configuration.',
        },
      ]}
      action={{ label: 'Book a consultation', href: labserve.booking }}
    />
  );
}
