import { useEffect, useMemo, useSyncExternalStore } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  useApiClient,
  useErrorReporter,
  useProductRoute,
  useShellNotifications,
  useTenantContext,
} from '@biz2/cloudservices-ui-sdk';
import { HostContext, type ProductHost } from '../ui/host';
import { ProductUi } from '../ui/ProductUi';
import { namespace, resources } from '../ui/messages';

/** Plugin adapter: maps the UI SDK to ProductHost and renders the product UI. No product logic. */
export function PluginRoot() {
  const tenant = useTenantContext();
  const api = useApiClient();
  const route = useProductRoute();
  const notifications = useShellNotifications();
  const reporter = useErrorReporter();
  const navigate = useNavigate();
  const { i18n } = useTranslation();
  const current = i18n.language === 'de' ? 'de' : 'en';
  const translationsReady = useSyncExternalStore(
    (notify) => {
      i18n.store.on('added', notify);
      return () => i18n.store.off('added', notify);
    },
    () => i18n.hasResourceBundle('en', namespace) && i18n.hasResourceBundle('de', namespace),
  );

  useEffect(() => {
    for (const language of ['en', 'de'] as const) {
      if (!i18n.hasResourceBundle(language, namespace)) {
        i18n.addResourceBundle(language, namespace, resources[language][namespace]);
      }
    }
  }, [i18n]);

  const host = useMemo<ProductHost>(
    () => ({
      session: { tenantId: tenant.tenantId, roles: tenant.roles, scopes: tenant.scopes },
      api,
      navigation: {
        productId: route.productId,
        basePath: route.basePath,
        navigate: (to, options) => navigate(to, options?.replace ? { replace: true } : undefined),
      },
      language: { current, i18n },
      notifications,
      reporter,
    }),
    [tenant, api, route, notifications, reporter, navigate, i18n, current],
  );

  return (
    <HostContext.Provider value={host}>
      {translationsReady && <ProductUi />}
    </HostContext.Provider>
  );
}
