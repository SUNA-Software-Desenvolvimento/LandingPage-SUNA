import type { CSSProperties } from 'react';
import { process } from '../data/content';
import { Reveal, SectionHeader } from '../ui';

export function Process() {
  return (
    <section className="section process" id="processo" aria-labelledby="process-title">
      <div className="container">
        <SectionHeader
          id="process-title"
          index="06"
          eyebrow="Processo de desenvolvimento"
          title="seis etapas. cada uma termina em algo concreto."
          lead="Não entregamos só código. Cada etapa deixa um resultado que você vê, valida e guarda: do escopo registrado ao painel de monitoramento."
        />
        <ol className="process__steps">
          {process.map((step, i) => (
            <Reveal as="li" key={step.title} delay={(i % 3) * 90} className="step" style={{ '--i': i } as CSSProperties}>
              <div className="step__top">
                <span className="step__number">{String(i + 1).padStart(2, '0')}</span>
                <span className={`step__stone${i === process.length - 1 ? ' is-ember' : ''}`} aria-hidden="true" />
              </div>
              <h3 className="step__title">{step.title}</h3>
              <p className="step__text">{step.text}</p>
              <p className="step__deliverable">
                <span className="mono-label">Entrega</span>
                {step.deliverable}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
