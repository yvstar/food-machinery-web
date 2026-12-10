import type { Faq } from './types';

export const faqs: Faq[] = [
  {
    id: 'customization',
    scope: 'global',
    question: 'Can you customise machines for our voltage, capacity and raw material?',
    answer:
      'Yes. Every machine is built to order. We adapt voltage and frequency (220V / 380V / 400V / 415V / 440V / 480V, 50 or 60Hz), capacity, belt width and cutting or forming tools to your raw material and target product.',
  },
  {
    id: 'layout',
    scope: 'global',
    question: 'Do you provide a factory layout for a complete production line?',
    answer:
      'Our engineers provide a free 2D layout drawing based on your workshop size, target capacity and process flow, usually within 3 working days after we receive your requirements.',
  },
  {
    id: 'lead-time',
    scope: 'global',
    question: 'What is the typical lead time?',
    answer:
      'Standard machines ship in 15–25 working days. Complete production lines typically take 35–60 working days depending on configuration.',
  },
  {
    id: 'installation',
    scope: 'product',
    question: 'Do you offer installation and training overseas?',
    answer:
      'Yes. We provide remote video guidance for single machines and on-site installation, commissioning and operator training for production lines. Engineers have served customers in 60+ countries.',
  },
  {
    id: 'warranty',
    scope: 'global',
    question: 'What warranty and after-sales support do you provide?',
    answer:
      '12 months warranty on the whole machine and lifetime technical support. Wear parts are shipped with every machine, and spare parts are dispatched within 48 hours.',
  },
  {
    id: 'spare-parts',
    scope: 'product',
    question: 'Which spare parts should we keep in stock?',
    answer:
      'We supply a recommended spare-parts list with each quotation — typically belts, seals, blades or moulds and bearings. Electrical components use international brands (Schneider, Siemens, Delta) available locally.',
  },
  {
    id: 'line-layout',
    scope: 'product',
    question: 'Can the line be extended later with peeling or packing machines?',
    answer:
      'Yes. The line is modular — peelers, sorting tables, weighing and MAP packing machines can be added later with matching conveyor height and controls.',
  },
  {
    id: 'water-recycling',
    scope: 'product',
    question: 'Does the washing machine recycle water?',
    answer:
      'An optional filtration and circulation system recycles washing water, reducing fresh water consumption by up to 60%.',
  },
  {
    id: 'tumbling-time',
    scope: 'product',
    question: 'How long does one tumbling cycle take?',
    answer:
      'Typical cycles are 40–90 minutes for poultry and 2–4 hours for whole-muscle ham, depending on recipe. Programs are fully adjustable on the PLC.',
  },
  {
    id: 'mould-sizes',
    scope: 'product',
    question: 'Can we produce different sizes and shapes on one machine?',
    answer:
      'Yes. Interchangeable moulds allow different diameters or product shapes. Extra moulds can be ordered at any time using your product samples or drawings.',
  },
  {
    id: 'blade-life',
    scope: 'product',
    question: 'How long do the blades last?',
    answer:
      'Blades last 300+ operating hours before resharpening, depending on raw material. Two spare blade sets are included.',
  },
  {
    id: 'heating-options',
    scope: 'product',
    question: 'Which heating methods are available for the fryer?',
    answer:
      'Electric heating, natural gas / LPG burners and thermal oil heating are available. We recommend the most economical option based on your local energy cost.',
  },
  {
    id: 'payment',
    scope: 'global',
    question: 'What payment terms do you accept?',
    answer: 'T/T (30% deposit, 70% before shipment) and L/C at sight are accepted. Trade Assurance is available for single machines.',
  },
  {
    id: 'sausage-casings',
    scope: 'product',
    question: 'Which sausage casings are compatible with the vacuum stuffer?',
    answer:
      'Natural hog/sheep casings, collagen casings, cellulose and fibrous casings from 13 to 50 mm diameter are supported using interchangeable stainless stuffing horns.',
  },
  {
    id: 'baozi-pleats',
    scope: 'product',
    question: 'Does the baozi machine support 9-pleat or 12-pleat steamed buns?',
    answer:
      'Yes. Standard forming heads produce 9-pleat or 12-pleat buns, and non-pleated round bun shutters are also available for custard or char siu buns.',
  },
  {
    id: 'frozen-meat-temp',
    scope: 'product',
    question: 'What meat temperature is recommended for clean dicing and grinding?',
    answer:
      'For meat dicers, fresh meat at 0 to +4 °C or tempered meat at −4 to −2 °C gives the cleanest cube edges without smearing. Industrial grinders handle chilled or tempered blocks down to −5 °C.',
  },
];

export function getFaqs(ids: string[]): Faq[] {
  return ids.map((id) => faqs.find((f) => f.id === id)).filter((f): f is Faq => Boolean(f));
}

export const globalFaqs = faqs.filter((f) => f.scope === 'global');
