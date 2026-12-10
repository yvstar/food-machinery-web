/**
 * UI string dictionary. Add a locale by copying `en` and translating.
 * Components read strings via t(key) — never hard-code UI copy in JSX.
 * Keep translations short-friendly: buttons/labels must tolerate +40% length
 * (ES/FR/RU/DE) without breaking layout.
 */

export const languages = {
  en: { label: 'English', dir: 'ltr', available: true },
  es: { label: 'Español', dir: 'ltr', available: false },
  fr: { label: 'Français', dir: 'ltr', available: false },
  ru: { label: 'Русский', dir: 'ltr', available: false },
  ar: { label: 'العربية', dir: 'rtl', available: false },
} as const;

export type Locale = keyof typeof languages;
export const defaultLocale: Locale = 'en';

const en = {
  'nav.products': 'Products',
  'nav.solutions': 'Solutions',
  'nav.cases': 'Cases',
  'nav.faq': 'FAQ',
  'nav.contact': 'Contact',
  'nav.language': 'Language',
  'nav.comingSoon': 'Soon',
  'nav.menu': 'Open menu',
  'nav.close': 'Close menu',

  'cta.quote': 'Get a Quote',
  'cta.quoteLayout': 'Get Free Quote & Layout',
  'cta.inquire': 'Inquire Now',
  'cta.viewSpecs': 'View Specs',
  'cta.catalog': 'Download Catalog',
  'cta.watchVideo': 'Watch Working Video',
  'cta.allProducts': 'View all machines',
  'cta.whatsapp': 'WhatsApp',

  'spec.capacity': 'Capacity',
  'spec.power': 'Power',
  'spec.voltage': 'Voltage',
  'spec.material': 'Material',
  'spec.dimensions': 'Dimensions (L×W×H)',
  'spec.weight': 'Net weight',
  'spec.model': 'Model',

  'home.categoriesTitle': 'Equipment by processing category',
  'home.categoriesLead': 'From single machines to complete lines — engineered around your raw material, capacity and hygiene standard.',
  'home.featuredTitle': 'Featured machines',
  'home.featuredLead': 'Our most requested equipment, each available in multiple capacities and voltages.',
  'home.whyTitle': 'Why food processors choose us',
  'home.casesTitle': 'Proven in plants worldwide',
  'home.casesLead': 'Selected installations from our customers in 60+ countries.',
  'home.faqTitle': 'Frequently asked questions',
  'home.rfqTitle': 'Tell us about your project',
  'home.rfqLead': 'Share your raw material, capacity and voltage. Our engineers reply within 12 hours with a quotation and free layout suggestion.',

  'products.title': 'Food Processing Machines',
  'products.lead': 'Browse hygienic SUS304 equipment by processing category. Every model can be customised for voltage, capacity and tooling.',
  'products.filterAll': 'All machines',
  'products.results': 'machines',
  'products.empty': 'No machines in this category yet.',

  'pdp.applications': 'Applications',
  'pdp.highlights': 'Key advantages',
  'pdp.compliance': 'Hygiene & compliance',
  'pdp.specsTitle': 'Technical specifications',
  'pdp.specsLead': 'Compare models in this series. All values can be customised — imperial equivalents shown in brackets.',
  'pdp.scrollHint': 'Swipe to compare models',
  'pdp.detailsTitle': 'Engineering details',
  'pdp.faqTitle': 'Questions about this machine',
  'pdp.relatedTitle': 'Related machines',
  'pdp.rfqTitle': 'Request a quotation for this machine',
  'pdp.models': 'models',
  'pdp.from': 'Series',

  'video.label': 'Trial-run video',
  'video.play': 'Play working video',
  'video.pendingTitle': 'Working video coming soon',
  'video.pendingText': 'We are editing the latest factory trial-run footage for this machine. Request it now and we will send the full video with your raw material via WhatsApp or email.',
  'video.request': 'Request the video',
  'video.close': 'Close video',

  'rfq.name': 'Full name',
  'rfq.email': 'Business email',
  'rfq.whatsapp': 'WhatsApp / Phone',
  'rfq.company': 'Company',
  'rfq.country': 'Country',
  'rfq.product': 'Machine of interest',
  'rfq.productAny': 'Not sure — recommend a solution',
  'rfq.capacity': 'Target capacity',
  'rfq.rawMaterial': 'Raw material',
  'rfq.voltage': 'Local voltage & frequency',
  'rfq.message': 'Project details',
  'rfq.messagePlaceholder': 'Final product, cutting size, workshop dimensions, packing requirement…',
  'rfq.select': 'Please select',
  'rfq.submit': 'Send Inquiry',
  'rfq.sending': 'Sending…',
  'rfq.required': 'Required',
  'rfq.privacy': 'We reply within 12 hours. Your information is kept confidential and never shared.',
  'rfq.successTitle': 'Thank you — inquiry received',
  'rfq.successText': 'An engineer will contact you within 12 hours with a quotation and layout suggestion.',
  'rfq.error': 'Please complete the required fields.',
  'rfq.catalogPrefill': 'Please send me your latest product catalog (PDF).',

  'footer.tagline': 'Hygienic food processing machines and turnkey lines, engineered for global food producers.',
  'footer.products': 'Products',
  'footer.company': 'Company',
  'footer.contact': 'Contact',
  'footer.rights': 'All rights reserved.',

  'common.breadcrumbHome': 'Home',
  'common.learnMore': 'Learn more',
} as const;

export type UiKey = keyof typeof en;

const ui: Record<Locale, Partial<Record<UiKey, string>>> = {
  en,
  es: {},
  fr: {},
  ru: {},
  ar: {},
};

export function useTranslations(locale: Locale = defaultLocale) {
  return function t(key: UiKey): string {
    return ui[locale][key] ?? en[key];
  };
}
