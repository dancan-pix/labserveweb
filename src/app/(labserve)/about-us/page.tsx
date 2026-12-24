import { LabPage } from '@/features/labserve/lab-page';
import { labserve } from '@/config/labserve';

export const metadata = {
  title: { absolute: 'About LabServe Consulting | LabServe Consulting' },
  description:
    'Edward Smathers founded LabServe to support small and midsize analytical laboratories in New York’s Capital Region.',
};

export default function Page() {
  return (
    <LabPage
      title='About LabServe Consulting'
      lead='Edward Smathers founded LabServe to support small and midsize analytical laboratories in New York’s Capital Region.'
      items={[
        {
          title: 'Parts and repairs',
          body: 'LabServe uses OEM-quality parts for repairs and offers service plans tailored to each laboratory’s instruments and budget.',
        },
        {
          title: 'Field service background',
          body: 'Edward began at Gentech Scientific and went on to work with PerkinElmer and Agilent. Read his account of working with analytical laboratories.',
          href: '/resources/good-chemist-vs-bad-chemist-which-one-are-you',
        },
        {
          title: 'Instrument experience',
          body: 'Edward brings more than two decades of experience with instruments from multiple manufacturers, including chromatography and automation training with Agilent and PerkinElmer.',
        },
        {
          title: 'Who we work with',
          body: 'LabServe supports commercial, government and academic laboratories, from new facilities to established teams upgrading existing systems.',
        },
        {
          title: 'How support starts',
          body: 'Begin with complimentary remote troubleshooting. For ongoing work, discuss a service agreement tailored to your equipment and budget.',
        },
      ]}
      action={{ label: 'Book a consultation', href: labserve.booking }}
    />
  );
}
