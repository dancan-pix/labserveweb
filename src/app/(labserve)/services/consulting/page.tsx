import { LabPage } from '@/features/labserve/lab-page';
import { labserve } from '@/config/labserve';

export const metadata = {
  title: { absolute: 'Consulting & training | LabServe Consulting' },
  description:
    'Get help planning a lab, expanding a facility or improving the way your team works.',
};

export default function Page() {
  return (
    <LabPage
      title='Consulting & training'
      lead='Get help planning a lab, expanding a facility or improving the way your team works.'
      items={[
        {
          title: 'Teaching laboratories',
          body: 'Plan a teaching space around the instruments students will use. Discuss installation and staff training with LabServe.',
        },
        {
          title: 'Expansion and modernization',
          body: 'Review available space, existing equipment and sample volume before adding instruments or automating a process.',
        },
        {
          title: 'Equipment retirement',
          body: 'Arrange removal and recycling of outdated laboratory equipment as part of your upgrade.',
        },
        {
          title: 'Client experiences',
          body: 'Read how customers describe LabServe’s troubleshooting and support for GC-MS systems.',
          href: '/#testimonials',
        },
        {
          title: 'New laboratories',
          body: 'Bring your intended tests, estimated workload and budget. Discuss equipment selection, space planning and installation priorities.',
        },
        {
          title: 'Automation and workflow',
          body: 'Identify steps that slow down sample processing, then explore where automation can reduce repetitive work.',
        },
        {
          title: 'Staff training',
          body: 'Arrange training around the instruments your staff use and the tasks they need to perform.',
        },
        {
          title: 'Documentation',
          body: 'Prepare for an assessment with help organizing procedures, validation records and equipment documentation.',
        },
      ]}
      action={{ label: 'Book a consultation', href: labserve.booking }}
    />
  );
}
