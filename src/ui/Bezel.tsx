import type { ElementType, ReactNode } from 'react';

/**
 * Moldura dupla: uma casca externa fina (linha + leve tom) e um núcleo interno com raio concêntrico.
 * É o contêiner base dos cartões da SUNA (projetos, equipe, tecnologias, formulário).
 */
export function Bezel({
  as: Tag = 'div',
  tone = 'light',
  interactive,
  className = '',
  coreClassName = '',
  children,
}: {
  as?: ElementType;
  tone?: 'light' | 'night' | 'accent';
  interactive?: boolean;
  className?: string;
  coreClassName?: string;
  children: ReactNode;
}) {
  return (
    <Tag className={`bezel bezel--${tone}${interactive ? ' bezel--interactive' : ''} ${className}`}>
      <div className={`bezel__core ${coreClassName}`}>{children}</div>
    </Tag>
  );
}
