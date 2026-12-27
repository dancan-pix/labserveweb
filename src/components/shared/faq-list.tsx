import { ChevronDown } from 'lucide-react';
import { JsonLd } from '@/components/shared/json-ld';

/** `answer` is one string per paragraph. `list` follows the paragraphs. */
export type Faq = { question: string; answer: string[]; list?: string[] };

/**
 * Questions that open in place, one at a time: details that share a `name`
 * close each other. Native <details>, so it works without
 * JavaScript, and find-in-page opens the right answer.
 */
export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className='border-border-divider border-t'>
      {items.map(item => (
        <details
          key={item.question}
          name='faq'
          className='group border-border-divider border-b'
        >
          <summary className='type-h4 text-fg hover:text-fg-link flex cursor-pointer list-none items-start justify-between gap-6 py-5 transition-colors [&::-webkit-details-marker]:hidden'>
            {item.question}
            <ChevronDown
              aria-hidden
              className='text-fg-accent duration-fast mt-0.5 size-5 shrink-0 transition-transform group-open:rotate-180'
            />
          </summary>
          <div className='type-body text-fg-secondary flex max-w-prose flex-col gap-3 pb-6'>
            {item.answer.map(paragraph => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {item.list && (
              <ul className='marker:text-fg-accent list-disc pl-5'>
                {item.list.map(entry => (
                  <li key={entry}>{entry}</li>
                ))}
              </ul>
            )}
          </div>
        </details>
      ))}
      <JsonLd
        data={{
          '@type': 'FAQPage',
          mainEntity: items.map(item => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: [...item.answer, ...(item.list ?? [])].join(' '),
            },
          })),
        }}
      />
    </div>
  );
}
