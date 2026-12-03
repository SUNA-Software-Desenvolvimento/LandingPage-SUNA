import type { TechCategory } from '../data/types';

/** Categoria da stack: número, finalidade e as ferramentas como fichas tipográficas (sem logos não oficiais). */
export function TechRow({ category, index }: { category: TechCategory; index: number }) {
  const titleId = `tec-${category.id}`;
  return (
    <article className="tech-row" aria-labelledby={titleId}>
      <span className="tech-row__index" aria-hidden="true">
        {String(index + 1).padStart(2, '0')}
      </span>
      <header className="tech-row__head">
        <h3 id={titleId} className="tech-row__title">
          {category.title}
        </h3>
        <p className="tech-row__purpose">{category.purpose}</p>
      </header>
      <ul className="tech-row__tools">
        {category.items.map((item) => (
          <li key={item.name} className="tool">
            <span className="tool__name">
              {item.logo && <img src={item.logo} alt="" width={16} height={16} />}
              {item.name}
            </span>
            <span className="tool__role">{item.role}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
