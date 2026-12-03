import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from 'react';
import { observeReveal } from '../lib/motion';

/** Entrada suave ao rolar (opacidade + deslocamento). Respeita prefers-reduced-motion. */
export function Reveal({
  as: Tag = 'div',
  delay = 0,
  className = '',
  children,
  ...rest
}: {
  as?: ElementType;
  delay?: number;
  className?: string;
  children: ReactNode;
  [key: string]: unknown;
}) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => observeReveal(ref.current, () => setShown(true)), []);
  const { style, ...other } = rest as { style?: CSSProperties };
  return (
    <Tag
      ref={ref}
      data-reveal=""
      className={`${className}${shown ? ' is-revealed' : ''}`}
      style={{ ...style, '--reveal-delay': `${delay}ms` } as CSSProperties}
      {...other}
    >
      {children}
    </Tag>
  );
}
