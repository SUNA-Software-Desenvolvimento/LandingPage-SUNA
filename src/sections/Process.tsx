import { useEffect, useRef, useState } from 'react';
import { process } from '../data/content';
import { SectionHeader } from '../ui';

// Narrativa fixa: à esquerda, o número da etapa atual fica preso na tela; à direita, as etapas passam.
export function Process() {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const items = Array.from(listRef.current?.querySelectorAll<HTMLElement>('[data-step]') ?? []);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.step));
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const step = process[active];
  return (
    <section className="section sheet sheet--day process" id="processo" aria-labelledby="process-title">
      <div className="container">
        <SectionHeader
          id="process-title"
          index="06"
          eyebrow="Processo de desenvolvimento"
          title={
            <>
              Seis etapas. Cada uma termina em <em>algo concreto.</em>
            </>
          }
          lead="Entregamos soluções estruturadas, não só código. Cada etapa deixa um resultado que você vê, valida e guarda."
        />
        <div className="process__layout">
          <div className="process__pin" aria-hidden="true">
            <div className="process__pin-inner">
              <span className="process__big" key={active}>
                {String(active + 1).padStart(2, '0')}
              </span>
              <p className="process__pin-title">{step.title}</p>
              <ol className="process__bar">
                {process.map((_, i) => (
                  <li key={i} className={i <= active ? 'is-on' : ''} />
                ))}
              </ol>
            </div>
          </div>
          <ol className="process__steps" ref={listRef}>
            {process.map((s, i) => (
              <li key={s.title} data-step={i} className={`pstep${i === active ? ' is-active' : ''}`}>
                <span className="pstep__n">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="pstep__title">{s.title}</h3>
                <p className="pstep__text">{s.text}</p>
                <p className="pstep__out">
                  <span className="label">Entrega</span>
                  {s.deliverable}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
