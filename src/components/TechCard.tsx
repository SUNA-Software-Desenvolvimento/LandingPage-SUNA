import type { TechCategory } from '../data/types';

/** Categoria da stack como ficha técnica: finalidade e a lista de ferramentas com o papel de cada uma. */
export function TechCard({ category, index, total }: { category: TechCategory; index: number; total: number }) {
  const titleId = `tec-${category.id}`;
  return (
    <article className="tech-card" aria-labelledby={titleId}>
      <header className="tech-card__head">
        <span className="tech-card__index">
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
        <h3 id={titleId} className="tech-card__title">
          {category.title}
        </h3>
        <p className="tech-card__purpose">{category.purpose}</p>
      </header>
      <ul className="tech-card__list">
        {category.items.map((item) => (
          <li key={item.name}>
            <span className="tech-card__name">
              {item.logo && <img src={item.logo} alt="" width={18} height={18} />}
              {item.name}
            </span>
            <span className="tech-card__role">{item.role}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
