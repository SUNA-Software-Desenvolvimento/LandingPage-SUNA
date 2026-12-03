import { useEffect, useState } from 'react';

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// Um único IntersectionObserver para todas as entradas na rolagem (elementos com [data-reveal]).
// Só é ativado se o JavaScript rodar: sem JS, todo o conteúdo já aparece.
let observer: IntersectionObserver | null = null;

function getObserver() {
  if (observer) return observer;
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-revealed');
        observer?.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  );
  return observer;
}

export function observeReveal(el: Element | null) {
  if (!el) return () => undefined;
  if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
    el.classList.add('is-revealed');
    return () => undefined;
  }
  // Já visível na carga: mostra sem esperar a rolagem.
  const box = el.getBoundingClientRect();
  if (box.top < window.innerHeight * 0.9 && box.bottom > 0) {
    requestAnimationFrame(() => el.classList.add('is-revealed'));
    return () => undefined;
  }
  const io = getObserver();
  io.observe(el);
  return () => io.unobserve(el);
}

/** Id da seção visível no momento, para marcar o link ativo da navegação. */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const visible = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) visible.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        let best = '';
        let ratio = 0;
        for (const id of ids) {
          const r = visible.get(id) ?? 0;
          if (r > ratio) {
            ratio = r;
            best = id;
          }
        }
        if (best) setActive(best);
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.01, 0.5, 1] },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [ids]);
  return active;
}
