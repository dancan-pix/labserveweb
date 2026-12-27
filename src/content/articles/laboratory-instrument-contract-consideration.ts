import type { Article } from './types';

export const laboratoryInstrumentContractConsideration: Article = {
  slug: 'laboratory-instrument-contract-consideration',
  title: 'Laboratory Instrument Contract Consideration',
  deck: 'Let’s Talk Contracts',
  summary:
    'Questions that show whether a service contract is worth it for a given instrument.',
  published: '2022-07-26',
  category: 'Buying & contracts',
  service: 'plans',
  cover: 'agilent-gc-ms',
  blocks: [
    {
      type: 'p',
      text: 'With the recession coming, many laboratories are rethinking contracts and the prices associated with them. Best case, they save you a lot of downtime and extra costs associated with big repairs. Worst case, your instrument never breaks down and you still spent the money.',
    },
    {
      type: 'p',
      text: 'While the costs associated with these contracts seem high, single component failures on any given system can cost more to repair than the contract. This doesn’t happen often, but I have experienced firsthand what it looks like when it does! And it’s not pretty…',
    },
    {
      type: 'p',
      text: 'I’m not here to talk you into buying a contract, but I can offer a few tips that may make the decision whether or not to have one is a good fit.',
    },
    {
      type: 'h2',
      text: 'Low Technology Instrument',
    },
    {
      type: 'ul',
      items: [
        'Is the system fairly easy to work on?',
        'Does it have a lot of moving and/or breakable parts?',
        'Are most replaceable parts considered consumables?',
      ],
    },
    {
      type: 'h2',
      text: 'Low Capital Instrument',
    },
    {
      type: 'ul',
      items: [
        'How much does the system cost to replace?',
        'How much value do the tests performed on the system bring to the company?',
        'Can the work be sent out in the case of a catastrophic failure, without costing you profit margin?',
      ],
    },
    {
      type: 'h2',
      text: 'Low Use Instrument',
    },
    {
      type: 'ul',
      items: [
        'Is the system rarely used?',
        'Is the system used for only one or two types of analysis?',
      ],
    },
    {
      type: 'h2',
      text: 'Staffing Experience',
    },
    {
      type: 'ul',
      items: [
        'Do you have a high turnover?',
        'Are your professionals less experienced than the average user?',
      ],
    },
    {
      type: 'p',
      text: 'These all may seem like obvious suggestions to consider while considering if a contract is a good fit or not, but you’d be surprised how many instruments are under contract years after they had been stored in a broom closet…',
    },
  ],
};
