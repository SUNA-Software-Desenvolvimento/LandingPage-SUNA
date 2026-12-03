import { useCallback, useEffect, useMemo, useState } from 'react';
import { DuneEdge } from '../components/DuneEdge';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectDetail } from '../components/ProjectDetail';
import { RakeArt } from '../components/RakeArt';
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
  const featured = visible.find((p) => p.featured) ?? (visible.length > 2 ? visible[0] : undefined);
  const rest = visible.filter((p) => p !== featured);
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
    <section className="section band-night-deep projects" id="projetos" aria-labelledby="projects-title">
      <DuneEdge shape="fall" />
      <div className="container">
        <SectionHeader
          id="projects-title"
          index="04"
          eyebrow="Portfólio"
          title="projetos desenvolvidos."
          lead={
            hasDrafts
              ? 'Os modelos abaixo mostram como cada projeto será apresentado. Os trabalhos entregues pela SUNA entram aqui, com problema, solução, arquitetura e resultados.'
              : 'Trabalhos entregues pela SUNA. Abra cada projeto para ver o problema, a solução, a arquitetura e os resultados.'
          }
          inverse
        />

        {categories.length > 2 && (
          <Reveal className="filters" role="group" aria-label="Filtrar projetos por categoria">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                className="filter-chip"
                aria-pressed={filter === c}
                onClick={() => setFilter(c)}
              >
                {c}
                <span className="filter-chip__count">
                  {c === ALL ? projects.length : projects.filter((p) => p.category === c).length}
                </span>
              </button>
            ))}
          </Reveal>
        )}

        {visible.length === 0 ? (
          <div className="projects__empty">
            <RakeArt seed={2} width={800} height={260} tone="night" ember />
            <p>Os primeiros projetos entram aqui em breve.</p>
          </div>
        ) : (
          <>
            {featured && (
              <Reveal className="projects__featured">
                <ProjectCard project={featured} index={projects.indexOf(featured)} onOpen={open} featured />
              </Reveal>
            )}
            <ul className="projects__grid" aria-label="Projetos">
              {rest.map((p, i) => (
                <Reveal as="li" key={p.slug} delay={(i % 2) * 90}>
                  <ProjectCard project={p} index={projects.indexOf(p)} onOpen={open} />
                </Reveal>
              ))}
            </ul>
          </>
        )}
      </div>

      <Dialog open={!!current} onClose={close} labelledBy="projeto-dialog-titulo" className="dialog--project">
        {current && <ProjectDetail project={current} index={projects.indexOf(current)} />}
      </Dialog>
    </section>
  );
}
