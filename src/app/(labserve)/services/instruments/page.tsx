import { LabPage } from '@/features/labserve/lab-page';
import { labserve } from '@/config/labserve';

export const metadata = {
  title: { absolute: 'Instrument service | LabServe Consulting' },
  description:
    'LabServe works with analytical labs across New York and the Northeast. Start with remote troubleshooting or arrange a visit.',
};

export default function Page() {
  return (
    <LabPage
      title='Instrument service'
      lead='LabServe works with analytical labs across New York and the Northeast. Start with remote troubleshooting or arrange a visit.'
      items={[
        {
          title: 'Service subscriptions',
          body: 'Compare an annual agreement with a subscription for preventive maintenance and instrument support.',
          href: '/resources/unlocking-flexibility-and-value-of-analytical-instrument-services-ais',
        },
        {
          title: 'Regional field service',
          body: 'LabSci covers New York and neighboring states from the Capital District. Ask about emergency repairs, scheduled visits, tuning and support for older systems.',
          href: 'https://www.labsciinc.com/services',
        },
        {
          title: 'LabSci service desk',
          body: 'For LabSci instrument service, call +1 518 655 2328 or email service@LabSciinc.com.',
          href: 'mailto:service@LabSciinc.com',
        },
        {
          title: 'Service records',
          body: 'LabSci can assess the instrument, schedule the visit, document work performed and follow up on outstanding issues.',
          href: 'https://www.labsciinc.com/services',
        },
        {
          title: 'Repair and installation',
          body: 'Tell us the manufacturer, model, symptoms and when the problem began. LabServe supports Agilent, PerkinElmer and Waters equipment, among other brands.',
        },
        {
          title: 'Preventive maintenance',
          body: 'Plan maintenance for GC, LC, HPLC, GC-MS and LC-MS systems. Ask about scheduled cleaning, calibration and replacement parts.',
        },
        {
          title: 'Equipment qualification',
          body: 'Discuss installation, operational and performance qualification and the documentation your lab needs.',
        },
        {
          title: 'Service agreements',
          body: 'Review coverage by instrument and the frequency of planned visits. For retired assets, ask about removal and recycling.',
        },
      ]}
      action={{ label: 'Book a consultation', href: labserve.booking }}
    />
  );
}
