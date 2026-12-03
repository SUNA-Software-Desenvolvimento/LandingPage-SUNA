import type { Project } from '../data/types';
import { Badge, ChipList } from '../ui';
import { Icon } from './Icon';
import { RakeArt } from './RakeArt';

function Cover({ project, seed, featured }: { project: Project; seed: number; featured?: boolean }) {
  if (project.cover)
    return <img src={project.cover.src} alt={project.cover.alt} loading="lazy" decoding="async" />;
  return (
    <RakeArt
      seed={seed}
      width={featured ? 720 : 480}
      height={featured ? 460 : 300}
      tone={seed % 2 ? 'toffee' : 'sand'}
      ember={seed % 3 === 0}
      label="imagem do projeto"
    />
  );
}

/** Card do portfólio. O botão "ver detalhes" cobre o card inteiro (alvo grande, um só ponto de foco). */
export function ProjectCard({
  project,
  index,
  onOpen,
  featured,
}: {
  project: Project;
  index: number;
  onOpen: (slug: string) => void;
  featured?: boolean;
}) {
  const titleId = `projeto-${project.slug}-titulo`;
  const second = project.gallery?.[0];
  return (
    <article className={`project-card${featured ? ' project-card--featured' : ''}`} aria-labelledby={titleId}>
      <div className="project-card__media">
        <div className="project-card__frame">
          <Cover project={project} seed={index} featured={featured} />
        </div>
        {featured && (
          <div className="project-card__crop" aria-hidden="true">
            {second ? (
              <img src={second.src} alt="" loading="lazy" decoding="async" />
            ) : (
              <RakeArt seed={index + 3} width={280} height={200} tone="sand" />
            )}
          </div>
        )}
        <div className="project-card__tags">
          <Badge tone="solid">{project.category}</Badge>
          {project.placeholder && <Badge tone="draft">conteúdo provisório</Badge>}
        </div>
      </div>
      <div className="project-card__body">
        <p className="project-card__index">{String(index + 1).padStart(2, '0')}</p>
        <h3 id={titleId} className="project-card__name">
          {project.name}
        </h3>
        <p className="project-card__summary">{project.summary}</p>
        <dl className="project-card__facts">
          <div>
            <dt>Problema</dt>
            <dd>{project.problem}</dd>
          </div>
        </dl>
        <ChipList items={project.stack} max={featured ? 6 : 4} tone="outline" />
        <button className="project-card__open" type="button" onClick={() => onOpen(project.slug)}>
          <span>Ver detalhes</span>
          <span className="visually-hidden"> de {project.name}</span>
          <span className="project-card__open-icon" aria-hidden="true">
            <Icon name="arrow-up-right" size={17} />
          </span>
        </button>
      </div>
    </article>
  );
}
