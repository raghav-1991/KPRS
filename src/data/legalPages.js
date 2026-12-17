// Privacy Policy and Terms & Conditions (/privacy-policy, /terms-and-conditions).
// Written for this website as it is built: the enquiry and careers forms open the visitor's own email
// app (nothing is stored by the site), there are no analytics or advertising cookies, fonts come from
// Google Fonts and the site is hosted on Vercel. Update the text if any of that changes.
//
// Section body: a string is a paragraph, an array of strings is a bullet list.

import { company } from '@/data/kprs';

const sales = company.contacts.find((c) => c.label === 'Sales') || company.contacts[0];
const UPDATED = '17 December 2026';

export const privacyPolicy = {
  slug: 'privacy-policy',
  title: 'Privacy Policy',
  highlight: ['Policy'],
  updated: UPDATED,
  lead: `How ${company.name} (“KPRS”, “we”, “us”) collects, uses and protects the information you share when you visit this website or contact us about transformers, services or careers.`,
  glance: [
    { icon: 'bi-shield-lock', title: 'Never sold', text: 'We do not sell, rent or trade your personal information.' },
    { icon: 'bi-cookie', title: 'No tracking cookies', text: 'No advertising or analytics cookies are used on this website.' },
    { icon: 'bi-person-check', title: 'You stay in control', text: 'Ask us at any time to see, correct or delete your details.' },
  ],
  sections: [
    {
      id: 'who-we-are',
      title: 'Who we are',
      body: [
        `This website is operated by ${company.name}, a transformer manufacturer registered in India with its works at ${company.address}`,
        'This policy applies to this website and to the enquiries, quotations, service requests and job applications that reach us through it. It is published in line with the Information Technology Act, 2000, the rules made under it, and the Digital Personal Data Protection Act, 2023.',
      ],
    },
    {
      id: 'information-we-collect',
      title: 'Information we collect',
      body: [
        'Information you give us. When you use the enquiry or careers form, email, call or message us on WhatsApp, we receive what you choose to share, typically:',
        [
          'your name, email address and phone number;',
          'your company or organisation and its location;',
          'details of your requirement, such as transformer rating, voltage class, quantity, site or service need;',
          'for job applications, your area of interest, experience and the CV you attach.',
        ],
        'The forms on this website do not store anything themselves: they prepare an email in your own email app, addressed to our sales, service or HR team, and nothing is sent until you press send there.',
        'Information collected automatically. Like most websites, our hosting provider records basic technical data each time a page is requested: your IP address, browser and device type, the page visited and the date and time. We use it only to keep the website secure and working.',
      ],
    },
    {
      id: 'how-we-use',
      title: 'How we use your information',
      body: [
        'We use the information we receive to:',
        [
          'reply to your enquiry and prepare quotations, technical offers and drawings;',
          'process orders, dispatch, installation, testing and commissioning;',
          'schedule maintenance, repairs and Annual Maintenance Contract (AMC) visits;',
          'consider your application for a role at KPRS;',
          'meet our legal, tax and regulatory obligations;',
          'protect this website and our business against misuse or fraud.',
        ],
        'We do not use your details for unrelated marketing, and we never sell them.',
      ],
    },
    {
      id: 'cookies',
      title: 'Cookies and third-party services',
      body: [
        'This website does not use advertising, tracking or analytics cookies. Some pages rely on trusted third-party services that receive your IP address when they load:',
        [
          'Google Fonts, which supplies the typefaces used on the site;',
          'Vercel, which hosts the website and serves its pages;',
          'Facebook, X (Twitter), LinkedIn, Instagram and WhatsApp, only when you choose to follow one of our social links or open a chat.',
        ],
        'These providers handle data under their own privacy policies, which we encourage you to read.',
      ],
    },
    {
      id: 'sharing',
      title: 'When we share information',
      body: [
        'We share personal information only when it is needed to serve you or required by law, for example with:',
        [
          'logistics and transport partners who deliver and unload your transformer;',
          'testing laboratories and inspection agencies when a test or inspection is part of your order;',
          'electricity utilities and government bodies where approvals or registrations require it;',
          'courts, regulators or law enforcement when the law obliges us to.',
        ],
        'Anyone we share data with is expected to keep it confidential and use it only for that purpose.',
      ],
    },
    {
      id: 'retention-security',
      title: 'Storage, retention and security',
      body: [
        'Enquiries and customer records are kept for as long as needed to serve you, support the equipment we supplied and meet accounting and legal requirements. Job applications are kept for up to 12 months unless you ask us to delete them sooner.',
        'We take reasonable technical and organisational measures to protect your information against loss, misuse and unauthorised access. This website is served over an encrypted (HTTPS) connection. No method of transmission over the internet is completely secure, so we cannot guarantee absolute security.',
      ],
    },
    {
      id: 'your-rights',
      title: 'Your rights',
      body: [
        'Subject to applicable law, you can:',
        [
          'ask for a summary of the personal information we hold about you;',
          'ask us to correct, complete or update it;',
          'ask us to erase it once it is no longer needed;',
          'withdraw consent you have given, without affecting earlier lawful use;',
          'raise a grievance with us, and if it is not resolved, with the Data Protection Board of India.',
        ],
        `To make a request, email ${sales.email}. We will reply within 30 days.`,
      ],
    },
    {
      id: 'children',
      title: 'Children',
      body: ['This website is meant for businesses, utilities and job seekers. We do not knowingly collect personal information from anyone under 18.'],
    },
    {
      id: 'changes',
      title: 'Changes to this policy',
      body: ['We may update this policy from time to time. The latest version will always be on this page, with the date it was last updated shown at the top.'],
    },
    {
      id: 'contact',
      title: 'Contact and grievances',
      body: ['For any question or complaint about this policy or how we handle your information, please contact our Grievance Officer:'],
      contact: true,
    },
  ],
};

