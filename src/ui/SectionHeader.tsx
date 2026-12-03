import type { ReactNode } from 'react';
import { Eyebrow } from './Badge';
import { Reveal } from './Reveal';

/** Cabeçalho de seção: rótulo, título (h2) e texto de apoio, em duas colunas assimétricas. */
export function SectionHeader({
  id,
  eyebrow,
  index,
  title,
  lead,
  inverse,
  aside,
}: {
  id: string;
  eyebrow: string;
  index?: string;
  title: ReactNode;
  lead?: ReactNode;
  inverse?: boolean;
  aside?: ReactNode;
}) {
  return (
    <Reveal className={`section-header${inverse ? ' section-header--inverse' : ''}`}>
      <div className="section-header__main">
        <Eyebrow index={index} inverse={inverse}>
          {eyebrow}
        </Eyebrow>
        <h2 id={id} className="heading-2">
          {title}
        </h2>
      </div>
      {(lead || aside) && (
        <div className="section-header__side">
          {lead && <p className="lead">{lead}</p>}
          {aside}
        </div>
      )}
    </Reveal>
  );
}
