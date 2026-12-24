import { LabPage } from '@/features/labserve/lab-page';
import { labserve } from '@/config/labserve';

export const metadata = {
  title: { absolute: 'Drinking water testing | LabServe Consulting' },
  description: 'Ask LabServe about 1,4-dioxane analysis using EPA Method 522.',
};

export default function Page() {
  return (
    <LabPage
      title='Drinking water testing'
      lead='Ask LabServe about 1,4-dioxane analysis using EPA Method 522.'
      items={[
        {
          title: 'Before collecting samples',
          body: 'Confirm test availability, turnaround, reporting requirements and the applicable accreditation scope with the lab. Ask for its collection, preservation and shipping instructions.',
        },
        {
          title: 'Submit a request',
          body: 'Connected clients can select their laboratory in the portal, enter the test and sample count, and add a contact and collection details.',
        },
        {
          title: 'Follow the decision',
          body: 'A submitted request is pending review. Wait for the laboratory’s acceptance and shipping instructions before sending samples.',
        },
      ]}
      action={{ label: 'Request testing', href: labserve.testingRequests }}
    />
  );
}
