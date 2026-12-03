import { lazy, Suspense, useEffect, useState } from 'react';
import { Home } from './pages/Home';

// A documentação do Design System fica em /#/design-system e só é carregada quando aberta.
const DesignSystem = lazy(() => import('./pages/DesignSystem').then((m) => ({ default: m.DesignSystem })));

const isDesignSystem = () => location.hash.startsWith('#/design-system');

export default function App() {
  const [ds, setDs] = useState(isDesignSystem);

  useEffect(() => {
    const onHash = () => {
      const next = isDesignSystem();
      setDs((prev) => {
        if (prev !== next) window.scrollTo(0, 0);
        return next;
      });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    document.title = ds ? 'Design System · SUNA' : 'SUNA Software e Desenvolvimento';
    if (!ds && location.hash === '#/') history.replaceState(null, '', location.pathname);
  }, [ds]);

  return ds ? (
    <Suspense fallback={null}>
      <DesignSystem />
    </Suspense>
  ) : (
    <Home />
  );
}
