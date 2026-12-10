/**
 * Site-wide content & configuration (company info, hero copy, trust data,
 * RFQ options). Keep all copy here or in src/i18n so it can be translated.
 */

export const site = {
  name: 'NordaTech Food Machinery',
  shortName: 'NordaTech',
  legalName: 'NordaTech Food Machinery Co., Ltd.',
  description:
    'Hygienic SUS304 food processing machines and turnkey lines for fruit & vegetable, meat, snack and frozen food plants. CE & ISO 9001 certified, exported to 60+ countries.',
  email: 'sales@example-foodmachinery.com',
  phone: '+86 138 0000 0000',
  whatsapp: '8613800000000',
  address: 'No. 88 Industrial Park Road, Zhucheng, Shandong, China',
  /** set to a form-handling endpoint (e.g. Formspree, your CRM webhook). Empty = demo mode */
  rfqEndpoint: '',
  /** catalog PDF — until the real file is uploaded, route catalog requests to the RFQ form */
  catalogUrl: '/contact?request=catalog#rfq',
  social: {
    linkedin: 'https://www.linkedin.com/',
    youtube: 'https://www.youtube.com/',
  },
};

export const nav = [
  { key: 'nav.products', href: '/products' },
  { key: 'nav.solutions', href: '/#solutions' },
  { key: 'nav.cases', href: '/#cases' },
  { key: 'nav.faq', href: '/#faq' },
  { key: 'nav.contact', href: '/contact' },
] as const;

export const hero = {
  eyebrow: 'Hygienic food processing equipment · Since 2008',
  title: 'SUS304 food processing machines & turnkey lines',
  subtitle:
    'Washing, cutting, marinating, forming and frying equipment for fruit & vegetable, meat and frozen food plants — 100 to 2,000 kg/h, built to CE and HACCP hygiene standards.',
  image: {
    src: '/images/products/fruit-vegetable-line.svg',
    alt: 'Stainless steel fruit and vegetable washing and cutting line',
    width: 1200,
    height: 900,
  },
  badges: ['SUS304 Food Grade', 'CE Certified', 'ISO 9001'],
};

export const trustStats = [
  { value: '16+', label: 'Years manufacturing' },
  { value: '60+', label: 'Export countries' },
  { value: '2,300+', label: 'Machines installed' },
  { value: '48 h', label: 'Spare-parts dispatch' },
];

export const certifications = ['CE', 'ISO 9001:2015', 'SGS Audited', 'FDA-compliant materials'];

export const advantages = [
  { icon: 'shield', title: 'Food-grade hygiene', text: 'SUS304/316 contact parts, open frames and full drainage designed for HACCP audits.' },
  { icon: 'wrench', title: 'Built to your spec', text: 'Voltage, capacity, tooling and layout engineered around your raw material and plant.' },
  { icon: 'gauge', title: 'Tested before shipment', text: 'Every machine runs a trial with real product; video sent for approval before delivery.' },
  { icon: 'cpu', title: 'Global service', text: 'Remote diagnostics, on-site commissioning and 48-hour spare-parts dispatch worldwide.' },
] as const;

/* --------------------------- RFQ form options --------------------------- */
export const rfqOptions = {
  capacity: [
    'Below 100 kg/h',
    '100–300 kg/h',
    '300–500 kg/h',
    '500–1,000 kg/h',
    '1,000–2,000 kg/h',
    'Above 2,000 kg/h',
    'Not sure — need advice',
  ],
  rawMaterial: [
    'Leafy vegetables',
    'Root vegetables / potato',
    'Fruit',
    'Poultry',
    'Beef / pork',
    'Seafood',
    'Snacks / nuts',
    'Dough / dumplings',
    'Other',
  ],
  voltage: [
    '220V / 50Hz, 1-Phase',
    '220V / 60Hz, 3-Phase',
    '380V / 50Hz, 3-Phase',
    '400V / 50Hz, 3-Phase',
    '415V / 50Hz, 3-Phase',
    '440V / 60Hz, 3-Phase',
    '480V / 60Hz, 3-Phase',
    'Not sure',
  ],
};
