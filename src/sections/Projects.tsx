import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArtImage, artwork } from '../components/Art';
import { ProjectDetail } from '../components/ProjectDetail';
import { ProjectRow } from '../components/ProjectRow';
import { projects } from '../data/projects';
import { Dialog, Reveal, SectionHeader } from '../ui';

const ALL = 'Todos';
const HASH = '#projeto/';

export function Projects() {
  const [filter, setFilter] = useState(ALL);
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const hasDrafts = projects.some((p) => p.placeholder);
  const categories = useMemo(() => [ALL, ...Array.from(new Set(projects.map((p) => p.category)))], []);
  const visible = filter === ALL ? projects : projects.filter((p) => p.category === filter);
  const current = projects.find((p) => p.slug === openSlug);

  // Abre direto pelo endereço (#projeto/slug), para compartilhar um projeto.
  useEffect(() => {
    const fromHash = () => {
      if (!location.hash.startsWith(HASH)) return;
      const slug = decodeURIComponent(location.hash.slice(HASH.length));
      if (projects.some((p) => p.slug === slug)) setOpenSlug(slug);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);

  const open = (slug: string) => {
    history.replaceState(null, '', `${HASH}${slug}`);
    setOpenSlug(slug);
  };
  const close = useCallback(() => {
    if (location.hash.startsWith(HASH)) history.replaceState(null, '', '#projetos');
    setOpenSlug(null);
  }, []);

  return (
    <section className="section sheet sheet--night projects" id="projetos" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeader
          id="projects-title"
          index="04"
          eyebrow="Portfólio"
          title={
            <>
              Projetos <em>desenvolvidos.</em>
            </>
          }
          lead={
            hasDrafts
              ? 'Os modelos abaixo mostram como cada trabalho será apresentado. Os projetos entregues pela SUNA entram aqui com problema, solução, arquitetura e resultados.'
              : 'Trabalhos entregues pela SUNA. Abra cada projeto para ver o problema, a solução, a arquitetura e os resultados.'
          }
          inverse
          aside={
            categories.length > 2 ? (
              <div className="filters" role="group" aria-label="Filtrar projetos por categoria">
                {categories.map((c) => (
                  <button key={c} type="button" className="filter" aria-pressed={filter === c} onClick={() => setFilter(c)}>
                    {c}
                    <span className="filter__n">
                      {c === ALL ? projects.length : projects.filter((p) => p.category === c).length}
                    </span>
                  </button>
                ))}
              </div>
            ) : undefined
          }
        />

        {visible.length === 0 ? (
          <div className="projects__empty">
            <ArtImage src={artwork.project(0)} />
            <p>Os primeiros projetos entram aqui em breve.</p>
          </div>
        ) : (
          <ul className="projects__list" aria-label="Projetos">
            {visible.map((p) => (
              <Reveal as="li" key={p.slug}>
                <ProjectRow project={p} index={projects.indexOf(p)} onOpen={open} />
              </Reveal>
            ))}
          </ul>
        )}
      </div>

      <Dialog open={!!current} onClose={close} labelledBy="projeto-dialog-titulo" className="dialog--sheet">
        {current && <ProjectDetail project={current} index={projects.indexOf(current)} />}
      </Dialog>
    </section>
  );
}
