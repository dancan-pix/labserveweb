import { symptoms } from '@/config/symptoms';
import { labserve } from '@/config/labserve';

/**
 * Starting text for the contact form, chosen by ?about= in the link. It saves
 * the visitor from repeating what they just told the page.
 */
const starters: Record<string, string> = {
  repair: 'Instrument make and model:\nWhat happened, and when:\n',
  maintenance: 'Instruments to maintain:\nDays that suit a visit:\n',
  qualification:
    'I would like an operational qualification quote.\nInstruments (make and model):\nDue date:\n',
  compliance:
    'We are preparing for (standard or audit):\nAudit date, if set:\nWhere we would like help:\n',
  startup:
    'We are planning a new laboratory.\nType of testing:\nTarget opening date:\nWhat we have so far:\n',
  training: 'Training topic or instrument:\nNumber of people:\n',
  plan: 'I would like a service plan quote.\nInstruments (make, model and age):\n',
  'troubleshooting-guide':
    'Please send me the Agilent GC troubleshooting guide.\nGC model:\n',
  ...Object.fromEntries(
    symptoms.map(symptom => [
      symptom.id,
      `${symptom.label}.\nInstrument make and model:\n${symptom.record
        .map(item => item + ':')
        .join('\n')}\n`,
    ])
  ),
};

export const enquiryText = (id: string) => starters[id];

export const enquiryHref = (id: string) => `${labserve.contact}?about=${id}`;