export const termsPage = {
  slug: 'terms-and-conditions',
  title: 'Terms & Conditions',
  highlight: ['Conditions'],
  updated: UPDATED,
  lead: `The terms that apply when you use this website of ${company.name} (“KPRS”, “we”, “us”). By using the website you accept them, so please read them carefully.`,
  glance: [
    { icon: 'bi-info-circle', title: 'For information', text: 'Product details here are indicative; your quotation confirms the specification.' },
    { icon: 'bi-file-earmark-text', title: 'Orders in writing', text: 'Orders are governed by the signed quotation or purchase order, not this website.' },
    { icon: 'bi-bank', title: 'Indian law', text: 'These terms follow the laws of India, with courts in Bengaluru.' },
  ],
  sections: [
    {
      id: 'about-these-terms',
      title: 'About these terms',
      body: [
        `This website is owned and operated by ${company.name}, ${company.address} These terms apply to every visitor. If you do not agree with them, please do not use the website.`,
        'We may revise these terms at any time by updating this page. Continuing to use the website after a change means you accept the revised terms.',
      ],
    },
    {
      id: 'use-of-website',
      title: 'Use of the website',
      body: [
        'You may browse the website, and share or print pages, for your own information and business use. You agree not to:',
        [
          'use the website for anything unlawful, fraudulent or harmful;',
          'try to gain unauthorised access to the website, its servers or any connected system;',
          'introduce viruses or other harmful code, or disrupt how the website works;',
          'copy, scrape or republish its content in bulk without our written permission;',
          'send false, misleading or abusive information through our forms or contact details.',
        ],
      ],
    },
    {
      id: 'product-information',
      title: 'Product and technical information',
      body: [
        'Ratings, specifications, standards, photographs and other details of our power, furnace duty, dry type and distribution transformers and our services are provided for general information. They describe typical designs and may change without notice as we improve our products.',
        'The final specification, ratings, losses, guaranteed technical particulars and test requirements of any transformer are those agreed in writing in the quotation, technical offer or approved drawings for your order. Photographs may show optional equipment.',
        'References to standards and certifications (such as IS 1180, IS 2026, BIS, BEE and ISO 9001) reflect the approvals held at the time of publishing. Copies of certificates are shared for verification only.',
      ],
    },
    {
      id: 'enquiries-orders',
      title: 'Enquiries, quotations and orders',
      body: [
        'Sending an enquiry through the website, by email, phone or WhatsApp does not create a contract. A contract is formed only when we issue a written quotation and it is accepted by a purchase order or work order that we acknowledge.',
        'Prices, delivery schedules, payment terms, warranty, inspection, transport, installation and maintenance (including AMC) terms are those stated in the quotation and the order. If they conflict with anything on this website, the quotation and order prevail.',
      ],
    },
    {
      id: 'intellectual-property',
      title: 'Intellectual property',
      body: [
        'The KPRS name and logo, and the text, photographs, graphics, 3D models, drawings and layout of this website, belong to KPRS or are used with permission. They are protected by Indian and international intellectual property laws.',
        'You may not reproduce, modify, distribute or use them for commercial purposes without our prior written consent. Names and logos of customers, utilities and certifying bodies belong to their respective owners.',
      ],
    },
    {
      id: 'third-party-links',
      title: 'Third-party links',
      body: [
        'The website links to services we do not control, including Facebook, X (Twitter), LinkedIn, Instagram, WhatsApp and Google. We are not responsible for their content, availability or privacy practices, and a link does not mean we endorse them.',
      ],
    },
    {
      id: 'disclaimer',
      title: 'Disclaimer',
      body: [
        'We work to keep the website accurate and available, but it is provided “as is” and “as available”. We do not promise that it will be uninterrupted, error-free or free from harmful components, or that all information on it is complete and current.',
        'Information on the website is not engineering advice for a particular installation. Selection, installation and operation of transformers should follow the agreed specification, applicable standards and the advice of qualified engineers.',
      ],
    },
    {
      id: 'liability',
      title: 'Limitation of liability',
      body: [
        'To the extent permitted by law, KPRS is not liable for any indirect, incidental or consequential loss, including loss of profit, production, data or business, arising from the use of, or inability to use, this website or reliance on its content.',
        'Our responsibility for transformers and services we supply is set out only in the quotation, order and warranty terms for that supply.',
      ],
    },
    {
      id: 'indemnity',
      title: 'Indemnity',
      body: ['You agree to indemnify KPRS against claims, losses and costs arising from your breach of these terms or your misuse of the website.'],
    },
    {
      id: 'governing-law',
      title: 'Governing law and jurisdiction',
      body: ['These terms are governed by the laws of India. Any dispute arising from them or from the use of this website is subject to the exclusive jurisdiction of the courts at Bengaluru, Karnataka.'],
    },
    {
      id: 'contact',
      title: 'Contact us',
      body: ['If you have any question about these terms, please contact us:'],
      contact: true,
    },
  ],
};

export const legalPages = { privacy: privacyPolicy, terms: termsPage };
