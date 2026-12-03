import type { Project } from '../data/types';
import { Badge, ChipList } from '../ui';
import { Icon } from './Icon';
import { RakeArt } from './RakeArt';

/** Conteúdo completo de um projeto, exibido no modal. */
export function ProjectDetail({ project, index }: { project: Project; index: number }) {
  const titleId = 'projeto-dialog-titulo';
  const images = [project.cover, ...(project.gallery ?? [])].filter(Boolean) as { src: string; alt: string }[];
  const blocks = [
    { title: 'Contexto', text: project.context },
    { title: 'Objetivo', text: project.objective },
    { title: 'Problema identificado', text: project.problemDetail },
    { title: 'Solução desenvolvida', text: project.solution },
  ];
  return (
    <article className="project-detail">
      <header className="project-detail__head">
        <div className="project-detail__tags">
          <Badge tone="solid">{project.category}</Badge>
          {project.placeholder && <Badge tone="draft">conteúdo provisório</Badge>}
        </div>
        <h2 id={titleId} className="heading-2 project-detail__title">
          {project.name}
        </h2>
        <p className="lead">{project.description}</p>
      </header>

      <div className="project-detail__gallery">
        {images.length ? (
          images.map((img, i) => (
            <figure key={img.src} className={i === 0 ? 'is-main' : ''}>
              <img src={img.src} alt={img.alt} loading={i === 0 ? 'eager' : 'lazy'} decoding="async" />
            </figure>
          ))
        ) : (
          <>
            <figure className="is-main">
              <RakeArt seed={index} width={900} height={520} tone="sand" ember label="imagem principal do projeto" />
            </figure>
            <figure>
              <RakeArt seed={index + 2} width={440} height={300} tone="toffee" label="imagem adicional" />
            </figure>
            <figure>
              <RakeArt seed={index + 4} width={440} height={300} tone="sand" label="imagem adicional" />
            </figure>
          </>
        )}
      </div>

      <div className="project-detail__grid">
        <div className="project-detail__story">
          {blocks.map((b) => (
            <section key={b.title}>
              <h3 className="mono-label">{b.title}</h3>
              <p>{b.text}</p>
            </section>
          ))}
          <section>
            <h3 className="mono-label">Arquitetura</h3>
            <ol className="project-detail__arch">
              {project.architecture.map((item, i) => (
                <li key={i}>
                  <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  {item}
                </li>
              ))}
            </ol>
          </section>
        </div>
        <aside className="project-detail__spec" aria-label="Ficha técnica">
          <dl>
            {project.client && (
              <div>
                <dt>Cliente</dt>
                <dd>{project.client}</dd>
              </div>
            )}
            {project.year && (
              <div>
                <dt>Ano</dt>
                <dd>{project.year}</dd>
              </div>
            )}
            <div>
              <dt>Categoria</dt>
              <dd>{project.category}</dd>
            </div>
            <div>
              <dt>Tecnologias</dt>
              <dd>
                <ChipList items={project.stack} tone="outline" />
              </dd>
            </div>
            <div>
              <dt>Resultados</dt>
              <dd>
                {project.results?.length ? (
                  <ul className="project-detail__results">
                    {project.results.map((r, i) => (
                      <li key={i}>
                        <Icon name="check" size={18} />
                        {r}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <span className="project-detail__empty">Resultados ainda não documentados.</span>
                )}
              </dd>
            </div>
          </dl>
          {project.links?.length ? (
            <ul className="project-detail__links">
              {project.links.map((l) => (
                <li key={l.url}>
                  <a className="text-link" href={l.url} target="_blank" rel="noopener noreferrer">
                    <span>{l.label}</span>
                    <Icon name="arrow-up-right" size={18} />
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </aside>
      </div>
    </article>
  );
}
