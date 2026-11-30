export const en = {
  title: 'Sample product',
  overview: 'Overview',
  setup: 'Setup',
  configuration: 'Configuration',
  pricing: 'Pricing',
  document: 'Document',
  notFound: 'Not found',
  tenant: 'Tenant',
  openDocument: 'Open document 42',
  goToPricing: 'Go to pricing',
  demo: 'Standalone demo · Local session',
  language: 'Language',
  error: 'The demo could not complete this action.',
};

export const de: Record<keyof typeof en, string> = {
  title: 'Beispielprodukt',
  overview: 'Übersicht',
  setup: 'Einrichtung',
  configuration: 'Konfiguration',
  pricing: 'Preise',
  document: 'Dokument',
  notFound: 'Nicht gefunden',
  tenant: 'Mandant',
  openDocument: 'Dokument 42 öffnen',
  goToPricing: 'Zu den Preisen',
  demo: 'Eigenständige Demo · Lokale Sitzung',
  language: 'Sprache',
  error: 'Die Demo konnte diese Aktion nicht abschließen.',
};

export const namespace = 'sample-product';
export const resources = { en: { [namespace]: en }, de: { [namespace]: de } };
