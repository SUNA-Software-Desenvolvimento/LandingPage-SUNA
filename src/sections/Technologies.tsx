import { TechCard } from '../components/TechCard';
import { technologies } from '../data/technologies';
import { Reveal, SectionHeader } from '../ui';

export function Technologies() {
  return (
    <section className="section technologies" id="tecnologias" aria-labelledby="tech-title">
      <div className="container">
        <SectionHeader
          id="tech-title"
          index="03"
          eyebrow="Stack tecnológica"
          title="ferramentas escolhidas pelo que resolvem."
          lead="Organizadas por finalidade, com o papel de cada uma no nosso trabalho. A escolha final depende do projeto, não da moda."
        />
        <div className="tech-bento">
          {technologies.map((category, i) => (
            <Reveal key={category.id} delay={(i % 3) * 70} className={`tech-bento__cell tech-bento__cell--${category.id}`}>
              <TechCard category={category} index={i} total={technologies.length} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
