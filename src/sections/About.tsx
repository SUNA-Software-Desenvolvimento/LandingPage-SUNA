import type { CSSProperties } from 'react';
import { ArtImage, artwork } from '../components/Art';
import { about } from '../data/content';
import { Eyebrow, Reveal } from '../ui';

const numerals = ['i', 'ii', 'iii', 'iv'];

export function About() {
  return (
    <section className="section sheet sheet--day about" id="sobre" aria-labelledby="about-title">
      <div className="container about__grid">
        <Reveal className="about__head">
          <Eyebrow index="01">{about.eyebrow}</Eyebrow>
          <h2 id="about-title" className="display about__statement">
            {about.statement.before}
            <em>{about.statement.em}</em>
            {about.statement.after}
          </h2>
        </Reveal>

        <Reveal as="figure" className="about__figure" delay={120}>
          <ArtImage src={artwork.about} />
          <figcaption>
            <span className="label">砂 · suna</span>
            <span>{about.nameNote}</span>
          </figcaption>
        </Reveal>

        <div className="about__text">
          {about.paragraphs.map((p, i) => (
            <Reveal as="p" key={i} delay={i * 80} className={i === 0 ? 'lead' : 'body'}>
              {p}
            </Reveal>
          ))}
        </div>

        <ol className="principles">
          {about.principles.map((pr, i) => (
            <Reveal as="li" key={pr.title} delay={i * 90} style={{ '--i': i } as CSSProperties}>
              <span className="principles__n" aria-hidden="true">
                {numerals[i]}
              </span>
              <h3>{pr.title}</h3>
              <p>{pr.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
