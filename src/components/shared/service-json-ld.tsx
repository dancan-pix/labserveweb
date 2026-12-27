import { JsonLd } from '@/components/shared/json-ld';
import { absolute } from '@/config/site';

export function ServiceJsonLd({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}) {
  return (
    <JsonLd
      data={{
        '@type': 'Service',
        name,
        description,
        url: absolute(path),
        provider: {
          '@type': 'ProfessionalService',
          name: 'LabServe Consulting Inc.',
        },
        areaServed: 'Northeastern United States',
      }}
    />
  );
}
