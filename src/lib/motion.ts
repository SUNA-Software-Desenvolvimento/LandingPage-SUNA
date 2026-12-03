import { useEffect, useState } from 'react';

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// Um único IntersectionObserver para todas as entradas na rolagem.
// O estado "revelado" volta por callback e vira estado do React (nunca classe escrita à mão),
// para que uma nova renderização do elemento não o esconda de novo.
let observer: IntersectionObserver | null = null;
const callbacks = new WeakMap<Element, () => void>();

function getObserver() {
  if (observer) return observer;
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        callbacks.get(entry.target)?.();
        callbacks.delete(entry.target);
        observer?.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  );
  return observer;
}

export function observeReveal(el: Element | null, onReveal: () => void) {
  if (!el) return () => undefined;
  if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
    onReveal();
    return () => undefined;
  }
  const box = el.getBoundingClientRect();
  if (box.top < window.innerHeight * 0.9 && box.bottom > 0) {
    const raf = requestAnimationFrame(onReveal);
    return () => cancelAnimationFrame(raf);
  }
  const io = getObserver();
  callbacks.set(el, onReveal);
  io.observe(el);
  return () => {
    callbacks.delete(el);
    io.unobserve(el);
  };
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
