# Legacy URL mapping

Permanent (308) redirects, defined in `src/config/redirects.ts` and tested by
`e2e/smoke.spec.ts`. They work once each old domain points at this site.

| Old address                                                              | New address                                                                        |
| ------------------------------------------------------------------------ | ---------------------------------------------------------------------------------- |
| `/contactus`                                                             | `/contact-us`                                                                      |
| `/helpdesk`                                                              | `/contact-us`                                                                      |
| `/operational-qualification`                                             | `/services/qualification`                                                          |
| `/insights`                                                              | `/resources`                                                                       |
| `/blog`                                                                  | `/resources`                                                                       |
| `/blog/compliance-4/iso-17025-5-hidden-pitfalls-and-how-to-dodge-them-1` | `/resources/iso-17025-5-hidden-pitfalls`                                           |
| `/blog/:path*`                                                           | `/resources`                                                                       |
| `/about`                                                                 | `/about-us`                                                                        |
| `/ais`                                                                   | `/services/plans`                                                                  |
| `/laboratory-instrumentation-compliance-services`                        | `/services/compliance`                                                             |
| `/elevate-your-labs-performance-with-expert-support`                     | `/services`                                                                        |
| `/laboratory-instrument-services-blog`                                   | `/resources`                                                                       |
| `/power-quality-ups`                                                     | `/services/power-quality`                                                          |
| `/training-service-agreement`                                            | `/services/consulting`                                                             |
| `/legal`                                                                 | `/policies/legal`                                                                  |
| `/privacy-policy`                                                        | `/policies/privacy`                                                                |
| `/professional-privacy-policy`                                           | `/policies/privacy`                                                                |
| `/wpautoterms/professional-privacy-policy`                               | `/policies/privacy`                                                                |
| `/terms-and-conditions`                                                  | `/policies/terms`                                                                  |
| `/wpautoterms/terms-and-conditions`                                      | `/policies/terms`                                                                  |
| `/a-vapor-volume-calculator-saves-time-and-capital`                      | `/resources/a-vapor-volume-calculator-saves-time-and-capital`                      |
| `/agilent-gc-troubleshooting-guide`                                      | `/resources/agilent-gc-troubleshooting-guide`                                      |
| `/can-you-send-back-a-brand-new-laboratory-instrument`                   | `/resources/can-you-send-back-a-brand-new-laboratory-instrument`                   |
| `/does-your-laboratory-instrument-have-gas`                              | `/resources/does-your-laboratory-instrument-have-gas`                              |
| `/every-laboratory-can-be-improved-but-wont-be`                          | `/resources/every-laboratory-can-be-improved-but-wont-be`                          |
| `/good-chemist-vs-bad-chemist-which-one-are-you`                         | `/resources/good-chemist-vs-bad-chemist-which-one-are-you`                         |
| `/having-troubles-keeping-it-real-with-your-twitter-followers`           | `/resources`                                                                       |
| `/is-your-laboratory-recession-proof`                                    | `/resources/is-your-laboratory-recession-proof`                                    |
| `/laboratory-consultation-services`                                      | `/resources/laboratory-consultation-services`                                      |
| `/laboratory-growth-and-maintaining-older-analytical-equipment`          | `/resources/laboratory-growth-and-maintaining-older-analytical-equipment`          |
| `/laboratory-instrument-contract-consideration`                          | `/resources/laboratory-instrument-contract-consideration`                          |
| `/laboratory-power-quality-and-its-affect-on-analytical-equipment`       | `/resources/laboratory-power-quality-and-its-affect-on-analytical-equipment`       |
| `/laboratory-process-automation`                                         | `/resources/laboratory-process-automation`                                         |
| `/refurbished-laboratory-instruments`                                    | `/resources/refurbished-laboratory-instruments`                                    |
| `/simple-gas-chromatograph-troubleshooting-procedure`                    | `/resources/simple-gas-chromatograph-troubleshooting-procedure`                    |
| `/top-laboratory-sustainability-trends-for-2023`                         | `/resources/top-laboratory-sustainability-trends-for-2023`                         |
| `/troubleshooting-a-flame-ionization-detector-fid`                       | `/resources/troubleshooting-a-flame-ionization-detector-fid`                       |
| `/troubleshooting-a-vacuum-degasser-liquid-chromatography`               | `/resources/troubleshooting-a-vacuum-degasser-liquid-chromatography`               |
| `/unlocking-flexibility-and-value-of-analytical-instrument-services-ais` | `/resources/unlocking-flexibility-and-value-of-analytical-instrument-services-ais` |
| `/why-does-agilent-try-to-sell-me-2-filaments`                           | `/resources/why-does-agilent-try-to-sell-me-2-filaments`                           |
| `/why-does-your-service-person-double-check-your-work`                   | `/resources/why-does-your-service-person-double-check-your-work`                   |

`/website/info` on labsciinc.com is a website builder page and is left to
return 404. `/services`, `/industries`, `/faq`, `/about-us` and `/contact-us`
keep their addresses.
