import type { CSSProperties } from 'react';
import { about } from '../data/content';
import { Eyebrow, Reveal } from '../ui';

export function About() {
  const layers = [...about.layers].reverse(); // desenha de cima (manutenção) para baixo (concepção)
  return (
    <section className="section about" id="sobre" aria-labelledby="about-title">
      <div className="container">
        <Reveal className="about__intro">
          <Eyebrow index="01">{about.eyebrow}</Eyebrow>
          <h2 id="about-title" className="display about__statement">
            {about.statement.before}
            <em>{about.statement.highlight}</em>
            {about.statement.after}
          </h2>
        </Reveal>

        <div className="about__grid">
          <div className="about__text">
            {about.paragraphs.map((p, i) => (
              <Reveal as="p" key={i} delay={i * 80} className={i === 0 ? 'lead' : 'body'}>
                {p}
              </Reveal>
            ))}
            <Reveal as="ul" className="principles" delay={160}>
              {about.principles.map((pr, i) => (
                <li key={pr.title} style={{ '--i': i } as CSSProperties}>
                  <span className="principles__mark" aria-hidden="true" />
                  <h3>{pr.title}</h3>
                  <p>{pr.text}</p>
                </li>
              ))}
            </Reveal>
          </div>

          <Reveal as="figure" className="layers" delay={120} aria-labelledby="layers-caption">
            <figcaption id="layers-caption" className="layers__caption">
              <span className="mono-label">ciclo completo</span>
              <span>da concepção à manutenção, a mesma equipe</span>
            </figcaption>
            <ol className="layers__stack" reversed>
              {layers.map((layer, i) => (
                <li key={layer.title} className="layers__slab" style={{ '--i': i } as CSSProperties}>
                  <span className="layers__index" aria-hidden="true">
                    {String(about.layers.length - i).padStart(2, '0')}
                  </span>
                  <span className="layers__name">{layer.title}</span>
                  <span className="layers__text">{layer.text}</span>
                </li>
              ))}
            </ol>
            <p className="layers__note">{about.nameNote}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
