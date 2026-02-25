export const APP_NAME = 'CV.de'
export const APP_DOMAIN = 'cv.de'
export const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10MB
export const ACCEPTED_FILE_TYPES = ['application/pdf']
export const SIMULATED_DELAY_MS = 300

export const PLAN_TIERS = {
  free: { name: 'Kostenlos', price: 0 },
  professional: { name: 'Professional', price: 9.99 },
  agency: { name: 'Agentur', price: 29.99 },
} as const

export const DACH_CITIES = [
  'München', 'Berlin', 'Hamburg', 'Frankfurt am Main',
  'Stuttgart', 'Düsseldorf', 'Köln', 'Wien', 'Zürich',
  'Leipzig', 'Dresden', 'Hannover', 'Nürnberg', 'Essen',
] as const

export const GERMAN_COMPANIES = [
  'SAP SE', 'Siemens AG', 'Deutsche Telekom', 'BMW Group',
  'Bosch', 'Allianz', 'BASF', 'Bayer AG', 'Infineon',
  'Continental AG', 'Merck KGaA', 'Henkel', 'Deutsche Bank',
  'Volkswagen AG', 'Daimler AG', 'Zalando SE',
] as const
