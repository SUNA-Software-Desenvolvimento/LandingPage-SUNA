import type { ReactNode } from 'react';

export type BadgeTone = 'neutral' | 'solid' | 'accent' | 'outline' | 'inverse' | 'night' | 'draft';

/** Etiqueta curta: categoria, status, tecnologia. `draft` marca conteúdo provisório. */
export function Badge({ children, tone = 'neutral', mono }: { children: ReactNode; tone?: BadgeTone; mono?: boolean }) {
  return <span className={`badge badge--${tone}${mono ? ' badge--mono' : ''}`}>{children}</span>;
}

/** Lista de tecnologias em chips, com limite opcional ("+3"). */
export function ChipList({
  items,
  max,
  label = 'Tecnologias',
  tone = 'neutral',
}: {
  items: string[];
  max?: number;
  label?: string;
  tone?: BadgeTone;
}) {
  const shown = max ? items.slice(0, max) : items;
  const rest = items.length - shown.length;
  return (
    <ul className="chip-list" aria-label={label}>
      {shown.map((item, i) => (
        <li key={`${item}-${i}`}>
          <Badge tone={tone} mono>
            {item}
          </Badge>
        </li>
      ))}
      {rest > 0 && (
        <li>
          <Badge tone={tone} mono>
            +{rest}
          </Badge>
        </li>
      )}
    </ul>
  );
}

/** Rótulo pequeno, mono e espaçado, com traço de acento. Abre títulos de seção. */
export function Eyebrow({ children, index, inverse }: { children: ReactNode; index?: string; inverse?: boolean }) {
  return (
    <p className={`eyebrow${inverse ? ' eyebrow--inverse' : ''}`}>
      <span className="eyebrow__dot" aria-hidden="true" />
      {index && <span className="eyebrow__index">{index}</span>}
      <span>{children}</span>
    </p>
  );
}
