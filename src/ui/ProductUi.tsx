import { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Link, Route, Routes } from 'react-router-dom';
import { Button, Title } from '@ui5/webcomponents-react';
import { useHost } from './host';
import { en, namespace } from './messages';

// The product UI: relative routes inside the router its entry provides; no router, no UI SDK,
// no window.location (Spec v0.5 §2.3.1, §3.4).
function Page({ name }: { name: keyof typeof en }) {
  const host = useHost();
  const t = host.language.i18n.getFixedT(host.language.current, namespace);
  return (
    <section>
      <Title level="H1" size="H3">
        {t('title')} · {t(name)}
      </Title>
      <p>
        {t('tenant')} {host.session.tenantId}
      </p>
      {/* Relative to the current page route, so '../' reaches a sibling route of the product router. */}
      <Link to="../documents/42">{t('openDocument')}</Link>{' '}
      <Button onClick={() => host.navigation.navigate(`${host.navigation.basePath}/pricing`)}>{t('goToPricing')}</Button>
    </section>
  );
}

export function ProductUi() {
  // One QueryClient per remote (§4.5.1 rule 4); never the shell's.
  const [client] = useState(() => new QueryClient({ defaultOptions: { queries: { refetchIntervalInBackground: false } } }));
  return (
    <QueryClientProvider client={client}>
      <Routes>
        <Route path="overview" element={<Page name="overview" />} />
        <Route path="setup" element={<Page name="setup" />} />
        <Route path="configuration" element={<Page name="configuration" />} />
        <Route path="pricing" element={<Page name="pricing" />} />
        <Route path="documents/:id" element={<Page name="document" />} />
        <Route path="*" element={<Page name="notFound" />} />
      </Routes>
    </QueryClientProvider>
  );
}
