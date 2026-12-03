import { TechRow } from '../components/TechRow';
import { technologies } from '../data/technologies';
import { Reveal, SectionHeader } from '../ui';

export function Technologies() {
  const total = technologies.reduce((n, c) => n + c.items.length, 0);
  return (
    <section className="section sheet sheet--day tech" id="tecnologias" aria-labelledby="tech-title">
      <div className="container">
        <SectionHeader
          id="tech-title"
          index="03"
          eyebrow="Stack tecnológica"
          title={
            <>
              Ferramentas escolhidas <em>pelo que resolvem.</em>
            </>
          }
          lead={`${technologies.length} categorias e ${total} itens, organizados por finalidade e com o papel de cada um no nosso trabalho. A escolha final depende do projeto.`}
        />
        <div className="tech__list">
          {technologies.map((category, i) => (
            <Reveal key={category.id} delay={(i % 3) * 60}>
              <TechRow category={category} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
