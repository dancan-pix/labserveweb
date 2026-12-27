import type { ArticleBlock } from '@/content/articles/types';

/**
 * The full policies, word for word from labserve.consulting (27 December 2026).
 * These are legal documents: change them only on LabServe's instruction.
 */
export type Policy = {
  slug: string;
  title: string;
  description: string;
  effective: string;
  blocks: ArticleBlock[];
};

export const policies: Policy[] = [
  {
    slug: 'legal',
    title: 'Master terms of service',
    description:
      'The terms that govern LabServe quotations, service visits, equipment sales and consulting.',
    effective: '2026-01-01',
    blocks: [
      {
        type: 'h2',
        text: '1. Incorporation & Acceptance',
      },
      {
        type: 'p',
        text: 'These Master Terms of Service (“Terms”) govern all quotations, statements of work (SOW), purchase orders, service visits, equipment sales, consulting engagements, and related transactions provided by LabServe Consulting Inc. (“LabServe”).',
      },
      {
        type: 'p',
        text: 'Acceptance of a quotation, issuance of a purchase order, scheduling of service, payment of an invoice, or engagement of services constitutes acceptance of these Terms.',
      },
      {
        type: 'p',
        text: 'These Terms supersede any conflicting client terms unless expressly agreed in writing by an authorized representative of LabServe.',
      },
      {
        type: 'h2',
        text: '2. Scope of Services',
      },
      {
        type: 'p',
        text: 'Services are limited strictly to the scope described in the applicable quotation or SOW.',
      },
      {
        type: 'p',
        text: 'LabServe provides business-to-business services including:',
      },
      {
        type: 'ul',
        items: [
          'Advisory and compliance consulting',
          'ISO-17025 readiness documentation',
          'Operator training',
          'Configuration and commissioning support',
          'OEM-procedure preventive maintenance',
          'OEM field-replaceable component installation',
        ],
      },
      {
        type: 'p',
        text: 'LabServe does not perform:',
      },
      {
        type: 'ul',
        items: [
          'Board-level repair',
          'Custom engineering or design',
          'Fabrication',
          'Chemical application',
          'Sample custody or chain-of-custody management',
          'Calibration certification unless explicitly stated in writing',
        ],
      },
      {
        type: 'p',
        text: 'No design authority is assumed unless expressly contracted.',
      },
      {
        type: 'h2',
        text: '3. Pre-Visit Readiness & Service Classification',
      },
      {
        type: 'p',
        text: 'Client must ensure instrument readiness prior to scheduled service.',
      },
      {
        type: 'p',
        text: 'Failure to meet readiness requirements may result in reclassification of services as:',
      },
      {
        type: 'ul',
        items: ['Corrective Service', 'Billable Standby / Delay'],
      },
      {
        type: 'p',
        text: 'Classification shall be determined based on documented system condition at time of arrival.',
      },
      {
        type: 'p',
        text: 'Readiness deficiencies may include, but are not limited to:',
      },
      {
        type: 'ul',
        items: [
          'Vacuum instability',
          'Air/water contamination',
          'Detector contamination',
          'Gas purity issues',
          'Environmental instability',
          'Software/firmware incompatibility',
          'Missing consumables or utilities',
        ],
      },
      {
        type: 'p',
        text: 'Service classification decisions are final based on documented evidence.',
      },
      {
        type: 'h2',
        text: '4. Software, Firmware & Compatibility',
      },
      {
        type: 'p',
        text: 'LabServe shall not be responsible for performance limitations, instability, or incompatibilities arising from:',
      },
      {
        type: 'ul',
        items: [
          'Unsupported firmware versions',
          'Software not validated for installed hardware',
          'Operating system incompatibility',
          'Manufacturer-imposed limitations',
          'Software defects or bugs',
          'IT security policies or domain restrictions',
          'Legacy or end-of-support platforms',
          'Third-party integrations',
        ],
      },
      {
        type: 'p',
        text: 'LabServe makes no warranty regarding compatibility between hardware, firmware, software, or operating systems unless expressly stated in a signed SOW.',
      },
      {
        type: 'p',
        text: 'Compatibility remediation, updates, or revalidation are outside standard PM scope unless explicitly included.',
      },
      {
        type: 'h2',
        text: '5. Regulatory & Validation Responsibility',
      },
      {
        type: 'p',
        text: 'Client retains full responsibility for:',
      },
      {
        type: 'ul',
        items: [
          'Method suitability',
          'Regulatory compliance',
          'Accreditation maintenance',
          'Revalidation following service',
          'Performance verification required by governing bodies',
        ],
      },
      {
        type: 'p',
        text: 'LabServe does not assume regulatory liability unless expressly contracted in writing.',
      },
      {
        type: 'h2',
        text: '6. Environmental & Utility Conditions',
      },
      {
        type: 'p',
        text: 'LabServe is not responsible for performance limitations or failures resulting from:',
      },
      {
        type: 'ul',
        items: [
          'Improper electrical supply',
          'Gas purity outside manufacturer specification',
          'HVAC instability',
          'Network or IT interruptions',
          'Laboratory contamination',
          'Building infrastructure issues',
        ],
      },
      {
        type: 'p',
        text: 'Environmental stability remains client responsibility.',
      },
      {
        type: 'h2',
        text: '7. Parts, Title & Risk of Loss',
      },
      {
        type: 'p',
        text: 'Unless otherwise stated:',
      },
      {
        type: 'ul',
        items: [
          'Client-supplied parts remain client property.',
          'LabServe-supplied parts pass title upon payment.',
          'Risk of loss for client equipment, instruments, and samples remains with the client at all times.',
        ],
      },
      {
        type: 'p',
        text: 'LabServe is not responsible for pre-existing conditions unrelated to the performed scope.',
      },
      {
        type: 'h2',
        text: '8. Verification vs. Calibration',
      },
      {
        type: 'p',
        text: 'Post-service verification (e.g., leak checks, baseline checks, functional checks) confirms conformity to OEM procedure only.',
      },
      {
        type: 'p',
        text: 'Verification does not constitute:',
      },
      {
        type: 'ul',
        items: [
          'Calibration certification',
          'Regulatory certification',
          'Method validation',
        ],
      },
      {
        type: 'p',
        text: 'Unless expressly contracted in writing.',
      },
      {
        type: 'h2',
        text: '9. Warranty (Workmanship)',
      },
      {
        type: 'p',
        text: 'LabServe warrants workmanship for 30 days following service completion.',
      },
      {
        type: 'p',
        text: 'Warranty is limited to correction of errors directly attributable to the performed scope.',
      },
      {
        type: 'p',
        text: 'Warranty does not apply to:',
      },
      {
        type: 'ul',
        items: [
          'Consumables',
          'Pre-existing contamination',
          'Software incompatibility',
          'Environmental instability',
          'Client-induced conditions',
        ],
      },
      {
        type: 'h2',
        text: '10. Limitation of Liability',
      },
      {
        type: 'p',
        text: 'To the fullest extent permitted by law:',
      },
      {
        type: 'p',
        text: 'LabServe’s total aggregate liability arising from any engagement shall not exceed the amount paid for the specific service giving rise to the claim.',
      },
      {
        type: 'p',
        text: 'LabServe shall not be liable for:',
      },
      {
        type: 'ul',
        items: [
          'Indirect or consequential damages',
          'Regulatory penalties',
          'Loss of data',
          'Loss of samples',
          'Downtime',
          'Loss of revenue',
          'Accreditation impact',
          'Business interruption',
        ],
      },
      {
        type: 'h2',
        text: '11. Indemnification',
      },
      {
        type: 'p',
        text: 'Client agrees to indemnify and hold harmless LabServe from third-party claims arising from:',
      },
      {
        type: 'ul',
        items: [
          'Client misuse of equipment',
          'Regulatory decisions made by Client',
          'Unauthorized modifications',
          'Environmental or utility conditions',
          'Operation outside manufacturer specifications',
          'Inaccurate information provided by Client',
        ],
      },
      {
        type: 'h2',
        text: '12. Force Majeure',
      },
      {
        type: 'p',
        text: 'LabServe shall not be liable for delay or failure to perform due to events beyond reasonable control, including:',
      },
      {
        type: 'ul',
        items: [
          'Acts of God',
          'Natural disasters',
          'Severe weather',
          'Utility failures',
          'Transportation disruptions',
          'Supply chain interruptions',
          'Government action',
          'Labor disputes',
          'Public health events',
          'Cybersecurity incidents',
        ],
      },
      {
        type: 'p',
        text: 'Service schedules may be extended accordingly.',
      },
      {
        type: 'h2',
        text: '13. Payment Terms',
      },
      {
        type: 'p',
        text: 'Invoices are due NET30 unless otherwise stated.',
      },
      {
        type: 'p',
        text: 'Late payments may incur interest at the prevailing statutory rate.',
      },
      {
        type: 'p',
        text: 'LabServe reserves the right to suspend future services for non-payment.',
      },
      {
        type: 'h2',
        text: '14. Governing Law',
      },
      {
        type: 'p',
        text: 'These Terms are governed by the laws of the State of New York.',
      },
      {
        type: 'h2',
        text: '15. Severability',
      },
      {
        type: 'p',
        text: 'If any provision of these Terms is found unenforceable, the remaining provisions shall remain in full force.',
      },
      {
        type: 'h2',
        text: '16. Waiver',
      },
      {
        type: 'p',
        text: 'Failure to enforce any provision shall not constitute waiver of future enforcement.',
      },
      {
        type: 'h2',
        text: '17. Entire Agreement',
      },
      {
        type: 'p',
        text: 'These Terms, together with any applicable SOW or quotation, constitute the entire agreement between the parties.',
      },
      {
        type: 'h2',
        text: '18. Modifications',
      },
      {
        type: 'p',
        text: 'LabServe may update these Terms periodically.',
      },
      {
        type: 'p',
        text: 'The version in effect at the time of quotation issuance governs that engagement.',
      },
    ],
  },
  {
    slug: 'privacy',
    title: 'Privacy policy',
    description:
      'What information LabServe collects, how it is used and the choices you have.',
    effective: '2026-01-01',
    blocks: [
      {
        type: 'p',
        text: 'Company: LabServe Consulting Inc.',
      },
      {
        type: 'p',
        text: 'Address: 150 New Scotland Ave, Albany, NY 12108',
      },
      {
        type: 'p',
        text: 'Website: https://labserve.consulting',
      },
      {
        type: 'h2',
        text: '1. Overview',
      },
      {
        type: 'p',
        text: 'This Privacy Policy explains how LabServe Consulting Inc. (“LabServe,” “we,” “us,” “our”) collects, uses, and shares information when you visit our website, communicate with us, or engage our services. It also describes your privacy rights and choices.',
      },
      {
        type: 'p',
        text: 'By using our website or providing information to us, you agree to this Privacy Policy.',
      },
      {
        type: 'h2',
        text: '2. Information We Collect',
      },
      {
        type: 'h3',
        text: 'A) Information You Provide',
      },
      {
        type: 'p',
        text: 'We may collect information you voluntarily provide, including:',
      },
      {
        type: 'ul',
        items: [
          'Name, business email address, phone number',
          'Company name, role/title, and business contact details',
          'Billing contact details, purchase order references, and invoicing information',
          'Communications you send to us (emails, forms, scheduling details)',
        ],
      },
      {
        type: 'h3',
        text: 'B) Service Delivery Information (B2B)',
      },
      {
        type: 'p',
        text: 'When you engage LabServe for services, we may collect service-related information necessary to perform and document work, such as:',
      },
      {
        type: 'ul',
        items: [
          'Instrument make/model, serial number, asset ID, and configuration details',
          'Service history, checklists, and service report documentation (FSRs)',
          'Performance and diagnostic information relevant to the service (e.g., error logs, screenshots of software traces, baseline/noise/vacuum readings, leak check results)',
          'Site access logistics required to complete work (e.g., access procedures, points of contact)',
        ],
      },
      {
        type: 'h3',
        text: 'C) Website Usage Data (Automatically Collected)',
      },
      {
        type: 'p',
        text: 'When you visit our website, we may collect usage data such as:',
      },
      {
        type: 'ul',
        items: [
          'IP address, browser type, device identifiers',
          'Pages visited, time on site, referring/exit pages',
          'General location (approximate, derived from IP)',
        ],
      },
      {
        type: 'h2',
        text: '3. Cookies and Analytics',
      },
      {
        type: 'h3',
        text: 'Cookies',
      },
      {
        type: 'p',
        text: 'We may use cookies and similar technologies to operate our website and understand usage. You can control cookies through your browser settings. If you disable cookies, some site features may not function properly.',
      },
      {
        type: 'h3',
        text: 'Google Analytics',
      },
      {
        type: 'p',
        text: 'We use Google Analytics to understand how visitors use our website. Google Analytics may collect information such as pages visited and time spent on the site. You can opt out by using the Google Analytics opt-out browser add-on.',
      },
      {
        type: 'h2',
        text: '4. How We Use Information',
      },
      {
        type: 'p',
        text: 'We use the information we collect for purposes such as:',
      },
      {
        type: 'ul',
        items: [
          'Providing, maintaining, and improving our website and services',
          'Scheduling and delivering field service and consulting engagements',
          'Creating and maintaining service documentation (including service reports)',
          'Billing and payment administration',
          'Responding to inquiries and communicating with you',
          'Internal operations, quality improvement, and business analytics',
          'Security, fraud prevention, and protection of our rights',
        ],
      },
      {
        type: 'h2',
        text: '5. How We Share Information',
      },
      {
        type: 'p',
        text: 'We do not sell personal information.',
      },
      {
        type: 'p',
        text: 'We may share information in limited circumstances, including:',
      },
      {
        type: 'ul',
        items: [
          'Service Providers: Vendors that support our business operations (e.g., website hosting, analytics, email systems), acting under contract and confidentiality obligations',
          'Payment and Invoicing: As needed to process payments, manage invoicing, or reconcile remittance',
          '[Legal](https://labserve.consulting/legal/) and Safety: If required by law, subpoena, court order, or to protect rights, safety, and security',
          'Business Transfers: In connection with a merger, acquisition, or asset sale (information may be transferred as part of the transaction)',
        ],
      },
      {
        type: 'h2',
        text: '6. Email Communications',
      },
      {
        type: 'p',
        text: 'If you receive marketing or informational emails from us, you can opt out at any time by using the unsubscribe link in the email or by contacting us. Even if you opt out of marketing messages, we may still send service-related or transactional communications.',
      },
      {
        type: 'h2',
        text: '7. Data Retention',
      },
      {
        type: 'p',
        text: 'We retain information for as long as necessary to provide services and fulfill legal, accounting, and contractual obligations. Our typical retention periods include:',
      },
      {
        type: 'ul',
        items: [
          'Service reports and service history: 5 years',
          'Invoices and billing records: up to 7 years (or as required by applicable law)',
          'Website analytics data: typically up to 26 months (subject to analytics settings)',
          'Marketing email records: until you unsubscribe (and we may retain minimal suppression records to honor opt-outs)',
        ],
      },
      {
        type: 'h2',
        text: '8. Data Security',
      },
      {
        type: 'p',
        text: 'We use commercially reasonable administrative, technical, and organizational safeguards designed to protect information. However, no method of transmission or storage is 100% secure, and we cannot guarantee absolute security.',
      },
      {
        type: 'h2',
        text: '9. Your Rights and Choices',
      },
      {
        type: 'p',
        text: 'Depending on your location, you may have rights to:',
      },
      {
        type: 'ul',
        items: [
          'Request access to the personal information we hold about you',
          'Request correction or deletion (subject to legal and contractual requirements)',
          'Opt out of marketing communications',
        ],
      },
      {
        type: 'p',
        text: 'To submit a request, [contact us](/contact-us) using the information in Section 12.',
      },
      {
        type: 'h2',
        text: '10. California Privacy Notice (CCPA/CPRA)',
      },
      {
        type: 'p',
        text: 'If you are a California resident, you may have additional rights under the CCPA/CPRA, including the right to request:',
      },
      {
        type: 'ul',
        items: [
          'Categories of personal information collected',
          'Categories of sources and purposes',
          'Categories of third parties disclosed to',
          'Access to specific pieces of information (subject to verification)',
          'Deletion (subject to exceptions)',
        ],
      },
      {
        type: 'p',
        text: 'Sale/Sharing: LabServe does not sell personal information.',
      },
      {
        type: 'p',
        text: 'To exercise your rights, contact us using Section 12. We will verify your request consistent with applicable law.',
      },
      {
        type: 'h2',
        text: '11. Third-Party Links',
      },
      {
        type: 'p',
        text: 'Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of third-party sites.',
      },
      {
        type: 'h2',
        text: '12. Contact Us',
      },
      {
        type: 'p',
        text: 'If you have questions or requests related to this Privacy Policy, contact:',
      },
      {
        type: 'p',
        text: 'LabServe Consulting Inc.',
      },
      {
        type: 'p',
        text: '150 New Scotland Ave, Albany, NY 12108',
      },
      {
        type: 'p',
        text: 'Email: edward@labserve.consulting',
      },
      {
        type: 'h2',
        text: '13. Updates to This Policy',
      },
      {
        type: 'p',
        text: 'We may update this Privacy Policy from time to time. Updates will be posted on this page with a revised effective date.',
      },
    ],
  },
  {
    slug: 'terms',
    title: 'Website terms of use',
    description: 'The terms that cover your use of the LabServe website.',
    effective: '2026-01-01',
    blocks: [
      {
        type: 'h2',
        text: '1. Acceptance of Terms',
      },
      {
        type: 'p',
        text: 'These Website Terms of Use (“Terms”) govern your access to and use of the website located at https://labserve.consulting (the “Website”).',
      },
      {
        type: 'p',
        text: 'By accessing or using this Website, you agree to be bound by these Terms. If you do not agree, you should discontinue use of the Website.',
      },
      {
        type: 'p',
        text: 'These Terms govern Website usage only. Service engagements are governed separately by LabServe’s Master Terms of Service.',
      },
      {
        type: 'h2',
        text: '2. Informational Purpose',
      },
      {
        type: 'p',
        text: 'The content on this Website is provided for general informational purposes only.',
      },
      {
        type: 'p',
        text: 'Information presented does not constitute:',
      },
      {
        type: 'ul',
        items: [
          'Engineering advice',
          'Regulatory advice',
          'Accreditation guidance',
          'Calibration certification',
          'A binding service commitment',
        ],
      },
      {
        type: 'p',
        text: 'Any services performed by LabServe are governed solely by an executed quotation, statement of work (SOW), or service agreement.',
      },
      {
        type: 'h2',
        text: '3. Intellectual Property',
      },
      {
        type: 'p',
        text: 'All Website content, including but not limited to:',
      },
      {
        type: 'ul',
        items: [
          'Text',
          'Logos',
          'Service descriptions',
          'Graphics',
          'Downloads',
          'Layout and design',
        ],
      },
      {
        type: 'p',
        text: 'are the property of LabServe Consulting Inc. or its licensors and are protected by intellectual property laws.',
      },
      {
        type: 'p',
        text: 'You may not reproduce, distribute, modify, or create derivative works without prior written permission.',
      },
      {
        type: 'h2',
        text: '4. No Warranty',
      },
      {
        type: 'p',
        text: 'This Website is provided on an “AS IS” and “AS AVAILABLE” basis.',
      },
      {
        type: 'p',
        text: 'LabServe makes no warranties, express or implied, including:',
      },
      {
        type: 'ul',
        items: [
          'Accuracy',
          'Completeness',
          'Fitness for a particular purpose',
          'Non-infringement',
          'Availability or uptime',
        ],
      },
      {
        type: 'p',
        text: 'We do not guarantee that the Website will be error-free or uninterrupted.',
      },
      {
        type: 'h2',
        text: '5. Limitation of Liability',
      },
      {
        type: 'p',
        text: 'To the fullest extent permitted by law, LabServe Consulting Inc. shall not be liable for:',
      },
      {
        type: 'ul',
        items: [
          'Indirect or consequential damages',
          'Loss of data',
          'Loss of revenue',
          'Business interruption',
          'Reliance on Website content',
        ],
      },
      {
        type: 'p',
        text: 'Total liability relating to Website use shall not exceed one hundred U.S. dollars ($100).',
      },
      {
        type: 'h2',
        text: '6. Third-Party Links',
      },
      {
        type: 'p',
        text: 'This Website may contain links to third-party websites.',
      },
      {
        type: 'p',
        text: 'LabServe is not responsible for the content, security, or privacy practices of third-party sites.',
      },
      {
        type: 'h2',
        text: '7. Prohibited Uses',
      },
      {
        type: 'p',
        text: 'You agree not to:',
      },
      {
        type: 'ul',
        items: [
          'Use the Website for unlawful purposes',
          'Attempt to gain unauthorized access to systems',
          'Interfere with Website functionality',
          'Introduce malicious code',
          'Copy proprietary content without permission',
        ],
      },
      {
        type: 'h2',
        text: '8. Termination',
      },
      {
        type: 'p',
        text: 'We reserve the right to suspend or terminate access to the Website for violations of these Terms.',
      },
      {
        type: 'p',
        text: 'Provisions that should survive termination (including intellectual property and limitation of liability) shall survive.',
      },
      {
        type: 'h2',
        text: '9. Governing Law',
      },
      {
        type: 'p',
        text: 'These Terms are governed by the laws of the State of New York, without regard to conflict of law principles.',
      },
      {
        type: 'h2',
        text: '10. Severability',
      },
      {
        type: 'p',
        text: 'If any provision is found unenforceable, the remaining provisions remain in full force.',
      },
      {
        type: 'h2',
        text: '11. Modifications',
      },
      {
        type: 'p',
        text: 'We may update these Terms periodically. The version posted on this Website governs.',
      },
      {
        type: 'h2',
        text: '12. Contact',
      },
      {
        type: 'p',
        text: 'LabServe Consulting Inc.',
      },
      {
        type: 'p',
        text: '150 New Scotland Ave',
      },
      {
        type: 'p',
        text: 'Albany, NY 12108',
      },
      {
        type: 'p',
        text: 'Email: edward@labserve.consulting',
      },
    ],
  },
];
