import type { Article } from './types';

export const everyLaboratoryCanBeImprovedButWontBe: Article = {
  slug: 'every-laboratory-can-be-improved-but-wont-be',
  title: 'Every Laboratory Can Be Improved, But Won’t Be',
  deck: 'Your lab can benefit by updating certain items, but only if you let it.',
  summary:
    'Unused instruments, an outdated workflow and full drawers quietly cost labs time and money.',
  published: '2023-03-01',
  category: 'Lab operations',
  service: 'consulting',
  cover: 'agilent-gc-ms',
  blocks: [
    {
      type: 'p',
      text: 'I’d love to say that every lab I go to is newly built and designed by an expert, but this is almost never the case. I say “almost never” because I have seen great lab design and have also been involved in designing new labs, but it’s not an easy task. Unless you’re starting with a blank slate, working with existing infrastructure can add unexpected design issues.',
    },
    {
      type: 'p',
      text: 'Most labs were built long before modern instrumentation technologies even existed, while others are repurposed building spaces that may have never been intended to be used as lab space. No matter where your analytical lab falls in these extreme examples, there are a lot of considerations to make the area more enjoyable to work in, and much more efficient!',
    },
    {
      type: 'image',
      media: 'gc-bench-gas-lines',
      caption: 'Do your GC gas lines look like this?',
    },
    {
      type: 'h2',
      text: '3 main details many look past, just because they are used to working in the space',
    },
    {
      type: 'ol',
      items: [
        'Unused Instruments',
        'Outdated Workflow',
        'Lab Drawers/Storage Space',
      ],
    },
    {
      type: 'p',
      text: 'Unused Instrumentation is by far one of the most common things I witness in labs I visit. The system(s) sit on the bench, in a corner, or even under a working instrument! These unused instruments cost the lab thousands in unseen costs per year. Not only are they taking up real estate that is being paid for by the company, but they are also almost always still plugged in, sipping energy the entire time they lay dormant.',
    },
    {
      type: 'p',
      text: 'Another unintended consequence of these systems sitting around is their role in the workspace’s productivity. Idle instruments can create an untidy and lower-performing lab, in turn affecting the lab staff and their work ethic. A clean space automatically breeds happy and healthier individuals.',
    },
    {
      type: 'image',
      media: 'tangled-lines',
      caption: '…Or like this?',
    },
    {
      type: 'p',
      text: 'An outdated Workflow can also have a huge impact on productivity. In smaller labs, this is more important as the space is limited and any missed opportunity to optimize the space creates more productivity loss than in a larger more agile lab.',
    },
    {
      type: 'p',
      text: 'While some cGMP labs may not have the flexibility to move instruments around, other labs can and should if they want to optimize the workspace. Sometimes very small changes, like where the trash receptacles are or how the chemicals are stored (alphabetically), can make an enormous impact. Other times, you have to rethink the entire layout of a single lab. The pain upfront is worth the years of hassle-free workflows!',
    },
    {
      type: 'image',
      media: 'reagent-bottles',
      caption: '…And your solvent cabinet?',
    },
    {
      type: 'p',
      text: 'Lab Drawers/Storage Space is another ubiquitous issue in lab spaces. Everyone knows of the drawers filled with parts to instrumentation that hasn’t even been in the lab for a decade or more. Old broken columns, consumables that will never be used, and tools that are rusted from non-use.',
    },
    {
      type: 'image',
      media: 'planning-meeting',
      caption: 'Let’s work together!',
    },
    {
      type: 'p',
      text: 'The good news is, that most of these lab space issues are correctable and will end up saving the company in lost time and profits. You just have to be willing to set the time aside to make the changes or hire a professional with the experience to do so.',
    },
  ],
};
