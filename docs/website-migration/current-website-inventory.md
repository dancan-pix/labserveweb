# Current website inventory

## Before

11 main pages, 3 policy summaries and 21 shortened articles. Except for the home
page, pages shared one layout: a heading and a grid of text cards with no
pictures.

## After

20 pages and 21 full articles. `docs/personas.md` says who each page serves.

| Address                   | State    | What changed                                                                                                  |
| ------------------------- | -------- | ------------------------------------------------------------------------------------------------------------- |
| `/`                       | Rebuilt  | Brand hero with a linked chromatogram, symptom explorer, services, industries, quotes, coverage map, articles |
| `/services`               | Rebuilt  | All seven services, process, what to expect                                                                   |
| `/services/instruments`   | Rebuilt  | Repair, maintenance, installation, supported systems. LabSci contact cards removed                            |
| `/services/qualification` | New      | What is tested, process, report contents, 8 questions                                                         |
| `/services/compliance`    | New      | ISO 17025, ELAP, GMP, data integrity, method validation, responsibilities                                     |
| `/services/consulting`    | Rebuilt  | Startup to retirement, training formats                                                                       |
| `/services/plans`         | New      | Four plans compared                                                                                           |
| `/services/power-quality` | Rebuilt  | Three products with photos, sizing checklist                                                                  |
| `/water-testing`          | Rebuilt  | Request process, checklist                                                                                    |
| `/industries`             | New      | Five industries                                                                                               |
| `/service-area`           | New      | Every state and region, and remote work                                                                       |
| `/about-us`               | Rebuilt  | Story, portraits, values, fit, coverage                                                                       |
| `/resources`              | Rebuilt  | Search and topic filter, dates, covers                                                                        |
| `/resources/<slug>`       | Rebuilt  | Full original text, dates, next step, related articles                                                        |
| `/faq`                    | New      | 9 questions                                                                                                   |
| `/contact-us`             | Rebuilt  | Message can start from what the visitor was reading                                                           |
| `/book`                   | Improved | What to bring, phone alternative                                                                              |
| `/newsletter`             | Improved | Own title and description                                                                                     |
| `/policies/*`             | Rebuilt  | Full text replaces out-of-date summaries                                                                      |

Forms still save to the local inbox (`.labserve/requests.sqlite`). They do not
send email.
