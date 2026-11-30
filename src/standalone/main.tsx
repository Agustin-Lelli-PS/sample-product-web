import { createRoot } from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import { Button, ThemeProvider } from '@ui5/webcomponents-react';
import '@ui5/webcomponents/dist/Assets.js';
import i18next from 'i18next';
import { useState } from 'react';
import { ProductUi } from '../ui/ProductUi';
import { HostContext, type ProductHost } from '../ui/host';
import { namespace, resources } from '../ui/messages';

const i18n = i18next.createInstance();

function StandaloneProduct() {
  const navigate = useNavigate();
  const [language, setLanguage] = useState<'en' | 'de'>('en');
  const [message, setMessage] = useState<{ text: string } | { error: true }>();
  const t = i18n.getFixedT(language, namespace);
  const nextLanguage = language === 'en' ? 'de' : 'en';
  const nextLanguageLabel = nextLanguage === 'de' ? 'Deutsch' : 'English';
  const host: ProductHost = {
    session: { tenantId: 'local-demo', roles: ['admin'], scopes: [] },
    api: {
      async get(path): Promise<never> {
        throw new Error(`No standalone demo response configured for ${path}`);
      },
    },
    navigation: {
      productId: 'sample-product',
      basePath: '',
      navigate: (to, options) => navigate(to, options),
    },
    language: { current: language, i18n },
    notifications: { toast: (text) => setMessage({ text }) },
    reporter: { report: () => setMessage({ error: true }) },
  };

  return (
    <HostContext.Provider value={host}>
      <main>
        <p>{t('demo')}</p>
        <Button
          accessibleName={`${t('language')}: ${nextLanguageLabel}`}
          onClick={() => {
            void i18n.changeLanguage(nextLanguage);
            document.documentElement.lang = nextLanguage;
            setLanguage(nextLanguage);
          }}
        >
          {nextLanguageLabel}
        </Button>
        <p role="status">{message && ('error' in message ? t('error') : message.text)}</p>
        <ProductUi />
      </main>
    </HostContext.Provider>
  );
}

async function start() {
  await i18n.init({ lng: 'en', fallbackLng: 'en', resources });
  document.documentElement.lang = 'en';
  createRoot(document.getElementById('root')!).render(
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route index element={<Navigate to="/overview" replace />} />
          <Route path="*" element={<StandaloneProduct />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>,
  );
}

void start();
