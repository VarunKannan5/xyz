import { useCallback, useEffect, useState } from 'react';

export type AppRoute = '/' | '/work' | '/team' | '/about';

function normalizePath(pathname: string): AppRoute {
  if (pathname.startsWith('/work')) return '/work';
  if (pathname.startsWith('/team')) return '/team';
  if (pathname.startsWith('/about')) return '/about';
  return '/';
}

export function useRoute() {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: string) => {
    const [pathPart, hashPart] = to.split('#');
    const targetPath = normalizePath(pathPart || '/');
    const targetUrl = hashPart ? `${targetPath}#${hashPart}` : targetPath;

    if (
      window.location.pathname !== targetPath ||
      (hashPart && window.location.hash !== `#${hashPart}`)
    ) {
      window.history.pushState({}, '', targetUrl);
    }

    setRoute(targetPath);

    if (hashPart) {
      window.requestAnimationFrame(() => {
        window.setTimeout(() => {
          const el = document.getElementById(hashPart);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 40);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return { route, navigate };
}
