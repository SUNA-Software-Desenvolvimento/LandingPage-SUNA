import type { Project } from '../data/types';
import { Badge, ChipList } from '../ui';
import { ArtImage, artwork } from './Art';
import { Icon } from './Icon';

/** Projeto no portfólio: colagem de imagens em camadas de um lado, ficha do outro. Alterna o lado a cada linha. */
export function ProjectRow({ project, index, onOpen }: { project: Project; index: number; onOpen: (slug: string) => void }) {
  const titleId = `projeto-${project.slug}-titulo`;
  const [second, third] = project.gallery ?? [];
  return (
    <article className={`project-row${index % 2 ? ' is-flipped' : ''}`} aria-labelledby={titleId}>
      <div className="project-row__collage">
        <div className="project-row__main">
          {project.cover ? (
            <img src={project.cover.src} alt={project.cover.alt} loading="lazy" decoding="async" />
          ) : (
            <ArtImage src={artwork.project(index)} label="imagem do projeto" />
          )}
        </div>
        <div className="project-row__crop project-row__crop--a" aria-hidden="true">
          {second ? <img src={second.src} alt="" loading="lazy" /> : <ArtImage src={artwork.project(index + 1)} />}
        </div>
        <div className="project-row__crop project-row__crop--b" aria-hidden="true">
          {third ? <img src={third.src} alt="" loading="lazy" /> : <ArtImage src={artwork.service(index + 2)} />}
        </div>
      </div>
      <div className="project-row__body">
        <div className="project-row__tags">
          <span className="project-row__index">{String(index + 1).padStart(2, '0')}</span>
          <Badge tone="night">{project.category}</Badge>
          {project.placeholder && <Badge tone="draft">conteúdo provisório</Badge>}
        </div>
        <h3 id={titleId} className="project-row__name">
          {project.name}
        </h3>
        <span className="project-row__rule" aria-hidden="true" />
        <p className="project-row__summary">{project.summary}</p>
        <p className="project-row__problem">
          <span className="label">Problema</span>
          {project.problem}
        </p>
        <ChipList items={project.stack} max={5} tone="night" />
        <button className="project-row__open" type="button" onClick={() => onOpen(project.slug)}>
          Ver projeto<span className="visually-hidden"> {project.name}</span>
          <span className="project-row__open-icon" aria-hidden="true">
            <Icon name="arrow-up-right" size={16} />
          </span>
        </button>
      </div>
    </article>
  );
}
