import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

interface RouteState {
  path: string;
  query: URLSearchParams;
}

interface RouterContextValue {
  path: string;
  query: URLSearchParams;
  navigate: (to: string) => void;
}

function parseHashLocation(): RouteState {
  const rawHash = window.location.hash.replace(/^#/, '');
  const normalized = rawHash.startsWith('/') ? rawHash : rawHash ? `/${rawHash}` : '/';
  const [pathname, searchString = ''] = normalized.split('?');
  return {
    path: pathname || '/',
    query: new URLSearchParams(searchString),
  };
}

const RouterContext = createContext<RouterContextValue>({
  path: '/',
  query: new URLSearchParams(),
  navigate: () => {},
});

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [route, setRoute] = useState<RouteState>(() => parseHashLocation());

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHashLocation());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback((to: string) => {
    const cleanTarget = to.startsWith('/') ? to : `/${to}`;
    const targetHash = `#${cleanTarget}`;
    if (window.location.hash === targetHash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.location.hash = targetHash;
  }, []);

  return (
    <RouterContext.Provider value={{ path: route.path, query: route.query, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}
