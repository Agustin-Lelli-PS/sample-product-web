import { createContext, useContext } from 'react';
import type { i18n } from 'i18next';

// ProductHost (Spec v0.5 §4.5.1). The product UI depends on this interface only and never
// imports the UI SDK. ApiClient is declared here with the SDK's shape, as the template does.
export interface ApiClient {
  get<T>(path: `/${string}`, options?: { signal?: AbortSignal }): Promise<T>;
}

export interface ProductHost {
  readonly session: { tenantId: string; roles: readonly string[]; scopes: readonly string[] };
  readonly api: ApiClient;
  readonly navigation: {
    productId: string;
    basePath: string;
    navigate(to: string, options?: { replace?: boolean }): void;
  };
  readonly language: { current: 'de' | 'en'; i18n: i18n };
  readonly notifications: { toast(text: string): void };
  readonly reporter: { report(error: Error, info?: { componentStack?: string }): void };
}

export const HostContext = createContext<ProductHost | null>(null);

export function useHost(): ProductHost {
  const host = useContext(HostContext);
  if (!host) throw new Error('useHost used outside an entry');
  return host;
}

export const productQueryKey = (productId: string, ...parts: unknown[]) => ['product', productId, ...parts];
